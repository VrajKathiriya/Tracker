export type RoadmapChangeType = 'keep' | 'keep_upgrade' | 'upgrade' | 'new';

export interface LearnhubModuleLink {
  label: string;
  url: string;
  tag?: 'Core' | 'Deep Dive' | 'Interview' | 'Refresher' | 'Security' | 'Optional';
}

export interface CompanionExternalLink {
  title: string;
  provider: string;
  url: string;
  note: string;
}

export interface LearnhubRoadmapStep {
  id: string;
  stepNumber: number;
  phaseNumber: 1 | 2 | 3;
  phaseLabel: string;
  timing: string;
  changeType: RoadmapChangeType;
  changeLabel: string;
  vsOldRoadmap: string;
  orderAdvice: string;
  prerequisite: string;
  nextStep: string;
  title: string;
  primaryCourseName: string;
  primaryUrl: string;
  lessonScope: string;
  lessonCount: number;
  description: string;
  whyItMatters: string;
  moduleLinks: LearnhubModuleLink[];
  companionExternal?: CompanionExternalLink;
  tags: string[];
}

export interface LearnhubSkipItem {
  title: string;
  url: string;
  size: string;
  verdict: 'Skip' | 'Defer' | 'Cherry-Pick Only' | 'Already Done';
  reason: string;
}

export const LEARNHUB_AI_TRACK_URL = 'https://learnhub-devcourses.vercel.app/tracks/ai-engineer';

export const DEFAULT_COMPLETED_STEP_IDS = ['lh-step-01', 'lh-step-02'];

export const LEARNHUB_AI_ROADMAP_META = {
  title: 'AlgorithmXlr8 (Learnhub) SDE-First AI Roadmap',
  subtitle: 'Production Resume Projects Without Over-Deepening — 428 Targeted Lessons (~15% of 2,807)',
  targetHours: 297,
  trackStats: '428 of 2,807 lessons (~15%) across 10 focused steps',
  sourceNote:
    'Separate roadmap alongside your untouched original 10-step plan. Built for SDE-first candidates shipping 2 strong AI resume projects — not full-time ML/AI Engineer roles.',
  milestones: [
    {
      monthRange: 'Months 1–3 (Phase 1)',
      target: 'FastAPI Advanced, APIs & Project 1 (Production RAG)',
      hoursPerWeek: '9 hrs/week',
      goals: [
        'Skip repeating FastAPI basic CRUD (User Guide already done) — finish only the AI-relevant Advanced Docs + 37 Learnhub production lessons',
        'Close the Prompting/APIs gap: context engineering, structured outputs, system prompts, and native function calling (59 lessons)',
        'Build Project 1 (Document Q&A RAG) with hybrid search, reranking, semantic caching, and Recall@K / MRR / Hit Rate metrics (80 lessons)',
      ],
    },
    {
      monthRange: 'Months 4–6 (Phase 2)',
      target: 'Practical Agents, Project 2 (CRM Agent) & 1 MCP Server',
      hoursPerWeek: '9 hrs/week',
      goals: [
        'Learn workflows vs agents from Anthropic + 31 concise pattern lessons (skip multi-agent swarms)',
        'Build Project 2 (Tool-Using CRM Agent) with LangGraph: state, routing, checkpointing, HITL interrupt(), and FastAPI streaming (78 lessons)',
        'Expose Project 2’s read-only CRM queries as 1 working FastMCP server so your resume stands out (44 lessons)',
      ],
    },
    {
      monthRange: 'Months 7–8 (Phase 3)',
      target: 'Evals, Core Latency, Security & Project-Scale Design',
      hoursPerWeek: '4 hrs/week',
      goals: [
        'Pair Hamel Husain + Langfuse with 11 LLMOps lessons (KV cache, PagedAttention, TTFT/TPOT) and focused RAG/agent evals (47 lessons total)',
        'Harden Projects 1 & 2 using 16 essential security lessons (OWASP LLM/Agentic, prompt injection, SQLi/SSRF, DLP)',
        'Drill only the 3 AI System Design modules matching your projects: RAG scale, caching/rate limits/idempotency, and latency/cost (36 lessons)',
      ],
    },
    {
      monthRange: 'Months 9–10 (Phase 4)',
      target: '20-Min Walkthroughs & SDE Interview Loops',
      hoursPerWeek: '3 hrs/week',
      goals: [
        'Rehearse 20-minute spoken walkthroughs of Projects 1 & 2: architecture, trade-offs, failure cases, and measured numbers',
        'Keep primary focus on DSA, HLD, LLD, and Core CS — AI is your differentiator, not your entire interview loop',
        'Defer deep ML, Fine-Tuning, PyTorch, Graph RAG, and full AI infra courses until after your offer (or only if interviewing at an AI startup)',
      ],
    },
  ],
};

