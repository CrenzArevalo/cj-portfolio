import SectionHeading from '../common/SectionHeading.jsx';
import HeroScene from '../hero/HeroScene.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,400px)_1fr]">
        {/* Interactive 3D core: move the mouse over it, click it for a pulse */}
        <div className="relative mx-auto h-[320px] w-full max-w-sm sm:h-[400px] md:max-w-none">
          <HeroScene />
        </div>
        <div>
          <SectionHeading title="Websites that work as hard as you do" />
          <div className="-mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
            <p>I'm Crenz, a web developer who builds clean, responsive websites for small businesses, cafés, restaurants, local services, and retail stores.</p>
            <p>I start with what your customers need to see and do, then build a site that is easy to use, loads quickly, and looks right on any screen.</p>
            <p>A practical, well-built website helps people find you, trust you, and reach out, without needing a large budget or a complicated setup.</p>
          </div>
        </div>
      </div>
    </section>
  );
}