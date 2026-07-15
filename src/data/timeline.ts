export type TimelineItem = {
  year: string;
  title: string;
  text: string;
};

export const timeline: TimelineItem[] = [
  {
    year: '2020–2024 · FOUNDATION',
    title: 'B.Tech CSE, AI specialization — PSIT Kanpur.',
    text: 'Computer Science with an AI track. CGPA 7.7. Built the early projects (CleverCrypto — hybrid RSA + AES for secure cloud storage) that turned theoretical ML into something I actually liked shipping.',
  },
  {
    year: '2023 · GENAI CLICKED',
    title: 'The shift from "models" to "agents".',
    text: 'GPT-4 made it clear: LLMs were not just classifiers — they could read documents, call tools, and own workflows. I started building agents instead of training models.',
  },
  {
    year: 'DEC 2024 · PRODUCTION',
    title: 'Joined BeOn Technologies as Applied Engineer Intern.',
    text: 'Started as an intern in Dec 2024, converted to full-time Applied Engineer in Apr 2025. Shipped my first production GenAI: a referral-automation agent powered by GPT-4o, LangChain, and a hybrid OCR pipeline — inside a US healthcare workflow with FHIR-compatible structured outputs.',
  },
  {
    year: '2025 · DEPTH',
    title: 'RAG, multi-agent orchestration, scale.',
    text: 'Built a multi-channel patient communication engine (WhatsApp / SMS / Fax) with safety guardrails. Added semantic search over clinical documents using OpenAI embeddings + pgvector. Started measuring RAG with gold-set evals and LLM-as-judge in CI, not vibes.',
  },
  {
    year: '2026 · NOW',
    title: 'Open to AI / GenAI Engineer roles.',
    text: "1.5+ years shipping production LLM systems behind me. Looking for a team building serious GenAI products — agents, RAG, document AI — where I can own features end-to-end from prompt design to production.",
  },
];
