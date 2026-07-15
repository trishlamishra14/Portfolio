'use client';

import { useEffect } from 'react';
import type { Project } from '@/data/projects';

export default function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const d = project.details;

  return (
    <div
      className="project-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <button className="project-modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {d?.previewImage && (
          <div className="project-modal-image">
            <img src={d.previewImage} alt={`${project.title} preview`} />
          </div>
        )}

        <div className="project-modal-body">
          <div className="project-meta">{project.meta}</div>
          <h2 className="project-modal-title">{project.title}</h2>
          {d?.tagline && <p className="project-modal-tagline">{d.tagline}</p>}

          <div className="project-modal-cta-row">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-link"
              >
                Visit live site →
              </a>
            )}
            <div className="project-impact">{project.impact}</div>
          </div>

          {d?.metrics && d.metrics.length > 0 && (
            <div className="project-modal-metrics">
              {d.metrics.map((m) => (
                <div key={m.label} className="project-metric">
                  <div className="project-metric-value">{m.value}</div>
                  <div className="project-metric-label">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {d?.problem && (
            <section className="project-modal-section">
              <h3>The problem</h3>
              <p>{d.problem}</p>
            </section>
          )}

          {d?.solution && (
            <section className="project-modal-section">
              <h3>The solution</h3>
              <p>{d.solution}</p>
            </section>
          )}

          {d?.features && d.features.length > 0 && (
            <section className="project-modal-section">
              <h3>What it does</h3>
              <ul className="project-modal-list">
                {d.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}

          {d?.techStack && d.techStack.length > 0 && (
            <section className="project-modal-section">
              <h3>Tech stack</h3>
              <div className="project-modal-tags">
                {d.techStack.map((t) => (
                  <span key={t} className="project-modal-tag">
                    {t}
                  </span>
                ))}
              </div>
            </section>
          )}

          {d?.pricing && d.pricing.length > 0 && (
            <section className="project-modal-section">
              <h3>Pricing tiers</h3>
              <div className="project-modal-pricing">
                {d.pricing.map((p) => (
                  <div key={p.tier} className="project-pricing-card">
                    <div className="project-pricing-tier">{p.tier}</div>
                    <div className="project-pricing-price">{p.price}</div>
                    <div className="project-pricing-included">{p.included}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