export const LEARNHUB_AI_ROADMAP_STEPS: LearnhubRoadmapStep[] = [
  {
    id: 'lh-step-01',
    stepNumber: 1,
    phaseNumber: 1,
    phaseLabel: 'Phase 1: FastAPI Advanced, APIs & Project 1 (Months 1–3)',
    timing: 'Day 1 • 1 Hour',
    changeType: 'keep',
    changeLabel: 'Keep as-is',
    vsOldRoadmap: 'Old Step 01 (Karpathy 1-hr intro) stays as-is. No need to repeat LLM theory courses on Learnhub.',
    orderAdvice: 'Watch Karpathy once for mental models (already done). Use the Learnhub link only as a quick written refresher before interviews.',
    prerequisite: 'None.',
    nextStep: 'Step 02: Transformers & embedding intuition.',
    title: 'LLM Mental Model (Pretraining, Tokenization & RLHF)',
    primaryCourseName: 'Deep Learning Fundamentals · LLMs',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/large-language-models-llms/tokenization',
    lessonScope: 'Done externally • Optional 15-lesson lookup',
    lessonCount: 0,
    description: 'High-level mental model of how LLMs tokenize text, predict next tokens, get instruction-tuned with SFT/RLHF, and why hallucinations happen.',
    whyItMatters: 'Lets you discuss LLM behavior accurately during project walkthroughs without buzzwords — no need to go deeper for SDE roles.',
    moduleLinks: [
      {
        label: 'LLMs Lookup (15)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/large-language-models-llms/tokenization',
        tag: 'Refresher',
      },
    ],
    companionExternal: {
      title: 'Intro to Large Language Models (1 Hour)',
      provider: 'Andrej Karpathy (YouTube)',
      url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
      note: 'Already completed — keep as your mental anchor.',
    },
    tags: ['LLMs', 'Tokenization', 'Refresher Only'],
  },
  {
    id: 'lh-step-02',
    stepNumber: 2,
    phaseNumber: 1,
    phaseLabel: 'Phase 1: FastAPI Advanced, APIs & Project 1 (Months 1–3)',
    timing: 'Week 1 • Days 2–4',
    changeType: 'keep',
    changeLabel: 'Keep as-is',
    vsOldRoadmap: 'Old Step 02 (3Blue1Brown Transformers) stays intact — best visual intuition anywhere.',
    orderAdvice: 'Keep your 3Blue1Brown intuition; skip CNNs/RNNs/math proofs. Only glance at Learnhub if you want written revision notes.',
    prerequisite: 'Step 01.',
    nextStep: 'Step 03: FastAPI Advanced Docs + Learnhub production modules.',
    title: 'Attention, Transformers & Embedding Space Intuition',
    primaryCourseName: 'Deep Learning · Attention & Transformers',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/attention-mechanism/why-attention',
    lessonScope: 'Done externally • Optional written lookup',
    lessonCount: 0,
    description: 'Geometric intuition for embeddings, self-attention (Q/K/V), transformer blocks, and cosine similarity between vector representations.',
    whyItMatters: 'Gives you just enough math intuition to explain why embeddings and RAG retrieval work during an SDE interview.',
    moduleLinks: [
      {
        label: 'Attention Mechanism (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/attention-mechanism/why-attention',
        tag: 'Refresher',
      },
      {
        label: 'Transformers (10)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/transformers/transformer-architecture',
        tag: 'Refresher',
      },
      {
        label: 'Embeddings (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deep-learning/embeddings/word-embeddings',
        tag: 'Refresher',
      },
    ],
    companionExternal: {
      title: 'Transformers & Attention Visually Explained',
      provider: '3Blue1Brown (YouTube)',
      url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi',
      note: 'Already completed — no need to re-learn from text.',
    },
    tags: ['Attention', 'Embeddings', 'Transformers'],
  },
  {
    id: 'lh-step-03',
    stepNumber: 3,
    phaseNumber: 1,
    phaseLabel: 'Phase 1: FastAPI Advanced, APIs & Project 1 (Months 1–3)',
    timing: 'Weeks 1–2 • Skip Basics',
    changeType: 'keep_upgrade',
    changeLabel: 'Keep + Upgrade',
    vsOldRoadmap: 'Updated for your progress: you finished FastAPI Basic User Guide — skip ALL basic CRUD modules on Learnhub and focus strictly on Advanced/Production topics for AI APIs.',
    orderAdvice: 'In FastAPI Advanced Docs, read ONLY Lifespan Events, Custom/StreamingResponse, Settings & Env Vars, and Async Tests (skip WSGI, Templates, Sub-Apps, Callbacks). Pair with the 37 Learnhub lessons below.',
    prerequisite: 'FastAPI Basic User Guide (done) & Steps 01–02.',
    nextStep: 'Step 04: Prompting, Structured Outputs & Function Calling.',
    title: 'FastAPI Advanced & Production Essentials (Skip Basics!)',
    primaryCourseName: 'FastAPI · Advanced & Production Only',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-fastapi/streaming/streamingresponse',
    lessonScope: '8 targeted modules • 37 lessons (skip remaining 149 basic lessons)',
    lessonCount: 37,
    description: 'Covers only the Advanced User Guide & production gaps needed to serve Projects 1 & 2 reliably: lifespan events & env settings, async endpoints, SSE token streaming, Redis response caching, OpenTelemetry tracing, async pytest overrides, rate limiting, and Docker/Uvicorn.',
    whyItMatters: 'Strong SDE resume signal: streaming tokens over SSE with connection pooling, Redis caching, rate limiting, and async tests looks miles ahead of a tutorial backend.',
    moduleLinks: [
      {
        label: 'Streaming & SSE (2)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/streaming/server-sent-events-sse',
        tag: 'Core',
      },
      {
        label: 'Lifespan & Settings (4)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/configuration/lifespan-events',
        tag: 'Core',
      },
      {
        label: 'Async Programming (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/async-programming/async',
        tag: 'Core',
      },
      {
        label: 'Redis Caching (3)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/caching/redis-cache',
        tag: 'Core',
      },
      {
        label: 'OpenTelemetry Logging (4)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/logging/opentelemetry-tracing',
        tag: 'Deep Dive',
      },
      {
        label: 'Async Testing & Pytest (5)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/testing/async-testing-and-dependency-overrides',
        tag: 'Core',
      },
      {
        label: 'Rate Limiting & Pool (4)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/performance/rate-limiting',
        tag: 'Core',
      },
      {
        label: 'Docker & Deployment (9)',
        url: 'https://learnhub-devcourses.vercel.app/ai-fastapi/deployment/uvicorn',
        tag: 'Core',
      },
    ],
    companionExternal: {
      title: 'FastAPI Advanced User Guide (Selective Read)',
      provider: 'Tiangolo (FastAPI Docs)',
      url: 'https://fastapi.tiangolo.com/advanced/',
      note: 'Read Lifespan Events, Custom/StreamingResponse, Settings, Async Tests — skip WSGI, Templates, Sub-Apps & OpenAPI extensions.',
    },
    tags: ['FastAPI Advanced', 'SSE', 'Lifespan', 'Redis', 'Pytest', 'Docker'],
  },
  {
    id: 'lh-step-04',
    stepNumber: 4,
    phaseNumber: 1,
    phaseLabel: 'Phase 1: FastAPI Advanced, APIs & Project 1 (Months 1–3)',
    timing: 'Weeks 3–4 • Bridge to RAG',
    changeType: 'new',
    changeLabel: 'New Addition',
    vsOldRoadmap: 'Still a must-add gap from the old 10-step plan — but trimmed from ~100 lessons to 59 core lessons (skip Anthropic/Gemini SDK duplication and niche prompt tricks).',
    orderAdvice: 'Pick ONE model provider SDK (OpenAI APIs below, or Gemini/Anthropic if you prefer) and master structured JSON outputs, system/RAG prompts, and function calling before frameworks.',
    prerequisite: 'Step 03 (FastAPI streaming & async).',
    nextStep: 'Step 05: Practical Production RAG (Build Project 1).',
    title: 'Prompting, Context, Structured Outputs & Function Calling',
    primaryCourseName: 'Prompting & APIs (Core Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis',
    lessonScope: '6 targeted modules • 59 lessons (of 172 total)',
    lessonCount: 59,
    description: 'Clean, framework-free LLM integration: context engineering, system prompt design, schema-constrained JSON structured outputs, citation/grounding RAG prompts, native function calling, and 1 provider SDK.',
    whyItMatters: 'Lets you write clean, predictable LLM wrappers in your projects and explain structured outputs, retries, and tool schemas fluently in interviews.',
    moduleLinks: [
      {
        label: 'Intro & Context Eng (13)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/introduction-to-prompt-engineering/what-is-prompt-engineering',
        tag: 'Core',
      },
      {
        label: 'Structured Outputs (10)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/structured-outputs/json-generation',
        tag: 'Core',
      },
      {
        label: 'System Prompt Design (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/system-prompt-design/system-instructions',
        tag: 'Core',
      },
      {
        label: 'RAG Prompting (9)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/rag-prompting/retrieval-prompting',
        tag: 'Core',
      },
      {
        label: 'Function & Tool Calling (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/function-calling-tool-calling/tool-definition',
        tag: 'Core',
      },
      {
        label: 'OpenAI APIs — Pick 1 SDK (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-prompting-apis/openai-apis/chat-completions',
        tag: 'Core',
      },
    ],
    tags: ['Context Engineering', 'Structured Outputs', 'Function Calling'],
  },
  {
    id: 'lh-step-05',
    stepNumber: 5,
    phaseNumber: 1,
    phaseLabel: 'Phase 1: FastAPI Advanced, APIs & Project 1 (Months 1–3)',
    timing: 'Months 2–3 • Build Project 1',
    changeType: 'upgrade',
    changeLabel: 'Upgraded',
    vsOldRoadmap: 'Better than 1 short LlamaIndex course, but pruned for SDE-first: dropped Graph RAG, CRAG/Self-RAG, multi-modal RAG, layout parsing, and ANN math proofs.',
    orderAdvice: 'Build Project 1 (Document Q&A RAG) WHILE going through these modules. Ship hybrid search (BM25 + dense), cross-encoder reranking, citations, and a 50–100 Q eval score.',
    prerequisite: 'Steps 03 & 04.',
    nextStep: 'Phase 2: Step 06 (Agent Fundamentals & Workflow Patterns).',
    title: 'Practical Production RAG & Retrieval Metrics (Project 1)',
    primaryCourseName: 'RAG & Vector Search (Core Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search',
    lessonScope: '8 RAG modules + 1 IR metrics module • 80 lessons',
    lessonCount: 80,
    description: 'Everything needed for a genuinely strong, non-basic RAG project: chunking trade-offs, dense/sparse/hybrid embeddings, pgvector, hybrid BM25 + vector retrieval, cross-encoder reranking, semantic caching, and retrieval metrics (Precision@K, Recall@K, MRR, NDCG, Hit Rate).',
    whyItMatters: 'You can skip research-heavy Graph/CRAG papers while still building a resume-worthy RAG system with real before/after retrieval hit-rate numbers.',
    moduleLinks: [
      {
        label: 'RAG Fundamentals (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/rag-fundamentals/what-is-rag',
        tag: 'Core',
      },
      {
        label: 'Chunking Strategies (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/chunking/why-chunking',
        tag: 'Core',
      },
      {
        label: 'Embeddings (9)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/embeddings/what-are-embeddings',
        tag: 'Core',
      },
      {
        label: 'Vector DBs & pgvector (13)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/vector-databases/what-is-a-vector-database',
        tag: 'Core',
      },
      {
        label: 'Retrieval & Hybrid Search (14)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/retrieval/semantic-search',
        tag: 'Core',
      },
      {
        label: 'Re-Ranking (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/re-ranking/why-re-ranking',
        tag: 'Core',
      },
      {
        label: 'RAG Evaluation (5)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/evaluation/answer-relevancy',
        tag: 'Core',
      },
      {
        label: 'Production RAG & Cache (3)',
        url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/production-rag/semantic-caching',
        tag: 'Core',
      },
      {
        label: 'MRR, NDCG & Hit Rate (10)',
        url: 'https://learnhub-devcourses.vercel.app/ai-math-statistics/evaluation-metrics/precision',
        tag: 'Interview',
      },
    ],
    companionExternal: {
      title: 'AI Engineering (Optional Reference Chapters)',
      provider: 'Chip Huyen (O’Reilly)',
      url: 'https://huyenchip.com/',
      note: 'Don’t read cover-to-cover — use only as reference for RAG/eval chapters.',
    },
    tags: ['Project 1', 'Hybrid Search', 'pgvector', 'Reranking', 'Hit Rate'],
  },
  {
    id: 'lh-step-06',
    stepNumber: 6,
    phaseNumber: 2,
    phaseLabel: 'Phase 2: Practical Agents, Project 2 & MCP (Months 4–6)',
    timing: 'Month 4 • Before LangGraph',
    changeType: 'keep_upgrade',
    changeLabel: 'Keep + Upgrade',
    vsOldRoadmap: 'Keeps Anthropic’s 20-min guide (old Step 06) and adds just 31 core single-agent/workflow lessons — skipped multi-agent swarms and long-horizon deep agents.',
    orderAdvice: 'Read Anthropic’s guide first, then skim these 6 compact modules so you can explain why a deterministic workflow often beats an autonomous agent loop.',
    prerequisite: 'Completed Phase 1 (Project 1 v1 deployed).',
    nextStep: 'Step 07: LangGraph essentials (Build Project 2).',
    title: 'Agent Fundamentals & Workflow Patterns (First Principles)',
    primaryCourseName: 'AI Agents & Tool Calling (Core Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns',
    lessonScope: '6 concise modules • 31 lessons (skip multi-agent swarms)',
    lessonCount: 31,
    description: 'Clean mental model of single-agent loops (ReAct, Reflection), deterministic workflow patterns, short/long-term memory, safe tool usage, and basic reliability patterns.',
    whyItMatters: 'Prevents over-engineering Project 2 and gives you crisp answers to "Why not just use a simple chain or state machine?" in SDE interviews.',
    moduleLinks: [
      {
        label: 'Agent Fundamentals (3)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/agent-fundamentals/what-is-an-agent',
        tag: 'Core',
      },
      {
        label: 'Single-Agent Patterns (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/single-agent-patterns/tool-calling-agent',
        tag: 'Core',
      },
      {
        label: 'Workflow Patterns (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/workflow-patterns/sequential-workflow',
        tag: 'Core',
      },
      {
        label: 'Memory Patterns (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/memory-patterns/short-term-memory',
        tag: 'Core',
      },
      {
        label: 'Tool Usage Patterns (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/tool-usage-patterns/single-tool-calling',
        tag: 'Core',
      },
      {
        label: 'Reliability Patterns (3)',
        url: 'https://learnhub-devcourses.vercel.app/ai-agent-patterns/reliability-patterns/validation-pattern',
        tag: 'Core',
      },
    ],
    companionExternal: {
      title: 'Building Effective Agents',
      provider: 'Anthropic Research',
      url: 'https://www.anthropic.com/research/building-effective-agents',
      note: 'Still the #1 gold-standard 20-minute read before writing agent code.',
    },
    tags: ['ReAct', 'Workflows vs Agents', 'Memory'],
  },
  {
    id: 'lh-step-07',
    stepNumber: 7,
    phaseNumber: 2,
    phaseLabel: 'Phase 2: Practical Agents, Project 2 & MCP (Months 4–6)',
    timing: 'Months 4–5 • Build Project 2',
    changeType: 'upgrade',
    changeLabel: 'Upgraded',
    vsOldRoadmap: 'Replaces old Step 07 (HF Agents Course) with strictly the 9 LangGraph modules Project 2 needs — trimmed from 180+ down to 78 lessons (no multi-agent, subgraphs, K8s, or durable execution).',
    orderAdvice: 'Build Project 2 (Tool-Using CRM Agent) while studying this. Focus on Text-to-SQL read-only guardrails, checkpointing, and human-in-the-loop interrupt() before any DB write.',
    prerequisite: 'Step 06 (Agent patterns).',
    nextStep: 'Step 08: Practical MCP — wrap 1 CRM tool as an MCP server.',
    title: 'Stateful Agents with LangGraph (Build Project 2)',
    primaryCourseName: 'LangGraph (Project 2 Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-langgraph',
    lessonScope: '9 targeted modules • 78 lessons (of 225 total)',
    lessonCount: 78,
    description: 'Only the LangGraph features your CRM Agent actually uses: TypedDict state, conditional routing, tool registration, checkpointing, human-in-the-loop interrupts, token streaming, error handling, and FastAPI integration.',
    whyItMatters: 'Clean, defensible state-machine architecture for Project 2 — far easier to explain in an SDE interview than ad-hoc while-loops or bloated multi-agent swarms.',
    moduleLinks: [
      {
        label: 'LangGraph Fundamentals (15)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/langgraph-fundamentals/what-is-langgraph',
        tag: 'Core',
      },
      {
        label: 'State Management (12)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/state-management/typeddict-state',
        tag: 'Core',
      },
      {
        label: 'Conditional Routing (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/conditional-routing/router-functions',
        tag: 'Core',
      },
      {
        label: 'Tool Calling (9)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/tool-calling/register-tools',
        tag: 'Core',
      },
      {
        label: 'Checkpointing (9)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/checkpointing/memorysaver',
        tag: 'Core',
      },
      {
        label: 'Human in the Loop (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/human-in-the-loop/interrupt',
        tag: 'Core',
      },
      {
        label: 'Streaming (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/streaming/token-streaming',
        tag: 'Core',
      },
      {
        label: 'Error Handling (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/error-handling/trycatch',
        tag: 'Core',
      },
      {
        label: 'FastAPI Integration (6)',
        url: 'https://learnhub-devcourses.vercel.app/ai-langgraph/apis/fastapi-integration',
        tag: 'Core',
      },
    ],
    companionExternal: {
      title: 'Hugging Face AI Agents Course',
      provider: 'Hugging Face',
      url: 'https://huggingface.co/learn/agents-course/unit0/introduction',
      note: 'Optional — skip if LangGraph already covers what you need.',
    },
    tags: ['Project 2', 'LangGraph', 'HITL', 'Checkpointing'],
  },
  {
    id: 'lh-step-08',
    stepNumber: 8,
    phaseNumber: 2,
    phaseLabel: 'Phase 2: Practical Agents, Project 2 & MCP (Months 4–6)',
    timing: 'Month 5 • 1 Working Server',
    changeType: 'upgrade',
    changeLabel: 'Upgraded',
    vsOldRoadmap: 'Replaces reading raw JSON-RPC specs alone (old Step 08), trimmed from 146 down to 44 practical lessons — skip custom clients, K8s, A2A, and protocol internals.',
    orderAdvice: 'Wrap Project 2’s read-only CRM lookup as 1 working FastMCP server (add it as a bullet on your resume). Do not go deeper than this unless applying to AI platform teams.',
    prerequisite: 'Step 07 (Working tool-calling agent).',
    nextStep: 'Step 09: Pragmatic Evals, Langfuse & Core LLM Latency.',
    title: 'Practical MCP: Build 1 Working FastMCP Server',
    primaryCourseName: 'MCP (Practical Server Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-mcp',
    lessonScope: '6 practical modules • 44 lessons (of 146 total)',
    lessonCount: 44,
    description: 'Just enough MCP to ship and explain it confidently: host/client/server architecture, STDIO/HTTP/SSE transports, MCP tools, building a server with FastMCP, and MCP vs REST interview trade-offs.',
    whyItMatters: 'One clean MCP server on GitHub differentiates your resume from basic LLM wrappers without burning weeks on protocol minutiae.',
    moduleLinks: [
      {
        label: 'MCP Architecture (5)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/mcp-architecture/client-server-communication',
        tag: 'Core',
      },
      {
        label: 'Transports: STDIO/HTTP/SSE (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/transport-mechanisms/stdio-transport',
        tag: 'Core',
      },
      {
        label: 'MCP Tools (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/mcp-tools/what-are-tools',
        tag: 'Core',
      },
      {
        label: 'Building MCP Servers (7)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/building-mcp-servers/mcp-server-lifecycle',
        tag: 'Core',
      },
      {
        label: 'MCP SDKs & FastMCP (10)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/mcp-frameworks-sdks/mcp-python-sdk',
        tag: 'Core',
      },
      {
        label: 'MCP vs REST Interviews (3)',
        url: 'https://learnhub-devcourses.vercel.app/ai-mcp/system-design-interview-topics/mcp-vs-rest-apis',
        tag: 'Interview',
      },
    ],
    companionExternal: {
      title: 'MCP Official Specification',
      provider: 'modelcontextprotocol.io',
      url: 'https://modelcontextprotocol.io/',
      note: 'Quick syntax/version lookup only.',
    },
    tags: ['MCP', 'FastMCP', 'Project 2'],
  },
  {
    id: 'lh-step-09',
    stepNumber: 9,
    phaseNumber: 3,
    phaseLabel: 'Phase 3: Evals, Security & Project-Scale Design (Months 7–8)',
    timing: 'Month 7 • Metrics for Resume',
    changeType: 'keep_upgrade',
    changeLabel: 'Keep + Upgrade',
    vsOldRoadmap: 'Combines old Step 09 (Langfuse) + Step 10 (Hamel Evals) + the tiny 11-lesson LLMOps course. Dropped AgentOps, cost-ops deep dives, EU AI Act, fairness & compliance courses.',
    orderAdvice: 'Follow Hamel Husain + Langfuse hands-on to get real resume metrics (hit rate, P95 latency, cost/query). Skim all 11 LLMOps lessons in one sitting for interview polish.',
    prerequisite: 'Projects 1 & 2 working end-to-end.',
    nextStep: 'Step 10: AI Security Guardrails & Project-Scale System Design.',
    title: 'Pragmatic Evals, Observability & Core LLM Latency',
    primaryCourseName: 'Deployment & LLMOps + Eval Subset',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops',
    lessonScope: 'All 11 LLMOps lessons + 3 Eval/Hallucination modules (47 lessons total)',
    lessonCount: 47,
    description: 'Everything you need to quantify your projects and sound sharp on latency: KV Cache, PagedAttention, continuous batching, TTFT vs TPOT, self-hosting vs managed APIs, RAG & agent evaluation, and citation verification.',
    whyItMatters: 'Measured numbers on your resume (retrieval hit rate, answer score, P95 latency, cost/query) are what separate a serious SDE project from a weekend toy demo.',
    moduleLinks: [
      {
        label: 'Model Serving (2)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops/model-serving/sglang',
        tag: 'Core',
      },
      {
        label: 'Self-Host vs Managed APIs (1)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops/deployment/self-hosting-vs-managed-apis',
        tag: 'Interview',
      },
      {
        label: 'KV Cache & Batching (5)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops/inference-optimization/kv-cache',
        tag: 'Interview',
      },
      {
        label: 'TTFT & TPOT Metrics (2)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops/monitoring-observability/llm-latency-metrics-ttft-and-tpot',
        tag: 'Core',
      },
      {
        label: 'GPU Sizing Basics (1)',
        url: 'https://learnhub-devcourses.vercel.app/ai-deployment-llmops/production-systems/gpu-sizing-for-llm-inference',
        tag: 'Optional',
      },
      {
        label: 'RAG Evaluation (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-evaluation-safety/rag-evaluation/retrieval-evaluation',
        tag: 'Core',
      },
      {
        label: 'Agent Evaluation (14)',
        url: 'https://learnhub-devcourses.vercel.app/ai-evaluation-safety/agent-evaluation/planning-evaluation',
        tag: 'Core',
      },
      {
        label: 'Hallucinations & Citations (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-evaluation-safety/hallucination-reliability/intrinsic-hallucinations',
        tag: 'Interview',
      },
    ],
    companionExternal: {
      title: 'Hamel Husain Evals Guide + Langfuse Tracing',
      provider: 'hamel.dev / Langfuse Docs',
      url: 'https://hamel.dev/blog/posts/evals/',
      note: 'Keep Hamel Husain mandatory for 50–100 Q eval sets, and wire Langfuse (https://langfuse.com/docs) into Projects 1 & 2.',
    },
    tags: ['Evals', 'Langfuse', 'TTFT/TPOT', 'KV Cache', 'Resume Metrics'],
  },
  {
    id: 'lh-step-10',
    stepNumber: 10,
    phaseNumber: 3,
    phaseLabel: 'Phase 3: Evals, Security & Project-Scale Design (Months 7–8)',
    timing: 'Month 8 • Defend Your Projects',
    changeType: 'new',
    changeLabel: 'New Addition',
    vsOldRoadmap: 'Merged & heavily trimmed from 210+ down to 52 high-ROI lessons — ONLY the security & scaling questions interviewers actually ask when digging into Projects 1 & 2.',
    orderAdvice: 'Use these to prepare for follow-ups like "How do you stop prompt injection / SQL injection?" and "How would you scale your RAG app to 10M docs?". Skip full AI infra/MLOps tracks.',
    prerequisite: 'Projects 1 & 2 deployed with evals & tracing.',
    nextStep: 'Phase 4: 20-minute spoken walkthroughs of Projects 1 & 2 + SDE interview loops!',
    title: 'AI Security Guardrails & Project-Scale System Design',
    primaryCourseName: 'Security + System Design for AI (Project Subset)',
    primaryUrl: 'https://learnhub-devcourses.vercel.app/ai-security/ai-llm-security/owasp-top-10-for-llm-applications',
    lessonScope: '16 Security lessons + 36 AI System Design lessons (52 total)',
    lessonCount: 52,
    description: 'Laser-focused hardening & scale defense: OWASP Top 10 for LLMs & Agents, prompt injection defense, RAG security, tool sandboxing, SQLi/SSRF (for Text-to-SQL), third-party model data privacy, plus RAG scaling, embedding/response caching, rate limits, idempotency, and latency/cost trade-offs.',
    whyItMatters: 'SDE interviewers love probing your own resume projects for security holes and 10x scale bottlenecks. These 52 lessons let you answer every follow-up with confidence.',
    moduleLinks: [
      {
        label: 'OWASP LLM & Agentic (8)',
        url: 'https://learnhub-devcourses.vercel.app/ai-security/ai-llm-security/owasp-top-10-for-llm-applications',
        tag: 'Security',
      },
      {
        label: 'SQLi, Command Inj & SSRF (4)',
        url: 'https://learnhub-devcourses.vercel.app/ai-security/common-attacks/sql-injection',
        tag: 'Security',
      },
      {
        label: 'Model Data Privacy & DLP (4)',
        url: 'https://learnhub-devcourses.vercel.app/ai-security/data-security/encryption-at-rest',
        tag: 'Security',
      },
      {
        label: 'RAG System Design (14)',
        url: 'https://learnhub-devcourses.vercel.app/ai-system-design/rag-system-design/real-time-updates',
        tag: 'Interview',
      },
      {
        label: 'Caching, Rate Limits & Idemp. (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-system-design/caching-rate-limits-and-resilience/caching',
        tag: 'Interview',
      },
      {
        label: 'Scaling, Latency & Cost (11)',
        url: 'https://learnhub-devcourses.vercel.app/ai-system-design/scaling-latency-and-cost/scaling-strategies',
        tag: 'Interview',
      },
    ],
    tags: ['OWASP LLM', 'Prompt Injection', 'SQLi', 'RAG Scale', 'Interview Defense'],
  },
];

