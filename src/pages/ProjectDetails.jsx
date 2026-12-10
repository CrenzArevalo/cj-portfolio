import { Link, useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import Button from '../components/common/Button.jsx';
import ProjectGallery, { DeviceMockups, Frame } from '../components/projects/ProjectGallery.jsx';
import ProjectNavigation from '../components/projects/ProjectNavigation.jsx';
import NotFound from './NotFound.jsx';

const has = (a) => Array.isArray(a) && a.length > 0;
const Section = ({ n, title, children }) => (
  <section className="grid gap-6 border-t border-line py-12 md:grid-cols-[1fr_2fr] md:gap-12">
    <div>
      <p className="text-sm font-medium text-neon">{String(n).padStart(2, '0')}</p>
      <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
    </div>
    <div>{children}</div>
  </section>
);
const Para = ({ children }) => <p className="max-w-2xl leading-relaxed text-muted">{children}</p>;

export default function ProjectDetails() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) return <NotFound />;

  const hero = p.desktopPreview || p.screenshots?.[0]?.src;
  const blocks = [
    ['The project', (p.overview || has(p.technologies)) && (
      <>
        {p.overview && <Para>{p.overview}</Para>}
        {has(p.technologies) && <ul className="mt-5 flex flex-wrap gap-2">{p.technologies.map((t) => <li key={t} className="tag">{t}</li>)}</ul>}
      </>
    )],
    ['Objective and purpose', p.objective && <Para>{p.objective}</Para>],
    ['My contribution', p.contribution && <Para>{p.contribution}</Para>],
    ['Key features', has(p.features) && <ul className="grid gap-3 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="card p-4 text-sm">{f}</li>)}</ul>],
    ['Challenges and solutions', has(p.challenges) && (
      <div className="grid gap-4">{p.challenges.map((c) => (
        <div key={c.challenge} className="card p-5"><p className="font-medium">{c.challenge}</p><p className="mt-2 text-sm text-muted">{c.solution}</p></div>
      ))}</div>
    )],
    ['Screenshots', has(p.screenshots) && <ProjectGallery screenshots={p.screenshots} title={p.title} />],
    ['On desktop and mobile', (p.desktopPreview || p.mobilePreview) && <DeviceMockups desktop={p.desktopPreview} mobile={p.mobilePreview} title={p.title} />],
  ].filter(([, content]) => content);

  return (
    <article className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      <Link to="/#projects" className="text-sm text-muted transition hover:text-neon">← All projects</Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {p.liveDemoUrl && <span className="rounded-md border border-neon/60 px-2 py-1 text-xs font-semibold tracking-widest text-neon">LIVE SITE</span>}
        {p.category && <span className="text-xs font-medium uppercase tracking-widest text-muted">{p.category}</span>}
      </div>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">{p.title}</h1>

      <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        {p.overview && <p className="max-w-2xl text-lg leading-relaxed text-muted">{p.overview}</p>}
        {(p.liveDemoUrl || p.githubUrl) && (
          <div className="flex flex-wrap gap-3">
            {p.liveDemoUrl && <Button href={p.liveDemoUrl} className="shadow-neon">Visit live site ↗</Button>}
            {p.githubUrl && <Button href={p.githubUrl} variant="ghost">GitHub Repository ↗</Button>}
          </div>
        )}
      </div>

      {has(p.technologies) && (
        <div className="mt-10 border-y border-line py-5">
          <p className="text-sm text-muted">Stack</p>
          <p className="mt-1 text-lg font-semibold">{p.technologies.join(' · ')}</p>
        </div>
      )}

      {hero && (
        <div className="mt-10 rounded-3xl border border-line bg-gradient-to-b from-primary/25 to-surface p-5 sm:p-12">
          <Frame device="desktop"><img src={hero} alt={`${p.title} preview`} className="w-full" /></Frame>
        </div>
      )}

      <div className="mt-12">
        {blocks.map(([title, content], i) => <Section key={title} n={i + 1} title={title}>{content}</Section>)}
      </div>

      <div className="mt-6 flex justify-center">
      <Link to="/#contact" className="card block w-full max-w-md px-8 py-5 text-center hover:!border-neon hover:!shadow-neon">
          <span className="text-xs font-semibold uppercase tracking-widest text-neon">Need something like this?</span>
          <span className="mt-1 block font-display text-2xl font-bold">Let's build yours →</span>
        </Link>
    </div>
    </article>
  );
}