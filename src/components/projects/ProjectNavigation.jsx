import { Link } from 'react-router-dom';
import { projects } from '../../data/projects.js';
export default function ProjectNavigation({ slug }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const cls = 'card block p-5';
  const many = projects.length > 1 && i >= 0;
  const prev = many && projects[(i - 1 + projects.length) % projects.length];
  const next = many && projects[(i + 1) % projects.length];
  return (
    <nav aria-label="Project navigation" className="grid gap-4 sm:grid-cols-3">
      <Link to="/#projects" className={cls}><span className="text-sm text-muted">Back to</span><span className="block font-display text-lg">All projects</span></Link>
      {many && <>
        <Link to={`/projects/${prev.slug}`} className={cls}><span className="text-sm text-muted">Previous Project</span><span className="block font-display text-lg">{prev.title}</span></Link>
        <Link to={`/projects/${next.slug}`} className={`${cls} sm:text-right`}><span className="text-sm text-muted">Next Project</span><span className="block font-display text-lg">{next.title}</span></Link>
      </>}
    </nav>
  );
}
