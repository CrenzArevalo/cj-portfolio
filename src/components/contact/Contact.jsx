import { useState } from 'react';
import { socialLinks, email, location, booking, buildMailto, mailtoHref } from '../../data/socialLinks.js';

const DOW = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const ICONS = {
  github: 'https://cdn.simpleicons.org/github/181717',
  facebook: 'https://cdn.simpleicons.org/facebook/1877F2',
  linkedin: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
};
const FALLBACK = { facebook: 'https://www.facebook.com/', github: 'https://github.com/', linkedin: 'https://www.linkedin.com/' };
const glowBtn = 'transition duration-300 hover:-translate-y-0.5 hover:border-neon hover:shadow-neon-lg';
const inp = 'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-neon';
const primary = 'light-btn inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-neon-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none';
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

function SocialIcon({ id, label }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-chip" aria-hidden="true">
      {broken ? <span className="text-xs font-semibold text-slate-800">{label[0]}</span>
        : <img src={ICONS[id]} alt="" width="16" height="16" onError={() => setBroken(true)} className="h-4 w-4 object-contain" />}
    </span>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block text-xs font-medium text-ink">
      {label}
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </label>
  );
}

export default function Contact() {
  const today = startOfDay(new Date());
  const maxDate = new Date(today.getFullYear(), today.getMonth() + booking.monthsAhead, today.getDate());
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [f, setF] = useState({ name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setSent(false); };

  const y = view.getFullYear(), m = view.getMonth();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7; // Monday-first
  const cells = [...Array(offset).fill(null), ...Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => new Date(y, m, i + 1))];
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(y, m + 1, 1) <= maxDate;
  const available = (d) => d >= today && d <= maxDate && booking.days.includes(d.getDay());
  const same = (a, b) => a && b && a.getTime() === b.getTime();
  const longDate = day && day.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const shortDate = day && day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your name';
    if (!f.phone.trim()) e.phone = 'Please enter a number to call';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitCall = () => {
    if (!day || !time || !validate()) return;
    const body = `Hi CJ,\n\nI'd like to book a call.\n\nDate: ${longDate}\nTime: ${time} (${booking.timezoneLabel})\n\nName: ${f.name}\nPhone number to call: ${f.phone}\nEmail: ${f.email}\n\nThank you!`;
    window.location.href = buildMailto(`Call request: ${shortDate}, ${time}`, body);
    setSent(true);
  };

  const socials = ['facebook', 'github', 'linkedin']
    .map((id) => { const s = socialLinks.find((x) => x.id === id); return s && { ...s, url: s.url || FALLBACK[id] }; })
    .filter(Boolean);

  return (
    <section id="contact" className="section">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-neon">Contact</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Ready to put your business online? <span className="block text-neon [text-shadow:0_0_24px_rgba(59,156,255,0.55)]">Let's build it.</span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">Book a call and I'll reach out at that time, or email me directly.</p>

          <a href={mailtoHref} className={`mt-8 flex items-center gap-3 rounded-2xl border border-neon/30 bg-surface/70 p-4 ${glowBtn}`}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-chip" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-medium uppercase tracking-widest text-muted">Email</span>
              <span className="block break-all font-medium">{email}</span>
            </span>
            <span aria-hidden="true" className="text-neon">↗</span>
          </a>

          {socials.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-3">
              {socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 rounded-2xl border border-neon/30 bg-surface/70 px-3 py-3 text-sm font-medium ${glowBtn}`}>
                    <SocialIcon id={s.id} label={s.label} />{s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {location && <p className="mt-6 text-sm text-muted">{location}</p>}
        </div>

        <div className="rounded-3xl border border-neon/30 bg-surface/70 p-5 shadow-neon-lg backdrop-blur-md sm:p-7">
          <div className="rounded-2xl border border-neon bg-bg/70 px-4 py-3 text-center shadow-neon">
            <h3 className="text-sm font-semibold">Schedule a Call</h3>
          </div>

          <p className="mt-5 text-sm text-muted">Pick a day, then a time ({booking.timezoneLabel}).</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_150px]">
            <div>
              <div className="flex items-center justify-between">
                <button type="button" disabled={!canPrev} onClick={() => setView(new Date(y, m - 1, 1))} aria-label="Previous month" className={`grid h-8 w-8 place-items-center rounded-full border border-line disabled:opacity-30 ${canPrev ? glowBtn : ''}`}>‹</button>
                <p className="text-sm font-semibold" aria-live="polite">{view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                <button type="button" disabled={!canNext} onClick={() => setView(new Date(y, m + 1, 1))} aria-label="Next month" className={`grid h-8 w-8 place-items-center rounded-full border border-line disabled:opacity-30 ${canNext ? glowBtn : ''}`}>›</button>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">{DOW.map((d) => <span key={d}>{d}</span>)}</div>
              <div className="mt-2 grid grid-cols-7 gap-1">
                {cells.map((d, i) => {
                  if (!d) return <span key={`e${i}`} />;
                  const ok = available(d), sel = same(d, day);
                  return (
                    <button key={i} type="button" disabled={!ok} aria-pressed={sel}
                      aria-label={d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                      onClick={() => { setDay(d); setTime(null); setSent(false); }}
                      className={`aspect-square rounded-full border text-sm transition duration-200 ${sel ? 'border-neon bg-primary text-white shadow-neon-lg' : ok ? `border-transparent text-ink hover:border-neon hover:shadow-neon ${same(d, today) ? '!border-muted' : ''}` : 'cursor-not-allowed border-transparent text-muted/35'}`}>
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="sm:border-l sm:border-line sm:pl-5">
              <p className="text-xs font-medium uppercase tracking-widest text-muted">Times</p>
              {day ? (
                <>
                  <p className="mt-1 text-sm font-semibold">{shortDate}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-1">
                    {booking.times.map((t) => (
                      <button key={t} type="button" aria-pressed={time === t} onClick={() => { setTime(t); setSent(false); }}
                        className={`rounded-xl border px-3 py-2 text-sm transition duration-200 ${time === t ? 'border-neon bg-primary text-white shadow-neon-lg' : 'border-line hover:border-neon hover:shadow-neon'}`}>{t}</button>
                    ))}
                  </div>
                </>
              ) : <p className="mt-2 text-sm text-muted">Pick a day first.</p>}
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            <Field label="Your name" error={errors.name}><input className={inp} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
            <Field label="Phone number to call" error={errors.phone}><input className={inp} type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></Field>
            <Field label="Email" error={errors.email}><input className={inp} type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted" aria-live="polite">
              {sent ? 'Your email app should open with the request ready to send.' : time ? `${shortDate} at ${time}` : 'Now choose a time.'}
            </p>
            <button type="button" disabled={!time} onClick={submitCall} className={primary}>Book this call →</button>
          </div>
          <p className="mt-3 text-xs text-muted">This opens your email app with the request filled in. I'll confirm the time by reply.</p>
        </div>
      </div>
    </section>
  );
}