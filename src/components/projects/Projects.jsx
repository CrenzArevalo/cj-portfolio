import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import SectionHeading from '../common/SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../../data/projects.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';

const SPIN = 600;     // ms: 360° spin
const OUT = 350;      // ms: pieces scatter and fade
const IN = 550;       // ms: next project's pieces assemble
const STAGGER = 70;   // ms between each piece flying in
const ZOOM = 1.1;     // zoom at the midpoint of the spin (must be above 1)
const BURST_OUT = 110; // particles when the card breaks apart
const BURST_IN = 80;   // particles when the next project forms
const EASE = 'cubic-bezier(.65,0,.25,1)';
const COLORS = ['#06B6D4', '#06B6D4', '#3B9CFF', '#2563EB', '#F8FAFC'];
const LIGHT_COLORS = ['#2F6BFF', '#FFD60A', '#E0A100'];
const pad = (v) => String(v).padStart(2, '0');
const scatter = () => {
  const a = Math.random() * Math.PI * 2;
  return `translate(${Math.cos(a) * 180}px, ${Math.sin(a) * 140}px) rotate(${(Math.random() - 0.5) * 20}deg) scale(.6)`;
};

// Smaller preview card shown peeking out behind the main card
function GhostCard({ project, side, hidden, onClick }) {
  const img = project.desktopPreview || project.screenshots?.[0]?.src;
  const [broken, setBroken] = useState(false);
  const left = side === 'left';
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={hidden ? -1 : 0}
      aria-label={`Show ${left ? 'previous' : 'next'} project: ${project.title}`}
      className="absolute left-1/2 top-12 z-0 hidden w-[440px] origin-bottom overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-lg transition-[opacity,border-color] duration-300 hover:border-neon md:block"
      style={{ transform: `translateX(${left ? '-96%' : '-4%'}) rotate(${left ? -5 : 5}deg) scale(.92)`, opacity: hidden ? 0 : 0.8, pointerEvents: hidden ? 'none' : 'auto' }}
    >
      <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/25 to-bg">
        {img && !broken && <img src={img} alt="" loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover object-top" />}
      </div>
      <div className={`p-5 ${left ? '' : 'flex justify-end text-right'}`}>
        <div className="w-[120px]">
          {project.category && <p className="text-[10px] font-medium uppercase tracking-widest text-neon">{project.category}</p>}
          <p className="mt-1 font-display text-base font-semibold leading-snug text-ink">{project.title}</p>
          {project.overview && <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{project.overview}</p>}
        </div>
      </div>
    </button>
  );
}

