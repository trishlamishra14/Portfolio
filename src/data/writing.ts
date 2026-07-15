export type WritingPost = {
  num: string;
  title: string;
  description: string;
  tag: 'note' | 'deep-dive' | 'talk';
  iconClass: 'offer-icon-1' | 'offer-icon-2' | 'offer-icon-3';
  iconSvg: string; // path d
  href?: string; // future external link
};

// Placeholder writing — wire to real posts (Notion / Substack / blog) when ready.
// The shape mirrors the existing `offer` card so the section reuses the same
// styles without any CSS changes.
export const writing: WritingPost[] = [
  {
    num: '01',
    title: 'How we cut clinical data entry by ~70% with a LangChain agent',
    description:
      'A teardown of the production referral-automation agent: hybrid OCR + GPT-4o, FHIR-compatible structured outputs, confidence scoring, and the human-in-the-loop layer that makes operations trust it.',
    tag: 'deep-dive',
    iconClass: 'offer-icon-1',
    iconSvg:
      'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  },
  {
    num: '02',
    title: 'RAG that knows when it does not know: hybrid retrieval + abstention',
    description:
      'Notes from GroundTruth on building a RAG stack that does not hallucinate confidently. Why hybrid search + reranking matters, how to calibrate an abstention threshold on eval data, and why your eval suite belongs in CI.',
    tag: 'note',
    iconClass: 'offer-icon-2',
    iconSvg:
      'M3 9h18M9 21V9',
  },
  {
    num: '03',
    title: 'Prompt-engineering for HIPAA-aware patient comms at scale',
    description:
      'Lessons from shipping LLM-personalized outreach across WhatsApp / SMS / Fax: tone control, guardrails, audit logging every prompt + completion, and where templated structure beats free-form generation.',
    tag: 'deep-dive',
    iconClass: 'offer-icon-3',
    iconSvg:
      'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  },
];
