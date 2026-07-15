'use client';

import { useRef } from 'react';
import type { Service } from '@/data/services';

export default function ServiceCard({ service }: { service: Service }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -10;
    const ry = ((x / r.width) - 0.5) * 10;
    card.style.transform = `perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    card.style.setProperty('--mx', `${(x / r.width) * 100}%`);
    card.style.setProperty('--my', `${(y / r.height) * 100}%`);
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <article
      ref={ref}
      className="service-card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="service-class">{service.className}</div>
      <div className="service-icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d={service.iconPath} />
        </svg>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <div className="service-tech">
        {service.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="service-cta">{service.cta}</div>
    </article>
  );
}
