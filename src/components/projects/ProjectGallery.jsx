import { useState } from 'react';

export function Frame({ device, children }) {
  return device === 'mobile' ? (
    <div className="mx-auto w-48 rounded-[2rem] border-4 border-line bg-surface p-1.5 shadow-glow sm:w-56">{children}</div>
  ) : (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-glow">
      <div className="flex gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">{[0,1,2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}</div>
      {children}
    </div>
  );
}

export function DeviceMockups({ desktop, mobile, title }) {
  if (!desktop && !mobile) return null;
  return (
    <div className="grid items-end gap-8 md:grid-cols-[2fr_1fr]">
      {desktop && <Frame device="desktop"><img src={desktop} alt={`${title} on desktop`} loading="lazy" className="w-full" /></Frame>}
      {mobile && <Frame device="mobile"><img src={mobile} alt={`${title} on mobile`} loading="lazy" className="w-full rounded-[1.5rem]" /></Frame>}
    </div>
  );
}

export default function ProjectGallery({ screenshots = [], title }) {
  const [i, setI] = useState(0);
  if (!screenshots.length) return null;
  const s = screenshots[i];
  const go = (d) => setI((i + d + screenshots.length) % screenshots.length);
  const btn = 'rounded-full border border-line px-5 py-2 text-sm transition hover:border-neon hover:text-neon';
  return (
    <div role="region" aria-roledescription="carousel" aria-label={`${title} screenshots`}>
      <Frame device={s.device}><img key={s.src} src={s.src} alt={s.alt || `${title} screenshot ${i + 1}`} className="w-full" /></Frame>
      {s.caption && <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-muted">{s.caption}</p>}
      {screenshots.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous screenshot">Previous</button>
          <span className="text-sm text-muted" aria-live="polite">{i + 1} of {screenshots.length}</span>
          <button type="button" className={btn} onClick={() => go(1)} aria-label="Next screenshot">Next</button>
        </div>
      )}
    </div>
  );
}