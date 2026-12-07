// December 2026 knowledge refresh for the AI Assistant.
// Facts come from the page sources listed per chunk and from the dossiers
// docs/investigations/industry-update-2026-12.md and
// docs/investigations/cloud-services-2026-12.md (as of 2026-12-06).
// Items those dossiers mark UNVERIFIED are deliberately left out.

import type { KnowledgeChunk } from "./knowledgeBase";

type PageRef = { url: string; title: string; section: string };

const P = {
  genaiNew: { url: "/genai/whats-new", title: "What Changed in 2026", section: "Generative AI" },
  models: { url: "/genai/models", title: "Foundation Models & Cloud Providers", section: "Generative AI" },
  econ: { url: "/genai/economics", title: "AI Economics & Business", section: "Generative AI" },
  evals: { url: "/genai/evaluation", title: "Evaluation & Benchmarking", section: "Generative AI" },
  agentNew: { url: "/agentic/whats-new", title: "Agentic AI: What's New", section: "Agentic AI" },
  bedrock: { url: "/services/bedrock", title: "Amazon Bedrock", section: "Services & Platforms" },
  agentcore: { url: "/services/agentcore", title: "Amazon Bedrock AgentCore", section: "Services & Platforms" },
  nova: { url: "/services/nova", title: "Amazon Nova and Amazon Ergo", section: "Services & Platforms" },
  protocols: { url: "/genai/protocols", title: "Standardized Communication Protocols", section: "Agentic AI" },
  techHub: { url: "/executive/tech", title: "Executive Tech: Solution Architecture", section: "Executive Leadership" },
  techArch: { url: "/executive/tech/architecture", title: "Architecture: From Decision to Artifact", section: "Executive Leadership" },
  techSec: { url: "/executive/tech/security", title: "Security and Identity", section: "Executive Leadership" },
  techOps: { url: "/executive/tech/operations", title: "Operations and Cost", section: "Executive Leadership" },
  cloud: { url: "/executive/tech/cloud", title: "Cloud Services Guide", section: "Executive Leadership" },
} satisfies Record<string, PageRef>;

function chunk(id: string, page: PageRef, heading: string, content: string, keywords: string[]): KnowledgeChunk {
  return {
    id: `dec26-${id}`,
    pageUrl: page.url,
    pageTitle: page.title,
    section: page.section,
    heading,
    content,
    keywords,
  };
}

