import { useState } from 'react';
import { Link } from 'react-router-dom';
import { socialLinks, mailtoHref } from '../../data/socialLinks.js';
import { services } from '../../data/services.js';

const nav = [['about', 'About'], ['projects', 'Projects'], ['contact', 'Contact']];
const FALLBACK = { facebook: 'https://www.facebook.com/', github: 'https://github.com/', linkedin: 'https://www.linkedin.com/' };
const ICONS = {
  facebook: 'https://cdn.simpleicons.org/facebook/1877F2',
  github: 'https://cdn.simpleicons.org/github/181717',
  linkedin: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
};
const circle = 'grid h-9 w-9 place-items-center rounded-full bg-chip transition duration-300 hover:-translate-y-0.5 hover:shadow-neon-lg';

// Scrolls to a section every time, even if the address already ends with that #hash
const go = (id) => (e) => {
  if (window.location.pathname !== '/') return; // on project pages, normal routing
  e.preventDefault();
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
};

function SocialIcon({ id, label, url }) {
  const [broken, setBroken] = useState(false);
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={circle}>
      {broken
        ? <span className="text-xs font-semibold text-slate-800">{label[0]}</span>
        : <img src={ICONS[id]} alt="" width="18" height="18" onError={() => setBroken(true)} className="h-[18px] w-[18px] object-contain" />}
    </a>
  );
}

export default function Footer() {
  const socials = ['facebook', 'github', 'linkedin']
    .map((sid) => { const s = socialLinks.find((x) => x.id === sid); return s && { ...s, url: s.url || FALLBACK[sid] }; })
    .filter(Boolean);
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-6 pb-4 pt-8">
          <div className="grid gap-4 text-xs">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
                {nav.map(([id, label]) => (
                  <li key={id}><Link className="transition hover:text-ink" to={`/#${id}`} onClick={go(id)}>{label}</Link></li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-semibold text-ink">Services</span>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
                {services.map((s) => (
                  <li key={s.id}><Link className="transition hover:text-ink" to="/#services" onClick={go('services')}>{s.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="flex items-center gap-3">
            <li>
              <a href={mailtoHref} aria-label="Email" title="Email" className={circle}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </li>
            {socials.map((s) => <li key={s.id}><SocialIcon id={s.id} label={s.label} url={s.url} /></li>)}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pb-8 pt-5 text-xs text-muted">
          <p>© {new Date().getFullYear()} CJ — Crenz Arevalo. All rights reserved.</p>
          <p>Thanks for visiting. Let's build something your customers will love.</p>
        </div>
      </div>
    </footer>
  );
}