export const LEARNHUB_SKIP_LIST: LearnhubSkipItem[] = [
  {
    title: 'FastAPI Basic CRUD Modules',
    url: 'https://learnhub-devcourses.vercel.app/ai-fastapi',
    size: '~149 of 186 lessons',
    verdict: 'Already Done',
    reason: 'You already finished the FastAPI Basic User Guide — skip intro, params, validation, routers & docs; only do the 37 Advanced/Production lessons in Step 03.',
  },
  {
    title: 'Data Cleaning, Viz, NumPy & Pandas',
    url: 'https://learnhub-devcourses.vercel.app/ai-data-visualization',
    size: '17 modules • 146 lessons',
    verdict: 'Skip',
    reason: 'Also skip ai-numpy-pandas-ml (79 lessons) — pure Data Science tooling, unnecessary for SDE-first RAG/Agent resume projects.',
  },
  {
    title: 'Classical ML Fundamentals',
    url: 'https://learnhub-devcourses.vercel.app/ai-classical-ml',
    size: '25 modules • 177 lessons',
    verdict: 'Skip',
    reason: 'Regression, SVMs, clustering & association rules are not needed for SDE roles with Applied AI projects.',
  },
  {
    title: 'PyTorch & Full Deep Learning',
    url: 'https://learnhub-devcourses.vercel.app/ai-pytorch',
    size: '40 modules • 301 lessons',
    verdict: 'Defer',
    reason: 'Includes ai-deep-learning (247) minus quick Step 01–02 lookups. Skip CNNs/RNNs/training loops unless targeting ML Engineer roles.',
  },
  {
    title: 'Fine-Tuning (LoRA, RLHF, Quantization)',
    url: 'https://learnhub-devcourses.vercel.app/ai-fine-tuning',
    size: '22 modules • 146 lessons',
    verdict: 'Defer',
    reason: 'Not needed for your 2 resume projects. Only glance at LoRA vs QLoRA conceptually if an AI-first startup asks.',
  },
  {
    title: 'Full Python & Full Stats/Math',
    url: 'https://learnhub-devcourses.vercel.app/python',
    size: '36 modules • 258 lessons',
    verdict: 'Cherry-Pick Only',
    reason: 'Includes ai-math-statistics (98). Only use the 10-lesson IR Evaluation Metrics module in Step 05 (plus Python asyncio if rusty).',
  },
  {
    title: 'Agentic AI Development (434 lessons)',
    url: 'https://learnhub-devcourses.vercel.app/ai-agent-development',
    size: '29 modules • 434 lessons',
    verdict: 'Skip',
    reason: 'Huge overlap with Steps 06–08 and far deeper than SDE-first needs (durable execution, A2A, voice/browser agents, enterprise platforms).',
  },
  {
    title: 'Advanced RAG Extras (Graph/CRAG/Multi-Modal)',
    url: 'https://learnhub-devcourses.vercel.app/ai-rag-vector-search/advanced-rag/naive-rag',
    size: '57 of 127 lessons',
    verdict: 'Defer',
    reason: 'Hybrid search + reranking + eval metrics already puts Project 1 in the top 10% of SDE portfolios. Add Graph/CRAG only post-offer.',
  },
  {
    title: 'Hugging Face & Orchestration Extras',
    url: 'https://learnhub-devcourses.vercel.app/ai-huggingface',
    size: '17 modules • 61 lessons',
    verdict: 'Skip',
    reason: 'Includes ai-orchestration-frameworks (16) and multi-agent LangGraph modules — redundant once you finish Steps 06–07.',
  },
  {
    title: 'AI Regulation, Fairness & Governance',
    url: 'https://learnhub-devcourses.vercel.app/ai-evaluation-safety/ai-regulation-and-governance/eu-ai-act',
    size: '110 of 146 lessons',
    verdict: 'Skip',
    reason: 'EU AI Act, NIST, ISO 42001, bias/fairness & watermarking are over-scope for SDE resume projects; keep only the 36 eval/hallucination lessons in Step 09.',
  },
  {
    title: 'Full AI System Design & DSA for AI',
    url: 'https://learnhub-devcourses.vercel.app/dsa-ai',
    size: '151 extra lessons',
    verdict: 'Defer',
    reason: 'Keep standard DSA + HLD/LLD as your #1 focus! Only do the 3 AI System Design modules linked in Step 10.',
  },
];
