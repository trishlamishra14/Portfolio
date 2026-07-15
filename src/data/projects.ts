export type ProjectDetails = {
  tagline?: string;
  previewImage?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  techStack?: string[];
  pricing?: { tier: string; price: string; included: string }[];
  metrics?: { label: string; value: string }[];
};

export type Project = {
  id: string;
  meta: string;
  title: string;
  description: string;
  impact: string;
  thumbVariant: 'agent' | 'site' | 'seo' | 'dashboard' | 'linkedin';
  liveUrl?: string;
  details?: ProjectDetails;
};

// Personal projects only — BeOn/Nutek production work is client work and is
// summarized in one paragraph in the Projects section instead of cards.
export const projects: Project[] = [
  {
    id: 'groundtruth',
    meta: 'Personal · Agentic RAG · LangGraph + Cohere + pgvector',
    title: 'GroundTruth — Agentic RAG Answer Engine',
    description:
      'An agentic answer engine with hybrid retrieval (vector + full-text + RRF + cross-encoder reranking) and a self-correcting LangGraph loop that grades retrieval confidence, rewrites weak queries, and abstains instead of hallucinating. Evaluated on a 45-question gold set wired as a CI regression gate.',
    impact: '🎯 100% retrieval recall · 100% abstention accuracy · 85% faithfulness · CI eval gate',
    thumbVariant: 'seo',
    liveUrl: 'https://github.com/trishlamishra14/GroundTruth-Agentic-Answer-Engine',
    details: {
      tagline:
        'A RAG engine that knows when it does not know — measured by a CI-gated eval suite, not vibes.',
      problem:
        'Most RAG demos hallucinate confidently. Production RAG needs (a) retrieval that actually finds the right chunk, (b) a way to refuse out-of-scope questions, and (c) an evaluation harness that catches regressions before they ship.',
      solution:
        'Hybrid retrieval (pgvector similarity + Postgres full-text, fused with Reciprocal Rank Fusion, reranked by a cross-encoder) wrapped in a LangGraph agent loop: grade top rerank score → rewrite weak queries and retry → abstain below a data-calibrated threshold. A 45-question gold set (in-scope + adversarial out-of-scope) runs in GitHub Actions and fails the build on any metric regression.',
      features: [
        'Hybrid search: vector + full-text + RRF fusion',
        'Cross-encoder reranking (Cohere rerank-v3.5)',
        'Self-correcting agent: grade → rewrite → retry → abstain',
        'Abstention threshold calibrated on eval data',
        'LLM-as-judge faithfulness scoring + CI regression gate',
        '/metrics endpoint: p50/p95 latency, cost, abstention rate',
        'Dockerized · Render + Neon deploy config · animated web UI',
      ],
      techStack: [
        'Python · FastAPI',
        'LangGraph',
        'Cohere (embed · rerank · command-r)',
        'PostgreSQL + pgvector',
        'Docker',
        'GitHub Actions CI',
      ],
      metrics: [
        { label: 'Retrieval recall', value: '100% (45-q gold set)' },
        { label: 'Abstention accuracy', value: '100%' },
        { label: 'Faithfulness (LLM-judge)', value: '85%' },
        { label: 'Cost per query', value: '~$0.0001' },
      ],
    },
  },
  {
    id: 'toolhub-mcp',
    meta: 'Personal · MCP Server + Agent · FastMCP + Pydantic',
    title: 'Toolhub-MCP — MCP Tool Server with Built-in Agent',
    description:
      'A Model Context Protocol server exposing 7 typed tools — sandboxed file ops, parameterized SQL, web fetch, PDF/DOCX parsing — over stdio and API-key-gated HTTP, plus a plan → act → observe agent with pluggable LLM/scripted controllers for deterministic testing.',
    impact: '🔧 7 typed tools · Claude Desktop integration · security-tested · CI eval gate',
    thumbVariant: 'site',
    liveUrl: 'https://github.com/trishlamishra14/Toolhub-mcp',
    details: {
      tagline:
        'One tool registry, two front doors: an MCP server for Claude and an agent loop for automation.',
      problem:
        'LLM tool use fails in two boring ways: tools that are insecure by default (path traversal, SQL injection), and agents you cannot test deterministically because every run needs a live model.',
      solution:
        'A shared, typed tool registry served two ways — via MCP (stdio for Claude Desktop, API-key-gated HTTP for everything else) and via a built-in plan → act → observe agent. The agent takes a pluggable controller: an LLM in production, a scripted controller in tests, so the whole loop runs offline and deterministically in CI.',
      features: [
        '7 typed tools: file ops, SQL, web fetch, PDF/DOCX parsing',
        'Sandboxed file access + parameterized SQL by design',
        'Path-traversal and SQL-injection test suites (8 pytest modules)',
        'Plan → act → observe agent with pluggable controllers',
        'Eval harness: task success + tool-selection accuracy',
        'CI that fails on metric regressions',
        'Per-tool p95 latency + error-rate observability',
      ],
      techStack: [
        'Python · FastMCP',
        'Pydantic',
        'httpx',
        'SQLite',
        'Docker',
        'GitHub Actions CI',
      ],
      metrics: [
        { label: 'Typed tools', value: '7' },
        { label: 'Security test suites', value: 'Path traversal + SQLi' },
        { label: 'Agent testing', value: 'Deterministic · offline' },
        { label: 'Claude Desktop', value: 'Integrated via stdio' },
      ],
    },
  },
  {
    id: 'linkedin-automator',
    meta: 'AI Agent · Anthropic Claude + Playwright · Self-hosted',
    title: 'LinkedIn Automator',
    description:
      'A multi-agent content system that drafts, reviews, schedules, and publishes LinkedIn posts in your brand voice. Anthropic Claude handles the writing using a folder of brand + voice + strategy SOPs; Playwright drives a real browser to publish; FastAPI + APScheduler + SQLite hold it together.',
    impact: '✍️ 7 posts/week in 12 mins · sub-2-min idea-to-publish · open source',
    thumbVariant: 'linkedin',
    liveUrl: 'https://linkedin-automator-t9n3.vercel.app',
    details: {
      tagline:
        'AI agent + browser automation that ships LinkedIn posts in your voice — on your schedule.',
      problem:
        "Founders know they should post on LinkedIn but the cost is starting, not writing. LinkedIn's official API is gated behind slow approval, and off-the-shelf schedulers (Buffer, Typefully) can post but cannot write.",
      solution:
        'A four-layer self-hosted system. (1) Content agent — a single Claude call that reads brand/voice/strategy markdown SOPs and returns strict-JSON posts. (2) Browser worker — async Playwright with persistent storage state. (3) Scheduler — APScheduler in-process with three safety modes (dry_run, manual_review, auto). (4) Dashboard — vanilla-JS UI.',
      features: [
        'Idea generator — 5 fresh hooks with audience + format hints',
        'Strict-JSON post writer with voice rules',
        'Three posting modes for safe demos',
        'Persistent LinkedIn session via Playwright storage state',
        'Auto-screenshot every published post',
        'SQLite history of every draft, schedule, success, and failure',
      ],
      techStack: [
        'Anthropic Claude (Sonnet 4.5)',
        'Playwright (async Chromium)',
        'FastAPI + Uvicorn',
        'APScheduler',
        'SQLite + SQLModel',
        'Pydantic',
      ],
      metrics: [
        { label: 'Build time', value: '1 weekend' },
        { label: 'Lines of code', value: '~720 (excl. UI)' },
        { label: 'Cost per post', value: '< $0.01' },
        { label: 'Repo', value: 'Open source · MIT' },
      ],
    },
  },
  {
    id: 'briefforge',
    meta: 'AI SaaS · Next.js + Python LLM Pipeline',
    title: 'BriefForge',
    description:
      'A live AI SaaS — generates research-grade SEO content briefs in 90 seconds. Pulls live SERP data, scrapes the top 10 competitors, runs a 3-stage LLM pipeline (SERP analysis → brief synthesis → quality validation), and exports straight to Google Docs.',
    impact: '⚡ Live on Vercel · ~90s pipeline latency · 3-stage LLM eval loop',
    thumbVariant: 'seo',
    liveUrl: 'https://brief-forge.vercel.app',
    details: {
      tagline: 'Multi-stage LLM pipeline shipped as a paying SaaS.',
      previewImage: '/briefforge-preview.svg',
      problem:
        'Content managers spend ~90 minutes per brief on SERP research, competitor scraping, heading counts, semantic keyword hunts, and outline drafting. At 60 briefs/month that is 90 hours of senior time eaten by busywork — and a clean test bed for a multi-stage LLM pipeline.',
      solution:
        'A 3-stage LLM pipeline: (1) live SERP fetch + top-10 scraping with Jina AI, (2) brief synthesis using GPT, (3) automated quality validation that retries if thresholds are not met. Output lands as a fully formatted Google Doc.',
      features: [
        'Live SERP results for any keyword + country',
        'Top 10 competitor pages fully scraped',
        'Heading frequency + semantic keyword gap analysis',
        'PAA extraction + meta + title + outline generation',
        'Niche-specific signals (E-E-A-T, feature tables)',
        'Quality validation pass with auto-retry',
        'One-click Google Docs export',
      ],
      techStack: [
        'Next.js 14 (App Router)',
        'Python LLM pipeline',
        'Jina AI (web scraping)',
        'OpenAI / GPT',
        'Google Docs API',
        'Vercel',
      ],
      metrics: [
        { label: 'Pipeline latency', value: '~90 seconds' },
        { label: 'Pipeline stages', value: '3 + auto-retry on eval fail' },
        { label: 'Time saved per brief', value: '~89 minutes' },
        { label: 'Status', value: 'Live · paying users' },
      ],
    },
  },
];
