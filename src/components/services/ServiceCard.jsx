import Button from '../common/Button.jsx';

function Visual({ type }) {
  const face = 'absolute rounded-xl border transition-all duration-500';
  return (
    <div className="scene3d grid h-44 place-items-center overflow-hidden rounded-xl bg-gradient-to-b from-primary/10 to-transparent" aria-hidden="true">
      <div className="tilt relative h-24 w-32">
        {type === 'layers' && [0, 1, 2].map((i) => (
          <div key={i} className={`${face} inset-0 border-accent/50`} style={{ transform: `translateZ(${i * 22}px)`, background: `rgba(37,99,235,${0.18 + i * 0.16})` }} />
        ))}
        {type === 'split' && <>
          <div className={`${face} left-0 top-0 h-full w-[48%] border-line bg-line/60 group-hover:-translate-x-2`} />
          <div className={`${face} right-0 top-0 h-full w-[48%] border-accent/60 bg-accent/25 group-hover:translate-x-2`} style={{ transform: 'translateZ(24px)' }} />
        </>}
        {type === 'code' && <>
          <div className={`${face} inset-0 border-primary/60 bg-surface`} />
          <div className={`${face} inset-0 grid place-items-center border-accent/60 bg-primary/20 font-display text-3xl text-accent`} style={{ transform: 'translateZ(26px)' }}>&lt;/&gt;</div>
        </>}
      </div>
    </div>
  );
}

export default function ServiceCard({ service }) {
  return (
    <article className="card group flex flex-col p-6">
      <Visual type={service.visual} />
      <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {service.deliverables.map((d) => <li key={d} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{d}</li>)}
      </ul>
        <div className="mt-auto flex flex-col items-center pt-6 text-center">
        <p className="text-sm text-muted">Custom quotation based on your project.</p>
        <Button to="/#contact" variant="ghost" className="mt-5" aria-label={`Discuss a ${service.title.toLowerCase()} project`}>Discuss this project</Button>
      </div>
    </article>
  );
}
