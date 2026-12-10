import SectionHeading from '../common/SectionHeading.jsx';
import ServiceCard from './ServiceCard.jsx';
import { services } from '../../data/services.js';
export default function Services() {
  return (
    <section id="services" className="section">
      <SectionHeading title="Services">Three ways I can help your business look professional online.</SectionHeading>
      <div className="grid gap-6 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
    </section>
  );
}
