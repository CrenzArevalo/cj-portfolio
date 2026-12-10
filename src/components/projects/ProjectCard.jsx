import { useState } from 'react';
import Button from '../common/Button.jsx';

export default function ProjectCard({ project }) {
  const img = project.desktopPreview || project.screenshots?.[0]?.src;
  const [broken, setBroken] = useState(false);
  return (
    <article className="overflow-hidden rounded-2xl border border-neon/30 bg-surface transition duration-300 hover:scale-[1.05] hover:border-neon hover:shadow-neon-lg">
      <div data-piece className="aspect-video overflow-hidden bg-gradient-to-br from-primary/25 to-bg">
        {img && !broken && <img src={img} alt={`${project.title} preview`} loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover object-top" />}
      </div>
      <div className="p-6">
        <div data-piece>
          {project.category && <p className="text-xs font-medium uppercase tracking-widest text-neon">{project.category}</p>}
          <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
          {project.overview && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.overview}</p>}
          {project.contribution && <p className="mt-2 line-clamp-2 text-sm text-muted"><span className="font-medium text-ink">My work: </span>{project.contribution}</p>}
        </div>
        {project.technologies?.length > 0 && (
          <ul data-piece className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.slice(0, 4).map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        )}
        <div data-piece className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
          <Button href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer" className="!px-5 !py-2.5 shadow-neon">View Project ↗</Button>
          {project.liveDemoUrl && <Button href={project.liveDemoUrl} variant="ghost" className="!px-5 !py-2.5">Live Site ↗</Button>}
        </div>
      </div>
    </article>
  );
}