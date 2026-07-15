'use client';

import { useState } from 'react';
import Reveal from '../Reveal';
import ProjectCard from '../ui/ProjectCard';
import ProjectDetailModal from '../ui/ProjectDetailModal';
import { projects, type Project } from '@/data/projects';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <Reveal as="section" id="work" className="content">
      <div className="section-eyebrow">Personal AI projects · built &amp; measured</div>
      <h2 className="section-title">
        GenAI systems, <span className="grad">shipped &amp; measured.</span>
      </h2>
      <p
        style={{
          color: 'var(--muted)',
          maxWidth: 720,
          margin: '-40px 0 24px',
          lineHeight: 1.65,
          fontSize: 15,
        }}
      >
        <strong style={{ color: 'var(--fg, #fff)' }}>Day job:</strong> at BeOn
        Technologies (client: Nutek Healthcare, US) I build production GenAI
        for US healthcare end-to-end. I architected FastAPI-served LangChain
        agents that automate referral intake, document classification, and
        patient outreach with GPT-4o; built an OCR + LLM pipeline (Tesseract +
        OpenCV + GPT-4o) that extracts structured fields from clinical PDFs,
        faxes, and referral packets — cutting manual data entry by ~70%;
        engineered a multi-channel patient-communication engine (WhatsApp /
        SMS / Fax via Twilio and Sinch) delivering LLM-personalized,
        HIPAA-aware outreach; and own FHIR-integrated microservices routing
        referrals with &gt;95% accuracy, from schema design to production
        deployment with observability and idempotent retries. That work is
        client-owned, so it stays off the cards below.
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          margin: '0 0 40px',
        }}
      >
        <div>
          <div className="section-eyebrow" style={{ marginBottom: 8 }}>
            Personal Projects
          </div>
          <p
            style={{
              color: 'var(--muted)',
              maxWidth: 640,
              lineHeight: 1.65,
              fontSize: 15,
              margin: 0,
            }}
          >
            Built, evaluated, and shipped end-to-end. Each card opens to the
            problem, the architecture, the stack, and the metrics that matter.
          </p>
        </div>
        <a
          href="https://github.com/trishlamishra14"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          View GitHub →
        </a>
      </div>
      <div className="projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={setActiveProject} />
        ))}
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </Reveal>
  );
}
