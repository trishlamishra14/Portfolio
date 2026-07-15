import Reveal from '../Reveal';

const ORBIT_1 = [
  { label: 'PY', style: { top: '0', left: '50%' } },
  { label: 'FA', style: { top: '50%', left: '100%' } },
  { label: 'LC', style: { top: '100%', left: '50%' } },
  { label: 'N.JS', style: { top: '50%', left: '0' } },
];

const ORBIT_2 = [
  { label: 'TS', style: { top: '15%', left: '15%' } },
  { label: 'NG', style: { top: '15%', left: '85%' } },
  { label: 'PG', style: { top: '85%', left: '15%' } },
  { label: 'TW', style: { top: '85%', left: '85%' } },
];

const ORBIT_3 = [
  { label: '▲', style: { top: '0', left: '50%' } },
  { label: 'DK', style: { top: '50%', left: '100%' } },
  { label: 'AI', style: { top: '100%', left: '50%' } },
  { label: 'PC', style: { top: '50%', left: '0' } },
];

export default function SkillsOrbit() {
  return (
    <Reveal as="section" id="skills" className="content">
      <div className="section-eyebrow">The Stack</div>
      <h2 className="section-title">
        Tech I <span className="grad">orbit around</span> daily.
      </h2>
      <div className="orbit-stage">
        <div className="orbit-core">TM</div>
        <div className="orbit-ring orbit-1">
          {ORBIT_1.map((i) => (
            <div key={i.label} className="orbit-icon" style={i.style as React.CSSProperties}>
              {i.label}
            </div>
          ))}
        </div>
        <div className="orbit-ring orbit-2">
          {ORBIT_2.map((i) => (
            <div key={i.label} className="orbit-icon" style={i.style as React.CSSProperties}>
              {i.label}
            </div>
          ))}
        </div>
        <div className="orbit-ring orbit-3">
          {ORBIT_3.map((i) => (
            <div key={i.label} className="orbit-icon" style={i.style as React.CSSProperties}>
              {i.label}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
