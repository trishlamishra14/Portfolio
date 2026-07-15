import Reveal from '../Reveal';
import { timeline } from '@/data/timeline';

export default function StoryTimeline() {
  return (
    <Reveal as="section" id="story" className="content">
      <div className="section-eyebrow">Story Mode</div>
      <h2 className="section-title">
        From <span className="grad">curious student</span> to shipping AI
        systems.
      </h2>
      <div className="timeline">
        {timeline.map((item) => (
          <div key={item.year} className="timeline-item">
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-title">{item.title}</div>
            <div
              className="timeline-text"
              dangerouslySetInnerHTML={{ __html: item.text }}
            />
          </div>
        ))}
      </div>
    </Reveal>
  );
}
