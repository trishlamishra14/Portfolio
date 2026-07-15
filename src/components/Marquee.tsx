const TOOLS = [
  'OpenAI GPT-4o',
  'LangChain',
  'RAG',
  'pgvector',
  'FastAPI',
  'Python',
  'Prompt Engineering',
  'Function Calling',
  'LangGraph',
  'Ragas',
  'Tesseract OCR',
  'OpenCV',
  'PostgreSQL',
  'Docker',
  'FHIR',
];

export default function Marquee() {
  const items = [...TOOLS, ...TOOLS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((tool, i) => (
          <span key={i} className="contents">
            <span>{tool}</span>
            <span className="dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
