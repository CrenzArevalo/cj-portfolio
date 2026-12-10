import Button from '../common/Button.jsx';

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Crenz Arevalo</h1>
        <p className="mt-3 font-display text-xl text-accent">Web Developer & Software Builder</p>
        <p className="mt-2 text-lg font-medium">Building modern websites for small businesses.</p>
        <p className="mt-6 max-w-lg leading-relaxed text-muted">
          I build modern, responsive websites that help small businesses establish their online presence and connect with their customers. From business landing pages to complete company websites, I turn ideas into professional digital experiences with thoughtful design and practical functionality.
        </p>
        <Button to="/#contact" className="mt-8">Discuss Your Project</Button>
      </div>

      {/* Profile photo */}
      <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
        <div aria-hidden="true" className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-primary/25 blur-3xl" />
        <img
          src="/images/profile.jpg"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/profile-placeholder.svg'; }}
          alt="Portrait of Crenz Arevalo"
          width="400" height="480"
          className="relative aspect-[5/6] w-full rounded-3xl border border-line object-cover [mask-image:linear-gradient(to_bottom,#000_75%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_75%,transparent)]"
        />
      </div>
    </section>
  );
}