import AvatarStage from '../avatar/AvatarStage';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-text">
        <div className="eyebrow">
          <span className="dot" aria-hidden="true" />
          Currently · Applied AI Engineer @ BeOn Technologies · open to GenAI roles
        </div>
        <h1>
          I ship{' '}
          <span className="grad">production LLM agents</span> &{' '}
          <span className="ital">RAG systems</span>.
        </h1>
        <p className="sub">
          Hi, I&apos;m Trishla — an Applied AI Engineer with 1.5+ years
          shipping GenAI, LLM-powered agents, and document-AI pipelines in a
          US healthcare environment. Python · FastAPI · LangChain · Anthropic
          Claude · OpenAI · RAG · pgvector.
        </p>
        <div className="ctas">
          <a href="#work" className="btn-primary">
            View AI projects →
          </a>
          <a href="/Trishla_Mishra_AI_Engineer_Resume.pdf" className="btn-secondary" download>
            Download résumé
          </a>
        </div>
        <div className="trust">
          <span>1.5+ yrs production GenAI</span>
          <span className="dot-sep">◆</span>
          <span>LLM agents · RAG · OCR pipelines · FastAPI</span>
          <span className="dot-sep">◆</span>
          <span>End-to-end ownership · prompt → deploy</span>
        </div>
      </div>

      <AvatarStage />
    </section>
  );
}
