import { useState } from 'react';

export default function TechCard({ tech, index }) {
  const [broken, setBroken] = useState(false);
  return (
    <li className="flex cursor-default items-center gap-2.5 rounded-full border border-line bg-surface/70 py-2 pl-2.5 pr-4 text-sm font-medium text-ink transition duration-300 hover:-translate-y-1 hover:border-neon hover:shadow-neon-lg">
      <span className="float grid h-6 w-6 shrink-0 place-items-center" style={{ animationDelay: `${(index % 6) * 0.4}s` }} aria-hidden="true">
        {tech.logo && !broken ? (
          <img src={tech.logo} alt="" width="20" height="20" loading="lazy" onError={() => setBroken(true)} className="h-5 w-5 object-contain" />
        ) : (
          <span className="grid h-6 w-6 place-items-center rounded-md bg-primary/20 text-[10px] font-semibold text-neon">{tech.name.slice(0, 2)}</span>
        )}
      </span>
      {tech.name}
      {tech.status === 'learning' && <span className="rounded-full border border-neon/60 px-2 py-0.5 text-xs text-neon">Learning</span>}
    </li>
  );
}