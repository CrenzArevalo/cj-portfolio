import SectionHeading from '../common/SectionHeading.jsx';
import TechCard from './TechCard.jsx';
import { categories, technologies } from '../../data/technologies.js';

export default function TechStack() {
  const groups = categories.map((c) => [c, technologies.filter((t) => t.category === c)]).filter(([, l]) => l.length);
  return (
    <section id="tech-stack" className="section">
      <SectionHeading title="Tech Stack">The tools I use to build websites, from the interface to the data behind it.</SectionHeading>
      <div className="border-b border-line">
        {groups.map(([cat, list]) => (
          <div key={cat} className="grid gap-6 border-t border-line py-9 md:grid-cols-[240px_1fr] md:gap-10">
            <div>
              <h3 className="text-xl font-semibold">{cat}</h3>
              <div aria-hidden="true" className="mt-2 h-0.5 w-8 rounded bg-neon shadow-neon" />
              <p className="mt-2 text-sm text-muted">{list.length} {list.length === 1 ? 'tool' : 'tools'}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-3">
              {list.map((t, i) => <TechCard key={t.name} tech={t} index={i} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}