export const refreshChunks: KnowledgeChunk[] = [
  // =====================================================================
  // Model lineup and retired names (anchor chunks)
  // =====================================================================
  chunk(
    "lineup-current",
    P.genaiNew,
    "Current model lineup as of 2026-12-06",
    "Current model lineup as of 2026-12-06. Anthropic: Claude Fable 5.2 (hardest work, $8 / $40 per million tokens), Claude Opus 5.5 (recommended default, $4 / $20), Claude Sonnet 5.5 (workhorse, $2 / $10), Claude Haiku 5.5 (small, from $0.10 / $0.50); Claude Mythos 5.2 is limited to vetted organizations. All current Claude models have 1M context and 128K output. OpenAI: GPT-6.2 Astra (frontier, $8 / $40), GPT-6.2 Sol (everyday, $2 / $10), GPT-6.1 Terra (fast, $1 / $5), GPT-6 Luna (high volume, $0.10 / $0.50). Google: Gemini 4 Carbon ($4 / $20), Gemini 4 Neon ($3 / $15), Gemini 4 Hydrogen ($1.50 / $7.50), Gemini 3.8 Flash. Meta: Muse Wonder (closed) and Muse Spark Open. xAI: grok-4.7. Mistral Large 4. Amazon: Ergo and Nova 2 Lite.",
    ["current models", "claude models", "model lineup", "which models", "latest models", "fable 5.2", "opus 5.5", "gpt-6.2", "gemini 4", "current"]
  ),
  chunk(
    "claude-family",
    P.models,
    "Claude 5 family: which Claude models are current",
    "The current Claude models (December 2026) are Claude Fable 5.2 (released 2026-11-09, hardest reasoning and long-horizon agentic work, $8 / $40), Claude Opus 5.5 (2026-09-22, Anthropic's recommended default, $4 / $20, fast mode $8 / $40), Claude Sonnet 5.5 (2026-09-28, workhorse, $2 / $10) and Claude Haiku 5.5 (2026-10-07, from $0.10 / $0.50). Claude Mythos 5.2 is limited access for vetted organizations. All take text and image input, produce text, and offer 1M context with 128K output. Thinking is adaptive and steered by effort; default effort is high on Fable 5.2 and Sonnet 5.5, medium on Opus 5.5 and Haiku 5.5. Fable 5.2 and Opus 5.5 cannot turn thinking off. Claude runs on the Claude API, Amazon Bedrock, Google Cloud and Microsoft Foundry.",
    ["claude", "claude models", "anthropic", "fable", "opus", "sonnet", "haiku", "mythos", "current"]
  ),
  chunk(
    "retired-names",
    P.genaiNew,
    "Retired and superseded model names: stop presenting these as current",
    "Retired names you should stop presenting as current (status as of 2026-12-06). Claude 3, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3.7 Sonnet, Claude Sonnet 4, Claude Opus 4, Claude Opus 4.1 and Claude Sonnet 4.5 are retired; use Opus 5.5, Sonnet 5.5 or Haiku 5.5. Claude Opus 4.5 is deprecated and retires 2027-01-22. Claude Haiku 4.5, Opus 4.6 to 4.8, Sonnet 4.6, Sonnet 5, Opus 5 and Fable 5.1 are superseded. GPT-4o was retired 2026-10-23; o3, o3-pro and the GPT-5 family shut down 2026-12-11; GPT-4.1, o1 and GPT-5.4 to 5.6 are superseded by GPT-6.x. Gemini 2.5 Pro and Flash are deprecated; Gemini 3 Pro is shut down; Gemini 4 Argon routes to Carbon after 2026-12-15. Llama is legacy (no Llama 5). Nova Premier, Canvas and Reel are retired.",
    ["retired", "retired models", "deprecated", "superseded", "legacy", "old models", "claude 3.5", "gpt-4o", "gpt-5", "llama"]
  ),
  chunk(
    "retired-apis-frameworks",
    P.agentNew,
    "Retired APIs, frameworks and protocol versions",
    "Legacy names to replace in December 2026. The OpenAI Assistants API was retired 2026-08-26; use the Responses API plus the Conversations API. AutoGen is legacy (repo archived 2026-11-20, single source) and Semantic Kernel gets fixes only for agents; both are succeeded by Microsoft Agent Framework. LangChain AgentExecutor is deprecated in favor of LangGraph. Claude Code SDK was renamed Claude Agent SDK. Google ADK 1.x (Python, Go, TypeScript) is superseded by ADK 2.x. MCP spec versions 2024-11-05, 2025-03-26, 2025-06-18 and 2025-11-25 are superseded by MCP 2026-07-28. A2A v0.2 and v0.3 are superseded by A2A 1.0. Vertex AI was renamed Gemini Enterprise Agent Platform. AWS DevOps Agent is now AWS Ops Agent. DALL-E and Sora are retired.",
    ["assistants api", "autogen", "semantic kernel", "agentexecutor", "claude code sdk", "legacy", "renamed", "retired", "deprecated"]
  ),
  chunk(
    "claude-api-changes",
    P.models,
    "Claude API changes: effort replaces budget_tokens and temperature",
    "API changes a team must reflect for current Claude models. Extended thinking with thinking.type enabled and budget_tokens is not accepted on models after the 4.6 generation; adaptive thinking plus an effort setting replaces it. Opus 5.5 effort levels are low, medium, high, xhigh and max, default medium; Fable 5.2 defaults to high. The sampling parameters temperature, top_p and top_k were removed in Claude API version 2026-10-21 and now return a 400 error, so code that sets them breaks. Steer behavior with prompting and effort instead. Dateless Claude model IDs from the 4.6 generation on are pinned snapshots, not moving aliases. Anthropic structured outputs is GA: schema-constrained JSON and strict tool use, without recursive schemas, oneOf or not.",
    ["temperature", "budget_tokens", "extended thinking", "effort", "adaptive thinking", "claude api", "top_p", "structured outputs", "api version"]
  ),

  // =====================================================================
  // /genai/whats-new
  // =====================================================================
  chunk(
    "genai-headline",
    P.genaiNew,
    "What changed in 2026: the headline in five lines",
    "What changed in generative AI in 2026. The frontier is a four-way race: Anthropic (Fable 5.2, Opus 5.5), OpenAI (GPT-6.2 Astra and Sol), Google (Gemini 4 Carbon, Neon, Hydrogen) and, since October, Meta (Muse Wonder). All four flagships ship 1M-token context. List prices converged at about $4 to $8 input and $20 to $40 output per million tokens for the frontier, $2 / $10 for the workhorse tier and $0.10 / $0.50 for small models. Reasoning is built in and steered by effort; several Claude models no longer allow thinking off. Open weights reached trillion scale: Kimi K3.1 Pro leads, and Muse Spark Open, Mistral Large 4 and Amazon Ergo shipped this fall. EU AI Act GPAI enforcement started 2026-08-02.",
    ["what changed", "whats new", "what's new", "2026", "headline", "frontier", "four-way race", "summary"]
  ),
  chunk(
    "openai-gpt6",
    P.models,
    "OpenAI GPT-6 family with named tiers",
    "OpenAI moved to GPT-6 with named tiers in 2026. GPT-6.2 Astra (frontier) and GPT-6.2 Sol (everyday) were released 2026-11-17, each with 1.05M context, 128K output and reasoning effort from low to max; Astra is $8 / $40 and Sol is $2 / $10 per million tokens. GPT-6.1 Terra (2026-10-26, $1 / $5) targets fast visual reasoning and computer use, and GPT-6 Luna (2026-09-22, $0.10 / $0.50) serves high volume; both support effort from none to max. The separate o-series reasoning models are legacy. Restricted variants are GPT-6 Cyber and GPT-Rosalind (life sciences, approved organizations). Voice models include GPT-Live-1.1 and GPT-Realtime-2.1; images use GPT-Image-2.6. On Amazon Bedrock, GPT-6 Cyber, GPT-6 Sol and GPT-6 Luna are offered to eligible customers.",
    ["openai", "gpt-6", "gpt-6.2", "astra", "sol", "terra", "luna", "gpt"]
  ),
  chunk(
    "google-gemini4",
    P.models,
    "Google Gemini 4 family with element names",
    "Google moved to Gemini 4 with element names. Gemini 4 Carbon (released 2026-11-10) handles the hardest reasoning at $4 / $20 per million tokens; it launched at an introductory $2 / $10 but the pricing page now lists $4 / $20. Gemini 4 Neon (2026-11-18) is the balanced model at $3 / $15. Gemini 4 Hydrogen is the fast model for everyday coding and agentic work at $1.50 / $7.50. All three have 1M context and 64K output and accept text, image, audio, video and documents. Gemini 3.8 Flash stays current at the Flash tier at $0.75 / $3.75, rising to $1.50 / $7.50 on 2027-01-01. Gemini 4 Live handles real-time voice and video. Gemini 4 Argon is deprecated and routes to Carbon after 2026-12-15. Gemma 4 is the open-weight line (Apache 2.0).",
    ["gemini", "gemini 4", "google", "carbon", "neon", "hydrogen", "gemma 4", "argon"]
  ),
  chunk(
    "other-labs",
    P.models,
    "Meta Muse, xAI Grok, Mistral and Microsoft MAI",
    "Other notable labs in December 2026. Meta shifted from Llama to the Muse brand: Muse Wonder (2026-10-12) is Meta's first closed frontier model at $4 / $20 through the Meta Model API and Muse Code, and Muse Spark Open (2026-10-15) is an open-weight 816B mixture-of-experts model with 42B active parameters and 1M context. Llama 4 was the last Llama generation; there is no Llama 5. xAI's current model is grok-4.7 (2026-09-21), 500K context, $2 / $6, with prompts over 200K billed at double; Grok 5 is not released. Mistral Large 4 is an open-weight MoE of about 1.05T parameters; Mistral Small 4 unifies reasoning, vision and coding. Microsoft announced seven MAI models at Ignite 2026-11-17, led by MAI Code 2, GA in GitHub Copilot.",
    ["meta", "muse", "muse wonder", "llama", "xai", "grok", "mistral", "microsoft mai", "mai code 2"]
  ),
  chunk(
    "open-weights",
    P.genaiNew,
    "Open-weight models near the frontier",
    "Open weights reached trillion scale in 2026, and trillion-parameter mixture-of-experts with 40B to 105B active parameters is the norm. Kimi K3.1 Pro (Moonshot, 2.8T MoE, 104B active, 1M context) is the top open-weights model on the Artificial Analysis Intelligence Index v5 at 46, against 58 for the top closed model (2026-10-27). US labs returned to open weights: Meta Muse Spark Open and Amazon Ergo, plus Mistral Large 4 from the EU. DeepSeek V4-Pro (1.6T, 49B active, MIT license) is GA and V4.1-Flash is current. Alibaba released Qwen4-Max (closed) and Qwen4-35B-A3B (open, about 3B active, 1M context). Open weights give a credible self-host option for residency and cost, but compare total cost of ownership, not list price.",
    ["open weights", "open-weight", "open source models", "kimi", "deepseek", "qwen", "self-host", "self-hosting"]
  ),
  chunk(
    "capability-trends",
    P.genaiNew,
    "2026 capability trends: context, computer use, coding, voice",
    "Capability trends in 2026. 1M context is table stakes: every Anthropic, OpenAI and Gemini 4 flagship lists 1M (OpenAI 1.05M), and open models DeepSeek V4, Kimi K3.1 Pro, Muse Spark Open and Qwen4 also ship 1M. 128K synchronous output is standard at Anthropic and OpenAI; Anthropic offers 300K on Batches (beta). The OSWorld human baseline (about 72%) was passed in February 2026, Claude in Chrome went GA in August, and Opus 5.5 reports 81.8% on OSWorld 2.1 (partial, vendor-reported). Coding agents lead commercial use: Claude Code, Codex, GitHub Copilot, Google Antigravity and Muse Code. Every major lab ships real-time voice. OpenAI shut down its Sora video API on 2026-09-24.",
    ["capability trends", "1m context", "context window", "computer use", "osworld", "coding agents", "voice", "trends"]
  ),
  chunk(
    "reasoning-effort",
    P.genaiNew,
    "Effort-based thinking: what replaced reasoning models",
    "Reasoning is a dial, not a separate model, in 2026. Thinking is built into every flagship and steered by an effort setting. Anthropic uses adaptive thinking plus effort: Opus 5.5 offers low, medium, high, xhigh and max with medium as default, Fable 5.2 defaults to high, and thinking cannot be turned off on Fable 5.2 or Opus 5.5. OpenAI exposes reasoning effort on every GPT-6.x model: low to max on Astra and Sol, none to max on Terra and Luna; the separate o-series is legacy. What to tell the team: set effort per pipeline step and measure cost and latency per step. Manual thinking budgets and temperature tuning no longer apply to current Claude models.",
    ["reasoning", "effort", "thinking", "reasoning models", "o-series", "adaptive thinking", "effort setting"]
  ),
  chunk(
    "genai-engineering",
    P.genaiNew,
    "Engineering practice in 2026: RAG, judges, guardrails, caching",
    "Engineering practice that changed in 2026. Hybrid search (dense embeddings plus BM25) plus a reranker is the production RAG baseline; agentic RAG works on top of strong retrieval, not instead of it, and 1M context windows did not replace RAG in enterprises. LLM judges must be calibrated against human labels with chance-corrected agreement (Cohen's or Fleiss' kappa). MMLU, GPQA Diamond and SWE-bench Verified are saturated. Guardrails moved outside agent code into policy engines such as Bedrock AgentCore Policy in Cedar (GA March 2026). Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5 and 0.025x on Fable 5.2, so prompt structure is a first-order cost lever. Constrained decoding is now a vendor feature.",
    ["rag", "hybrid search", "reranker", "engineering practice", "guardrails", "prompt caching", "llm judge", "bm25"]
  ),
  chunk(
    "governance-dates",
    P.genaiNew,
    "Governance dates that matter: EU AI Act, US states, CMS",
    "Governance dates as of December 2026. EU AI Act: GPAI enforcement powers and Article 50 transparency (chatbot disclosure, machine-readable marking, deepfake labels) started 2026-08-02, with AI Office fines up to 3% of global turnover. The Digital Omnibus (in force 2026-07-27) moved high-risk Annex III obligations to 2027-12-02 and Annex I (regulated products) to 2028-08-02. A new prohibition on non-consensual intimate imagery apps applies from 2026-12-02. US: no federal preemption statute; EO 14365 created a DOJ AI Litigation Task Force but cannot override state law. Colorado SB 26-189 replaced its AI Act, effective 2027-01-01. California SB 53 is in force since 2026-01-01. NIST AI RMF 1.0 and the GenAI Profile remain current.",
    ["eu ai act", "regulation", "governance", "colorado", "compliance", "nist", "high-risk", "omnibus", "california"]
  ),
  chunk(
    "healthcare-payer-dates",
    P.genaiNew,
    "Healthcare payer dates: CMS-0057-F and WISeR",
    "Healthcare dates for payers in December 2026. CMS-0057-F (Interoperability and Prior Authorization) requires Medicare Advantage, Medicaid, CHIP and QHP payers to implement FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs by 2027-01-01. The CMS WISeR model is a voluntary CMMI model testing technology-assisted (including AI) prior authorization in Original Medicare from 2026-01-01 to 2031-12-31 in six states. The Section 1557 nondiscrimination final rule includes obligations for patient-care decision support tools, including AI. Colorado SB 26-189 gave the insurance commissioner rulemaking authority. The line for a meeting: for payers, the hard date is CMS-0057-F, prior authorization APIs by January 1, 2027.",
    ["cms-0057-f", "prior authorization", "payer", "healthcare", "fhir", "wiser", "medicare", "cms"]
  ),
  chunk(
    "meeting-lines",
    P.genaiNew,
    "Ten things to say in a meeting about 2026 AI",
    "Lines an AI leader can use in December 2026. Our default is Claude Opus 5.5; we escalate to Fable 5.2 or GPT-6.2 Astra only for the hardest work. Frontier prices converged at about $4 to $8 in and $20 to $40 out per million tokens; workhorse $2 / $10; small $0.10 / $0.50. Reasoning is a dial: we set effort per step instead of buying a separate reasoning model. Prompt caching is our biggest cost lever: cache reads are 2.5% to 10% of input price on Claude. 1M context is standard, but we still run hybrid retrieval with a reranker. We pin model versions and re-run our golden set before any upgrade or retirement. For payers, CMS-0057-F prior authorization APIs are due January 1, 2027.",
    ["meeting", "talking points", "what to say", "executive talking points", "lines", "vp of ai"]
  ),

  // =====================================================================
  // /genai/models
  // =====================================================================
  chunk(
    "price-tiers",
    P.models,
    "Price tiers converged (list prices per million tokens, December 2026)",
    "Price tier convergence, list prices per million tokens input / output, December 2026. Frontier or hardest: Claude Fable 5.2 $8 / $40, GPT-6.2 Astra $8 / $40, Gemini 4 Carbon $4 / $20, Muse Wonder $4 / $20. Default flagship: Claude Opus 5.5 $4 / $20, Gemini 4 Neon $3 / $15. Workhorse: Claude Sonnet 5.5 $2 / $10, GPT-6.2 Sol $2 / $10, Gemini 4 Hydrogen $1.50 / $7.50. Fast: GPT-6.1 Terra $1 / $5. Small or high volume: Claude Haiku 5.5 from $0.10 / $0.50, GPT-6 Luna $0.10 / $0.50, Gemini 3.5 Flash-Lite $0.30 / $2.50. Amazon Ergo on Bedrock is $1 / $3. Opus 5.5 is 20% cheaper than its predecessor.",
    ["pricing", "price", "prices", "cost per token", "token price", "price tiers", "how much", "list price"]
  ),
  chunk(
    "model-routing",
    P.models,
    "Routing strategy: model per step",
    "Route each pipeline step to the cheapest model and effort level that passes its eval. Routing strategy with December 2026 list prices per million tokens: classify, extract and route with Claude Haiku 5.5 or GPT-6 Luna ($0.10 / $0.50); standard drafting and tool use with Claude Sonnet 5.5 or GPT-6.2 Sol ($2 / $10); default for hard business tasks with Claude Opus 5.5 ($4 / $20) or Gemini 4 Neon ($3 / $15); hardest reasoning and long agent runs with Claude Fable 5.2 or GPT-6.2 Astra ($8 / $40). Tune effort per step before moving up a tier. Centralize access through a model gateway with routing, rate limiting, cost tracking, budget enforcement and pinned model versions on an allowlist.",
    ["routing", "model selection", "model per step", "which model", "model router", "choose a model", "gateway"]
  ),
  chunk(
    "model-choice-questions",
    P.models,
    "Five questions for choosing a model",
    "Evergreen questions for model choice, with examples current as of 2026-12-06. What does the step need to get right? Build a small golden set first and pick the cheapest model and effort that passes it. What is the cost per outcome? Include retries and human review time, not just tokens; cache reads on Claude are 2.5% to 10% of input price, so prompt structure can matter more than the model. Where must it run? Your cloud platform narrows the list, and open weights cover self-host and residency needs. How will you survive a model change? Pin versions, track vendor retirement dates and re-run evals before every upgrade. Is it a restricted domain? Cyber and bio work may need restricted variants such as Claude Mythos, GPT-6 Cyber or GPT-Rosalind.",
    ["model choice", "choosing a model", "which model", "golden set", "restricted", "model selection", "questions"]
  ),
  chunk(
    "cloud-model-hosts",
    P.models,
    "Where models run: Bedrock, Microsoft Foundry, Gemini Enterprise Agent Platform",
    "Model availability by cloud platform, December 2026. Amazon Bedrock offers the Claude 5.5 family and Fable 5.2, Amazon Ergo (open weights, 2026-12-01), Nova 2 Lite and Nova 2 Sonic, and GPT-6 Sol, GPT-6 Luna and GPT-6 Cyber for eligible customers, with AgentCore Policy (Cedar) for agent guardrails. Microsoft Foundry (formerly Azure AI Foundry) is a multi-vendor host for Claude, OpenAI models, Muse Spark Open and others, plus Microsoft MAI models. Google's Gemini Enterprise Agent Platform (Vertex AI was renamed and expanded on 2026-04-22) hosts Gemini 4 Carbon, Neon, Hydrogen and Gemini 4 Live, Claude, Gemma 4, Nano Banana 2.1 for images and Gemini Omni Flash for video.",
    ["cloud providers", "microsoft foundry", "gemini enterprise agent platform", "vertex ai", "bedrock models", "where models run", "model availability"]
  ),
  chunk(
    "architectures-efficiency",
    P.models,
    "Model architecture and efficiency techniques",
    "The models page covers architecture and efficiency. Transformers power every current frontier model (Claude, GPT, Gemini, Muse) but attention is O(n squared): 10x longer input means 100x compute, and the KV cache grows with sequence length. State space models such as Mamba scale linearly; RWKV runs like an RNN with constant memory; Jamba mixes Mamba and attention layers. Flash Attention plus grouped-query attention (GQA) plus RoPE is the industry standard stack, giving 10x or more efficiency over naive multi-head attention. Quantization: GPTQ and AWQ for GPU serving with vLLM (AWQ is the production recommendation), GGUF for CPU, Mac and edge with llama.cpp. VRAM is roughly params times bits divided by 8: a 70B model needs about 35GB at 4-bit.",
    ["architecture", "transformer", "mamba", "quantization", "flash attention", "gqa", "awq", "gguf", "vram"]
  ),

  // =====================================================================
  // /genai/economics
  // =====================================================================
  chunk(
    "cost-per-outcome",
    P.econ,
    "Cost per outcome: a worked example",
    "Cost per outcome prices the accepted result, not the API call. Worked example (illustrative): document extraction with 20K input tokens (15K stable instructions and schema), 1K output, 5% retries, and human review at 2 minutes and $60 per loaded hour ($2.00 per reviewed document). A. Sonnet 5.5 without caching: $0.0525 tokens, 20% review rate, $0.45 per outcome, $45,250 per 100K documents. B. Sonnet 5.5 with the prefix cached: $0.0226 tokens, $0.42 per outcome, $42,260. C. Opus 5.5 cached with review halved to 10%: $0.0451 tokens, $0.25 per outcome, $24,510. Caching cuts the token bill 57%, but review is about 90% of cost, so C is 42% cheaper per outcome despite 2x token price.",
    ["cost per outcome", "worked example", "unit economics", "cost per document", "human review", "economics", "cost"]
  ),
  chunk(
    "prompt-caching",
    P.econ,
    "Prompt caching: the first cost lever",
    "Prompt caching is the first cost lever because cache-read discounts reached 90% to 97.5% in 2026. Anthropic prices cache writes at 1.25x input for the default 5-minute TTL or 2x for the 1-hour TTL. Cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2. The minimum cacheable prompt is 512 tokens on current models. Automatic caching works through a top-level cache_control, but not on Bedrock bedrock-runtime. Put stable content (system prompt, tools, schemas, reference documents) first in every prompt, track cache hit rate per workload on the cost dashboard, and check whether traffic arrives often enough to stay inside the 5-minute TTL. GPT-6.2 Astra cached input is reported at $0.40 (single source).",
    ["prompt caching", "cache", "caching", "cache reads", "cache_control", "ttl", "cost lever"]
  ),
  chunk(
    "consumption-modes",
    P.econ,
    "On-demand vs batch vs provisioned throughput",
    "Three ways to buy model capacity. On-demand pays list price per token with no commitment; use it for prototypes, spiky or unknown volume and interactive apps, and watch for rate limits and premium tiers (Opus 5.5 fast mode is $8 / $40 vs $4 / $20 standard). Batch submits jobs asynchronously at a discount; Anthropic Batches also allow up to 300K output tokens (beta). Use batch for nightly document runs, backfills and evals; latency is hours and discounts vary by vendor. Provisioned throughput reserves capacity for a fixed term and fee for steady, predictable volume or strict latency SLOs; you pay for idle capacity, so re-check the commitment when the reserved model is superseded.",
    ["batch", "provisioned throughput", "on-demand", "consumption", "capacity", "batch inference", "reserved"]
  ),
  chunk(
    "cost-optimization",
    P.econ,
    "Cost optimization strategies and hidden costs",
    "Cost optimization levers from the economics page. Prompt caching (low effort; needs a stable prefix and 512-token minimum). Model per step: up to 80x between small and frontier list prices, so small models such as Haiku 5.5 and GPT-6 Luna are 80x cheaper per input token, but each step needs an eval. Effort tuning cuts thinking tokens on easy steps. Batch processing gives a discount for asynchronous work. Provisioned capacity lowers unit cost at steady high volume. Cutting the human review rate is often the largest lever on cost per outcome. Hidden costs (human review, retries, embeddings, storage, reranking and development time) often exceed the token bill. Price for a fixed capability falls about 13x per year since 2023, but the rate is slowing.",
    ["cost optimization", "reduce cost", "save money", "hidden costs", "model per step", "token bill", "cost"]
  ),
  chunk(
    "ai-market-economics",
    P.econ,
    "AI market economics: multi-cloud models and open vs closed",
    "Market dynamics in 2026. Frontier prices converged, so differentiation among Anthropic, OpenAI, Google and Meta is capability, safety and platform reach. Exclusive pairings faded: Claude runs on the Claude API, Bedrock, Google Cloud and Microsoft Foundry, and GPT-6 Sol and GPT-6 Luna are on Bedrock for eligible customers. Kimi K3.1 Pro, the top open-weights model, scored 46 on AA Index v5 vs 58 for the top closed model, a gap narrow enough to pressure pricing. Meta, Mistral, Amazon, DeepSeek, Alibaba and Moonshot release open weights. Self-hosting has high upfront GPU cost and low marginal cost, breaking even only at high, steady volume. Indirect costs such as development and integration often run 3 to 5x direct costs in year one.",
    ["market", "open vs closed", "multi-cloud", "self-hosting economics", "tco", "total cost of ownership", "commoditization"]
  ),

  // =====================================================================
  // /genai/evaluation
  // =====================================================================
  chunk(
    "judge-calibration",
    P.evals,
    "Calibrating an LLM judge against human labels",
    "An uncalibrated LLM judge is an opinion, not a metric (2026 guidance from MLflow, Microsoft Foundry and recent papers). Measure human-human agreement first; the judge cannot be held to a higher bar than experts reach with each other. Report chance-corrected agreement, Cohen's kappa for two raters or Fleiss' kappa for several, because raw match rates overstate judge quality. Calibrate on an expert-labeled holdout stratified by length, complexity and domain and kept out of prompt tuning. A 0-5 scale gave the strongest human-LLM agreement in one 2026 study; pass/fail is simpler to audit. Swap answer order in pairwise tests, since high test-retest reliability does not rule out position bias. Pin the judge model and re-calibrate whenever the judge, rubric or domain changes.",
    ["llm as judge", "llm-as-judge", "judge calibration", "kappa", "cohen", "inter-rater agreement", "position bias", "evaluation"]
  ),
  chunk(
    "golden-sets",
    P.evals,
    "Golden sets and the evaluation gate",
    "A golden set is your own benchmark built from your task. Sample real inputs with a written sampling rule covering common cases, edge cases and known failures; have domain experts label expected outputs and record who labeled what; measure inter-annotator agreement; stratify by length, complexity and domain; keep a holdout never used for prompt tuning. Measure task accuracy per stratum against a regression floor, cost and latency per item at production effort, faithfulness and retrieval hit rate for RAG, and task completion and steps for agents. Treat every prompt, model, effort, retrieval or tool change as a release: baseline, set a floor that fails the build, run in CI, canary on a slice of traffic, and record model ID, prompt version and judge version with each score.",
    ["golden set", "eval gate", "regression floor", "evaluation", "test set", "release gate", "evals"]
  ),
  chunk(
    "benchmarks-status",
    P.evals,
    "Benchmarks: saturated vs still informative (December 2026)",
    "Benchmark status as of 2026-12-06. Saturated or retired: MMLU (mirrors exclude it from scoring), GPQA Diamond (frontier scores in the low-to-mid 90s), ARC-AGI-1, and SWE-bench Verified (OpenAI stopped reporting it in February 2026; frontier estimated at 96-97%). Do not use them to differentiate frontier models. Replaced: Humanity's Last Exam was replaced by HLE-Diamond in the Artificial Analysis Intelligence Index v5. Still informative: Terminal-Bench 4.0, Terminal-Bench-Science, FrontierCode 2.0 (private, grades merge-worthiness), SWE-bench Pro, OSWorld 2.x, CritPt v2 and AA-Omniscience. ARC-AGI-3 scores are disputed. Leaderboards moved to private test sets to resist contamination. Use public benchmarks to shortlist, then decide on your own golden set.",
    ["benchmarks", "benchmark", "mmlu", "swe-bench", "gpqa", "terminal-bench", "saturated", "hle-diamond", "osworld"]
  ),
  chunk(
    "leaderboard-snapshot",
    P.evals,
    "Leaderboard snapshot: Artificial Analysis Intelligence Index v5",
    "The Artificial Analysis Intelligence Index v5, published 2026-10-27 on majority-private test sets, scored Claude Opus 5.5 at 58, GPT-6 Astra at 57 (since superseded by GPT-6.2 Astra), GPT-6.1 Sol at 55 (since superseded by GPT-6.2 Sol) and Gemini 4 Argon at 50 (now deprecated). Google later reported Gemini 4 Carbon at 59 on the same index, which is vendor-reported. Kimi K3.1 Pro led open-weights models at 46. The snapshot predates Claude Fable 5.2, GPT-6.2 and Gemini 4 Neon, so no independent current overall ranking exists. A score published only by a model's vendor is a claim, not a measurement. Use leaderboards to shortlist two or three models and decide on your golden set.",
    ["leaderboard", "ranking", "best model", "artificial analysis", "intelligence index", "top model", "scores"]
  ),
  chunk(
    "deprecation-revalidation",
    P.evals,
    "Model version pinning and deprecation re-validation",
    "Vendors retire models on a calendar, and a retirement is an unplanned release unless you plan it. Upcoming and recent dates: o3, o3-pro and the GPT-5 family shut down on 2026-12-11 (re-validate on GPT-6.2 Sol or GPT-6.1 Terra); Gemini 4 Argon requests route to Gemini 4 Carbon after 2026-12-15, a silent model swap; Claude Opus 4.5 retires 2027-01-22 (migrate to Opus 5.5); Claude Sonnet 4.5 was retired on Anthropic platforms 2026-11-30, so calls fail; Mistral Medium 3.5 retires 2027-04-30. Pin exact model IDs, track every vendor's deprecation page with an owner, and re-run the golden set on the replacement well before the date, checking cost and latency since effort defaults differ.",
    ["deprecation", "version pinning", "pin model", "retirement", "model lifecycle", "end of life", "migration"]
  ),

  // =====================================================================
  // /agentic/whats-new
  // =====================================================================
  chunk(
    "agentic-headlines",
    P.agentNew,
    "Agentic AI: what changed by 2026-12-06",
    "Agentic AI headlines as of 2026-12-06. MCP spec 2026-07-28 made the protocol stateless, and MCP is governed by the Linux Foundation's Agentic AI Foundation (AAIF). A2A reached 1.0 in March 2026 and joined AAIF in August 2026. Framework consolidation: Microsoft Agent Framework replaced AutoGen and Semantic Kernel agents, Google ADK 2.0 went GA, and the OpenAI Assistants API was retired 2026-08-26. Agents got identities and policy engines: Entra Agent ID, AgentCore Identity and Policy, Google Agent Identity, and AWS IAM for agents (preview). Computer use passed the OSWorld human baseline early in 2026, and Claude in Chrome went GA in August. An effort setting replaces separate reasoning models.",
    ["agentic", "agents", "what changed", "whats new", "what's new", "agentic ai 2026", "headlines"]
  ),
  chunk(
    "workflow-vs-agent",
    P.agentNew,
    "Workflow vs agent: default to a workflow",
    "Default to a workflow. Most production value comes from fixed workflows with model calls inside them. Choose a workflow when the steps are known in advance, the same input should take the same path and auditors need a predictable trace: document extraction, classification, routing, summarization pipelines, scheduled reports. Choose an agent, where the model picks the next step and tools, only when the path depends on what the model finds and the number of steps is not known up front: research across sources, coding tasks, open-ended investigation, multi-system troubleshooting. Agents cost more per task, are harder to test and need tighter permissions. A hybrid works well: fixed intake and validation, an agent step to gather missing evidence, then fixed approval and write-back.",
    ["workflow vs agent", "workflow", "agent", "when to use an agent", "deterministic", "agentic workflow"]
  ),
  chunk(
    "agent-frameworks-2026",
    P.agentNew,
    "Agent frameworks and SDKs, December 2026",
    "Agent framework status in December 2026. Claude Agent SDK (Python, TypeScript) is Claude Code's agent loop as a library: built-in tools, hooks, subagents, MCP, permissions, sessions, skills and plugins. Claude Managed Agents is Anthropic's hosted harness (public beta 2026-04-08). OpenAI recommends the Responses API and Agents SDK, which added native sandboxing in April 2026. Microsoft Agent Framework succeeds AutoGen and Semantic Kernel agents. Google ADK 2.0 went GA for Python (2026-05-19), Go (2026-06-30) and TypeScript (2026-08-21). AWS Strands Agents is at Python v1.69.0 (2026-12-03). LangGraph is still 1.x (1.2.24, 2026-11-20); 1.2 added per-call approvals, built-in MCP and node timeouts. CrewAI v1.15.38 made gpt-6-luna its default model.",
    ["frameworks", "agent frameworks", "claude agent sdk", "langgraph", "google adk", "strands", "crewai", "openai agents sdk", "sdk"]
  ),
  chunk(
    "agent-memory-multiagent",
    P.agentNew,
    "Agent memory, multi-agent patterns and human-in-the-loop",
    "Memory and multi-agent patterns in 2026. Managed memory is a platform feature: AgentCore Memory offers episodic memory with Cedar-governed, tenant-partitioned access (fine-grained access control 2026-08-28). File-based project memory, such as .claude/ skills and memory files loaded by the Claude Agent SDK, is common for coding agents. Decide retention and access rules before choosing a memory product. Orchestrator plus specialized subagents is the dominant multi-agent pattern (Claude Agent SDK subagents, ADK 2.0 graph workflows, LangGraph graphs, Microsoft Agent Framework workflows). Human-in-the-loop is a framework primitive: permission modes and hooks in the Claude Agent SDK, per-call approvals in LangGraph 1.2, and A2A input-required and auth-required task states.",
    ["agent memory", "memory", "multi-agent", "orchestrator", "subagents", "human in the loop", "human-in-the-loop"]
  ),
  chunk(
    "agent-security-owasp",
    P.agentNew,
    "Agent security: OWASP Agentic Top 10 and tool permissioning",
    "Agent security in December 2026. The OWASP Top 10 for Agentic Applications (2026) ranks ASI01 Agent Goal Hijack first: indirect prompt injection through email, documents and tickets. ASI02 is tool misuse and ASI10 is rogue agents. Model hardening alone does not solve prompt injection; the standard recommendation is defense in depth with least-privilege tools, policy enforced outside the model, and human approval for high-risk actions. Tool permissioning options: policy engines outside agent code (AgentCore Policy in Cedar, AWS Greenlight in preview) and permission modes per tool (Claude Agent SDK). MCP tool annotations are hints, not enforcement. Ask vendors how they defend against indirect prompt injection from documents, email and tickets.",
    ["agent security", "owasp", "goal hijack", "prompt injection", "asi01", "tool permissioning", "least privilege"]
  ),
  chunk(
    "agent-identity",
    P.agentNew,
    "Agent identity across Microsoft, AWS and Google",
    "Agent identity offerings in December 2026. Microsoft: Entra Agent ID makes agent identities directory objects (GA reported April to May 2026); governance features need an Agent 365 license. AWS: AgentCore Identity (GA October 2025) and AWS IAM for agents (preview, 2026-12-01), which gives each agent or workload its own verifiable identity usable in IAM policies and visible in CloudTrail, working with EKS, AgentCore Runtime and AgentCore Gateway; IAM Credential Broker is also in preview. Google: Agent Identity, Agent Registry and Agent Gateway on the Gemini Enterprise Agent Platform (announced 2026-04-22). Cross-cloud agent identity federation remains the main gap. Ask which identity an action ran under and whether it can be revoked without breaking other agents.",
    ["agent identity", "entra agent id", "iam for agents", "agentcore identity", "identity", "non-human identity", "workload identity"]
  ),
  chunk(
    "agent-observability",
    P.agentNew,
    "Agent observability, evaluation and computer use",
    "Agent observability and evaluation in 2026. Traces follow OpenTelemetry GenAI semantic conventions (agent spans such as invoke_agent and execute_tool), which are widely emitted but still at Development status, not Stable. Managed evaluation on AWS: AgentCore Evaluations (GA 2026-03-31) and AgentCore A/B testing (GA 2026-06-17). Vendor launches cite agent benchmarks such as Agents' Last Exam, AutomationBench, OSWorld and Terminal-Bench. At re:Invent 2026 AWS added CloudWatch Observations (preview), CloudWatch Omni agent experiments and cost, and AgentCore fleet cost visibility. For computer use, Claude Opus 5.5 reports 81.8% on OSWorld 2.1 (vendor-reported); run browser agents in isolated sessions and require approval before submitting forms or payments.",
    ["agent observability", "opentelemetry", "tracing", "agent evaluation", "computer use", "browser agents", "otel"]
  ),
  chunk(
    "agent-vendor-questions",
    P.agentNew,
    "Questions to ask an agent vendor",
    "Questions to ask any agent vendor, from the Agentic What's New page. Is this a workflow or an agent, and where does the model decide the next step? Which model and exact version does it call, how is the version pinned, and what happens at end of life? Which MCP and A2A versions do you support, including MCP 2026-07-28? What identity does the agent act under: its own, the user's, or a shared service account? Where is tool permissioning enforced: prompt, code or a policy engine outside the model? Which actions require human approval? How do you defend against indirect prompt injection? Do you emit OpenTelemetry GenAI traces? What does a task cost at our volume? Which components are GA, preview, or HIPAA eligible?",
    ["vendor questions", "questions to ask", "agent vendor", "due diligence", "procurement", "evaluate a vendor"]
  ),

  // =====================================================================
  // /genai/protocols
  // =====================================================================
  chunk(
    "mcp-spec",
    P.protocols,
    "MCP spec version 2026-07-28 (stateless)",
    "The current MCP (Model Context Protocol) spec version is 2026-07-28, released 2026-07-28 after a release candidate on 2026-05-21. It made MCP stateless: it removes the initialize handshake and session header, adds a mandatory server/discover call, and carries the protocol version per request in _meta. Stateless servers are easier to load-balance behind ordinary HTTP infrastructure. MCP now has a formal feature deprecation policy with at least 12 months notice. Extensions include MCP Apps (UI), Enterprise-Managed Authorization and file transfer work. Transports are stdio and Streamable HTTP. Earlier spec versions 2024-11-05, 2025-03-26, 2025-06-18 and 2025-11-25 are superseded. Ask vendors whether they support MCP 2026-07-28.",
    ["mcp", "mcp spec", "spec version", "model context protocol", "2026-07-28", "server/discover", "stateless", "mcp version"]
  ),
  chunk(
    "mcp-governance",
    P.protocols,
    "MCP governance: Agentic AI Foundation (Linux Foundation)",
    "MCP won the tool-integration layer. Anthropic donated MCP to the Agentic AI Foundation (AAIF) under the Linux Foundation on 2025-12-09, so it is vendor-neutral and no longer Anthropic's protocol. It has an open SEP (proposal) process, an expanded maintainer team (April 2026) and a predictable release cycle announced 2026-11-11. MCP is the default way to connect agents to tools: LangGraph 1.2 has built-in MCP, the Claude Agent SDK supports it, and Amazon Bedrock AgentCore Gateway accepts MCP targets. The planning question is no longer whether to adopt MCP but how to govern which MCP servers your agents may call. MCP tool annotations are hints, not enforcement, so security must be enforced elsewhere.",
    ["mcp governance", "aaif", "agentic ai foundation", "linux foundation", "mcp", "tool integration", "mcp servers"]
  ),
  chunk(
    "a2a-protocol",
    P.protocols,
    "A2A (Agent2Agent) 1.0",
    "A2A (Agent2Agent) lets an agent hand a task to another agent built on a different framework or run by another team. Version 1.0 shipped in March 2026 with signed Agent Cards (a published, signed description so callers can verify who they delegate to), multi-tenancy and multiple transports. Version 1.0.1 followed in May 2026 and 1.1 is in release candidate. A2A moved into the Agentic AI Foundation in August 2026, alongside MCP, and the project reports more than 150 supporting organizations. Task states include input-required and auth-required, the human-in-the-loop and authorization hooks. A2A v0.2 and v0.3 are superseded. The older Agent Communication Protocol (ACP) merged into A2A in August 2025, so ACP is legacy.",
    ["a2a", "agent2agent", "agent to agent", "agent card", "acp", "a2a 1.0", "multi-agent protocol"]
  ),
  chunk(
    "protocol-identity-telemetry",
    P.protocols,
    "Identity and telemetry around agent protocols",
    "There is no single agent-identity standard yet. Implementations combine OAuth 2.1 with PKCE, resource indicators (RFC 8707), token exchange (RFC 8693) and an IETF on-behalf-of draft for agents (single source). For telemetry, OpenTelemetry GenAI semantic conventions define agent spans such as invoke_agent and execute_tool; they are widely emitted but still at Development status, so expect attribute names to change and ask vendors which version they emit. Security: the OWASP Top 10 for Agentic Applications (2026) ranks Agent Goal Hijack first, meaning indirect prompt injection through emails, documents, tickets and tool outputs; enforce policy outside the model. Protocol comparison: MCP for tools and context, A2A for delegating tasks across teams or vendors, function calling for simple single-model tool use.",
    ["oauth", "agent identity standard", "opentelemetry", "telemetry", "protocol comparison", "function calling", "rfc 8693"]
  ),

  // =====================================================================
  // /services/bedrock
  // =====================================================================
  chunk(
    "bedrock-models-2026",
    P.bedrock,
    "Amazon Bedrock model catalog and prices, December 2026",
    "Amazon Bedrock is AWS's managed multi-provider model service, updated for re:Invent 2026. Providers listed on the Bedrock endpoint availability page include AI21, Amazon (Nova 2, Ergo), Anthropic, Cohere, DeepSeek, Google (Gemma), Luma, Meta, MiniMax, Mistral, Moonshot, NVIDIA, OpenAI (GPT-6 family, gpt-oss), Qwen, Stability, TwelveLabs, Writer, xAI and Z.AI. Prices per million tokens (vendor list prices; confirm the Bedrock price per Region): Claude Fable 5.2 $8 / $40, Claude Opus 5.5 $4 / $20 (default for most workloads), Claude Sonnet 5.5 $2 / $10, Claude Haiku 5.5 from $0.10 / $0.50, Amazon Ergo $1 / $3, grok-4.7 $2 / $6. GPT-6 Sol and Luna are offered to eligible customers.",
    ["bedrock", "amazon bedrock", "bedrock models", "bedrock pricing", "bedrock catalog", "aws models", "providers"]
  ),
  chunk(
    "bedrock-reinvent",
    P.bedrock,
    "Bedrock announcements at AWS re:Invent 2026",
    "Bedrock news from AWS re:Invent 2026 (Las Vegas, Nov 30 to Dec 4). Amazon Ergo is available on Bedrock with open weights at $1 / $3 per million tokens. Claude Managed Agents for Amazon Bedrock (preview) is an AWS-operated Anthropic agent harness in your AWS account with IAM access control; data is not shared with Anthropic. Claude on-premises via AWS AI Factories runs Claude through Bedrock inside your own data center. Amazon Bedrock Gateway (gated preview) sets dollar spend limits per user, group or IAM role across all Bedrock models, logged in CloudTrail. Smart routing (gated preview) picks the best-fit model within a family to cut cost. OpenAI GPT-6 Cyber is on Bedrock for eligible customers, with up to $25M in AWS credits.",
    ["bedrock", "re:invent", "re:invent 2026", "bedrock gateway", "smart routing", "claude managed agents", "ai factories"]
  ),
  chunk(
    "bedrock-rag-guardrails",
    P.bedrock,
    "Bedrock Managed Knowledge Base, S3 Vectors and Guardrails",
    "Amazon Bedrock Managed Knowledge Base (GA 2026-06-17) is fully managed RAG with 6 connectors, managed vector storage, Smart Parsing and an Agentic Retriever; automatic sync scheduling was added 2026-09-04. For simple RAG over SharePoint, Confluence or S3, start there before hand-assembling Knowledge Bases plus a vector store. Amazon S3 Vectors (GA 2025-12-02, 14 Regions) is the lowest-cost vector storage at scale and integrates with Knowledge Bases; choose OpenSearch or Databricks Vector Search for high QPS or hybrid search. Bedrock Guardrails (content filters, PII, topic controls, contextual grounding) is now integrated into AgentCore policy (2026-06-17). For provable business rules, enforce outside the model with AgentCore Policy and pilot AWS Greenlight.",
    ["knowledge base", "managed knowledge base", "s3 vectors", "guardrails", "bedrock guardrails", "rag", "vector store"]
  ),
  chunk(
    "bedrock-agents-classic",
    P.bedrock,
    "Bedrock Agents Classic vs AgentCore and Bedrock cost controls",
    "Amazon Bedrock Agents was renamed Amazon Bedrock Agents Classic and is reported to be in maintenance. Start new agent builds on Amazon Bedrock AgentCore (Runtime, Gateway, Identity, Policy, Evaluations, harness), not Classic. If Claude is the chosen model and you want AWS to operate the harness, evaluate Claude Managed Agents for Amazon Bedrock (preview). Bedrock pricing modes are on-demand per token, batch, and Provisioned Throughput; legacy models can move to higher extended-access pricing before end of life. Cost controls: Bedrock Gateway spend limits and smart routing (gated preview), plus AgentCore fleet cost visibility for chargeback. Route easy steps to Claude Haiku 5.5 or Amazon Ergo. Code samples use the Converse API without temperature or top_p.",
    ["bedrock agents", "agents classic", "agentcore", "bedrock cost", "provisioned throughput", "converse api", "new agent build"]
  ),
  chunk(
    "bedrock-lifecycle",
    P.bedrock,
    "Bedrock model lifecycle and 2026 end-of-life dates",
    "Bedrock's new model lifecycle policy applies to models launched on or after 2026-09-07: each model card shows an end-of-life no-sooner-than date and a 6-month or 45-day Legacy period. Legacy-state models block new fine-tuning jobs and can move to higher public extended access pricing. In 2026 Bedrock retired Claude 3 Haiku, Claude 3 Sonnet, Claude 3.5 Sonnet and Claude 3.7 Sonnet (2026-09-10 to 2026-11-27 by Region), Claude Sonnet 4 (2026-10-14), Nova Canvas and Nova Reel (2026-09-30) and Nova Sonic v1 (2026-09-14). Claude Opus 4.1 ends 2027-01-08, Claude Sonnet 4.5 on 2027-04-08 and Claude Opus 4.5 on 2027-05-23. Llama 3.x and Llama 4 models on Bedrock reach end of life 2027-03-30.",
    ["bedrock lifecycle", "end of life", "eol", "model lifecycle", "legacy", "retired", "bedrock retirement"]
  ),

  // =====================================================================
  // /services/agentcore
  // =====================================================================
  chunk(
    "agentcore-status",
    P.agentcore,
    "AgentCore in December 2026: components and status",
    "Amazon Bedrock AgentCore status as of re:Invent 2026. Runtime, Memory, Gateway, Identity, Observability, Code Interpreter and Browser have been GA since 2025-10-13. AgentCore Policy (Cedar-based, enforced outside agent code) went GA 2026-03-03. AgentCore Evaluations went GA 2026-03-31. AgentCore harness (config-defined agents) and optimization recommendations with A/B testing went GA 2026-06-17. Memory fine-grained access control (episodic memory, tenant-partitioned access) arrived 2026-08-28. AgentCore connections (simpler external tool integration) is in preview from November 2026. December 2026 adds fleet cost visibility, AWS IAM for agents (preview), AWS Greenlight (preview) and Claude Managed Agents for Amazon Bedrock (preview). AgentCore is on the AWS HIPAA eligible list.",
    ["agentcore", "bedrock agentcore", "agentcore status", "agentcore policy", "agentcore evaluations", "agentcore harness", "agent runtime"]
  ),
  chunk(
    "agentcore-policy-identity",
    P.agentcore,
    "AgentCore Policy, Greenlight and IAM for agents",
    "AgentCore Policy (GA 2026-03-03) is a Cedar-based policy engine that sits outside agent code, so a prompt-injected agent cannot rewrite its own limits. Bedrock Guardrails is integrated into AgentCore policy (2026-06-17). For rules that must be provably followed, such as claims or prior authorization, pilot AWS Greenlight (preview): rules written in natural language are converted to deterministic rules and enforced by an engine outside the agent, which also proposes new rules after deployment. Never rely on prompt instructions alone. AWS IAM for agents (preview, 2026-12-01) gives each agent its own verifiable identity in IAM policies and CloudTrail, working with EKS, AgentCore Runtime and Gateway in all commercial Regions. It answers which agent did this.",
    ["agentcore policy", "cedar", "greenlight", "aws greenlight", "iam for agents", "policy engine", "automated reasoning"]
  ),
  chunk(
    "agentcore-foundation",
    P.agentcore,
    "AgentCore as the foundation every agent runs on",
    "In the Academy, agents are just code until they run on AgentCore. Every agent runs on the same foundation: Runtime (serverless execution tuned for agent workloads), Gateway (unified API and model access layer, versioned HTTP endpoints, MCP targets), Memory (short and long-term context), Tools (managed registry and sandboxed execution), Identity (auth, permissions, credential vending with Okta, Entra or Cognito) and Observability and Policy (tracing, metrics, evaluation, guardrails via OpenTelemetry to CloudWatch or X-Ray). Path to production: develop locally with Strands, LangGraph or Microsoft Agent Framework; wrap in an agent_handler(payload); register and configure runtime, identity and tools; deploy through dev, staging and prod; observe and improve with versioned rollbacks.",
    ["agentcore", "agent runtime", "agentcore gateway", "deploy an agent", "agent deployment", "agentcore memory", "production agents"]
  ),

  // =====================================================================
  // /services/nova
  // =====================================================================
  chunk(
    "nova-winddown",
    P.nova,
    "Amazon Nova wind-down: what survived in 2026",
    "In 2026 Amazon wound down most Nova models and moved the work to a Frontier Model Research team. Retained: Nova 2 Lite (fast, cost-effective workhorse), Nova 2 Sonic (real-time speech-to-speech), Nova Forge (custom model training) and Nova Act (UI automation agents, HIPAA eligible). Retired or wound down: Nova Premier, Nova Omni, Nova Canvas, Nova Reel and Nova Sonic v1. Nova Canvas and Nova Reel reached end of life on Bedrock 2026-09-30; Nova Sonic v1 on 2026-09-14 (replace with Nova 2 Sonic). Replace Nova Premier with Amazon Ergo or partner models on Bedrock, and Canvas and Reel with partner image and video models. Do not start new builds on a retired model; check each model card's end-of-life date.",
    ["nova", "amazon nova", "nova 2 lite", "nova premier", "nova act", "nova forge", "nova sonic", "wind-down"]
  ),
  chunk(
    "amazon-ergo",
    P.nova,
    "Amazon Ergo: Amazon's first open-weight model",
    "Amazon Ergo (Ergo-1.0) was released 2026-12-01 at AWS re:Invent as Amazon's first open-weight model. It is an agentic reasoning model aimed at software engineering and agents. It is served on Amazon Bedrock on Trainium3 at $1.00 / $3.00 per million input / output tokens, runs with Zero Data Retention and Zero Operator Access on Bedrock, and its weights are also downloadable for self-hosting. It is the first Amazon model you can run both managed and self-hosted at low token cost, and a credible default for coding and agent workloads where Claude-class cost is too high. For data that cannot leave a facility, Ergo self-hosted is one option alongside Claude on-premises via AWS AI Factories; both are new, so run a proof of concept first.",
    ["ergo", "amazon ergo", "open weights", "open-weight", "ergo-1.0", "self-host", "amazon model"]
  ),
  chunk(
    "aws-frontier-agents",
    P.nova,
    "AWS frontier agents: Kiro, Ops Agent and Continuum",
    "AWS frontier agents are long-running agents for development, security and operations, and two of the original three were renamed or absorbed in 2026. Kiro, the development agent and agentic IDE, is GA and HIPAA eligible (excluding Kiro Web); Shared Kiro Crew (re:Invent 2026) adds a team-shared agent workspace with shared memory, skills and schedules. AWS Security Agent was absorbed into AWS Continuum on 2026-06-17; at re:Invent 2026 Continuum added discovery and security of AI agents (gated preview) and continuous pentest. AWS DevOps Agent was renamed AWS Ops Agent on 2026-12-02, adding networking (preview), FinOps, AI workload operations, code-change risk analysis and cross-team incident response. Update internal docs that use the old names.",
    ["kiro", "ops agent", "devops agent", "continuum", "security agent", "frontier agents", "kiro crew"]
  ),

  // =====================================================================
  // re:Invent 2026 roundup (cloud guide)
  // =====================================================================
  chunk(
    "reinvent-roundup",
    P.cloud,
    "What was announced at AWS re:Invent 2026",
    "AWS re:Invent 2026 ran in Las Vegas from Nov 30 to Dec 4, 2026, with Matt Garman's CEO keynote on 2026-12-01. Headline announcements: Amazon Ergo, Amazon's first open-weight model, on Bedrock at $1 / $3; Claude on-premises via AWS AI Factories; Claude Managed Agents for Amazon Bedrock (preview); OpenAI GPT-6 Cyber on Bedrock for eligible customers; Amazon Bedrock Gateway spend limits and smart routing (gated preview); AWS Greenlight automated-reasoning guardrails (preview); AWS IAM for agents (preview); AWS Context (GA); Amazon Athena powered by DuckDB (preview); Trainium3SR inference and Trainium4 (coming 2027); EC2 P7-VeraRubin instances; AWS Ops Agent (renamed from DevOps Agent); Shared Kiro Crew; and CloudWatch Observations (preview).",
    ["re:invent", "re:invent 2026", "reinvent", "announced", "announcements", "aws news", "keynote", "what was announced"]
  ),
  chunk(
    "reinvent-agents",
    P.cloud,
    "re:Invent 2026 agent announcements: identity, guardrails, cost",
    "Agent announcements at re:Invent 2026. AWS Greenlight (preview) converts natural-language rules to deterministic rules enforced outside the agent, the strongest AWS answer to proving an agent stayed in bounds. AWS IAM for agents (preview) gives each agent or workload a verifiable identity in IAM policies and CloudTrail, with EKS support in preview and IAM Credential Broker in preview. AgentCore fleet cost visibility and AI Cost Governance support chargeback. AgentCore connections (preview) simplify external tool integration; AgentCore payments supports agent-initiated e-commerce. CloudWatch Observations (preview) and CloudWatch Omni agent experiments add agent observability. AWS Continuum for agents (gated preview) discovers shadow agents. Project C2 uses agentic AI plus automated reasoning to find software bugs.",
    ["re:invent", "re:invent 2026", "agents", "greenlight", "iam for agents", "continuum", "agent announcements"]
  ),
  chunk(
    "reinvent-data-compute",
    P.cloud,
    "re:Invent 2026 data and compute announcements",
    "Data foundation and compute news from re:Invent 2026. AWS Context (GA) is a living context graph of how company data connects, giving agents shared business definitions and traceable sources; creating context graphs is free. Amazon Athena powered by DuckDB (preview) claims up to 2x faster and up to 50% lower cost on large jobs. AWS Glue Data Catalog can discover assets in Snowflake Horizon and Databricks Unity Catalog. Aurora PostgreSQL integrates with S3 Tables (Iceberg) and adds database branching (preview). S3 Tables gained direct streaming ingestion (PutRows), and S3 Files can be mounted by agents outside a VPC. Compute: Trainium3SR pairs Trainium3 with an SRAM-based chip for inference; Trainium4 is coming in 2027; EC2 P7-VeraRubin and P7-Rubin bring NVIDIA Vera Rubin; six Graviton5 instance types.",
    ["re:invent", "aws context", "athena duckdb", "glue data catalog", "trainium", "s3 tables", "snowflake", "data foundation"]
  ),
  chunk(
    "aws-renames",
    P.cloud,
    "AWS, Azure and Google service renames to know",
    "Service renames for stale-content checks, December 2026. AWS DevOps Agent became AWS Ops Agent (2026-12-02). Amazon Quick became AWS Quick and Amazon Quick Sight became AWS Quick Sight. The contact center product became Amazon Connect Customer, with Amazon Connect now the family name. Amazon Bedrock Agents became Bedrock Agents Classic. Amazon Q Business, Amazon Kendra and Bedrock Agents Classic are reported in maintenance with no new customers (secondary source; confirm with AWS); use AWS Quick or Bedrock Managed Knowledge Base for new work. Amazon CodeWhisperer was absorbed into Amazon Q Developer (2024), whose IDE plugins sunset 2027-04-30. AgentCore Gateway is a tool and MCP gateway, not a model router. AWS Security Agent was absorbed into AWS Continuum (2026-06-17). Amazon SageMaker (ML service) is now Amazon SageMaker AI. Azure AI Foundry (earlier Azure AI Studio) is now Microsoft Foundry; Azure AI Services became Foundry Tools; Azure AI Document Intelligence is now Azure Document Intelligence; Azure AI Agent Service is Foundry Agent Service. Vertex AI became the Gemini Enterprise Agent Platform; Generative AI on Vertex AI became Generative AI on Agent Platform.",
    ["renamed", "rename", "renames", "new name", "microsoft foundry", "azure ai foundry", "ops agent", "aws quick", "vertex ai"]
  ),

  // =====================================================================
  // /executive/tech/cloud: capability matrix (Rosetta)
  // =====================================================================
  chunk(
    "rosetta-models-agents",
    P.cloud,
    "Cloud Rosetta: model access and agent runtimes across AWS, Azure, GCP, Databricks",
    "Find a capability and read across clouds. Foundation model access: AWS Amazon Bedrock (plus Claude on-premises via AWS AI Factories); Azure Microsoft Foundry (Foundry Models, 11,000+ models, model router, MAI models); GCP Model Garden in the Gemini Enterprise Agent Platform; Databricks Model Serving with pay-per-token Foundation Models, and Agent Bricks model choice across OpenAI, Anthropic, Gemini, Qwen, Kimi and Grok. Agent runtime: AWS Amazon Bedrock AgentCore (GA) and Claude Managed Agents for Bedrock (preview); Azure Foundry Agent Service (GA) with Foundry on AKS (preview); GCP Agent Development Kit (ADK), Agent Engine, Memory Bank and Agent Gateway; Databricks Agent Bricks, Omnigent, an agent memory service on Lakebase and Unity Catalog MCP support.",
    ["rosetta", "cloud comparison", "aws vs azure", "azure", "gcp", "databricks", "agent runtime", "foundry agent service", "agent bricks"]
  ),
  chunk(
    "rosetta-ocr-docs",
    P.cloud,
    "OCR and document AI across AWS, Azure, GCP and Databricks",
    "OCR and document intelligence by cloud. AWS: Amazon Textract (OCR, forms, tables; HIPAA eligible) and Amazon Bedrock Data Automation (multimodal document, image, audio and video to structured output; GA 2025-03-03), plus Managed Knowledge Base Smart Parsing. Azure: Azure Document Intelligence (text, key-value pairs, tables) and Azure Content Understanding (documents, images and video to structured data), both Foundry Tools. GCP: Document AI and Document AI Warehouse (both covered by the Google Cloud BAA). Databricks: ai_parse_document (GA 2026-04-16), ai_extract and ai_classify, the Agent Bricks AI Functions, which keep the pipeline in SQL under Unity Catalog and are listed for PHI. Decision rule: build a labeled golden set before choosing an extraction service.",
    ["ocr", "document ai", "textract", "databricks ocr", "ai_parse_document", "document intelligence", "bedrock data automation", "databricks", "extraction"]
  ),
  chunk(
    "rosetta-rag-data",
    P.cloud,
    "RAG, vector search and data platforms across clouds",
    "RAG and vector search by cloud. AWS: Bedrock Managed Knowledge Base (GA), Bedrock Knowledge Bases, Amazon S3 Vectors (GA) and the OpenSearch Service vector engine. Azure: Foundry IQ (SharePoint indexed source GA, knowledge graphs and Microsoft-Retriever-1 in preview). GCP: RAG Engine and Vector Search. Databricks: Vector Search (Standard, Storage Optimized, High QPS, Reranker, Full-Text). Data platforms: AWS has S3 (S3 Tables for Iceberg, S3 Vectors), Redshift, Athena (DuckDB engine preview), Glue Data Catalog, Lake Formation and the next-generation Amazon SageMaker; Azure has Microsoft Fabric and OneLake; GCP has Cloud Storage and BigQuery with Gemini in BigQuery; Databricks runs a lakehouse on Delta Lake and Iceberg governed by Unity Catalog.",
    ["vector search", "rag", "foundry iq", "fabric", "bigquery", "unity catalog", "lakehouse", "data platform"]
  ),
  chunk(
    "rosetta-governance-ops",
    P.cloud,
    "Governance, identity, monitoring and cost tools across clouds",
    "Governance and operations by cloud. Identity: AWS IAM and AWS IAM for agents (preview); Microsoft Entra Agent ID; GCP Identity and IAM with Agent Gateway; Databricks Unity Catalog and Contextual Policies. Guardrails and governance: AWS Bedrock Guardrails, AgentCore Policy and Evaluations, AWS Greenlight (preview), AWS Context; Azure Foundry tracing, evaluations and safety controls (GA), Microsoft Purview AI data security, Agent 365; GCP semantic governance, content security and agent evaluation; Databricks Unity Catalog, Unity AI Gateway, AI Guardrail and LakeWatch. Monitoring: AgentCore Observability and CloudWatch Observations (preview); Foundry tracing; GCP Traces, Topology and Online monitoring. Cost tools: Bedrock Gateway spend limits (gated preview) and AgentCore fleet cost visibility; Agent 365 cost management (preview); Databricks Unity AI Gateway.",
    ["governance", "cost tools", "monitoring", "purview", "entra", "unity ai gateway", "spend limits", "finops"]
  ),
  chunk(
    "cloud-decision-rules",
    P.cloud,
    "Decision rules: which cloud AI service to use",
    "Decision rules for cloud AI design reviews. The client's existing cloud wins: build where their data, identity and BAA already live. Follow data gravity: on AWS with Snowflake, keep Snowflake as system of record, run Bedrock and AgentCore in the AWS account, share tables as Iceberg in S3, and use Glue Data Catalog discovery of Snowflake Horizon. Check BAA and HIPAA eligibility by service name. For new agents on AWS, start on AgentCore. Enforce provable rules outside the model with AgentCore Policy and pilot Greenlight. Use Databricks Agent Bricks when data already lives in a lakehouse; use Microsoft Foundry for Microsoft 365 and Entra estates; use the Gemini Enterprise Agent Platform for Gemini-first or BigQuery shops. If data cannot leave a facility, run a proof of concept.",
    ["decision rules", "which cloud", "choose a cloud", "snowflake", "data gravity", "cloud selection", "when to use"]
  ),
  chunk(
    "hipaa-baa-cloud",
    P.cloud,
    "HIPAA eligibility and BAA coverage by cloud",
    "Healthcare payer lens: a BAA covers only services named in scope, and preview features are generally out of scope for PHI. AWS (HIPAA list updated 2026-11-16): Amazon Bedrock, Bedrock AgentCore, SageMaker AI, Textract, Comprehend Medical, Transcribe (with HealthScribe), HealthLake, S3, Redshift, Athena, Glue, Lambda, EKS, Kiro (excluding Kiro Web) and Nova Act are eligible. AWS Context, AWS Greenlight, Bedrock Gateway and Claude Managed Agents are not on the list; do not use them with PHI until listed. Azure includes the HIPAA BAA by default through the Data Protection Addendum. Google Cloud covers the Gemini Enterprise Agent Platform, Document AI, Speech-to-Text and BigQuery, but excludes pre-GA offerings. Databricks requires the compliance security profile on every PHI workspace.",
    ["hipaa", "baa", "phi", "hipaa eligible", "healthcare", "compliance security profile", "payer"]
  ),
  chunk(
    "cloud-vp-questions",
    P.cloud,
    "Questions an AI leader should ask in any cloud AI design review",
    "Questions for any cloud AI design review, from the Cloud Services Guide. Which cloud is the client on today, and where do claims and member data live? Is every service on the provider's HIPAA eligible or BAA covered list, by its current name? Which components are preview or gated preview, and what is the plan if they change? Is the chosen model available on the client's cloud and Region, and what is its end-of-life date and migration owner? Are business rules enforced in the prompt or outside the model? Does each agent have its own identity traceable in the audit log? Who sets per-team AI spend limits? Is there a labeled golden set for document extraction? Does Snowflake have its own BAA? Is any part built on a service in maintenance mode?",
    ["design review", "questions", "vp questions", "cloud review", "checklist", "what to ask"]
  ),

  // =====================================================================
  // /executive/tech hub and TechKit
  // =====================================================================
  chunk(
    "tech-13-steps",
    P.techHub,
    "The 13-step solution architecture method",
    "The Executive Tech section teaches a 13-step solution architecture method in four groups. Frame: 1 Decision (what business decision does this feed, and is it worth building), 2 Non-functional requirements (speed, scale, accuracy, availability as numbers), 3 Data classes and trust boundaries. Build: 4 Data architecture, 5 Compute and orchestration, 6 AI layer (models, pattern, quality control), 7 Integration, 8 Identity and access. Run: 9 Observability, 10 Release and environments, 11 Resilience, 12 Cost model (cost per outcome and levers). Hand off: 13 The artifact. Every step narrows the next, so by the time a service is named the constraints have already decided it. The architecture question is never which services; it is where the trust boundaries sit and which stage fails first.",
    ["13 steps", "solution architecture", "architecture method", "executive tech", "framework", "steps", "frame build run"]
  ),
  chunk(
    "running-example",
    P.techHub,
    "Running example: 40,000 provider contracts",
    "The Executive Tech running example: a health plan sends 40,000 provider contracts, mostly scanned PDFs, and wants every rate, term and termination clause extracted with a page citation, searchable by analysts and fed into claims configuration. The flow: upload through client SSO or SFTP with a 202 and job id; land in versioned, encrypted object storage in a private network; a storage event queues the job for a workflow engine; asynchronous OCR reads pages; a small model classifies the document; structure-aware chunking; a larger model extracts fields with citation and confidence; plain code validates; low-confidence items go to human review; approved terms go to a relational database and clause embeddings to a vector index; a webhook delivers; every stage emits metrics. Numbers are illustrative.",
    ["running example", "provider contracts", "document extraction", "pipeline", "contract extraction", "health plan", "40,000"]
  ),
  chunk(
    "where-it-fails-first",
    P.techHub,
    "Where it fails first, and three ready answers",
    "In the running example, the system fails first on model rate limits during the 40,000-contract backlog. That is why everything after upload is queue-driven: throughput is set by the provider's limit, not by how many servers you start; adding compute past the limit only adds cost and 429 errors. Three ready answers. What breaks first at scale? Concurrency against model rate limits, not compute; the answer is batching and routing, not bigger instances. What is technical debt in an AI system? Undocumented prompts and missing evaluation sets; it compounds faster than code debt because the system appears to work while quietly getting worse. What would you change if you started again? Chunking on document structure should have been the first design decision, not the third.",
    ["fails first", "rate limits", "429", "technical debt", "what breaks at scale", "scale", "bottleneck"]
  ),

  // =====================================================================
  // /executive/tech/architecture
  // =====================================================================
  chunk(
    "arch-decision-buybuild",
    P.techArch,
    "Step 1: decision first, and build, buy or partner per component",
    "Step 1 frames the decision: problem and owner, the decision fed, a measured baseline, a business success metric, stakeholders, scope and phasing, constraints and written assumptions. Example: 12 analysts key contract rates by hand, three weeks per cycle with about 4% configured wrong; the target is three days. Asking which of 200 requested fields drive a payment decision cuts phase one to about 40, halving scope and doubling the accuracy you can promise. Build, buy or partner per component: buy commodity capability (OCR as a managed service), build the differentiator (extraction logic and the payer-contract ontology), and integrate with a system of record (never replace the claims system). Negotiate exit terms (export format, deletion, transition) before signing.",
    ["build vs buy", "build or buy", "decision", "scope", "baseline", "partner", "step 1"]
  ),
  chunk(
    "arch-nfrs",
    P.techArch,
    "Step 2: non-functional requirements as numbers",
    "Step 2 writes non-functional requirements as numbers, because assumed NFRs are where fixed-price work loses money. Categories with running-example targets: performance (search under 2 seconds at p95), throughput (40,000 backlog in 2 weeks, then about 500 a month), accuracy (95% on critical rate fields, every value cited), availability (99.9% in business hours), recoverability (RTO 8 hours, RPO 1 hour), security, compliance (HIPAA, BAA, US-only data), retention, maintainability, accessibility (WCAG 2.1 AA), cost per outcome ceiling and portability. Downtime per year: 99% is about 7.3 hours, 99.9% about 44 minutes, 99.95% about 22 minutes, 99.99% about 4 minutes. Always quote p95, never the average. Sizing: 500 contracts an hour at 10 model minutes each needs about 84 in flight.",
    ["nfr", "non-functional requirements", "nfrs", "p95", "latency", "availability", "uptime", "sizing"]
  ),
  chunk(
    "arch-data",
    P.techArch,
    "Step 4: data architecture, pick the store by the question",
    "Step 4 picks each store by the shape of the question. Original PDFs go to versioned, encrypted object storage; OCR output to object storage as JSON; extracted terms and rates to a relational database (PostgreSQL) for joins and exact filters; clause embeddings to a vector index keyed to contract and page; job status to key-value; dashboards to an OLAP warehouse. If the answer is a number, use SQL; if it is a passage, use retrieval. Never run analytics on the transactional database. Start with pgvector at moderate volume and move to a dedicated vector store when scale demands. Land raw first, transform after, and contract-test inputs so schema drift fails loudly. Lineage makes a number defensible: this rate came from page 14, extraction v3.2, approved by a named reviewer.",
    ["data architecture", "vector database", "pgvector", "oltp", "olap", "schema drift", "lineage", "step 4"]
  ),
  chunk(
    "arch-compute",
    P.techArch,
    "Step 5: compute and orchestration",
    "Step 5 chooses compute and orchestration. A modular monolith (one deployable, clean internal boundaries) is usually the right default; split a component out only when it scales or fails differently, since premature microservices cost observability. Serverless functions suit short, spiky, event-driven work (Lambda has a 15-minute ceiling and cold starts); managed containers (ECS Fargate, Cloud Run, App Service) suit long-running APIs and extraction tasks; Kubernetes (EKS) fits many services with a team to run the cluster. A workflow engine (Step Functions, Temporal, Airflow) lets each stage retry independently and shows where every job is. A queue delivers to one consumer, pub/sub fans out, a stream keeps a replayable log. Prompt and semantic caching are the main AI cost levers in compute.",
    ["compute", "orchestration", "serverless", "microservices", "modular monolith", "kubernetes", "step functions", "queue"]
  ),
  chunk(
    "arch-ai-layer",
    P.techArch,
    "Step 6: the AI layer, models interpret and code computes",
    "Step 6 designs the AI layer. Try prompting first, RAG when knowledge is large, changing or must be cited, fine-tuning rarely, and tools or agents when the task needs lookups or actions. Choose a model class per step: small models for classification and routing, frontier models for hard interpretation, embedding models for search, OCR for scans, open-weight self-hosted when no external inference is allowed. Models interpret, code computes: the model reads 110% of the Medicare fee schedule and returns 110, percent, Medicare; code does the arithmetic. Use structure-aware chunking, citations and a confidence threshold (below 0.85 goes to review), deterministic validation and human-in-the-loop. Workflow when steps are known and auditable; an agent when the path depends on the question.",
    ["ai layer", "rag vs fine-tuning", "prompting", "chunking", "confidence threshold", "citations", "models interpret code computes", "step 6"]
  ),
  chunk(
    "arch-quality-controls",
    P.techArch,
    "Step 6 quality: golden set, precision vs recall, pinning, responsible AI",
    "Quality controls in the AI layer. A golden set of real documents with known answers is frozen as a baseline and run before every prompt or model change; it also gates releases and powers monitoring. Choose precision when a wrong value causes a wrong payment and recall when a missed clause is the risk. An LLM judge must agree with human graders on a labeled sample before anyone reports its scores. Pin each step's model version; a new version is a release, and keep a deprecation calendar per provider. Keep a model inventory of every model, version, use and owner. Responsible AI: fair, accurate (95% on critical fields per client), transparent (page, passage, model and prompt version logged) and ethical (a person approves before anything affects a payment).",
    ["quality", "precision", "recall", "golden set", "model inventory", "responsible ai", "version pinning"]
  ),
  chunk(
    "arch-integration",
    P.techArch,
    "Step 7: integration patterns, APIs and healthcare standards",
    "Step 7 covers integration. Use synchronous calls for work under a few seconds and asynchronous patterns (202 Accepted plus job id, queues, webhooks) for document processing. REST is the default for partner APIs; GraphQL suits many clients with different data needs; gRPC for internal low-latency calls; webhooks for async completion; WebSockets for token streaming; SFTP or bucket drops remain the most common enterprise start. API essentials: version from day one, idempotency keys, cursor pagination, per-tenant rate limits returning 429, a consistent error contract (422 for business rule failures), OpenAPI specs and signed webhooks. Healthcare standards: X12 837 claims, 835 remittance, 270/271 eligibility, 276/277 claim status, HL7 v2 and FHIR. Never write directly into a client system of record; deliver staged files the client reconciles.",
    ["integration", "api", "rest", "webhook", "x12", "fhir", "idempotency", "status codes", "step 7"]
  ),
  chunk(
    "arch-artifact-platforms",
    P.techArch,
    "Step 13: the artifact, and cloud AI platforms",
    "Step 13 is the artifact others can use: context diagram, C4 model, data flow diagram with trust boundaries, sequence diagrams, architecture decision records (context, options, decision, consequences), rejected options, NFR matrix, STRIDE threat model, runbooks and cost model. Example ADR-007 chose a managed state machine over Airflow and custom queue code for a six-stage event-driven pipeline. A diagram with no reasoning is a trap. Review against the six Well-Architected pillars: operational excellence, security, reliability, performance efficiency, cost optimization and sustainability. Cloud AI platforms by fit: Amazon Bedrock and AgentCore on AWS, Microsoft Foundry for Azure and Entra estates, Google's Gemini Enterprise Agent Platform (formerly Vertex AI) on Google Cloud, and Databricks when data lives in the lakehouse.",
    ["artifact", "adr", "decision record", "c4", "well-architected", "documentation", "step 13", "cloud ai platforms"]
  ),
  chunk(
    "arch-agents-design",
    P.techArch,
    "Designing with agents: reliability compounds",
    "Agent design points from the Architecture page. Agent reliability compounds: if a task needs many steps and each can fail, the chance of finishing correctly is the product of the step success rates, so long autonomous chains degrade fast; use shorter chains, checkpoints and human approval at write steps. Agent cost varies by path because each step re-sends context and tool results, so price and budget per completed task with caps on steps and spend. Computer-use agents are brittle on every UI change and hard to audit; treat them as a last resort. Coding agents change delivery speed, which changes how fixed-fee work is estimated; review and testing discipline become the constraint. MCP exposes tools to models and A2A connects agents, both under Linux Foundation governance.",
    ["agent reliability", "agent design", "agent cost", "coding agents", "computer use", "compounding", "agents"]
  ),

  // =====================================================================
  // /executive/tech/security
  // =====================================================================
  chunk(
    "sec-data-classes-boundaries",
    P.techSec,
    "Step 3: data classes and trust boundaries",
    "Step 3 classifies data and draws trust boundaries before the boxes. Classes: public, internal, confidential (contract rates and terms) and restricted (PHI, PII, financial identifiers); the highest class in a flow sets the rules. Trust boundaries in the running example: internet to edge (WAF, TLS, rate limits, load balancer in the only public subnet), edge to application (API gateway checks the token), application to data (private subnets, least-privilege roles, tenant key enforced in the data layer), our account to model (managed inference in our own cloud account, private endpoint, no training on inputs), tenant to tenant (nothing ever crosses), system to human reviewer, and us to client systems (signed webhooks, staged files). Security teams review boundaries and controls, not service names.",
    ["trust boundary", "trust boundaries", "data classification", "data classes", "phi", "private subnet", "step 3"]
  ),
  chunk(
    "sec-stride",
    P.techSec,
    "STRIDE threat modeling per trust boundary",
    "STRIDE turns is it secure into a checklist: for each trust boundary ask who could spoof, tamper, repudiate, disclose, deny service or elevate privilege. Spoofing: a stolen API key; use short-lived tokens and SSO. Tampering: text hidden in a contract saying ignore previous instructions; treat document text as data, never instructions. Repudiation: who approved this rate; keep an immutable audit log per reviewer action. Information disclosure: model output quoting another tenant's contract; filter retrieval by tenant before the model sees anything. Denial of service: a flood of uploads; per-tenant quotas and a queue to absorb spikes. Elevation of privilege: an agent with write access manipulated by a prompt; read-only tools by default and human approval for writes.",
    ["stride", "threat model", "threat modeling", "trust boundary", "spoofing", "tampering", "elevation of privilege", "security"]
  ),
  chunk(
    "sec-network-encryption-phi",
    P.techSec,
    "Network, encryption and where PHI leaks",
    "Security building blocks. A VPC is your private network; only load balancers sit in public subnets, while application and database live in private subnets; security groups are stateful resource firewalls and network ACLs stateless subnet firewalls; private endpoints reach managed services, including model inference, without leaving the private network. Encrypt in transit (TLS everywhere, including inside the VPC), at rest (managed keys with rotation), and in use (tokenize or redact before processing). Tokenization is reversible with a separately held key, masking only hides for display, anonymization is irreversible. Check data residency for backups, logs and inference. Debug logs and model invocation logs can store full prompts with PHI; name every place PHI lands. Contracts are confidential, while test claims contain PHI and are de-identified first.",
    ["vpc", "encryption", "private endpoint", "phi", "tokenization", "data residency", "invocation logs", "network security"]
  ),
  chunk(
    "sec-compliance-names",
    P.techSec,
    "HIPAA, BAA, HITRUST, SOC 2: names that are not alternatives",
    "Compliance names are not alternatives to each other. HIPAA is the US law governing protected health information; you comply with it and there is no certificate. A BAA is the contract that lets a vendor handle PHI for a covered entity: no BAA, no PHI. HITRUST is a certifiable framework that demonstrates compliance and is what a payer's security team asks for. SOC 2 is an auditor's report on your controls; Type II over a period is what buyers want. ISO 27001 covers information security management; ISO/IEC 42001 is the certifiable AI management system standard. GDPR is EU privacy regulation. TPRM is the client's third-party risk review, the gate that decides whether a deal proceeds. The line: HIPAA says what to protect, HITRUST proves you do, SOC 2 is an opinion on controls.",
    ["hipaa", "baa", "hitrust", "soc 2", "iso 42001", "iso 27001", "compliance", "tprm"]
  ),
  chunk(
    "sec-identity-protocols",
    P.techSec,
    "Step 8: identity and access, OAuth vs OIDC vs SAML",
    "Step 8 covers identity and access. Authentication proves who you are, authorization decides what you may do, access control enforces both every time. OAuth 2.0 is delegated authorization; OIDC is the identity layer on top that actually logs a user in; SAML is older XML-based enterprise SSO; a JWT is a signed token format, not a protocol; mTLS is the strongest service-to-service option; long-lived API keys are a liability. Users sign in through the client's own identity provider (Okta, Entra ID) with OIDC or SAML, and SCIM removes leavers the same day. Services use workload identity with short-lived roles, secrets rotate in a managed store, RBAC covers most needs with ABAC where conditions matter, and access is reviewed quarterly. Monitor credential and certificate expiry.",
    ["oauth", "oidc", "saml", "sso", "scim", "authentication", "authorization", "rbac", "identity", "step 8"]
  ),
  chunk(
    "sec-multitenancy-agents",
    P.techSec,
    "Multi-tenancy and agents as over-permissioned identities",
    "Multi-tenancy models: silo (separate stack per client, strongest isolation, highest cost), pool (shared stack separated by tenant key, cheapest, isolation must be enforced below the app layer) and bridge (shared compute, separate data stores, what regulated clients usually accept). Enforce the tenant check in the data layer through separate stores or row-level security keyed on the token, and test crossing it every release; cross-tenant exposure is a Sev 1. Agents are identities that act, and over-permissioned agents are the identity problem of the next few years. Scope tools per step, read-only by default, short-lived credentials, human approval for writes, and log every tool call. Indirect prompt injection arrives inside documents, so treat document text as data and filter retrieval by tenant.",
    ["multi-tenancy", "tenant isolation", "silo pool bridge", "row-level security", "agent permissions", "indirect prompt injection", "agents"]
  ),
  chunk(
    "sec-owasp-llm-governance",
    P.techSec,
    "OWASP Top 10 for LLM Applications and AI governance frameworks",
    "The Security page lists the OWASP Top 10 for LLM Applications (2025 edition): LLM01 prompt injection, LLM02 sensitive information disclosure, LLM03 supply chain, LLM04 data and model poisoning, LLM05 improper output handling, LLM06 excessive agency, LLM07 system prompt leakage, LLM08 vector and embedding weaknesses (retrieval that crosses tenants), LLM09 misinformation and LLM10 unbounded consumption. Governance frameworks: ISO/IEC 42001 is to AI governance what ISO 27001 is to security and appears in TPRM reviews; NIST AI RMF (govern, map, measure, manage) and its GenAI profile structure a risk register; the EU AI Act applies if outputs are used in the EU, with GPAI obligations since August 2025. A model inventory underpins every framework. Regulatory summaries are orientation, not legal advice.",
    ["owasp", "owasp llm top 10", "llm01", "excessive agency", "nist ai rmf", "iso 42001", "ai governance", "eu ai act"]
  ),

  // =====================================================================
  // /executive/tech/operations
  // =====================================================================
  chunk(
    "ops-observability",
    P.techOps,
    "Step 9: observability with five signal layers",
    "Step 9 is observability: knowing it works before the client does. SLI is the measurement (such as p95 latency), SLO the internal target, SLA the contractual promise, set looser than the SLO. Logs, metrics and traces each answer different questions. Five signal layers with example alerts: infrastructure (worker memory above 85% for 10 minutes), pipeline (queue age above 2 hours), AI calls (tokens, cost, latency, 429s; cost per contract up 30% week over week), output quality (sampled accuracy, confidence distribution, reviewer override rate above 10% for one client) and business (contracts processed, cycle time). Output quality is the layer most teams skip; the override rate is the cheapest early warning. Every alert needs a named owner and runbook. Keep audit logs separate from operational logs.",
    ["observability", "monitoring", "sli", "slo", "sla", "override rate", "signal layers", "alerts", "step 9"]
  ),
  chunk(
    "ops-release",
    P.techOps,
    "Step 10: release, environments and the evaluation gate",
    "Step 10 gets change to production safely. Environments run local, dev, test, staging (client sign-off), production (explicit promotion) and DR (only real if failover is tested). Release strategies: big bang, rolling, blue-green (instant rollback), canary (best risk control, suits AI changes) and feature flags (enable per tenant). The pipeline runs review, build and unit tests, security scans, infrastructure as code, integration tests, an evaluation gate where the golden set blocks anything below the frozen baseline, staging, then canary with approval. Prompts live in the repository and go through pull requests; model versions are pinned per step. Example: a prompt change that drops professional-contract accuracy 2 points is blocked. No production data below production. Use expand-and-contract schema changes so rollbacks work.",
    ["release", "eval gate", "evaluation gate", "canary", "ci/cd", "environments", "prompt versioning", "blue-green", "step 10"]
  ),
  chunk(
    "ops-resilience",
    P.techOps,
    "Step 11: resilience, RTO, RPO and model throttling",
    "Step 11 plans for failure. RTO is how long until you are back; RPO is how much data you can lose. Patterns: timeouts (abandon a model call after 120 seconds and retry), retry with exponential backoff and jitter (on a 429 wait 2, 4, 8 seconds), circuit breakers, bulkheads (a worker pool per large client), dead-letter queues for corrupt PDFs, idempotency (reprocessing overwrites, never duplicates), graceful degradation and fallback model or region. Model throttling is the first failure: the provider returns 429s long before your infrastructure struggles, so queue, back off and catch up. Retries require idempotency or they create double payments. DR strategies range from backup and restore (hours) through pilot light and warm standby to multi-site active-active (near zero). A backup never restored is a hope.",
    ["resilience", "rto", "rpo", "disaster recovery", "retry", "backoff", "circuit breaker", "idempotency", "throttling", "step 11"]
  ),
  chunk(
    "ops-cost-model",
    P.techOps,
    "Step 12: cost model, cost per outcome built from lines",
    "Step 12 is the cost model. Cost per contract equals OCR pages times page price, plus tokens times token price, plus review minutes times reviewer rate; in almost every version, review minutes dominate, so the biggest lever is higher accuracy, not a cheaper model. Cost drivers and levers: AI inference (right-size the model per step, route easy work to small models, cache prompts, batch non-urgent work), OCR (hash and skip unchanged files), compute (scale to zero, savings plans, spot), storage tiers, data transfer, licenses and people. Buy capacity on-demand while volume is unknown, provisioned throughput for steady volume hitting rate limits, batch inference for backlogs. FinOps: tag everything, set budgets and anomaly alerts, show cost per contract per client. Model three-year TCO and never price fixed fee on per-call cost.",
    ["cost model", "cost per outcome", "finops", "tco", "fixed fee", "unit economics", "cost levers", "step 12"]
  ),
  chunk(
    "ops-operating-model",
    P.techOps,
    "AI operating model: portfolio, lifecycle, adoption and value",
    "The AI operating model frame. Portfolio types: margin improvement in delivery (highest resistance, needs senior air cover), accelerators (reusable engines; the challenge is reuse), internal operations (lowest risk, surface first), client advisory, and partner rather than build. Delivery lifecycle: idea and input from the business, development in short sprints, testing by business experts on real cases, adoption as the default way of working, and value capture against a baseline. Run one product team, not an internal vendor. The business is accountable for adoption, with a dedicated adoption role. Change is senior-led. Value realization starts with a baseline taken before building. Engines go into the rate card, and reuse by configuration makes it a products business rather than a projects business.",
    ["operating model", "adoption", "value realization", "rate card", "portfolio", "change management", "ai program"]
  ),
  chunk(
    "ops-angles-drill",
    P.techOps,
    "The angles drill and areas people miss",
    "Areas people miss: schema drift (contract-test inbound data), data quality ownership (8% unreadable scans is a scope question), log retention, credential expiry, the second operator (could someone else handle a Sev 2 with the runbook alone), decision rationale, exit and portability, who carries the pager, peak not average, and model deprecation, where the golden set lets you switch safely. Angles drill answers: who runs this at 2 a.m. (a named on-call rotation with runbooks, Sev 1 response staffed before go-live); show me where PHI goes (data flow diagram with trust boundaries); what breaks at 10x volume (concurrency against model rate limits); the model is down (queue, backoff, circuit breaker, idempotent catch-up); how to ship a prompt change (golden set gate, canary on one tenant).",
    ["angles drill", "interview", "whiteboard", "areas people miss", "severity", "on-call", "runbook"]
  ),
];