export default function Projects() {
  const n = projects.length;
  const [shown, setShown] = useState(0);
  const [moving, setMoving] = useState(false);
  const reduced = useReducedMotion();
  const stage = useRef(null);
  const canvas = useRef(null);
  const parts = useRef([]);
  const raf = useRef(0);
  const busy = useRef(false);
  const startX = useRef(null);
  const pieces = () => Array.from(stage.current?.querySelectorAll('[data-piece]') ?? []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const burst = (count) => {
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const ctx = c.getContext('2d');
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const palette = light ? LIGHT_COLORS : COLORS;
    const total = window.innerWidth < 640 ? Math.round(count / 2) : count;
    for (let i = 0; i < total; i++) {
      const a = Math.random() * Math.PI * 2, s = 120 + Math.random() * 340;
      parts.current.push({ x: w / 2, y: h / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: 0.8 + Math.random() * 0.9, size: 1.5 + Math.random() * 2.5, color: palette[(Math.random() * palette.length) | 0] });
    }
    if (raf.current) return;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
      parts.current = parts.current.filter((p) => p.life > 0);
      for (const p of parts.current) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vx *= 0.985; p.vy *= 0.985;
        p.life -= p.decay * dt;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      if (parts.current.length) raf.current = requestAnimationFrame(tick);
      else { raf.current = 0; ctx.clearRect(0, 0, w, h); }
    };
    raf.current = requestAnimationFrame(tick);
  };

  const goTo = async (next, sign = 1) => {
    if (busy.current || n < 2 || next === shown) return;
    busy.current = true;
    setMoving(true);
    try {
      if (reduced) { setShown(next); return; }
      const el = stage.current;

      await el.animate([
        { transform: 'rotateY(0deg) scale(1)' },
        { transform: `rotateY(${sign * 180}deg) scale(${ZOOM})`, offset: 0.5 },
        { transform: `rotateY(${sign * 360}deg) scale(1)` },
      ], { duration: SPIN, easing: EASE }).finished;

      burst(BURST_OUT);
      const out = [
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OUT, easing: 'ease-in', fill: 'forwards' }),
        ...pieces().map((p) => p.animate([{ transform: 'none', opacity: 1 }, { transform: scatter(), opacity: 0 }], { duration: OUT, easing: 'ease-in', fill: 'forwards' })),
      ];
      await Promise.all(out.map((a) => a.finished));

      flushSync(() => setShown(next));
      [el, ...pieces()].forEach((x) => x.getAnimations().forEach((a) => a.cancel()));

      burst(BURST_IN);
      const inn = [
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: IN, easing: 'ease-out', fill: 'backwards' }),
        ...pieces().map((p, i) => p.animate([{ transform: scatter(), opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: IN, delay: i * STAGGER, easing: EASE, fill: 'backwards' })),
      ];
      await Promise.all(inn.map((a) => a.finished));
    } finally {
      busy.current = false;
      setMoving(false);
    }
  };

  const step = (dir) => goTo((shown + dir + n) % n, dir);
  const jump = (i) => goTo(i, i > shown ? 1 : -1);
  const arrow = 'grid h-12 w-12 place-items-center rounded-full border border-neon text-xl text-neon shadow-neon transition hover:scale-110 hover:bg-neon/15 hover:shadow-neon-lg';
  const prevProject = projects[(shown - 1 + n) % n];
  const nextProject = projects[(shown + 1) % n];

  return (
    <section id="projects" className="section">
      <SectionHeading title="Projects">A selection of websites I've built.</SectionHeading>
      {n === 0 ? (
        <div className="card p-10 text-center text-muted">Projects will appear here soon. Add them in <code className="text-ink">src/data/projects.js</code>.</div>
      ) : (
        <div onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
          <div className="overflow-x-clip">
            <div className="relative mx-auto w-[min(520px,92vw)]">
              {n > 2 && <GhostCard project={prevProject} side="left" hidden={moving} onClick={() => step(-1)} />}
              {n > 1 && <GhostCard project={nextProject} side="right" hidden={moving} onClick={() => step(1)} />}

              <div
                role="region" aria-roledescription="carousel" aria-label="Projects"
                className="relative z-10 py-4"
                style={{ perspective: '1500px' }}
                onPointerDown={(e) => { startX.current = e.clientX; }}
                onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 60) step(e.clientX < startX.current ? 1 : -1); startX.current = null; }}
              >
                <div ref={stage}><ProjectCard project={projects[shown]} /></div>
              </div>
              <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-[150%] w-[230%] -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>

          {n > 1 && (
            <div className="mt-6 flex items-center justify-center gap-6">
              <button type="button" className={arrow} onClick={() => step(-1)} aria-label="Previous project">←</button>
              <div className="text-center">
                <p className="font-display text-sm tracking-widest text-neon" aria-live="polite">{pad(shown + 1)} / {pad(n)}</p>
                <div className="mt-2 flex justify-center gap-2">
                  {projects.map((p, i) => (
                    <button key={p.id} type="button" onClick={() => jump(i)} aria-label={`Go to ${p.title}`} aria-current={i === shown}
                      className={`h-2 rounded-full transition-all ${i === shown ? 'w-6 bg-neon' : 'w-2 bg-line hover:bg-muted'}`} />
                  ))}
                </div>
              </div>
              <button type="button" className={arrow} onClick={() => step(1)} aria-label="Next project">→</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}