import { useEffect, useState } from 'react';
import { Link, useLocation, useMatch } from 'react-router-dom';
import { projects } from '../../data/projects.js';
import useTheme from '../../hooks/useTheme.js';

const links = [['about','About'],['projects','Projects'],['contact','Contact']];

const Sun = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const match = useMatch('/projects/:slug');
  const { theme, toggle } = useTheme();
  const isLight = theme === 'light';
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!isHome) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [isHome]);

  const idx = match ? projects.findIndex((p) => p.slug === match.params.slug) : -1;
  const prev = idx >= 0 && projects.length > 1 ? projects[(idx - 1 + projects.length) % projects.length] : null;
  const next = idx >= 0 && projects.length > 1 ? projects[(idx + 1) % projects.length] : null;
  const item = 'rounded-full px-4 py-2 text-sm text-muted transition hover:text-ink';

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav aria-label="Main" className="glass relative flex w-full max-w-fit items-center gap-1 rounded-full bg-bg/70 p-1.5 shadow-lg">
        <Link to="/#home" className="rounded-full px-4 py-2 font-display font-semibold" aria-label="CJ — home">CJ</Link>
        <ul className="hidden items-center md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <Link to={`/#${id}`} aria-current={isHome && active === id ? 'true' : undefined}
                className={`${item} ${isHome && active === id ? 'nav-active !text-ink' : 'nav-link'}`}>{label}</Link>
            </li>
          ))}
        </ul>
        {prev && next && (
          <div className="ml-1 hidden items-center gap-1 border-l border-line pl-2 sm:flex">
            <Link to={`/projects/${prev.slug}`} className={item} aria-label={`Previous project: ${prev.title}`}>Previous</Link>
            <Link to={`/projects/${next.slug}`} className={item} aria-label={`Next project: ${next.title}`}>Next</Link>
          </div>
        )}
        <button type="button" onClick={toggle}
          aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'} title={isLight ? 'Dark mode' : 'Light mode'}
          className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition duration-300 hover:border-neon hover:shadow-neon">
          {isLight ? <Moon /> : <Sun />}
        </button>
        <button type="button" className="rounded-full px-4 py-2 text-sm md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        {open && (
          <ul id="mobile-menu" className="glass absolute left-0 right-0 top-full mt-2 rounded-3xl bg-bg/95 p-2 md:hidden">
            {links.map(([id, label]) => <li key={id}><Link to={`/#${id}`} className="block rounded-2xl px-4 py-3 hover:bg-line/60">{label}</Link></li>)}
            {prev && next && <>
              <li><Link to={`/projects/${prev.slug}`} className="block rounded-2xl px-4 py-3 hover:bg-line/60">Previous Project</Link></li>
              <li><Link to={`/projects/${next.slug}`} className="block rounded-2xl px-4 py-3 hover:bg-line/60">Next Project</Link></li>
            </>}
          </ul>
        )}
      </nav>
    </header>
  );
}