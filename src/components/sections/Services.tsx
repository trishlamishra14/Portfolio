import Reveal from '../Reveal';
import ServiceCard from '../ui/ServiceCard';
import { services } from '@/data/services';

// Skills Matrix for the AI/GenAI Engineer portfolio.
// (Section component kept named `Services` so #services anchors and nav still
// resolve — the visible label is "Skills".)
export default function Services() {
  return (
    <Reveal as="section" id="stack" className="content">
      <div className="section-eyebrow">Skills matrix</div>
      <h2 className="section-title">
        Three domains where I&apos;ve shipped{' '}
        <span className="grad">to production.</span>
      </h2>
      <div className="services-grid">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </Reveal>
  );
}
