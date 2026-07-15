'use client';

import { useRef } from 'react';
import type { Project } from '@/data/projects';
import ProjectThumb from './ProjectThumb';

export default function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen?: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -5;
    const ry = ((x / r.width) - 0.5) * 5;
    card.style.transform = `perspective(2000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  const hasDetails = !!project.details;

  return (
    <article
      ref={ref}
      className={`project-card ${hasDetails ? 'project-card-clickable' : ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => hasDetails && onOpen?.(project)}
      role={hasDetails ? 'button' : undefined}
      tabIndex={hasDetails ? 0 : undefined}
      onKeyDown={(e) => {
        if (hasDetails && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onOpen?.(project);
        }
      }}
    >
      <div className="project-thumb">
        <ProjectThumb variant={project.thumbVariant} />
      </div>
      <div className="project-info">
        <div className="project-meta">{project.meta}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-impact">{project.impact}</div>
        <div className="project-card-cta-row">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-live-link"
              onClick={(e) => e.stopPropagation()}
            >
              Visit live site →
            </a>
          )}
          {hasDetails && (
            <button
              type="button"
              className="project-details-link"
              onClick={(e) => {
                e.stopPropagation();
                onOpen?.(project);
              }}
            >
              View details →
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
