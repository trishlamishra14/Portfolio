// NOTE: For the AI/GenAI Engineer portfolio, this file is repurposed as the
// Skills Matrix. The Service type/card is reused — `className` becomes the
// domain label, `tech` becomes the skill list, and `cta` becomes a
// depth/proof tag (e.g. "Production · 1.5 yrs").

export type Service = {
  id: string;
  className: string;
  title: string;
  description: string;
  tech: string[];
  cta: string;
  iconPath: string; // SVG path-d for the icon
};

export const services: Service[] = [
  {
    id: 'llms',
    className: 'domain: LLMS_&_GENAI',
    title: 'LLMs & Agentic Systems',
    description:
      'Production GPT-4o / GPT-4 systems with prompt engineering, function calling, structured outputs, and multi-agent orchestration. LangChain pipelines that actually ship — not notebook demos.',
    tech: [
      'OpenAI GPT-4o',
      'LangChain',
      'Prompt Engineering',
      'Function Calling',
      'Structured Outputs',
      'Agentic AI',
      'LangGraph',
    ],
    cta: 'Production · 1.5 yrs shipping →',
    iconPath:
      'M12 2v4M12 18v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8',
  },
  {
    id: 'rag',
    className: 'domain: RAG_&_DOCUMENT_AI',
    title: 'RAG & Document AI',
    description:
      'Retrieval-augmented systems with citation-grounded answers, pgvector semantic search, and hybrid OCR + LLM pipelines turning noisy scanned PDFs into FHIR-compatible structured data.',
    tech: [
      'RAG',
      'OpenAI Embeddings',
      'pgvector',
      'Semantic Search',
      'Tesseract OCR',
      'OpenCV',
      'Ragas (eval)',
    ],
    cta: '~70% manual data entry removed →',
    iconPath:
      'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  },
  {
    id: 'backend',
    className: 'domain: BACKEND_&_INFRA',
    title: 'FastAPI & ML Serving',
    description:
      'Async FastAPI microservices for LLM workloads — idempotent retries, observability, FHIR-secured healthcare data, multi-channel orchestration (WhatsApp / SMS / Fax) via Twilio + Sinch.',
    tech: [
      'Python 3 · Async',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Twilio · Sinch',
      'FHIR',
      'AWS · Azure (AI-900)',
    ],
    cta: '>95% routing accuracy in prod →',
    iconPath: 'M3 9h18M9 21V9',
  },
];
