# Academy Gap Map (baseline, 2026-12-06)

Audience: a newly appointed VP of AI. Scope: Executive, GenAI and Agentic tracks, the AI Assistant, and all page content for recency. Read-only audit; no application code was changed.

Reference inputs:
- Solution architecture and operating model frame: `D:\VP Presentation\Interview_Briefing_LATEST.html`, "fw" tab (lines 160 to 272) and "arch" tab (lines 273 to 1377).
- Recency references `docs/investigations/industry-update-2026-12.md` and `docs/investigations/cloud-services-2026-12.md` **do not exist yet**. Recency judgments below rest on (a) facts that were already true before December 2026 and that the page contradicts, and (b) internal contradictions between pages. Web sources for the December 2026 model lineup conflicted with each other during this audit, so "current model" replacements are marked "verify" until the industry update doc is written. Producing those two docs is a prerequisite for the reviewer agents in `.claude/agents/`.

Legend: **Covered** = taught with enough depth to act on. **Partial** = mentioned, shallow, or in classical ML terms only. **Missing** = not found in the Executive track.

---

## 1. Solution architecture coverage in the Executive track

Executive track files checked: ExecutiveHome, ExecutiveTechnicalLiteracy, ExecutiveFrameworks, ExecutiveAgenticAI, ExecutiveDataStrategy, ExecutiveAIProduct, ExecutiveNetwork, ExecutiveBook1 to 5 and their CaseStudies (all in `client/src/pages/`).

Headline: the Executive track teaches leadership, governance and classical MLOps architecture (ExecutiveBook3 chapters 31 to 32). It does **not** teach the GenAI-era design sequence. Of the 13 design steps, 0 are Covered, 8 are Partial and 5 are Missing. Of the 7 frame elements, 0 are Covered, 6 are Partial and 1 (rate card) is Missing. The new Executive "Tech" section should be built from the Missing and Partial rows below.

Also note: ExecutiveTechnicalLiteracy, ExecutiveDataStrategy, ExecutiveAIProduct, ExecutiveAgenticAI and ExecutiveNetwork are routed (`client/src/App.tsx:251-259`) but absent from the Executive nav (`client/src/components/Navigation.tsx:162-180`), so the only tech-literacy content is hard to find.

### 1.1 The 13-step design approach

| # | Step and core question | Status | Where (file:line) | Gap to close in the Tech section |
|---|---|---|---|---|
| 1 | Decision, not requirement: what decision does this feed, is it worth building | Partial | ExecutiveBook1.tsx:99 (AI Value Creation Framework), ExecutiveBook1.tsx:110 (ROI calculation), ExecutiveBook2.tsx:1734 (baseline before deployment) | No "name the decision, find the owner of the pain, measure the baseline, success metric in business terms, cut scope" sequence; no worked example (200 fields cut to 40) |
| 1.6 | Build, buy or partner per component | Partial | ExecutiveBook2.tsx:842 (data acquisition only), ExecutiveBook4.tsx:697 (matrix named), ExecutiveBook3CaseStudies.tsx:55 | Not per component; no "buy commodity, build where domain knowledge is, integrate with the system of record" rule. Agentic track BuyVsMake.tsx is not linked from Executive |
| 2 | Non-functional requirements as numbers | Partial | ExecutiveAIProduct.tsx:67-70 (p99 latency, uptime as metrics), ExecutiveBook2.tsx:1605 (SLA uptime, p99), ExecutiveBook2.tsx:1088 (Ch 23 targets) | No functional vs non-functional distinction, no NFR category list, no "what the nines mean" table, no p95 vs average, no back-of-envelope capacity estimate, no "rate limit is the bottleneck" insight |
| 3 | Data classes and trust boundaries | Partial | ExecutiveDataStrategy.tsx:96 (classification by sensitivity), ExecutiveBook3.tsx:184-192 (defense in depth, encryption), ExecutiveBook2.tsx:631 (anonymization) | Missing: trust boundary map, STRIDE threat modeling, VPC and private endpoints, tokenization vs masking vs anonymization, HIPAA vs HITRUST vs SOC 2 vs BAA vs TPRM distinctions (only a mention at ExecutiveBook1.tsx:616), data residency beyond one line (ExecutiveBook3.tsx:328), "model invocation logs leak PHI" trap |
| 4 | Data architecture | Partial | ExecutiveDataStrategy.tsx:25-56 (layers incl. vector DB), ExecutiveDataStrategy.tsx:84-89 (pipeline stages, ELT), ExecutiveBook3.tsx:223-247 (lake, warehouse, Kafka), ExecutiveBook2.tsx:915-929 (lineage, catalogs) | Missing: pick store by question shape, OLTP vs OLAP, object vs document naming trap, ACID vs BASE, idempotency, medallion and star schema, "if the answer is a number use SQL, if a passage use retrieval", pgvector vs dedicated vector DB |
| 5 | Compute and orchestration | Partial | ExecutiveBook3.tsx:121-151 (microservices, scaling), ExecutiveBook3.tsx:374 (Kubernetes), ExecutiveBook2.tsx:1076 (serverless mention) | Missing: modular monolith as default, serverless vs managed containers vs Kubernetes decision, workflow engines (Step Functions, Temporal) for retryable stages, queue vs pub/sub vs stream, prompt and semantic caching as the AI cost lever. Book3 recommends microservices by default (ExecutiveBook3.tsx:121), which contradicts the briefing's judgment |
| 6 | AI layer | Partial | ExecutiveBook1.tsx:345 (fine-tuning vs RAG), ExecutiveTechnicalLiteracy.tsx:16-46 (hallucination, drift, context, RAG), ExecutiveAgenticAI.tsx:95-125 (monitoring, HITL, guardrails, audit), ExecutiveAIProduct.tsx:32-35 (holdout eval, A/B) | Missing: "models interpret, code computes", model choice per step (small vs frontier vs embedding vs OCR vs open-weight), workflow vs agent decision, MCP, structure-aware chunking, citations and confidence thresholds, golden set before every change, LLM-as-judge calibration, model version pinning and deprecation, model inventory, FATE framing |
| 7 | Integration | Missing | ExecutiveAIProduct.tsx:43 (API development, one line) | Sync vs async (202 plus job id), REST vs GraphQL vs gRPC vs webhook vs file transfer, iPaaS, API versioning and idempotency keys, HTTP status codes (401 vs 403, 429), healthcare standards (X12 837/835/834/270/271, HL7, FHIR), reconcile before writing to a system of record |
| 8 | Identity and access | Partial | ExecutiveBook3.tsx:188 (least privilege, short-lived tokens), ExecutiveDataStrategy.tsx:94 (RBAC, ABAC) | Missing: authN vs authZ, OAuth vs OIDC vs SAML, SSO and SCIM, workload identity, multi-tenancy models (silo, pool, bridge), tenant isolation below the app layer, agents as over-permissioned identities |
| 9 | Observability | Partial | ExecutiveAIProduct.tsx:48-51 (monitoring), ExecutiveAgenticAI.tsx:95 (real-time monitoring), ExecutiveBook3.tsx:287 (drift), ExecutiveBook2.tsx:446 (Ch 18 crisis response), ExecutiveBook2CaseStudies.tsx:82 (severity levels) | Missing: SLI vs SLO vs SLA, the five signal layers including output quality, alert ownership and runbooks, separate audit logs |
| 10 | Release and environments | Partial | ExecutiveBook3.tsx:283 (blue-green, canary), ExecutiveBook2.tsx:1084 (CI/CD for models), ExecutiveBook2CaseStudies.tsx:86 (rollback target) | Missing: evaluation gate in the pipeline, prompts versioned as code, no production data below production, database rollback |
| 11 | Resilience | Partial | ExecutiveBook3.tsx:163-171 (no single point of failure, graceful degradation, circuit breakers) | Missing: RTO and RPO, DR strategies (backup and restore to active-active), dead-letter queues, retries require idempotency, model throttling as the first failure, recovery testing |
| 12 | Cost model | Partial | ExecutiveAIProduct.tsx:69 (cost per inference vs per resolved ticket), ExecutiveBook3.tsx:332 (FinOps one line), ExecutiveBook4.tsx:834 (unit economics), ExecutiveBook1.tsx:114 (indirect costs) | Missing: cost per outcome built from lines including people review time, on-demand vs provisioned vs batch, FinOps tagging and anomaly alerts, three-year TCO, "do not price fixed fee on per-call cost" |
| 13 | The artifact | Missing | none | Audiences and views (context diagram, C4, data flow with boundaries), decision records with rejections, evidence pack (NFR matrix, threat model, runbooks, cost model), Well-Architected review, architecture and security review gates, TPRM |

### 1.2 Running example, systems thinking, angles and areas people miss

| Concept | Status | Where | Gap |
|---|---|---|---|
| Running example (40,000 scanned provider contracts, end-to-end flow: upload, land, queue, OCR, classify, chunk, extract, validate, review, store, deliver, watch, report) | Missing | none | No end-to-end GenAI reference flow anywhere in Executive. Closest is classical batch and real-time reference architectures at ExecutiveBook3.tsx:223-291 |
| "Where it fails first" (model rate limits during backlog, hence queue-driven) | Missing | none | |
| Why think about it as a system (each step constrains the next; produce and constrain table) | Partial | ExecutiveBook1.tsx:129 (systems thinking, generic) | No step dependency chain |
| Whiteboard method (clarify decision, state numbers, boundaries before boxes, five or six boxes, go deep on the hardest part, name the bottleneck) | Missing | none | |
| Angles: CIO, Security, Scale, Failure, Change, Integration, Commercial, Leadership | Missing | none | No "same system, different lens" drill |
| Schema drift | Missing | none | |
| Data quality ownership (remediation as scope) | Partial | ExecutiveDataStrategy.tsx:85, :93 | Not framed as a scope question |
| Log retention (prompts with sensitive text in logs) | Missing | none | |
| Credential expiry | Missing | none | |
| The second operator (runbook test) | Missing | none | |
| Decision rationale (ADR) | Missing | none | |
| Exit and portability | Partial | ExecutiveBook2.tsx:1514, :1585 (avoid lock-in) | No data export and deletion certificate at termination |
| Who carries the pager | Missing | none | |
| Peak, not average | Missing | none | |
| Model deprecation | Partial | ExecutiveBook1.tsx:579 (deprecation policies) | Not tied to pinned versions and golden-set re-validation |
| Three ready answers (what breaks first, AI tech debt, what I would change) | Missing | none | |

### 1.3 The frame (operating model)

| Element | Status | Where | Gap |
|---|---|---|---|
| One product team vs internal vendor | Missing | none | |
| 1. Portfolio classification (margin improvement in delivery, accelerators, internal operations, client advisory, partner rather than build) and different adoption path per type | Partial | ExecutiveBook2.tsx:1018 (value x feasibility), ExecutiveBook1.tsx:386 (prioritization), ExecutiveHome.tsx:81 (Ch 26 title only) | Prioritizes by score, not by type; no link from type to who leads the change |
| 2. Delivery lifecycle (idea and input, development, testing with business SMEs on real cases, adoption, value capture) | Partial | ExecutiveAIProduct.tsx:16-56 (classical ML lifecycle: data, training, eval, deploy, monitor, retrain), ExecutiveBook2.tsx:1026, :1568 (stage-gates) | Lifecycle is model-centric, not business-centric; "adoption designed in from phase one" missing |
| 3. Ownership (one accountable owner per phase; business owns adoption, AI team facilitates; dedicated adoption role) | Partial | ExecutiveDataStrategy.tsx:375 (RACI for AI projects), ExecutiveDataStrategy.tsx:93 (data owners), ExecutiveBook2.tsx:1706 (executive sponsors) | No "business owns adoption" principle, no dedicated adoption role |
| 4. Change adoption (two-level communication, senior-led, effort weighted to the hardest bucket) | Partial | ExecutiveBook2.tsx:1635-1714 (change management, champions), ExecutiveBook1.tsx:302 | Generic change management; not tied to portfolio type |
| 5. Value realization (baseline, resources per step, test accuracy on real cases, confirm human-in-loop after-state) | Partial | ExecutiveBook2.tsx:1734, ExecutiveBook2CaseStudies.tsx:112, ExecutiveHome.tsx:84 (Ch 29 title) | Four-step method missing |
| Rate card mechanism (engines priced into the rate card, owned by solution leaders, finance, AI team) | Missing | none | |
| 6. Reuse (configure, do not rebuild; products vs projects business) | Partial | ExecutiveBook3.tsx:129 (reusable ML components), ExecutiveBook3.tsx:498 (feature stores) | Classical ML reuse only; no engine reuse economics |
| 7. Operating model (intake, prioritization and sign-off gates; consult format; sprint cadence and demos; quality standard and signer; pricing; named gaps) | Partial | ExecutiveBook1.tsx:455 (hub and spoke), ExecutiveBook4.tsx:1037 (CoE), ExecutiveBook3CaseStudies.tsx:32-35 | No standing rules with named owners |
| How they fit together (what you lose when one is missing) | Missing | none | |

### 1.4 Proposed Executive "Tech" section (driven by the rows above)

1. Tech Home: the 13 steps on one page plus the running example flow.
2. Frame and NFRs: decision, baseline, build/buy/partner per component, NFR numbers, nines, capacity estimate.
3. Trust and security: data classes, trust boundaries, STRIDE with AI examples, networking essentials, compliance names that are not alternatives.
4. Data and compute: store per question, OLTP vs OLAP, vector vs SQL, serverless vs containers vs workflow engines, caching.
5. AI layer: adaptation ladder, model per step, workflow vs agent, MCP, chunking, quality controls, evals, version pinning, FATE governance.
6. Integration and identity: async contracts, status codes, healthcare standards, OAuth vs OIDC, multi-tenancy.
7. Run: SLOs, quality signals, eval-gated release, resilience and DR, cost per outcome and FinOps, TCO.
8. The artifact and the drill: decision records, C4, Well-Architected, angles, whiteboard method, areas people miss.
9. Operating model: the seven frame elements with "what you lose if missing".

Add all nine to `executiveNavGroups` in Navigation.tsx and also expose the five orphaned Executive pages.

---

## 2. Executive tech literacy gaps a VP of AI needs (not covered anywhere in Executive)

| Topic | Current state | What is missing |
|---|---|---|
| GenAI architecture patterns | Classical MLOps only (ExecutiveBook3.tsx:223-291) | RAG pipeline, model gateway and routing, agent runtime, eval harness, document extraction pipeline, reference diagrams |
| Build vs buy | Data acquisition and a named matrix only | Per-component decision, platform vs point solution, partner when a vendor owns the category, exit terms |
| LLMOps | MLOps level 0 to 2 (ExecutiveBook2.tsx:1488) | Prompt versioning, model pinning, deprecation calendar, eval gates, canary for prompt changes, tracing |
| Evals | Holdout set and A/B (ExecutiveAIProduct.tsx:35) | Golden sets, precision vs recall by business risk, LLM-as-judge calibration, online sampling, agent task-success metrics |
| Cost and FinOps for AI | One FinOps line (ExecutiveBook3.tsx:332); stale per-token prices (ExecutiveBook1.tsx:326, ExecutiveAIProduct.tsx:126) | Cost per outcome, token economics with caching and batch, provisioned capacity, routing to small models, showback and anomaly alerts, TCO |
| Security | Defense in depth list (ExecutiveBook3.tsx:184-197), prompt injection mention (ExecutiveAgenticAI.tsx:87, ExecutiveBook5.tsx:778) | OWASP Top 10 for LLM and agentic apps, indirect injection through documents and tools, agent identity and tool scoping, tenant isolation, PHI in logs |
| Data platforms | Lakehouse and data mesh lines (ExecutiveBook3.tsx:848), DataStrategy layers | OLTP vs OLAP, vector store choices incl. in-database vectors, unstructured to structured with lineage, data contracts and schema drift |
| Cloud services | Name-drops (ExecutiveBook1.tsx:324, ExecutiveBook3.tsx:320 "Azure OpenAI for GPT-4") | What Bedrock, AgentCore, Azure AI Foundry, Vertex AI and Databricks each offer, and how to choose; data residency per platform |
| AI governance standards | EU AI Act in Book1 and case studies, NIST AI RMF in Book2 | ISO/IEC 42001 (absent across the whole Academy), EU AI Act obligations with 2025 to 2027 dates, model inventory practice |
| Agentic AI for executives | ExecutiveAgenticAI.tsx risks and pillars | Workflow vs agent decision, MCP and A2A in plain language, agent cost and reliability math, computer-use agents, coding agents and their effect on delivery margin |

---

## 3. Stale content inventory

A regex sweep of all 120 pages plus `server/knowledgeBase.ts` and `server/routes.ts` found **633 dated tokens**: **314 High** (superseded model or product shown as current, or hardcoded in runnable code), **207 Medium** (superseded by the December 2026 lineup), **112 Review** (years and product names that may be legitimate history). Rule-based classification; expect some historical false positives in GenAIFundamentals timelines. Full list in Appendix A. Pages with the most High plus Medium hits: GenAIModels (93), GenAIEvaluation (67), GenAIContent (32), Bedrock (26), GenAIAdvanced (21), GenAIFundamentals (20), GenAIEconomics (19), Portfolio (19), GenAIFineTuning (18), GenAIWorkingWithLLMs (16).

### 3.1 The AI Assistant model mismatch (highest priority)

| File:line | Claim | Reality |
|---|---|---|
| server/routes.ts:295 | System prompt: "You are connected to GPT-4o" | The handler calls Bedrock `ConverseCommand` with `modelId: CLAUDE_MODEL_ID` (server/routes.ts:324-325) |
| client/src/pages/AIAssistant.tsx:41 | UI label "Academy + GPT-4o knowledge" | Same mismatch shown to users |
| server/routes.ts:27-28 | `CLAUDE_MODEL_ID = "us.anthropic.claude-3-5-sonnet-20241022-v2:0"` hardcoded | Claude 3.5 Sonnet v2 is a legacy, retired-or-retiring model (Anthropic retired it on its own API in October 2025; verify Bedrock end-of-life). No environment variable is used: `BEDROCK_MODEL_ID` is never read by the server; its only occurrence is inside a Python sample string at client/src/pages/StrandsAgents.tsx:123 (default `anthropic.claude-3-sonnet-20240229-v1:0`). .env was not opened |
| server/routes.ts:18 | Comment "AWS Bedrock client for Nova Pro" | Client is used for Claude, not Nova |
| server/routes.ts:47-51 | `availableModels`: Claude 3.5 Sonnet v2, Claude 3.5 Haiku, Nova Pro v1 | All superseded; feeds AgentBuilder and AgentPlayground |
| server/routes.ts:164 | `/api/chat` accepts any `config.model` from the client | No allowlist: any Bedrock model ID the IAM role can call is reachable from the browser (cost and governance risk) |

### 3.2 Most damaging content claims (curated)

| File:line | Claim as written | Problem |
|---|---|---|
| GenAIModels.tsx:426 | "GPT-5.2, Claude 4.5 Opus, and Gemini 3 Ultra are the current frontier models" | All superseded by Dec 2026; "Gemini 3 Ultra" was never a released model |
| GenAIModels.tsx:22 | Claude 4.5 Opus "released Jun 2025", $15/$75 per 1M | Wrong even at launch: Claude Opus 4.5 shipped November 2025 at $5/$25; superseded since (Claude Opus 5.5 exists by Dec 2026) |
| GenAIModels.tsx:15 | GPT-5.2 "Nov 2025", $10/$30 | Release date and price do not match OpenAI's published values (December 2025, about $1.75/$14); superseded |
| GenAIModels.tsx:18, GenAIEconomics.tsx:18-19 | GPT-4o and GPT-4o-mini in current pricing tables | Superseded; also priced differently on the two pages ($15 vs $20 output) |
| GenAIModels.tsx:26-28 | Gemini 3 Ultra / Pro / Flash at Dec 2025 prices | Ultra did not exist; verify Gemini lineup and prices |
| GenAIModels.tsx:32, Bedrock.tsx:208 | "Llama 4 405B" | No such released model (Llama 4 shipped as Scout and Maverick) |
| GenAIEconomics.tsx:20 vs GenAIModels.tsx:22 | Opus 4.5 at $5/$25 vs $15/$75 | Internal contradiction |
| GenAIEconomics.tsx:22 | "Claude Haiku 3: fastest, cheapest Claude" | Superseded by Haiku 4.5 and later |
| Bedrock.tsx:198-217 | "Latest Anthropic Models (2025)": Opus 4.5, Opus 4, Sonnet 4, 3.5 Sonnet, 3.5 Haiku; Gemini 2.5 Pro and Flash; Titan Text | Superseded models; Gemini models listed as Bedrock models (verify, not offered on Bedrock as of last check); Titan Text replaced by Nova |
| GenAIEvaluation.tsx:155, :163, :171 | MMLU 91.4%, SWE-bench 72.7%, GPQA 75% as vendor strengths | Old scores; MMLU is saturated; SWE-bench Verified and newer agentic benchmarks are the reference |
| GenAIContent.tsx:132, :522 | "o1 Series ... AIME 83%" | o1 retired from frontier use; replaced by later reasoning models |
| GenAIFineTuning.tsx:49 | "o3 (Latest)" | Superseded |
| GenAIFineTuning.tsx:67 | "Gemini 2.5 Pro, Google's flagship" | Superseded |
| GenAIAdvanced.tsx:148 | "DALL-E 3: OpenAI's latest" | Superseded by GPT Image models |
| GenAIExecutives.tsx:32-34 | Flagships: GPT-5, Claude 4.5, Gemini 3 | Superseded |
| GenAIImplementation.tsx:62 | Assistants API taught as an integration option | OpenAI deprecated it in favor of the Responses API, with an announced 2026 sunset |
| EmergingTrends.tsx:13, :140 | Multimodal leaders "GPT-4V, Claude 3, Gemini Pro Vision" on the Emerging Trends page | 2023-era models on a page about the future |
| ExecutiveBook1.tsx:326 | "GPT-4: $0.03/1K tokens" | 2023 pricing; frontier prices are now quoted per 1M tokens and are far lower |
| ExecutiveBook1.tsx:337, :347, :348 | GPT-4 training facts; "Agents ... 2024+ trend" | Dated framing for executives |
| ExecutiveAIProduct.tsx:126 | "GPT-4 costs ~$0.03/1K tokens" | Same |
| ExecutiveTechnicalLiteracy.tsx:36 | "GPT-4 Turbo has 128K tokens" as the context window example | Superseded; context windows of 1M tokens are common |
| ExecutiveBook2.tsx:1156, :1177, :1182, :1189 | GPT-4 Turbo, GPT-3.5 Turbo, text-embedding-3-large product cards | Superseded |
| ExecutiveBook3.tsx:320 | "Azure OpenAI for GPT-4" | Superseded; OpenAI models are no longer Azure-only (gpt-oss on Bedrock since 2025; verify current terms) |
| ExecutiveBook3.tsx:413 | "Gartner: By 2025, 70% of organizations will shift..." | Prediction date already past |
| ExecutiveBook5.tsx:588, :608 | "Generative AI (2022-2024)", "Current State (2024-2025)" | Dated framing |
| ServicesCatalog.tsx:512, :638 | "exclusive access to latest OpenAI models (o1, o3)" on Azure | Outdated exclusivity claim and models |
| FrameworksDeepDive.tsx:39 | Microsoft AutoGen presented as a leading framework | AutoGen moved to maintenance; Microsoft Agent Framework is the successor (October 2025) |
| CommunicationProtocols.tsx:333-345 | MCP "developer: Anthropic", "Growing (2024)", transport "stdio, HTTP, WebSocket"; ACP "Emerging (2024)" | MCP was donated to the Linux Foundation's Agentic AI Foundation (December 2025); standard transports are stdio and Streamable HTTP; ACP merged into A2A (August 2025) |
| SpecializedAgents.tsx:69 | "GPT-4-mini" | Not a real model name |
| Kiro.tsx:490 | "Claude Sonnet 4.0" as Kiro's model | Superseded |
| StrandsAgents.tsx:23, :123; Observability.tsx:29, :248; Gateways.tsx:14; AgentCore.tsx:41 | Code samples use `anthropic.claude-3-sonnet-20240229-v1:0`, `claude-3-sonnet`, `claude-3-haiku` | Retired model IDs; samples will fail or teach bad practice |
| MultiAgent.tsx:283, :302, :345; AgentCore.tsx:95 | `claude-sonnet-4-20250514` | Superseded model ID |
| Nova.tsx:157 | "Nova 2 Pro outperforms GPT-4.1" | Benchmark against a superseded comparator |
| ExecutiveFrameworks.tsx:14-24 | Sources dated April 2024 as the latest frameworks | No 2025 to 2026 updates (ISO/IEC 42001, EU AI Act GPAI obligations) |
| server/knowledgeBase.ts:350 | Observability tools "LangSmith, Phoenix, Weights & Biases" | Missing OpenTelemetry GenAI and cloud-native options (AgentCore Observability, CloudWatch); acceptable but thin |

---

## 4. AI Assistant ("SME agent") gaps for a VP-grade tutor

| Area | Current state (evidence) | Gap and fix |
|---|---|---|
| Knowledge base coverage | 37 chunks for 22 page URLs (server/knowledgeBase.ts:15-386) out of 113 content routes in App.tsx | Missing entirely: all 34 ML pages; 15 of 17 Executive pages (only `/executive` and `/executive/frameworks`); 19 of 22 GenAI pages (only fundamentals, fine-tuning, production); Agentic pages AgentCore, Nova, Kiro, CommunicationProtocols, HITLWorkflows, SpecializedAgents, EnterprisePlatforms, EmergingTrends, Customization, LegalCompliance, BuyVsMake, FoundationArchitecture. Fix: generate chunks from page content at build time instead of hand-written summaries |
| Chunk depth | Each chunk is one summary sentence list (for example exec-1 at :325) | Answers cannot cite specifics a VP needs; index real section text |
| Retrieval | Keyword overlap scoring (server/knowledgeBase.ts:389-428) | No embeddings, no reranking, no synonyms; "LLMOps" or "FinOps" questions miss. Fix: embeddings (Bedrock Titan or Cohere embed, or S3 Vectors / OpenSearch) plus hybrid search |
| Model choice | Hardcoded Claude 3.5 Sonnet v2 (server/routes.ts:28), prompt claims GPT-4o (:295) | Read model ID from config (for example `BEDROCK_MODEL_ID`) with a current Claude model on Bedrock; fix the prompt and UI text to name the real model; pin the version and log it per answer |
| Citations | Page-level links from retrieved chunks (server/routes.ts:244-254); model asked to cite "[Source: Page Title]" | Citations are attached even if the model did not use the chunk; no section anchors; no line-level grounding. Fix: return chunk IDs the answer used, deep-link to section anchors |
| Recency handling | "Web search is simulated" (server/routes.ts:292); no date awareness | The "Academy + Web" mode is misleading. Fix: real web search tool (or remove the mode), inject today's date and a curated "industry update" chunk set, tell the model to flag when Academy content is dated |
| Executive mode | Modes are only "helper" and "expert" (server/routes.ts:258-260) | Add an Executive mode: answer as decision, trade-off, risk, cost, question to ask the team; use the 13-step frame; 150-word limit with a "so what" line |
| Scope prompt | "Focus on: LLMs, agents, RAG ..." (server/routes.ts:303) | No architecture, governance, operating model, cost or cloud services scope; add them |
| Conversation memory | Last 6 turns (server/routes.ts:312) | Acceptable; add per-user learning context (track, completed pages) |
| Evaluation | None | No golden question set, no answer-quality metric, no regression check when the model or KB changes. Fix: 50-question golden set per track, LLM-as-judge calibrated to human grades, run on every KB or model change |
| Guardrails and cost | No Bedrock Guardrails on academy-chat; temperature 0.7 for factual tutoring (server/routes.ts:330); `/api/chat` accepts arbitrary model IDs (:164) | Attach a guardrail, temperature about 0.2 for factual mode, allowlist models, rate limit per user, log token cost per answer |
| Observability | `console.error` only | Trace each request (retrieved chunk IDs, model, tokens, latency) for quality review |

---

## 5. GenAI and Agentic track gaps vs a December 2026 curriculum

### 5.1 GenAI track: missing or thin topics

1. Current model landscape maintained from one source of truth (a single data file consumed by GenAIModels, GenAIEconomics, Bedrock, GenAIExecutives) with a "last verified" date.
2. Reasoning models in practice: effort or thinking-budget controls, when reasoning pays off, cost and latency impact (only partly in GenAIFineTuning).
3. Prompt caching, batch inference and provisioned capacity as the main cost levers, with worked cost-per-outcome math (GenAIEconomics lacks it).
4. Structured outputs and tool use as the backbone of production apps (mentioned, not taught as a pattern).
5. Context engineering: what goes into the window, compaction, long-context vs RAG trade-off.
6. Model deprecation and version pinning lifecycle (vendor retirement calendars, re-validation with golden sets).
7. Small and open-weight models (gpt-oss, Llama, Qwen, Mistral, DeepSeek families) and when to self-host; "small language model" appears nowhere.
8. Document AI: OCR plus LLM extraction with citations and confidence, the dominant enterprise use case (the briefing's running example) has no page.
9. Evaluation for LLM apps: modern benchmarks (SWE-bench Verified, agentic benchmarks), contamination, building domain golden sets; drop MMLU-as-differentiator framing.
10. Governance: EU AI Act GPAI obligations (applying since August 2025) and high-risk dates, ISO/IEC 42001, NIST AI RMF GenAI profile.
11. Multimodal and voice in production (real-time speech models, image generation current tools); GenAIApplications is robotics only (128 lines).
12. GenAI security: OWASP Top 10 for LLM Applications (2025 edition), data leakage through logs, indirect prompt injection in RAG.
13. GenAIImplementation and GenAIEnterprise are thin (about 150 lines each) and should carry the reference architecture.
14. Responses API and current vendor SDK patterns replacing the Assistants API.

### 5.2 Agentic track: missing or thin topics

1. Workflow vs agent decision framework (most production value is workflows with models inside); not stated anywhere.
2. Vendor agent SDKs: OpenAI Agents SDK, Claude Agent SDK, Google ADK, Microsoft Agent Framework (successor to AutoGen and Semantic Kernel agents); FrameworksDeepDive omits most of these.
3. MCP as of the current spec: Streamable HTTP, OAuth-based authorization, elicitation, registry, governance under the Agentic AI Foundation; MCP security risks (tool poisoning, over-broad scopes).
4. A2A after the ACP merger, agent cards, and when agent-to-agent is actually needed.
5. Agent identity and delegated authorization (on-behalf-of tokens, AgentCore Identity, non-human identity governance); only FoundationArchitecture mentions agent identity.
6. Computer-use and browser agents (AgentCore Browser, Nova Act, vendor computer-use tools); SpecializedAgents covers only code and voice.
7. Coding agents and agentic software delivery (Claude Code, Codex, Kiro, spec-driven development) and their effect on delivery margin; only Kiro has a page.
8. Agent evaluation: trajectory and tool-call accuracy, task success, cost per task, tau-bench style simulations, online evals (AgentCore Evaluations).
9. Agent security: OWASP agentic threats, sandboxed code execution, egress control, human approval for writes.
10. Long-running and durable agents (checkpointing, resumability, background agents) as a design topic.
11. Agent memory products and context management at scale (AgentCore Memory, compaction) with retention and privacy rules.
12. Agent cost and reliability math (compound error across steps, token growth per loop, budgets and stop conditions).
13. Agent skills and reusable capability packaging (skills, tool registries, gateways as catalogs).
14. Agentic commerce and payments protocols (for example AP2) as an emerging area; absent.
15. Managed agent platforms comparison refreshed for late 2026 (AgentCore, Azure AI Foundry Agent Service, Vertex AI Agent Engine and Gemini Enterprise, Databricks Agent Bricks, Snowflake Cortex Agents); Snowflake is absent.

---

## 10 biggest gaps (summary)

1. Executive track has no GenAI-era solution architecture: 5 of 13 design steps Missing, 8 Partial, none Covered.
2. No operating-model content matching the frame (portfolio types, business-owned adoption, rate card, reuse economics).
3. The AI Assistant claims GPT-4o but runs a hardcoded, legacy Claude 3.5 Sonnet v2 on Bedrock; no config, no pinning, no eval.
4. Assistant knowledge base covers 22 of 113 content pages (no ML, 2 of 17 Executive, 3 of 22 GenAI) with one-line summaries and keyword search.
5. Core model, pricing and Bedrock tables are stale, contradictory and include models that never shipped (Gemini 3 Ultra, Llama 4 405B).
6. No Executive coverage of security architecture (trust boundaries, STRIDE, tenancy, identity protocols, compliance distinctions).
7. No cost-per-outcome or AI FinOps teaching anywhere; prices quoted per 1K tokens from 2023 on Executive pages.
8. Evals and LLMOps (golden sets, judge calibration, eval-gated release, model deprecation) are thin across all tracks.
9. Agentic track misses the workflow-vs-agent decision, vendor agent SDKs, agent identity, computer-use agents and current MCP and A2A governance.
10. Code samples across agentic pages use retired model IDs, and five Executive tech pages are orphaned from navigation.

## Appendix A. Full stale-claim inventory (machine-generated)

Generated 2026-12-06 by regex sweep of client/src/pages/*.tsx, server/knowledgeBase.ts and server/routes.ts. Severity is rule-based: High = superseded model or product shown as current or hardcoded in code; Medium = superseded by the December 2026 lineup; Review = dates or product names that may be legitimate history and need a human read.

- High (superseded, shown as current or used in code): 314
- Medium (superseded by Dec 2026 lineup): 207
- Review (date): 95
- Review (product name): 17
- Total matches: 633

| File:line | Claim token | Severity | Context |
|---|---|---|---|
| AgentCore.tsx:41 | anthropic.claude-3-haiku | High | "fallback_models": ["anthropic.claude-3-haiku", "amazon.nova-lite"] |
| AgentCore.tsx:95 | anthropic.claude-sonnet-4-20250514-v1:0 | Medium | model="us.anthropic.claude-sonnet-4-20250514-v1:0", |
| AgentCore.tsx:162 | AutoGen | High | "Works with any framework (Strands, LangChain, AutoGen, CrewAI, etc.)", |
| AgentCore.tsx:211 | AutoGen | High | esc: "Define your agent using Strands, LangChain, AutoGen, or other SDKs. Implement tools, prompts, and basic RAG/memory behavior. |
| AIAssistant.tsx:41 | GPT-4o | High | t, label: "Academy + AI", description: "Academy + GPT-4o knowledge" }, |
| Bedrock.tsx:198 | 2025 | Review | // Latest Anthropic Models (2025) |
| Bedrock.tsx:199 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", provider: "Anthropic", input: "$0.018", output: "$0.090", context: "200K", bestFor: "Most capable, res |
| Bedrock.tsx:200 | Claude Opus 4 | Medium | { model: "Claude Opus 4", provider: "Anthropic", input: "$0.015", output: "$0.075", context: "200K", bestFor: "Complex reasoning,  |
| Bedrock.tsx:201 | Claude Sonnet 4 | Medium | { model: "Claude Sonnet 4", provider: "Anthropic", input: "$0.004", output: "$0.020", context: "200K", bestFor: "Balanced performa |
| Bedrock.tsx:202 | Claude 3.5 Sonnet | High | { model: "Claude 3.5 Sonnet", provider: "Anthropic", input: "$0.003", output: "$0.015", context: "200K", bestFor: "Complex reasoni |
| Bedrock.tsx:203 | Claude 3.5 Haiku | High | { model: "Claude 3.5 Haiku", provider: "Anthropic", input: "$0.0008", output: "$0.004", context: "200K", bestFor: "Fast, cost-effe |
| Bedrock.tsx:205 | Gemini 2.5 Pro | Medium | { model: "Gemini 2.5 Pro", provider: "Google", input: "$0.007", output: "$0.021", context: "1M", bestFor: "Long context, multimoda |
| Bedrock.tsx:206 | Gemini 2.5 Flash | Medium | { model: "Gemini 2.5 Flash", provider: "Google", input: "$0.0015", output: "$0.006", context: "1M", bestFor: "Fast multimodal task |
| Bedrock.tsx:208 | Llama 4 405B | Medium | { model: "Llama 4 405B", provider: "Meta", input: "$0.0025", output: "$0.0075", context: "256K", bestFor: "Open-source, fine-tunab |
| Bedrock.tsx:209 | Llama 3.3 70B | High | { model: "Llama 3.3 70B", provider: "Meta", input: "$0.00099", output: "$0.00099", context: "128K", bestFor: "Cost-effective, open |
| Bedrock.tsx:210 | Llama 3.1 8B | High | { model: "Llama 3.1 8B", provider: "Meta", input: "$0.00022", output: "$0.00022", context: "128K", bestFor: "Ultra low-cost infere |
| Bedrock.tsx:214 | Titan Text G1 | High | { model: "Titan Text G1", provider: "Amazon", input: "$0.0015", output: "$0.002", context: "8K", bestFor: "Basic text generation"  |
| Bedrock.tsx:215 | Titan Embeddings V2 | High | { model: "Titan Embeddings V2", provider: "Amazon", input: "$0.00008", output: "-", context: "-", bestFor: "RAG, semantic search"  |
| Bedrock.tsx:217 | Mistral Large 2 | Medium | { model: "Mistral Large 2", provider: "Mistral", input: "$0.004", output: "$0.012", context: "128K", bestFor: "European deployment |
| Bedrock.tsx:357 | GPT-4.1 | Medium | "Nova 2 Pro: GPT-4.1+ tool orchestration", |
| Bedrock.tsx:375 | Claude Opus 4.5 | Medium | "Claude Opus 4.5: Most capable, research-grade", |
| Bedrock.tsx:376 | Claude Opus 4 | Medium | "Claude Opus 4: Complex reasoning, agentic", |
| Bedrock.tsx:377 | Claude Sonnet 4 | Medium | "Claude Sonnet 4: Best price/performance", |
| Bedrock.tsx:378 | Claude 3.5 Haiku | High | "Claude 3.5 Haiku: Fastest response time", |
| Bedrock.tsx:394 | Gemini 2.5 Pro | Medium | "Gemini 2.5 Pro: 1M token context", |
| Bedrock.tsx:395 | Gemini 2.5 Flash | Medium | "Gemini 2.5 Flash: Fast multimodal", |
| Bedrock.tsx:413 | Llama 4 405B | Medium | "Llama 4 405B: Frontier performance", |
| Bedrock.tsx:414 | Llama 3.3 70B | High | "Llama 3.3 70B: Cost-effective balance", |
| Bedrock.tsx:415 | Llama 3.1 8B | High | "Llama 3.1 8B: Ultra low-cost option", |
| Bedrock.tsx:871 | Claude 3.5 Sonnet | High | className="bg-blue-500/20 text-blue-300 shrink-0">Claude 3.5 Sonnet</Badge> |
| Bedrock.tsx:884 | Llama 3.1 70B | High | assName="bg-green-500/20 text-green-300 shrink-0">Llama 3.1 70B</Badge> |
| Bedrock.tsx:897 | Titan Embeddings | High | sName="bg-orange-500/20 text-orange-300 shrink-0">Titan Embeddings</Badge> |
| BITools.tsx:694 | anthropic.claude-3-sonnet-20240229-v1:0 | High | modelId: "anthropic.claude-3-sonnet-20240229-v1:0", |
| CommunicationProtocols.tsx:204 | Q4_2024 | Review | "timeframe": "Q4_2024", |
| CommunicationProtocols.tsx:208 | 2024 | Review | "deadline": "2024-12-15T18:00:00Z" |
| CommunicationProtocols.tsx:336 | 2024 | Review | status: "Growing (2024)", |
| CommunicationProtocols.tsx:344 | 2024 | Review | status: "Emerging (2024)", |
| CommunicationProtocols.tsx:372 | AutoGen | High | protocol: "AutoGen Messages", |
| CommunicationProtocols.tsx:715 | AutoGen | High | Connect agents built with LangGraph, AutoGen, CrewAI, or custom frameworks |
| CommunicationProtocols.tsx:895 | AutoGen | High | AutoGen Adapter |
| CommunicationProtocols.tsx:900 | AutoGen | High | Exposes AutoGen agents and their conversations as ACP endpoints. |
| CommunicationProtocols.tsx:1132 | 2024 | Review | ssName="text-2xl font-bold text-orange-400">Early 2024</p> |
| Customization.tsx:48 | 2025 | Review | jobName="my-rft-job-2025", |
| Customization.tsx:91 | 2025 | Review | jobName="domain-pretraining-legal-2025", |
| Customization.tsx:341 | 2025 | Review | SFT Options by Model Family (Late 2025) |
| Customization.tsx:371 | GPT-4 | High | GA for GPT-4-class and smaller models (varies by tier) |
| Customization.tsx:681 | 2025 | Review | cy. Announced as Generally Available at re:Invent 2025, it delivers an average of 66% accuracy gains over base models. |
| ELI5.tsx:43 | 2024 | Review | years: "2020-2024", |
| ELI5.tsx:70 | 2024 | Review | years: "2024+", |
| EmergingTrends.tsx:13 | GPT-4V | High | models: ["GPT-4V", "Claude 3", "Gemini Pro Vision"], |
| EmergingTrends.tsx:13 | Claude 3 | High | models: ["GPT-4V", "Claude 3", "Gemini Pro Vision"], |
| EmergingTrends.tsx:13 | Gemini Pro Vision | High | models: ["GPT-4V", "Claude 3", "Gemini Pro Vision"], |
| EmergingTrends.tsx:19 | Whisper | Review | models: ["Whisper", "Deepgram", "AssemblyAI"], |
| EmergingTrends.tsx:140 | GPT-4V | High | "Multi-modal: Vision (GPT-4V, Claude 3), Audio (Whisper), Video (Twelve Labs) - unified reasoning across modalities", |
| EmergingTrends.tsx:140 | Claude 3 | High | "Multi-modal: Vision (GPT-4V, Claude 3), Audio (Whisper), Video (Twelve Labs) - unified reasoning across modalities", |
| EmergingTrends.tsx:140 | Whisper | Review | "Multi-modal: Vision (GPT-4V, Claude 3), Audio (Whisper), Video (Twelve Labs) - unified reasoning across modalities", |
| EmergingTrends.tsx:408 | AutoGen | High | sName="text-xs text-muted-foreground">LangGraph + AutoGen + CrewAI agents collaborate</p> |
| EnterprisePlatforms.tsx:14 | Titan | High | strengths: ["Foundation models (Claude, Titan, Llama)", "Knowledge Bases", "Guardrails", "AWS native integration"], |
| ExecutiveAgenticAI.tsx:390 | AutoGen | High | text-sm text-muted-foreground">LangChain, CrewAI, AutoGen, and enterprise-grade solutions.</p> |
| ExecutiveAIProduct.tsx:126 | GPT-4 | High | ng floor, must cover costs with margin", example: "GPT-4 costs ~$0.03/1K tokens to run" }, |
| ExecutiveBook1.tsx:326 | GPT-4 | High | { title: "Model Types", desc: "LLMs (GPT-4, Claude, Llama) for text. Diffusion models (DALL-E, Midjourney, Stable Diffusion) for i |
| ExecutiveBook1.tsx:326 | DALL-E | High | GPT-4, Claude, Llama) for text. Diffusion models (DALL-E, Midjourney, Stable Diffusion) for images. Whisper for speech. Each has d |
| ExecutiveBook1.tsx:326 | Whisper | Review | DALL-E, Midjourney, Stable Diffusion) for images. Whisper for speech. Each has different cost/quality/speed tradeoffs. GPT-4: $0.0 |
| ExecutiveBook1.tsx:326 | GPT-4 | High | { title: "Model Types", desc: "LLMs (GPT-4, Claude, Llama) for text. Diffusion models (DALL-E, Midjourney, Stable Diffusion) for i |
| ExecutiveBook1.tsx:334 | GPT-4 | High | standing' = 'Under' + 'stand' + 'ing' = 3 tokens. GPT-4 handles 128K tokens (~100 pages). You pay per token: 1M tokens ≈ $30 input |
| ExecutiveBook1.tsx:337 | GPT-4 | High | redicting the next word in billions of sentences. GPT-4 trained on ~13 trillion tokens. Training cost: $50M-$100M. Fine-tuning you |
| ExecutiveBook1.tsx:347 | GPT-4 | High | dels develop unexpected capabilities (emergence). GPT-4 can pass the bar exam; GPT-3 couldn't. Scaling laws predict: 10x more comp |
| ExecutiveBook1.tsx:347 | GPT-5 | Medium | ble improvement. But diminishing returns are real, GPT-5 won't be 10x better than GPT-4." }, |
| ExecutiveBook1.tsx:348 | 2024 | Review |  tools, and chains reasoning (complex, expensive, 2024+ trend). Start with prompting; graduate to agents for automation." } |
| ExecutiveBook1.tsx:356 | GPT-4 | High | ment? Look for specific numbers: '23% better than GPT-4' means something. 'State-of-the-art performance' without numbers means not |
| ExecutiveBook1.tsx:605 | 2024 | Review | ork with requirements for high-risk AI. Effective 2024-2026." }, |
| ExecutiveBook2.tsx:636 | 2024 | Review | text-xs text-muted-foreground"><strong>GDPR fines 2024:</strong> Meta fined $1.3B, TikTok $368M. Privacy is existential risk, not j |
| ExecutiveBook2.tsx:664 | 2024 | Review | ound ml-2">Duty of care requires AI competence in 2024+</span> |
| ExecutiveBook2.tsx:746 | GPT-4 | High | <p>• <strong>Model commoditization:</strong> GPT-4, Claude, Gemini all approach similar capabilities. The differentiator is what y |
| ExecutiveBook2.tsx:1156 | GPT-4 | High | <span><strong>Model variety:</strong> GPT-4, GPT-3.5-turbo, embeddings, DALL-E, Whisper, one platform, many capabilities</span> |
| ExecutiveBook2.tsx:1156 | GPT-3.5-turbo | High | <span><strong>Model variety:</strong> GPT-4, GPT-3.5-turbo, embeddings, DALL-E, Whisper, one platform, many capabilities</span> |
| ExecutiveBook2.tsx:1156 | DALL-E | High | riety:</strong> GPT-4, GPT-3.5-turbo, embeddings, DALL-E, Whisper, one platform, many capabilities</span> |
| ExecutiveBook2.tsx:1156 | Whisper | Review | strong> GPT-4, GPT-3.5-turbo, embeddings, DALL-E, Whisper, one platform, many capabilities</span> |
| ExecutiveBook2.tsx:1177 | GPT-4 Turbo | High | <p className="font-medium text-foreground">GPT-4 Turbo</p> |
| ExecutiveBook2.tsx:1182 | GPT-3.5 | High | <p className="font-medium text-foreground">GPT-3.5 Turbo</p> |
| ExecutiveBook2.tsx:1189 | text-embedding-3-large | High | <p className="text-sm text-muted-foreground">(text-embedding-3-large)</p> |
| ExecutiveBook2.tsx:1338 | 2024 | Review | <span><strong>Valuation:</strong> $1.5B (as of 2024), backed by Sequoia</span> |
| ExecutiveBook3.tsx:320 | GPT-4 | High | l-1">AWS SageMaker for training, Azure OpenAI for GPT-4, GCP Vertex for AutoML, use each cloud's strengths.</span> |
| ExecutiveBook3.tsx:413 | 2025 | Review | xt-muted-foreground"><strong>Gartner:</strong> By 2025, 70% of organizations will shift from centralized data lakes to data fabric |
| ExecutiveBook4.tsx:775 | 2024 | Review | <p>• AI companies: 10-30x ARR typical (2024), higher for growth</p> |
| ExecutiveBook5.tsx:508 | GPT-4V | High | <span><strong>Multimodal:</strong> GPT-4V, Gemini, text, image, audio, video unified</span> |
| ExecutiveBook5.tsx:511 | 2025 | Review | Real-time video understanding + generation coming 2025-2026</p> |
| ExecutiveBook5.tsx:588 | 2024 | Review | <p>• <strong>Generative AI (2022-2024):</strong> Creates content when prompted. Requires human initiation for every task. No memor |
| ExecutiveBook5.tsx:588 | DALL-E | High |  every task. No memory between sessions. ChatGPT, DALL-E, Copilot.</p> |
| ExecutiveBook5.tsx:589 | 2024 | Review | <p>• <strong>Agentic AI (2024-2027):</strong> Autonomous goal pursuit. Breaks down objectives into sub-tasks. Uses tools (search,  |
| ExecutiveBook5.tsx:589 | Devin | Review | Learns from feedback. Claude with tools, AutoGPT, Devin.</p> |
| ExecutiveBook5.tsx:608 | 2024 | Review | <span>Current State (2024-2025)</span> |
| ExecutiveBook5.tsx:608 | 2025 | Review | <span>Current State (2024-2025)</span> |
| ExecutiveBook5.tsx:837 | 2024 | Review | urrent NISQ devices: too noisy for production ML (2024)</p> |
| ExecutiveBook5.tsx:867 | 2024 | Review | <p>• NIST PQC standards finalized 2024; start migration planning now</p> |
| ExecutiveBook5.tsx:925 | 2023 | Review | <p>• US Executive Order (Oct 2023): safety testing, watermarking requirements</p> |
| ExecutiveFrameworks.tsx:14 | 2024 | Review | urce: "U.S. Office of Personnel Management (April 2024)", |
| ExecutiveFrameworks.tsx:15 | 2024 | Review | url: "https://www.opm.gov/chcoc/transmittals/2024/", |
| ExecutiveFrameworks.tsx:24 | 2024 | Review | source: "UNESCO (2024)", |
| ExecutiveTechnicalLiteracy.tsx:30 | 2024 | Review | anges. A fraud detection model from 2020 may miss 2024 fraud patterns. Requires ongoing monitoring and retraining.", |
| ExecutiveTechnicalLiteracy.tsx:36 | GPT-4 Turbo | High | business: "Measured in tokens (roughly words). GPT-4 Turbo has 128K tokens (~300 pages). Larger windows enable processing longer d |
| ExecutiveTechnicalLiteracy.tsx:174 | AutoGen | High | vendors: "OpenAI Assistants, LangChain, CrewAI, AutoGen" |
| FoundationArchitecture.tsx:480 | GPT-4o | High | <TableCell className="text-sm">GPT-4o, o1, o3</TableCell> |
| FoundationArchitecture.tsx:480 | o1 | High | <TableCell className="text-sm">GPT-4o, o1, o3</TableCell> |
| FoundationArchitecture.tsx:480 | o3 | Medium | <TableCell className="text-sm">GPT-4o, o1, o3</TableCell> |
| FoundationArchitecture.tsx:485 | Claude Sonnet 4 | Medium | <TableCell className="text-sm">Claude Sonnet 4, Opus</TableCell> |
| FoundationArchitecture.tsx:490 | Gemini 2.5 Pro | Medium | <TableCell className="text-sm">Gemini 2.5 Pro, Flash</TableCell> |
| FoundationArchitecture.tsx:495 | Llama 3.1 70B | High | <TableCell className="text-sm">Llama 3.1 70B, 405B</TableCell> |
| FrameworksDeepDive.tsx:39 | AutoGen | High | name: "Microsoft AutoGen", |
| FrameworksDeepDive.tsx:416 | AutoGen | High | "AutoGen: Multi-agent conversations and collaborative problem-solving", |
| FrameworksDeepDive.tsx:429 | AutoGen | High | Trigger value="autogen" data-testid="tab-autogen">AutoGen</TabsTrigger> |
| FrameworksDeepDive.tsx:564 | AutoGen | High | ext-2xl font-bold mb-4 text-foreground">Microsoft AutoGen Deep Dive</h2> |
| FrameworksDeepDive.tsx:566 | AutoGen | High | AutoGen simplifies building multi-agent systems through natural conversational interactions between agents. |
| FrameworksDeepDive.tsx:1116 | AutoGen | High | ext-left py-3 px-4 font-semibold text-purple-400">AutoGen</th> |
| FrameworksDeepDive.tsx:1145 | AutoGen | High | <p><strong className="text-foreground">Choose AutoGen</strong> when building conversational multi-agent systems or need secure cod |
| FrameworksDeepDive.tsx:1166 | AutoGen | High | <span>AutoGen for conversations + Agno for performance-critical components</span> |
| Gateways.tsx:14 | anthropic.claude-3-sonnet | High | model="bedrock/anthropic.claude-3-sonnet", |
| Gateways.tsx:87 | 2024 | Review | "deadline": "2024-01-15" |
| GenAIAdvanced.tsx:10 | Mixtral 8x7 | High |  icon: Lightbulb, title: "MoE Efficiency", desc: "Mixtral 8x7B uses 2 experts per token - 47B params but only 13B active", color:  |
| GenAIAdvanced.tsx:17 | GPT-5 | Medium | { model: "GPT-5 (rumored)", experts: "MoE architecture", activeExperts: "2-4", totalParams: "~1T+", activeParams: "~200B", perform |
| GenAIAdvanced.tsx:18 | DeepSeek-V3 | Medium | { model: "DeepSeek-V3", experts: "256 experts", activeExperts: "8", totalParams: "671B", activeParams: "37B", performance: "Best o |
| GenAIAdvanced.tsx:18 | GPT-4o | High | ms: "37B", performance: "Best open-source, rivals GPT-4o" }, |
| GenAIAdvanced.tsx:19 | DeepSeek-R1 | Medium | { model: "DeepSeek-R1", experts: "MoE-based", activeExperts: "Variable", totalParams: "671B", activeParams: "37B", performance: "R |
| GenAIAdvanced.tsx:19 | o1 | High | "671B", activeParams: "37B", performance: "Rivals o1 at 95%+ less cost" }, |
| GenAIAdvanced.tsx:20 | Mixtral 8x22 | High | { model: "Mixtral 8x22B", experts: "8 x 22B", activeExperts: "2", totalParams: "176B", activeParams: "44B", performance: "Strong o |
| GenAIAdvanced.tsx:21 | Mixtral 8x7 | High | { model: "Mixtral 8x7B", experts: "8 x 7B", activeExperts: "2", totalParams: "47B", activeParams: "13B", performance: "Efficient,  |
| GenAIAdvanced.tsx:25 | DALL-E 3 | High | { model: "DALL-E 3", provider: "OpenAI", strength: "Prompt following, text", access: "API/ChatGPT", openSource: "No" }, |
| GenAIAdvanced.tsx:42 | DeepSeek-V3 | Medium |  whenToUse: "Diverse task requirements", models: "DeepSeek-V3, Mixtral" }, |
| GenAIAdvanced.tsx:42 | Mixtral | High | Diverse task requirements", models: "DeepSeek-V3, Mixtral" }, |
| GenAIAdvanced.tsx:45 | DeepSeek-R1 | Medium | nToUse: "Expert knowledge requirements", models: "DeepSeek-R1" }, |
| GenAIAdvanced.tsx:60 | Mixtral 8x7 | High | { title: "Example: Mixtral 8x7B", desc: "8 experts of 7B each, uses 2 per token. Total 47B parameters, 13B active. Matches or beat |
| GenAIAdvanced.tsx:60 | Llama 2 70B | High | otal 47B parameters, 13B active. Matches or beats Llama 2 70B at lower cost." }, |
| GenAIAdvanced.tsx:61 | GPT-4 | High | { title: "GPT-4 Speculation", desc: "Rumored to use 8 experts of ~220B each. Would explain massive capability jump from GPT-3.5."  |
| GenAIAdvanced.tsx:61 | GPT-3.5 | High |  each. Would explain massive capability jump from GPT-3.5." } |
| GenAIAdvanced.tsx:96 | 2025 | Review | { title: "2025 Research", desc: "Simple prompting techniques reduce hallucinations by 50%+ on factual queries. Hybrid approaches ( |
| GenAIAdvanced.tsx:96 | GPT-5 | Medium | ches (prompting + RAG + training) most effective. GPT-5 and Claude Opus 4.5 show significant improvements." }, |
| GenAIAdvanced.tsx:96 | Claude Opus 4.5 | Medium | pting + RAG + training) most effective. GPT-5 and Claude Opus 4.5 show significant improvements." }, |
| GenAIAdvanced.tsx:97 | Claude Opus 4.5 | Medium | { title: "Frequency by Model", desc: "Claude Opus 4.5: ~5% on grounded tasks. GPT-5: ~8%. Open models: 15-25%. RAG grounding reduc |
| GenAIAdvanced.tsx:97 | GPT-5 | Medium | ", desc: "Claude Opus 4.5: ~5% on grounded tasks. GPT-5: ~8%. Open models: 15-25%. RAG grounding reduces all models by 40-60%." } |
| GenAIAdvanced.tsx:148 | DALL-E 3 | High | { title: "DALL-E 3", desc: "OpenAI's latest. Exceptional prompt following. Integrated with ChatGPT. Strong at text in images." }, |
| GenAIApplications.tsx:28 | PaLM-E | High | { title: "PaLM-E", desc: "Embodied multimodal language model. 562B parameters. Understands both language and physical world." }, |
| GenAIChatbots.tsx:37 | Whisper | Review | { provider: "OpenAI Whisper", model: "whisper-1", latency: "Low", languages: "99+", accuracy: "Best", realtime: "No", pricing: "$0 |
| GenAIChatbots.tsx:98 | Whisper | Review | "Voice adds complexity: consider Whisper for STT, ElevenLabs for natural TTS", |
| GenAIChatbots.tsx:238 | Whisper | Review |  className="text-xs text-muted-foreground">OpenAI Whisper or AssemblyAI. Whisper supports 99+ languages. AssemblyAI has best speak |
| GenAIChatbots.tsx:238 | Whisper | Review |  className="text-xs text-muted-foreground">OpenAI Whisper or AssemblyAI. Whisper supports 99+ languages. AssemblyAI has best speak |
| GenAIChatbots.tsx:300 | Whisper | Review | <p className="text-sm font-medium mb-1">Whisper + ElevenLabs</p> |
| GenAIChatbots.tsx:368 | GPT-4 | High | retrieved context, and user message. Send to LLM (GPT-4, Claude, etc.). Apply guardrails to filter unsafe content. Stream response |
| GenAIContent.tsx:45 | Whisper | Review | "Code Generation: GitHub Copilot, Amazon CodeWhisperer, Cursor" |
| GenAIContent.tsx:91 | GPT-4 | High | Parameters range from billions (7B) to trillions (GPT-4 estimated 1.7T)", |
| GenAIContent.tsx:92 | GPT-4 | High | "Context windows: GPT-4 (128K), Claude (200K), Gemini (1M+ tokens)", |
| GenAIContent.tsx:130 | GPT-4o | High | "GPT-4o: Multimodal flagship, text/image/audio, $5/$15 per 1M tokens", |
| GenAIContent.tsx:131 | GPT-4 Turbo | High | "GPT-4 Turbo: 128K context, optimized for speed, lower cost than GPT-4", |
| GenAIContent.tsx:131 | GPT-4 | High | "GPT-4 Turbo: 128K context, optimized for speed, lower cost than GPT-4", |
| GenAIContent.tsx:132 | o1 | High | "o1 Series: Reasoning models with extended thinking, AIME 83% accuracy", |
| GenAIContent.tsx:133 | GPT-3.5 | High | "GPT-3.5 Turbo: Cost-effective for simpler tasks, $0.50/$1.50 per 1M tokens" |
| GenAIContent.tsx:139 | Claude 4 Opus | Medium | "Claude 4 Opus: Most capable, complex reasoning, $15/$75 per 1M tokens", |
| GenAIContent.tsx:140 | Claude 4 Sonnet | Medium | "Claude 4 Sonnet: Balanced performance/cost, $3/$15 per 1M tokens", |
| GenAIContent.tsx:141 | Claude 3.5 Haiku | High | "Claude 3.5 Haiku: Fast and affordable, $0.25/$1.25 per 1M tokens", |
| GenAIContent.tsx:148 | Gemini 2.5 Pro | Medium | "Gemini 2.5 Pro: 1M+ context, multimodal, competitive with GPT-4", |
| GenAIContent.tsx:148 | GPT-4 | High | .5 Pro: 1M+ context, multimodal, competitive with GPT-4", |
| GenAIContent.tsx:157 | Llama 3.1 | High | "Meta Llama 3.1: 8B/70B/405B parameters, permissive license", |
| GenAIContent.tsx:159 | DeepSeek-R1 | Medium | "DeepSeek-R1: Reasoning model, 96-98% cheaper than o1", |
| GenAIContent.tsx:159 | o1 | High | DeepSeek-R1: Reasoning model, 96-98% cheaper than o1", |
| GenAIContent.tsx:172 | Titan | High | PI for multiple foundation models (Claude, Llama, Titan, Mistral)", |
| GenAIContent.tsx:181 | GPT-4 | High | "Enterprise-grade GPT-4 and GPT-4o access", |
| GenAIContent.tsx:181 | GPT-4o | High | "Enterprise-grade GPT-4 and GPT-4o access", |
| GenAIContent.tsx:283 | o1 | High | name: "OpenAI o1 Series", |
| GenAIContent.tsx:285 | o1 | High | "o1: 83% AIME accuracy, $15/$60 per 1M tokens, 10-120s latency", |
| GenAIContent.tsx:286 | o1-mini | High | "o1-mini: 70% AIME, $3/$12 per 1M, faster for simpler reasoning", |
| GenAIContent.tsx:294 | Claude 3.7 | High | "Claude 3.7 with extended thinking mode", |
| GenAIContent.tsx:301 | DeepSeek-R1 | Medium | name: "DeepSeek-R1", |
| GenAIContent.tsx:304 | o1 | High | "96-98% cheaper than o1 with competitive quality", |
| GenAIContent.tsx:391 | ada-002 | High | "OpenAI ada-002: 1536 dimensions, $0.10 per 1M tokens", |
| GenAIContent.tsx:504 | GPT-4 | High | "Use capable LLM (GPT-4, Claude) to evaluate outputs", |
| GenAIContent.tsx:519 | GPT-4 | High | "MMLU: 57 subjects, knowledge breadth (GPT-4: 86%)", |
| GenAIContent.tsx:520 | GPT-4 | High | "HumanEval: Code generation (GPT-4: 67%)", |
| GenAIContent.tsx:521 | o1 | High | "GSM8K: Grade school math (o1: 95%)", |
| GenAIContent.tsx:522 | o1 | High | "AIME: Competition math (o1: 83%)" |
| GenAIContent.tsx:553 | GPT-4 | High | "Examples: GPT-4 (rumored 8 experts), Mixtral 8x7B" |
| GenAIContent.tsx:553 | Mixtral 8x7 | High | "Examples: GPT-4 (rumored 8 experts), Mixtral 8x7B" |
| GenAIEconomics.tsx:13 | DeepSeek-R1 | Medium | { icon: Zap, title: "Open Source", desc: "DeepSeek-R1 rivals o1 at 98% lower cost - open source catching up fast", color: "text-cy |
| GenAIEconomics.tsx:13 | o1 | High | , title: "Open Source", desc: "DeepSeek-R1 rivals o1 at 98% lower cost - open source catching up fast", color: "text-cyan-400" }, |
| GenAIEconomics.tsx:17 | GPT-5 | Medium | { model: "GPT-5", provider: "OpenAI", inputCost: "$0.625/1M (batch)", outputCost: "$5.00/1M (batch)", context: "128K+", notes: "Fl |
| GenAIEconomics.tsx:18 | GPT-4o | High | { model: "GPT-4o", provider: "OpenAI", inputCost: "$5.00/1M", outputCost: "$20.00/1M", context: "128K", notes: "Fast multimodal" } |
| GenAIEconomics.tsx:19 | GPT-4o-mini | High | { model: "GPT-4o-mini", provider: "OpenAI", inputCost: "$0.15/1M", outputCost: "$0.60/1M", context: "128K", notes: "Best budget op |
| GenAIEconomics.tsx:20 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", provider: "Anthropic", inputCost: "$5.00/1M", outputCost: "$25.00/1M", context: "200K", notes: "Best f |
| GenAIEconomics.tsx:21 | Claude Sonnet 4.5 | Medium | { model: "Claude Sonnet 4.5", provider: "Anthropic", inputCost: "$3.00/1M", outputCost: "$15.00/1M", context: "1M", notes: "Balanc |
| GenAIEconomics.tsx:22 | Claude Haiku 3 | High | { model: "Claude Haiku 3", provider: "Anthropic", inputCost: "$0.25/1M", outputCost: "$1.25/1M", context: "200K", notes: "Fastest, |
| GenAIEconomics.tsx:23 | Gemini 2.5 Pro | Medium | { model: "Gemini 2.5 Pro", provider: "Google", inputCost: "$1.25/1M", outputCost: "$5.00/1M", context: "1M", notes: "Huge context  |
| GenAIEconomics.tsx:25 | DeepSeek-R1 | Medium | { model: "DeepSeek-R1", provider: "DeepSeek", inputCost: "$0.55/1M", outputCost: "$2.19/1M", context: "64K", notes: "Open source r |
| GenAIEconomics.tsx:59 | GPT-5 | Medium | ,000 tokens. Input and output priced differently. GPT-5: $0.625/$5 (batch), Claude Opus 4.5: $5/$25 per 1M tokens." }, |
| GenAIEconomics.tsx:59 | Claude Opus 4.5 | Medium | put priced differently. GPT-5: $0.625/$5 (batch), Claude Opus 4.5: $5/$25 per 1M tokens." }, |
| GenAIEconomics.tsx:60 | GPT-4 Turbo | High | "Price Evolution", desc: "Costs dropping rapidly. GPT-4 Turbo is 3x cheaper than original GPT-4. Competition driving prices down." |
| GenAIEconomics.tsx:68 | GPT-4o-mini | High | e cheapest model that meets quality requirements. GPT-4o-mini is 30x cheaper than GPT-5. DeepSeek-R1 rivals o1 at 95%+ lower cost. |
| GenAIEconomics.tsx:68 | GPT-5 | Medium | ity requirements. GPT-4o-mini is 30x cheaper than GPT-5. DeepSeek-R1 rivals o1 at 95%+ lower cost." }, |
| GenAIEconomics.tsx:68 | DeepSeek-R1 | Medium | uirements. GPT-4o-mini is 30x cheaper than GPT-5. DeepSeek-R1 rivals o1 at 95%+ lower cost." }, |
| GenAIEconomics.tsx:68 | o1 | High | ini is 30x cheaper than GPT-5. DeepSeek-R1 rivals o1 at 95%+ lower cost." }, |
| GenAIEconomics.tsx:98 | DeepSeek-R1 | Medium | losed", desc: "Open source catching up to closed. DeepSeek-R1 rivals o1 at 98% lower cost. Pressure on proprietary pricing." }, |
| GenAIEconomics.tsx:98 | o1 | High |  source catching up to closed. DeepSeek-R1 rivals o1 at 98% lower cost. Pressure on proprietary pricing." }, |
| GenAIEconomics.tsx:155 | 2025 | Review | assName="text-lg">LLM API Pricing Comparison (Dec 2025)</CardTitle> |
| GenAIEmerging.tsx:91 | PaLM | High |  multiply. Available via Google Cloud. Gemini and PaLM trained on TPUs." }, |
| GenAIEmerging.tsx:112 | 2023 | Review | mer GPU (24GB VRAM). Published by Dettmers et al. 2023. Democratizes fine-tuning of large models, previously required 8xA100 GPUs,  |
| GenAIEmerging.tsx:132 | Llama 3.2 | High | LLM for edge. Gemma 2B: Google's efficient model. Llama 3.2 1B/3B: Meta's mobile-optimized models. TinyLlama (1.1B): Community fav |
| GenAIEmerging.tsx:138 | GPT-4 | High | Footprint", desc: "GPT-3 training: ~500 tons CO2. GPT-4 estimated: 5,000+ tons. Track and report AI energy usage. Carbon-aware tra |
| GenAIEnterprise.tsx:27 | GPT-4 | High | { title: "Azure OpenAI", desc: "GPT-4 and GPT-4o with Azure security. Private endpoints. Regional deployment. Microsoft support."  |
| GenAIEnterprise.tsx:27 | GPT-4o | High | { title: "Azure OpenAI", desc: "GPT-4 and GPT-4o with Azure security. Private endpoints. Regional deployment. Microsoft support."  |
| GenAIEvaluation.tsx:10 | GPT-5 | Medium | con: Lightbulb, title: "LLM-as-Judge", desc: "Use GPT-5 or Claude Opus 4.5 to evaluate outputs - correlates 85-95% with human judg |
| GenAIEvaluation.tsx:10 | Claude Opus 4.5 | Medium | tbulb, title: "LLM-as-Judge", desc: "Use GPT-5 or Claude Opus 4.5 to evaluate outputs - correlates 85-95% with human judgment", co |
| GenAIEvaluation.tsx:46 | Claude Opus 4.5 | Medium | leader: "Claude Opus 4.5", |
| GenAIEvaluation.tsx:50 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "72.7%", benchmark: "SWE-bench Verified", notes: "Best at multi-file refactoring, agentic codin |
| GenAIEvaluation.tsx:51 | GPT-5 | Medium | { model: "GPT-5", score: "~65%", benchmark: "SWE-bench Verified", notes: "Strong overall, good API integration" }, |
| GenAIEvaluation.tsx:52 | Gemini 3 | Medium | { model: "Gemini 3", score: "~60%", benchmark: "SWE-bench Verified", notes: "Improving rapidly, good codebase understanding" }, |
| GenAIEvaluation.tsx:59 | GPT-5 | Medium | leader: "GPT-5 / o1", |
| GenAIEvaluation.tsx:59 | o1 | High | leader: "GPT-5 / o1", |
| GenAIEvaluation.tsx:63 | o1-preview | High | { model: "o1-preview", score: "83%", benchmark: "AIME", notes: "Chain-of-thought reasoning specialist" }, |
| GenAIEvaluation.tsx:64 | GPT-5 | Medium | { model: "GPT-5", score: "~75%", benchmark: "MATH", notes: "Strong competition-level math" }, |
| GenAIEvaluation.tsx:65 | Gemini 3 | Medium | { model: "Gemini 3", score: "~72%", benchmark: "MATH", notes: "Good at step-by-step solutions" }, |
| GenAIEvaluation.tsx:66 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "~70%", benchmark: "MATH", notes: "Reliable but not specialized" }, |
| GenAIEvaluation.tsx:68 | o1 | High | th, tutoring, and research applications, OpenAI's o1 reasoning model significantly outperforms general-purpose models. GPT-5 is be |
| GenAIEvaluation.tsx:68 | GPT-5 | Medium | significantly outperforms general-purpose models. GPT-5 is best for everyday math tasks." |
| GenAIEvaluation.tsx:73 | Gemini 3 | Medium | leader: "Gemini 3", |
| GenAIEvaluation.tsx:77 | Gemini 3 | Medium | { model: "Gemini 3", score: "~75%", benchmark: "GPQA Diamond", notes: "PhD-level physics, chemistry, biology" }, |
| GenAIEvaluation.tsx:78 | GPT-5 | Medium | { model: "GPT-5", score: "~70%", benchmark: "GPQA Diamond", notes: "Strong general science" }, |
| GenAIEvaluation.tsx:79 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "~68%", benchmark: "GPQA Diamond", notes: "Good reasoning, less specialized" }, |
| GenAIEvaluation.tsx:86 | GPT-5 | Medium | leader: "GPT-5", |
| GenAIEvaluation.tsx:88 | GPT-5 | Medium | summary: "GPT-5 leads on broad knowledge benchmarks", |
| GenAIEvaluation.tsx:90 | GPT-5 | Medium | { model: "GPT-5", score: "91.4%", benchmark: "MMLU", notes: "Highest across 57 subjects" }, |
| GenAIEvaluation.tsx:91 | Gemini 3 | Medium | { model: "Gemini 3", score: "~90%", benchmark: "MMLU", notes: "Close second, strong on technical subjects" }, |
| GenAIEvaluation.tsx:92 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "~88-90%", benchmark: "MMLU", notes: "Consistent across all domains" }, |
| GenAIEvaluation.tsx:94 | GPT-5 | Medium | nts and broad Q&A, all three models perform well. GPT-5 has slight edge in factual recall." |
| GenAIEvaluation.tsx:99 | Claude Opus 4.5 | Medium | leader: "Claude Opus 4.5", |
| GenAIEvaluation.tsx:103 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "1st", benchmark: "LMSYS Arena (Writing)", notes: "Best prose quality, maintains context" }, |
| GenAIEvaluation.tsx:104 | GPT-5 | Medium | { model: "GPT-5", score: "2nd", benchmark: "LMSYS Arena (Writing)", notes: "Good creativity, sometimes verbose" }, |
| GenAIEvaluation.tsx:105 | Gemini 3 | Medium | { model: "Gemini 3", score: "3rd", benchmark: "LMSYS Arena (Writing)", notes: "Improving, good technical writing" }, |
| GenAIEvaluation.tsx:112 | GPT-5 | Medium | leader: "Tie (Claude/GPT-5)", |
| GenAIEvaluation.tsx:116 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "~1320", benchmark: "LMSYS Arena ELO", notes: "Nuanced, follows complex instructions" }, |
| GenAIEvaluation.tsx:117 | GPT-5 | Medium | { model: "GPT-5", score: "~1310", benchmark: "LMSYS Arena ELO", notes: "Reliable, good at formatting" }, |
| GenAIEvaluation.tsx:118 | Gemini 3 | Medium | { model: "Gemini 3", score: "~1290", benchmark: "LMSYS Arena ELO", notes: "Fast, good for casual chat" }, |
| GenAIEvaluation.tsx:120 | GPT-5 | Medium | er service and assistant applications, Claude and GPT-5 are both excellent. Gemini offers better latency for real-time application |
| GenAIEvaluation.tsx:125 | Claude Opus 4.5 | Medium | leader: "Claude Opus 4.5", |
| GenAIEvaluation.tsx:129 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "Lowest", benchmark: "Jailbreak Rate", notes: "Constitutional AI, robust guardrails" }, |
| GenAIEvaluation.tsx:130 | GPT-5 | Medium | { model: "GPT-5", score: "Low", benchmark: "Jailbreak Rate", notes: "Strong moderation, occasional gaps" }, |
| GenAIEvaluation.tsx:131 | Gemini 3 | Medium | { model: "Gemini 3", score: "Low", benchmark: "Jailbreak Rate", notes: "Conservative, sometimes over-refuses" }, |
| GenAIEvaluation.tsx:138 | Gemini 3 | Medium | leader: "Gemini 3", |
| GenAIEvaluation.tsx:142 | Gemini 3 | Medium | { model: "Gemini 3", score: "Native", benchmark: "Multimodal Tasks", notes: "Built multimodal, video, audio, images" }, |
| GenAIEvaluation.tsx:143 | GPT-5 | Medium | { model: "GPT-5", score: "Strong", benchmark: "Vision Tasks", notes: "Excellent image understanding" }, |
| GenAIEvaluation.tsx:144 | Claude Opus 4.5 | Medium | { model: "Claude Opus 4.5", score: "Good", benchmark: "Vision Tasks", notes: "Strong vision, no audio/video" }, |
| GenAIEvaluation.tsx:146 | GPT-5 | Medium | l workflows, Gemini has architectural advantages. GPT-5 vision is excellent for single images." |
| GenAIEvaluation.tsx:152 | GPT-5 | Medium | model: "GPT-5", |
| GenAIEvaluation.tsx:155 | o1 | High | ral knowledge (MMLU 91.4%)", "Math reasoning with o1", "API ecosystem & tools", "Broad capability baseline"], |
| GenAIEvaluation.tsx:156 | o1 | High | General-purpose assistants", "Math tutoring (with o1)", "Enterprise applications", "Function calling workflows"], |
| GenAIEvaluation.tsx:160 | Claude Opus 4.5 | Medium | model: "Claude Opus 4.5", |
| GenAIEvaluation.tsx:168 | Gemini 3 | Medium | model: "Gemini 3", |
| GenAIEvaluation.tsx:206 | GPT-5 | Medium | { title: "Concept", desc: "Use a capable LLM (GPT-5, Claude Opus 4.5) to evaluate outputs from other models. Correlates 85-95% wit |
| GenAIEvaluation.tsx:206 | Claude Opus 4.5 | Medium | itle: "Concept", desc: "Use a capable LLM (GPT-5, Claude Opus 4.5) to evaluate outputs from other models. Correlates 85-95% with h |
| GenAIEvaluation.tsx:233 | 2025 | Review | name: "Key Benchmarks (Dec 2025)", |
| GenAIEvaluation.tsx:235 | GPT-4 | High | and more. Tests knowledge breadth across domains. GPT-4: 86%, GPT-5: 91.4%, Claude Opus 4.5: ~88-90%. Gold standard for general ca |
| GenAIEvaluation.tsx:235 | GPT-5 | Medium | sts knowledge breadth across domains. GPT-4: 86%, GPT-5: 91.4%, Claude Opus 4.5: ~88-90%. Gold standard for general capability. Ex |
| GenAIEvaluation.tsx:235 | Claude Opus 4.5 | Medium | breadth across domains. GPT-4: 86%, GPT-5: 91.4%, Claude Opus 4.5: ~88-90%. Gold standard for general capability. Example subjects |
| GenAIEvaluation.tsx:236 | GPT-4 | High | erification. Measures code generation capability. GPT-4: 67%, GPT-5: ~85%, Claude Opus 4.5: ~88%. Tests function implementation fr |
| GenAIEvaluation.tsx:236 | GPT-5 | Medium |  Measures code generation capability. GPT-4: 67%, GPT-5: ~85%, Claude Opus 4.5: ~88%. Tests function implementation from docstring |
| GenAIEvaluation.tsx:236 | Claude Opus 4.5 | Medium | e generation capability. GPT-4: 67%, GPT-5: ~85%, Claude Opus 4.5: ~88%. Tests function implementation from docstrings. Essential  |
| GenAIEvaluation.tsx:237 | o1 | High | ep reasoning. Tests basic mathematical reasoning. o1: 95%, GPT-4: ~92%. Example: 'Janet has 3 apples. She buys 5 more, then gives  |
| GenAIEvaluation.tsx:237 | GPT-4 | High | ing. Tests basic mathematical reasoning. o1: 95%, GPT-4: ~92%. Example: 'Janet has 3 apples. She buys 5 more, then gives half to h |
| GenAIEvaluation.tsx:238 | o1 | High | p mathematical reasoning. Much harder than GSM8K. o1: 83%, GPT-4: ~15%. Tests advanced problem-solving. Only used for evaluating r |
| GenAIEvaluation.tsx:238 | GPT-4 | High | tical reasoning. Much harder than GSM8K. o1: 83%, GPT-4: ~15%. Tests advanced problem-solving. Only used for evaluating reasoning  |
| GenAIEvaluation.tsx:239 | Claude Opus 4.5 | Medium | file code fixes. Most realistic coding benchmark. Claude Opus 4.5: 72.7%. Tests ability to understand codebases and implement solu |
| GenAIEvaluation.tsx:240 | Gemini 3 | Medium | written by PhD students. Expert-level difficulty. Gemini 3: ~75%. Tests deep scientific understanding beyond typical benchmarks."  |
| GenAIEvaluation.tsx:341 | 2025 | Review | assName="text-lg">Major Benchmark Comparison (Dec 2025)</CardTitle> |
| GenAIEvaluation.tsx:349 | GPT-5 | Medium | <TableHead>GPT-5</TableHead> |
| GenAIEvaluation.tsx:350 | Claude Opus 4.5 | Medium | <TableHead>Claude Opus 4.5</TableHead> |
| GenAIEvaluation.tsx:351 | Gemini 3 | Medium | <TableHead>Gemini 3</TableHead> |
| GenAIEvaluation.tsx:382 | 2025 | Review | Based on benchmarks and user reports (Dec 2025). Each model has distinct strengths - choose based on your use case. |
| GenAIEvaluation.tsx:471 | o1 | High | l.model.includes("GPT") // detail.model.includes("o1") ? "bg-green-500/20 text-green-300" : |
| GenAIEvaluation.tsx:502 | GPT-5 | Medium | assName="bg-green-500/20 text-green-300 shrink-0">GPT-5</Badge> |
| GenAIEvaluation.tsx:503 | o1 | High | <span>General assistant, math (o1), broad knowledge, tools</span> |
| GenAIExecutives.tsx:32 | GPT-5 | Medium | { vendor: "OpenAI", flagship: "GPT-5", enterprise: true, compliance: "SOC2, GDPR", pricing: "Per token", strength: "Versatility" } |
| GenAIExecutives.tsx:33 | Claude 4.5 | Medium | { vendor: "Anthropic", flagship: "Claude 4.5", enterprise: true, compliance: "SOC2, HIPAA", pricing: "Per token", strength: "Safet |
| GenAIExecutives.tsx:34 | Gemini 3 | Medium | { vendor: "Google", flagship: "Gemini 3", enterprise: true, compliance: "Full suite", pricing: "Per token", strength: "Scale" }, |
| GenAIFineTuning.tsx:44 | o1 | High | name: "OpenAI o1 Series", |
| GenAIFineTuning.tsx:46 | o1 | High | { title: "o1 Model", desc: "Premier reasoning model: 83% AIME accuracy, $15/$60 per 1M input/output tokens. Uses internal chain-of |
| GenAIFineTuning.tsx:47 | o1-mini | High | { title: "o1-mini", desc: "Faster, more affordable reasoning: 70% AIME accuracy, $3/$12 per 1M tokens. Better for simpler reasonin |
| GenAIFineTuning.tsx:47 | o1 | High | { title: "o1-mini", desc: "Faster, more affordable reasoning: 70% AIME accuracy, $3/$12 per 1M tokens. Better for simpler reasonin |
| GenAIFineTuning.tsx:48 | o1 | High | { title: "o1-pro", desc: "Most capable reasoning model. Uses additional compute per query. Best for highest-stakes reasoning where |
| GenAIFineTuning.tsx:49 | o3 | Medium | { title: "o3 (Latest)", desc: "Next-gen reasoning model with improved accuracy on complex tasks. Supports extended thinking up to  |
| GenAIFineTuning.tsx:57 | Claude 4.5 Sonnet | Medium | { title: "Claude 4.5 Sonnet", desc: "Latest Sonnet with native extended thinking. Best balance of speed, cost, and reasoning capab |
| GenAIFineTuning.tsx:58 | Claude 3.7 | High | { title: "Extended Thinking Mode", desc: "Claude 3.7+ can show its reasoning process explicitly. Configurable thinking budget allo |
| GenAIFineTuning.tsx:59 | o1 | High | { title: "Visible Reasoning", desc: "Unlike o1's hidden reasoning tokens, Claude's thinking can be visible to users. Useful for de |
| GenAIFineTuning.tsx:67 | Gemini 2.5 Pro | Medium | { title: "Gemini 2.5 Pro", desc: "Google's flagship reasoning model with 1M context and native thinking mode. Competitive with o1  |
| GenAIFineTuning.tsx:67 | o1 | High | ontext and native thinking mode. Competitive with o1 on math benchmarks at lower cost." }, |
| GenAIFineTuning.tsx:69 | Gemini 2.5 Flash | Medium | { title: "Flash Thinking", desc: "Gemini 2.5 Flash supports thinking mode at much lower cost. Good for high-volume reasoning workl |
| GenAIFineTuning.tsx:74 | DeepSeek-R1 | Medium | name: "DeepSeek-R1", |
| GenAIFineTuning.tsx:76 | o1 | High | at $0.14-$0.55 per 1M tokens. 96-98% cheaper than o1 for reasoning tasks." }, |
| GenAIFineTuning.tsx:78 | o1 | High |  Trade-offs", desc: "Slightly lower accuracy than o1 but dramatically lower cost. Sweet spot for high-volume reasoning at scale."  |
| GenAIFineTuning.tsx:79 | DeepSeek-R1 | Medium | { title: "Distillation", desc: "DeepSeek-R1-Distill versions are smaller models trained on R1 outputs. Even more cost-effective fo |
| GenAIFineTuning.tsx:172 | 2023 | Review | , desc: "Simpler alternative to RLHF published in 2023. Key insight: you can derive an optimal policy directly from preference dat |
| GenAIFineTuning.tsx:220 | o1 | High | description="Learn about reasoning models like o1 and DeepSeek-R1, fine-tuning techniques including LoRA and QLoRA, and alignment  |
| GenAIFineTuning.tsx:220 | DeepSeek-R1 | Medium | ription="Learn about reasoning models like o1 and DeepSeek-R1, fine-tuning techniques including LoRA and QLoRA, and alignment meth |
| GenAIFundamentals.tsx:12 | 2025 | Review | 0W", purchase: "$30K-$40K (est.)", cloud: "Coming 2025", bestFor: "Frontier training, future-proof" }, |
| GenAIFundamentals.tsx:55 | DALL-E 3 | High | iteratively refine it into coherent output (e.g., DALL-E 3, Stable Diffusion, Midjourney)." }, |
| GenAIFundamentals.tsx:65 | Whisper | Review | e Development", desc: "GitHub Copilot, Amazon CodeWhisperer, and ChatGPT assist with code generation, debugging, documentation, te |
| GenAIFundamentals.tsx:115 | GPT-4 | High | -3: 96 heads, 12288 embedding dim (128 per head). GPT-4: ~128 heads. Formula: d_model / num_heads = d_head. Each head independentl |
| GenAIFundamentals.tsx:148 | Llama 2 70B | High | pute: better to train smaller model on more data. Llama 2 70B trained on 2T tokens. PaLM 2 also followed compute-optimal principle |
| GenAIFundamentals.tsx:148 | PaLM 2 | High | l on more data. Llama 2 70B trained on 2T tokens. PaLM 2 also followed compute-optimal principles. This shifted industry toward mo |
| GenAIFundamentals.tsx:178 | GPT-4 | High | te requirements. GPT-3: 96 layers, 12288 d_model. GPT-4: estimated 128 layers." }, |
| GenAIFundamentals.tsx:189 | 2024 | Review |  B200 (Blackwell)", desc: "Next-gen architecture (2024). 192GB HBM3e, 8 TB/s bandwidth, ~4.5 PFLOPS FP4. 2x performance per watt v |
| GenAIFundamentals.tsx:193 | 2024 | Review | di 2: 96GB HBM2e, competitive with A100. Gaudi 3 (2024): targeting H100 performance. Purchase: ~$15K. Cloud: limited availability. |
| GenAIFundamentals.tsx:207 | GPT-4 | High | on vast text datasets. GPT-3 has 175B parameters, GPT-4 is estimated at 1.7T." }, |
| GenAIFundamentals.tsx:210 | GPT-4 | High | um tokens the model processes at once. GPT-3: 4K. GPT-4: 128K. Claude 3.5: 200K. Gemini: 1M+ tokens." } |
| GenAIFundamentals.tsx:210 | Claude 3.5 | High |  model processes at once. GPT-3: 4K. GPT-4: 128K. Claude 3.5: 200K. Gemini: 1M+ tokens." } |
| GenAIFundamentals.tsx:216 | GPT-4 | High | odel. GPT-3 used ~3,640 petaflop-days of compute. GPT-4 likely used 50-100x more." }, |
| GenAIFundamentals.tsx:227 | Llama 3 8B | High | { title: "Medium Models (7B-13B)", desc: "Llama 3 8B, Mistral 7B require 16-32GB GPU. Strong performance on most tasks at reasonab |
| GenAIFundamentals.tsx:228 | Llama 3 70B | High | { title: "Large Models (30B-70B)", desc: "Llama 3 70B, Falcon 40B require 80-160GB GPU memory. Excellent performance, approaching  |
| GenAIFundamentals.tsx:229 | GPT-4 | High | { title: "Frontier Models (100B+)", desc: "GPT-4, Claude 3 Opus, Gemini Ultra. API-only access. Best quality, highest cost. Used f |
| GenAIFundamentals.tsx:229 | Claude 3 Opus | High | { title: "Frontier Models (100B+)", desc: "GPT-4, Claude 3 Opus, Gemini Ultra. API-only access. Best quality, highest cost. Used f |
| GenAIFundamentals.tsx:229 | Gemini Ultra | High | ier Models (100B+)", desc: "GPT-4, Claude 3 Opus, Gemini Ultra. API-only access. Best quality, highest cost. Used for complex reas |
| GenAIFundamentals.tsx:236 | GPT-4 | High | 00-150 tokens. A page of text is ~500-700 tokens. GPT-4's 128K context ≈ 96,000 words or ~200 pages." }, |
| GenAIFundamentals.tsx:259 | GPT-4 Turbo | High |  complete answers but increased latency and cost. GPT-4 Turbo allows up to 4,096 output tokens; Claude 3 allows up to 4,096." }, |
| GenAIFundamentals.tsx:259 | Claude 3 | High | st. GPT-4 Turbo allows up to 4,096 output tokens; Claude 3 allows up to 4,096." }, |
| GenAIFundamentals.tsx:298 | 2023 | Review | { year: "2023", title: "GPT-4 & Claude", description: "Multimodal capabilities and improved reasoning" }, |
| GenAIFundamentals.tsx:298 | GPT-4 | High | { year: "2023", title: "GPT-4 & Claude", description: "Multimodal capabilities and improved reasoning" }, |
| GenAIFundamentals.tsx:299 | 2024 | Review | { year: "2024", title: "GPT-4o & Gemini", description: "Real-time multimodal and million-token contexts" }, |
| GenAIFundamentals.tsx:299 | GPT-4o | High | { year: "2024", title: "GPT-4o & Gemini", description: "Real-time multimodal and million-token contexts" }, |
| GenAIFundamentals.tsx:300 | 2025 | Review | { year: "2025", title: "GPT-5 & Agentic AI", description: "Extended thinking, agent frameworks, and autonomous systems" }, |
| GenAIFundamentals.tsx:300 | GPT-5 | Medium | { year: "2025", title: "GPT-5 & Agentic AI", description: "Extended thinking, agent frameworks, and autonomous systems" }, |
| GenAIHealthcare.tsx:11 | Med-PaLM 2 | Medium | { icon: Zap, title: "Med-PaLM 2 Performance", desc: "Google's Med-PaLM 2 scores 86.5% on USMLE, expert-level medical knowledge.", c |
| GenAIHealthcare.tsx:11 | Med-PaLM 2 | Medium | { icon: Zap, title: "Med-PaLM 2 Performance", desc: "Google's Med-PaLM 2 scores 86.5% on USMLE, expert-level medical knowledge.", c |
| GenAIHealthcare.tsx:16 | Med-PaLM 2 | Medium | { model: "Med-PaLM 2", provider: "Google", specialty: "General medical knowledge", performance: "86.5% USMLE, expert-level", acces |
| GenAIHealthcare.tsx:25 | GPT-4 | High |  benefit: "50% faster creation", example: "Epic + GPT-4 integration" }, |
| GenAIHealthcare.tsx:48 | GPT-4 | High | ts, follow-up instructions, warning signs. Epic + GPT-4: 50% faster discharge summary creation. Must include human review for accu |
| GenAIHealthcare.tsx:50 | GPT-4V | High | maging Analysis", desc: "Using multimodal models (GPT-4V, Gemini) to analyze X-rays, MRIs, CT scans, pathology slides. Not replaci |
| GenAIHealthcare.tsx:51 | 2023 | Review | icine: First AI-designed drug in clinical trials (2023). AlphaFold: Protein structure prediction enabling new drug targets. LLMs e |
| GenAIHealthcare.tsx:68 | Med-PaLM 2 | Medium | { title: "Med-PaLM 2 (Google)", desc: "Fine-tuned on medical datasets including medical textbooks, clinical guidelines, PubMed. Ac |
| GenAIHealthcare.tsx:71 | GPT-4 | High | omain-Specific Fine-Tuning", desc: "General LLMs (GPT-4, Claude) perform well on medical tasks but lack specialization. Fine-tunin |
| GenAIHealthcare.tsx:72 | PaLM | High | edical imaging, genomics, waveforms. Google's Med-PaLM M: handles text, images, genomics. LLaVA-Med: open-source multimodal medica |
| GenAIHealthcare.tsx:79 | GPT-4 | High | { title: "Epic Systems + GPT-4", desc: "Epic MyChart integrated GPT-4 for patient messaging responses. Drafts responses to patient |
| GenAIHealthcare.tsx:79 | GPT-4 | High | { title: "Epic Systems + GPT-4", desc: "Epic MyChart integrated GPT-4 for patient messaging responses. Drafts responses to patient |
| GenAIImplementation.tsx:61 | text-embedding-3-small | High | le: "Embeddings", desc: "Convert text to vectors. text-embedding-3-small (1536d) and large (3072d). Batch up to 2048 inputs." }, |
| GenAIImplementation.tsx:62 | Assistants API | High | { title: "Assistants API", desc: "Managed conversation threads, file handling, code interpreter. Simplified agent development." }, |
| GenAIImplementation.tsx:78 | Titan | High | "Direct model invocation. Supports Claude, Llama, Titan, Mistral. Standardized request format." }, |
| GenAIModels.tsx:15 | GPT-5.2 | Medium | { model: "GPT-5.2", provider: "OpenAI", released: "Nov 2025", contextWindow: "256K", inputCost: "$10.00", outputCost: "$30.00", re |
| GenAIModels.tsx:15 | 2025 | Review | el: "GPT-5.2", provider: "OpenAI", released: "Nov 2025", contextWindow: "256K", inputCost: "$10.00", outputCost: "$30.00", reasoni |
| GenAIModels.tsx:16 | GPT-5.1 Codex | Medium | { model: "GPT-5.1 Codex", provider: "OpenAI", released: "Sep 2025", contextWindow: "200K", inputCost: "$8.00", outputCost: "$24.00 |
| GenAIModels.tsx:16 | 2025 | Review | PT-5.1 Codex", provider: "OpenAI", released: "Sep 2025", contextWindow: "200K", inputCost: "$8.00", outputCost: "$24.00", reasonin |
| GenAIModels.tsx:17 | GPT-4.1 | Medium | { model: "GPT-4.1", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", rea |
| GenAIModels.tsx:17 | 2025 | Review | el: "GPT-4.1", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasonin |
| GenAIModels.tsx:18 | GPT-4o | High | { model: "GPT-4o", provider: "OpenAI", released: "May 2024", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reas |
| GenAIModels.tsx:18 | 2024 | Review | del: "GPT-4o", provider: "OpenAI", released: "May 2024", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasonin |
| GenAIModels.tsx:19 | o4-mini | Medium | { model: "o4-mini", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", rea |
| GenAIModels.tsx:19 | 2025 | Review | el: "o4-mini", provider: "OpenAI", released: "Apr 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", reasonin |
| GenAIModels.tsx:20 | o3 | Medium | { model: "o3", provider: "OpenAI", released: "Apr 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: "$60.00", reasoni |
| GenAIModels.tsx:20 | 2025 | Review | { model: "o3", provider: "OpenAI", released: "Apr 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: "$60.00", reasoni |
| GenAIModels.tsx:21 | o3-mini | Medium | { model: "o3-mini", provider: "OpenAI", released: "Jan 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", rea |
| GenAIModels.tsx:21 | 2025 | Review | el: "o3-mini", provider: "OpenAI", released: "Jan 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$12.00", reasonin |
| GenAIModels.tsx:22 | Claude 4.5 Opus | Medium | { model: "Claude 4.5 Opus", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: " |
| GenAIModels.tsx:22 | 2025 | Review |  4.5 Opus", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$15.00", outputCost: "$75.00", reasoni |
| GenAIModels.tsx:23 | Claude 4.1 Opus | Medium | { model: "Claude 4.1 Opus", provider: "Anthropic", released: "May 2025", contextWindow: "200K", inputCost: "$12.00", outputCost: " |
| GenAIModels.tsx:23 | 2025 | Review |  4.1 Opus", provider: "Anthropic", released: "May 2025", contextWindow: "200K", inputCost: "$12.00", outputCost: "$60.00", reasoni |
| GenAIModels.tsx:24 | Claude 4.5 Sonnet | Medium | { model: "Claude 4.5 Sonnet", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$3.00", outputCost:  |
| GenAIModels.tsx:24 | 2025 | Review | .5 Sonnet", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$3.00", outputCost: "$15.00", reasonin |
| GenAIModels.tsx:25 | Claude 4.5 Haiku | Medium | { model: "Claude 4.5 Haiku", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$0.80", outputCost: " |
| GenAIModels.tsx:25 | 2025 | Review | 4.5 Haiku", provider: "Anthropic", released: "Jun 2025", contextWindow: "200K", inputCost: "$0.80", outputCost: "$4.00", reasoning |
| GenAIModels.tsx:26 | Gemini 3 Ultra | Medium | { model: "Gemini 3 Ultra", provider: "Google", released: "Dec 2025", contextWindow: "2M", inputCost: "$7.00", outputCost: "$21.00" |
| GenAIModels.tsx:26 | 2025 | Review | mini 3 Ultra", provider: "Google", released: "Dec 2025", contextWindow: "2M", inputCost: "$7.00", outputCost: "$21.00", reasoning: |
| GenAIModels.tsx:27 | Gemini 3 Pro | Medium | { model: "Gemini 3 Pro", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$3.50", outputCost: "$10.50",  |
| GenAIModels.tsx:27 | 2025 | Review | Gemini 3 Pro", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$3.50", outputCost: "$10.50", reasoning: |
| GenAIModels.tsx:28 | Gemini 3 Flash | Medium | { model: "Gemini 3 Flash", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$0.35", outputCost: "$1.05", |
| GenAIModels.tsx:28 | 2025 | Review | mini 3 Flash", provider: "Google", released: "Dec 2025", contextWindow: "1M", inputCost: "$0.35", outputCost: "$1.05", reasoning:  |
| GenAIModels.tsx:29 | Grok 4 | Medium | { model: "Grok 4", provider: "xAI", released: "Jul 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasoni |
| GenAIModels.tsx:29 | 2025 | Review |  model: "Grok 4", provider: "xAI", released: "Jul 2025", contextWindow: "128K", inputCost: "$5.00", outputCost: "$15.00", reasonin |
| GenAIModels.tsx:30 | Grok 3 | Medium | { model: "Grok 3", provider: "xAI", released: "Feb 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$9.00", reasonin |
| GenAIModels.tsx:30 | 2025 | Review |  model: "Grok 3", provider: "xAI", released: "Feb 2025", contextWindow: "128K", inputCost: "$3.00", outputCost: "$9.00", reasoning |
| GenAIModels.tsx:31 | Llama 4 Maverick | Medium | { model: "Llama 4 Maverick", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$1.50", outputCost: "$4.50 |
| GenAIModels.tsx:31 | 2025 | Review | ama 4 Maverick", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$1.50", outputCost: "$4.50", reasoning |
| GenAIModels.tsx:32 | Llama 4 405B | Medium | { model: "Llama 4 405B", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6.00", r |
| GenAIModels.tsx:32 | 2025 | Review |  "Llama 4 405B", provider: "Meta", released: "Apr 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6.00", reasoning |
| GenAIModels.tsx:33 | Mistral Large 3 | Medium | { model: "Mistral Large 3", provider: "Mistral", released: "Mar 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6. |
| GenAIModels.tsx:33 | 2025 | Review | ral Large 3", provider: "Mistral", released: "Mar 2025", contextWindow: "128K", inputCost: "$2.00", outputCost: "$6.00", reasoning |
| GenAIModels.tsx:34 | DeepSeek-V3.1 | Medium | { model: "DeepSeek-V3.1", provider: "DeepSeek", released: "Mar 2025", contextWindow: "128K", inputCost: "$0.27", outputCost: "$1.1 |
| GenAIModels.tsx:34 | 2025 | Review | pSeek-V3.1", provider: "DeepSeek", released: "Mar 2025", contextWindow: "128K", inputCost: "$0.27", outputCost: "$1.10", reasoning |
| GenAIModels.tsx:35 | DeepSeek-R1 | Medium | { model: "DeepSeek-R1", provider: "DeepSeek", released: "Jan 2025", contextWindow: "64K", inputCost: "$0.14", outputCost: "$2.19", |
| GenAIModels.tsx:35 | 2025 | Review | eepSeek-R1", provider: "DeepSeek", released: "Jan 2025", contextWindow: "64K", inputCost: "$0.14", outputCost: "$2.19", reasoning: |
| GenAIModels.tsx:51 | GPT-5 | Medium | { provider: "Azure AI Foundry", models: "GPT-5, Claude, Grok, DeepSeek, Llama, Mistral (50+)", rag: true, agents: true, guardrails |
| GenAIModels.tsx:52 | Titan | High |  provider: "AWS Bedrock", models: "Claude, Llama, Titan, Mistral, Cohere", rag: true, agents: true, guardrails: true, fineTuning:  |
| GenAIModels.tsx:53 | Gemini 3 | Medium | { provider: "Google Vertex", models: "Gemini 3, Model Garden (100+)", rag: true, agents: true, guardrails: true, fineTuning: true, |
| GenAIModels.tsx:81 | GPT-4 | High | examples: "GPT-4, Claude, Gemini, Llama" |
| GenAIModels.tsx:173 | GPT-4 | High | usedBy: "GPT-4, Claude, Gemini (base)", |
| GenAIModels.tsx:185 | Llama 3 | High | usedBy: "Llama 3, Claude, Mistral, GPT-4", |
| GenAIModels.tsx:185 | GPT-4 | High | usedBy: "Llama 3, Claude, Mistral, GPT-4", |
| GenAIModels.tsx:209 | Llama 3 | High | usedBy: "Llama 3, Mistral, Qwen", |
| GenAIModels.tsx:221 | PaLM | High | usedBy: "Falcon 40B, PaLM", |
| GenAIModels.tsx:423 | 2024 | Review | penAI, Anthropic, Google, and open-source. Latest 2024-2025 models with pricing, capabilities, and cloud provider analysis." |
| GenAIModels.tsx:423 | 2025 | Review | , Anthropic, Google, and open-source. Latest 2024-2025 models with pricing, capabilities, and cloud provider analysis." |
| GenAIModels.tsx:426 | GPT-5.2 | Medium | "GPT-5.2, Claude 4.5 Opus, and Gemini 3 Ultra are the current frontier models for complex reasoning", |
| GenAIModels.tsx:426 | Claude 4.5 Opus | Medium | "GPT-5.2, Claude 4.5 Opus, and Gemini 3 Ultra are the current frontier models for complex reasoning", |
| GenAIModels.tsx:426 | Gemini 3 Ultra | Medium | "GPT-5.2, Claude 4.5 Opus, and Gemini 3 Ultra are the current frontier models for complex reasoning", |
| GenAIModels.tsx:427 | GPT-5 | Medium | "Azure AI Foundry now offers 50+ models including GPT-5, Claude, Grok, DeepSeek - only cloud with both OpenAI & Anthropic", |
| GenAIModels.tsx:428 | Grok 4 | Medium | "xAI Grok 4 (NEW) available on Azure - strong for finance, healthcare, and legal applications", |
| GenAIModels.tsx:429 | DeepSeek-V3.1 | Medium | "DeepSeek-V3.1 and DeepSeek-R1 provide near-frontier capabilities at 90%+ lower cost", |
| GenAIModels.tsx:429 | DeepSeek-R1 | Medium | "DeepSeek-V3.1 and DeepSeek-R1 provide near-frontier capabilities at 90%+ lower cost", |
| GenAIModels.tsx:444 | 2024 | Review | title="Frontier LLM Comparison (2024-2025)" |
| GenAIModels.tsx:444 | 2025 | Review | title="Frontier LLM Comparison (2024-2025)" |
| GenAIModels.tsx:460 | GPT-5 | Medium | <CardDescription>GPT-5, o3/o4 Series</CardDescription> |
| GenAIModels.tsx:460 | o3 | Medium | <CardDescription>GPT-5, o3/o4 Series</CardDescription> |
| GenAIModels.tsx:466 | GPT-5.2 | Medium | <span className="text-sm text-muted-foreground">GPT-5.2</span> |
| GenAIModels.tsx:471 | GPT-5.1 Codex | Medium | <span className="text-sm text-muted-foreground">GPT-5.1 Codex / Codex-Max</span> |
| GenAIModels.tsx:471 | Codex | Review | className="text-sm text-muted-foreground">GPT-5.1 Codex / Codex-Max</span> |
| GenAIModels.tsx:474 | Codex | Review | 0% fewer thinking tokens than base. Available via Codex CLI, GitHub Copilot, and API. $8/$24 per 1M.</p> |
| GenAIModels.tsx:481 | GPT-5.2 Codex | Medium | <li>SWE-Bench Verified: 80% (GPT-5.2 Codex)</li> |
| GenAIModels.tsx:486 | o3 | Medium | <span className="text-sm text-muted-foreground">o3 / o4-mini</span> |
| GenAIModels.tsx:486 | o4-mini | Medium | an className="text-sm text-muted-foreground">o3 / o4-mini</span> |
| GenAIModels.tsx:489 | o4-mini | Medium | reground">Extended thinking for complex problems. o4-mini supports RFT fine-tuning. $3-15/$12-60 per 1M.</p> |
| GenAIModels.tsx:501 | Claude 4.5 | Medium | <CardDescription>Claude 4.5 Family</CardDescription> |
| GenAIModels.tsx:507 | Claude 4.5 Opus | Medium | <span className="text-sm text-muted-foreground">Claude 4.5 Opus</span> |
| GenAIModels.tsx:512 | Claude 4.5 Sonnet | Medium | <span className="text-sm text-muted-foreground">Claude 4.5 Sonnet</span> |
| GenAIModels.tsx:517 | Claude 4.5 Haiku | Medium | <span className="text-sm text-muted-foreground">Claude 4.5 Haiku</span> |
| GenAIModels.tsx:532 | Gemini 3 | Medium | <CardDescription>Gemini 3 + Model Garden</CardDescription> |
| GenAIModels.tsx:538 | Gemini 3 Ultra | Medium | <span className="text-sm text-muted-foreground">Gemini 3 Ultra</span> |
| GenAIModels.tsx:543 | Gemini 3 Flash | Medium | <span className="text-sm text-muted-foreground">Gemini 3 Flash</span> |
| GenAIModels.tsx:556 | Llama 4 | Medium | <li>15+ partner models (Claude, Llama 4, DeepSeek, Kimi K2)</li> |
| GenAIModels.tsx:578 | Llama 4 Maverick | Medium | <h4 className="font-semibold mb-2">Llama 4 Maverick</h4> |
| GenAIModels.tsx:583 | DeepSeek-V3.1 | Medium | <h4 className="font-semibold mb-2">DeepSeek-V3.1</h4> |
| GenAIModels.tsx:588 | DeepSeek-R1 | Medium | <h4 className="font-semibold mb-2">DeepSeek-R1</h4> |
| GenAIModels.tsx:590 | o3 | Medium | m text-muted-foreground">Reasoning at fraction of o3 cost. Available on Azure. Open weights.</p> |
| GenAIModels.tsx:593 | Grok 4 | Medium | <h4 className="font-semibold mb-2">xAI Grok 4</h4> |
| GenAIModels.tsx:598 | Mistral Large 3 | Medium | <h4 className="font-semibold mb-2">Mistral Large 3</h4> |
| GenAIModels.tsx:679 | 2024 | Review | ont-medium text-blue-400 mb-1">Industry Standard (2024)</p> |
| GenAIModels.tsx:680 | Llama 3 | High | muted-foreground">GQA-8 (32 Q heads, 8 KV heads): Llama 3, Mistral, Qwen. 2-4x faster with less than 2% quality loss.</p> |
| GenAIModels.tsx:975 | Llama 3 | High | <Badge className="bg-green-500/20 text-green-300">Llama 3</Badge> |
| GenAIModels.tsx:997 | DeepSeek-V3 | Medium | <Badge className="bg-blue-500/20 text-blue-300">DeepSeek-V3</Badge> |
| GenAIModels.tsx:1008 | GPT-4 | High | adge className="bg-purple-500/20 text-purple-300">GPT-4</Badge> |
| GenAIModels.tsx:1061 | GPT-4 | High | ntion mechanism looks at every token pair. Powers GPT-4, Claude, Gemini, Llama - all frontier models.</p> |
| GenAIModels.tsx:1089 | 2023 | Review | <CardDescription>Selective State Space (2023-24)</CardDescription> |
| GenAIModels.tsx:1123 | 2023 | Review | <CardDescription>RNN-Transformer Hybrid (2023-24)</CardDescription> |
| GenAIModels.tsx:1143 | Llama 3.2 | High | <li>Comparable to Qwen2.5, Llama 3.2</li> |
| GenAIModels.tsx:1158 | 2023 | Review | <CardDescription>Convolutional (2023)</CardDescription> |
| GenAIModels.tsx:1192 | 2024 | Review | <CardDescription>Hybrid SSM-Transformer (2024)</CardDescription> |
| GenAIModels.tsx:1363 | 2024 | Review | <h4 className="font-medium text-sm">2024-2025 Model Expansion</h4> |
| GenAIModels.tsx:1363 | 2025 | Review | <h4 className="font-medium text-sm">2024-2025 Model Expansion</h4> |
| GenAIModels.tsx:1365 | GPT-5.2 | Medium |  gap-2"><Zap className="w-3 h-3 text-blue-400" /> GPT-5.2, GPT-5.1 Codex, o3, o4-mini</li> |
| GenAIModels.tsx:1365 | GPT-5.1 Codex | Medium | Zap className="w-3 h-3 text-blue-400" /> GPT-5.2, GPT-5.1 Codex, o3, o4-mini</li> |
| GenAIModels.tsx:1365 | o3 | Medium | w-3 h-3 text-blue-400" /> GPT-5.2, GPT-5.1 Codex, o3, o4-mini</li> |
| GenAIModels.tsx:1365 | o4-mini | Medium | h-3 text-blue-400" /> GPT-5.2, GPT-5.1 Codex, o3, o4-mini</li> |
| GenAIModels.tsx:1366 | Claude 4.5 Opus | Medium |  gap-2"><Zap className="w-3 h-3 text-blue-400" /> Claude 4.5 Opus/Sonnet/Haiku (only cloud with both!)</li> |
| GenAIModels.tsx:1367 | Grok 4 | Medium | -2"><Zap className="w-3 h-3 text-blue-400" /> xAI Grok 4, Grok 3 (NEW)</li> |
| GenAIModels.tsx:1367 | Grok 3 | Medium |  className="w-3 h-3 text-blue-400" /> xAI Grok 4, Grok 3 (NEW)</li> |
| GenAIModels.tsx:1368 | DeepSeek-R1 | Medium |  gap-2"><Zap className="w-3 h-3 text-blue-400" /> DeepSeek-R1, DeepSeek-V3.1</li> |
| GenAIModels.tsx:1368 | DeepSeek-V3.1 | Medium | className="w-3 h-3 text-blue-400" /> DeepSeek-R1, DeepSeek-V3.1</li> |
| GenAIModels.tsx:1369 | Llama 4 Maverick | Medium |  gap-2"><Zap className="w-3 h-3 text-blue-400" /> Llama 4 Maverick, Mistral Large 3</li> |
| GenAIModels.tsx:1369 | Mistral Large 3 | Medium | Name="w-3 h-3 text-blue-400" /> Llama 4 Maverick, Mistral Large 3</li> |
| GenAIModels.tsx:1395 | Gemini 3 | Medium | <Zap className="w-3 h-3 text-green-400" /> Native Gemini 3 access (2M context)</li> |
| GenAIModels.tsx:1449 | o1 | High | <li>Math/Code → o1/DeepSeek-R1 ($3-15)</li> |
| GenAIModels.tsx:1449 | DeepSeek-R1 | Medium | <li>Math/Code → o1/DeepSeek-R1 ($3-15)</li> |
| GenAIModels.tsx:1471 | Gemini 3 Flash | Medium | e className="bg-green-500/20 text-green-300 mr-2">Gemini 3 Flash</Badge> |
| GenAIModels.tsx:1472 | Claude 4.5 Haiku | Medium | <Badge className="bg-cyan-500/20 text-cyan-300">Claude 4.5 Haiku</Badge> |
| GenAIModels.tsx:1481 | Claude 4.5 Sonnet | Medium | className="bg-orange-500/20 text-orange-300 mr-2">Claude 4.5 Sonnet</Badge> |
| GenAIModels.tsx:1482 | GPT-4o | High | <Badge className="bg-blue-500/20 text-blue-300">GPT-4o</Badge> |
| GenAIModels.tsx:1491 | o1 | High | className="bg-purple-500/20 text-purple-300 mr-2">o1</Badge> |
| GenAIModels.tsx:1492 | DeepSeek-R1 | Medium | <Badge className="bg-green-500/20 text-green-300">DeepSeek-R1</Badge> |
| GenAIModels.tsx:1501 | GPT-5.2 | Medium | e className="bg-green-500/20 text-green-300 mr-2">GPT-5.2</Badge> |
| GenAIModels.tsx:1502 | Claude 4.5 Opus | Medium | adge className="bg-orange-500/20 text-orange-300">Claude 4.5 Opus</Badge> |
| GenAIModels.tsx:1511 | Gemini 3 Pro | Medium | dge className="bg-cyan-500/20 text-cyan-300 mr-2">Gemini 3 Pro</Badge> |
| GenAIModels.tsx:1512 | Claude 4.5 | Medium | adge className="bg-purple-500/20 text-purple-300">Claude 4.5</Badge> |
| GenAIModels.tsx:1521 | GPT-4o | High | dge className="bg-blue-500/20 text-blue-300 mr-2">GPT-4o</Badge> |
| GenAIModels.tsx:1522 | Gemini 3 Ultra | Medium | <Badge className="bg-green-500/20 text-green-300">Gemini 3 Ultra</Badge> |
| GenAIModels.tsx:1544 | DeepSeek-R1 | Medium | Name="text-sm text-muted-foreground">Savings with DeepSeek-R1 vs. o1 for reasoning</p> |
| GenAIModels.tsx:1544 | o1 | High | xt-muted-foreground">Savings with DeepSeek-R1 vs. o1 for reasoning</p> |
| GenAINextGen.tsx:12 | GPT-4 | High | g: "Parallel", maturity: "Production", examples: "GPT-4, Claude, Llama" }, |
| GenAINextGen.tsx:35 | Llama 2 | High | Cache: "Full", contextLimit: "Extended", usedBy: "Llama 2/3, GPT-4, Claude" }, |
| GenAINextGen.tsx:35 | GPT-4 | High | l", contextLimit: "Extended", usedBy: "Llama 2/3, GPT-4, Claude" }, |
| GenAINextGen.tsx:36 | Llama 3 | High | Cache: "Full", contextLimit: "Extended", usedBy: "Llama 3, Mistral, Qwen" }, |
| GenAINextGen.tsx:38 | PaLM | High | nimal (1 KV)", contextLimit: "Extended", usedBy: "PaLM, Falcon" }, |
| GenAINextGen.tsx:39 | Llama 2 | High | d (g groups)", contextLimit: "Extended", usedBy: "Llama 2/3, Mistral" }, |
| GenAINextGen.tsx:40 | Mixtral | High | ly", contextLimit: "Unlimited", usedBy: "Mistral, Mixtral" }, |
| GenAINextGen.tsx:41 | Gemini 1.5 | High | che: "Distributed", contextLimit: "1M+", usedBy: "Gemini 1.5" }, |
| GenAINextGen.tsx:81 | Llama 2 | High | een MHA and MQA. Group queries share K/V. Used by Llama 2, Mistral." }, |
| GenAINextGen.tsx:98 | GPT-4o | High | ngle model for text, image, audio, video. Gemini, GPT-4o. Native cross-modal understanding." }, |
| GenAINextGen.tsx:99 | Whisper | Review | { title: "Audio Models", desc: "Whisper for speech recognition. AudioLM for generation. Real-time voice with OpenAI's API." }, |
| GenAINextGen.tsx:189 | Llama 3 | High | <p className="text-sm font-medium">Llama 3 / Qwen 3</p> |
| GenAINextGen.tsx:193 | Mixtral | High | <p className="text-sm font-medium">Mistral / Mixtral</p> |
| GenAINextGen.tsx:197 | Gemini 1.5 | High | <p className="text-sm font-medium">Gemini 1.5</p> |
| GenAIPlayground.tsx:88 | GPT-5 | Medium | - Detailed model comparisons (GPT-5, Claude 4.5, Gemini 3) |
| GenAIPlayground.tsx:88 | Claude 4.5 | Medium | - Detailed model comparisons (GPT-5, Claude 4.5, Gemini 3) |
| GenAIPlayground.tsx:88 | Gemini 3 | Medium | - Detailed model comparisons (GPT-5, Claude 4.5, Gemini 3) |
| GenAIPlayground.tsx:304 | GPT-4o | High | onClick={() => setInput("Compare GPT-4o vs Claude 3.5 Sonnet")}> |
| GenAIPlayground.tsx:304 | Claude 3.5 Sonnet | High | onClick={() => setInput("Compare GPT-4o vs Claude 3.5 Sonnet")}> |
| GenAIPlayground.tsx:475 | GPT-4o | High | <SelectItem value="gpt-4o">GPT-4o (OpenAI)</SelectItem> |
| GenAIPlayground.tsx:476 | GPT-4o | High | <SelectItem value="gpt-4o-mini">GPT-4o Mini (OpenAI)</SelectItem> |
| GenAIPlayground.tsx:477 | GPT-4 Turbo | High | <SelectItem value="gpt-4-turbo">GPT-4 Turbo (OpenAI)</SelectItem> |
| GenAIPlayground.tsx:478 | GPT-3.5 | High | <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo (OpenAI)</SelectItem> |
| GenAIProduction.tsx:11 | GPT-4 | High | tTriangle, title: "Fallback Models", desc: "Chain GPT-4 to GPT-3.5 to cached response to avoid total failure", color: "text-amber- |
| GenAIProduction.tsx:11 | GPT-3.5 | High | , title: "Fallback Models", desc: "Chain GPT-4 to GPT-3.5 to cached response to avoid total failure", color: "text-amber-400" }, |
| GenAIProduction.tsx:129 | GPT-4 | High | tput quality. LLM-as-judge for automated scoring (GPT-4 rates responses 1-5). Track quality metrics over time. Alert on quality de |
| GenAIProduction.tsx:142 | GPT-4 | High | 30-100 tokens/second generation rate. Model size: GPT-4 slower than GPT-3.5. Provider load: varies by time of day. Streaming: TTFT |
| GenAIProduction.tsx:142 | GPT-3.5 | High | nd generation rate. Model size: GPT-4 slower than GPT-3.5. Provider load: varies by time of day. Streaming: TTFT matters more than |
| GenAIProduction.tsx:164 | GPT-3.5 | High | Affects all users. Strategies: Use faster models (GPT-3.5 vs GPT-4). Shorter prompts (remove redundant context). Streaming (lower  |
| GenAIProduction.tsx:164 | GPT-4 | High |  users. Strategies: Use faster models (GPT-3.5 vs GPT-4). Shorter prompts (remove redundant context). Streaming (lower perceived l |
| GenAIProduction.tsx:190 | GPT-3.5 | High | del Selection", desc: "Smaller models are faster. GPT-3.5 vs GPT-4. Mistral 7B vs Llama 70B. Match model to latency requirements." |
| GenAIProduction.tsx:215 | GPT-3.5 | High | ueries to smallest capable model. Simple queries: GPT-3.5/Claude Haiku (50-100ms). Medium: GPT-4o-mini/Claude Sonnet (200-500ms).  |
| GenAIProduction.tsx:215 | GPT-4o-mini | High | queries: GPT-3.5/Claude Haiku (50-100ms). Medium: GPT-4o-mini/Claude Sonnet (200-500ms). Complex: GPT-4/Claude Opus (1-3s). Use cl |
| GenAIProduction.tsx:215 | GPT-4 | High | queries: GPT-3.5/Claude Haiku (50-100ms). Medium: GPT-4o-mini/Claude Sonnet (200-500ms). Complex: GPT-4/Claude Opus (1-3s). Use cl |
| GenAIProduction.tsx:236 | GPT-4 | High | If primary model fails, fall back to alternative. GPT-4 to GPT-3.5 to cached response to error message." }, |
| GenAIProduction.tsx:236 | GPT-3.5 | High | y model fails, fall back to alternative. GPT-4 to GPT-3.5 to cached response to error message." }, |
| GenAIRAG.tsx:21 | text-embedding-3-large | High | { model: "OpenAI text-embedding-3-large", provider: "OpenAI", dimensions: "3072 (configurable)", mtebScore: "64.6", maxTokens: "81 |
| GenAIRAG.tsx:22 | text-embedding-3-small | High | { model: "OpenAI text-embedding-3-small", provider: "OpenAI", dimensions: "1536 (configurable)", mtebScore: "62.3", maxTokens: "81 |
| GenAIRAG.tsx:28 | Titan Embeddings V2 | High | { model: "Amazon Titan Embeddings V2", provider: "AWS Bedrock", dimensions: "1024", mtebScore: "~61", maxTokens: "8192", pricing:  |
| GenAIRAG.tsx:62 | ada-002 | High | mbeddings for each chunk using models like OpenAI ada-002 or Cohere embed-v3. 3) Store embeddings + text in vector database. This  |
| GenAIRAG.tsx:74 | ada-002 | High | { title: "OpenAI ada-002 / text-embedding-3", desc: "ada-002: 1536 dimensions, $0.10 per 1M tokens. Widely used, good baseline. te |
| GenAIRAG.tsx:74 | text-embedding-3 | High | { title: "OpenAI ada-002 / text-embedding-3", desc: "ada-002: 1536 dimensions, $0.10 per 1M tokens. Widely used, good baseline. te |
| GenAIRAG.tsx:74 | ada-002 | High | { title: "OpenAI ada-002 / text-embedding-3", desc: "ada-002: 1536 dimensions, $0.10 per 1M tokens. Widely used, good baseline. te |
| GenAIRAG.tsx:74 | text-embedding-3-small | High |  $0.10 per 1M tokens. Widely used, good baseline. text-embedding-3-small: 1536 dims, better quality. text-embedding-3-large: 3072  |
| GenAIRAG.tsx:74 | text-embedding-3-large | High | ext-embedding-3-small: 1536 dims, better quality. text-embedding-3-large: 3072 dims, best quality, $0.13/1M tokens. Supports dimen |
| GenAIRAG.tsx:78 | text-embedding-3-small | High |  Embedding Model", desc: "For quick start: OpenAI text-embedding-3-small. For multilingual: Cohere Embed v3. For self-hosting: BGE |
| GenAIRAG.tsx:78 | text-embedding-3-large | High | lf-hosting: BGE-large or E5. For maximum quality: text-embedding-3-large. Always use the SAME model for indexing and querying." } |
| GenAIRAG.tsx:143 | 2024 | Review |  natural language. 'Find documents about RAG from 2024' becomes filter + query." }, |
| GenAIRAG.tsx:196 | GPT-4 | High | nt pairs automatically. Method: for each doc, ask GPT-4 'What questions could this doc answer?' Creates (query, doc_id) pairs at s |
| GenAISafety.tsx:12 | GPT-4 | High | ", desc: "Training GPT-3 produced ~500 tons CO2 - GPT-4 likely 10-100x more", color: "text-orange-400" }, |
| GenAISafety.tsx:32 | GPT-4 | High | { aspect: "GPT-4 Training", metric: "Estimated 5,000+ tons", equivalent: "50+ car lifetimes", trend: "Increasing" }, |
| GenAISafety.tsx:66 | Titan | High | , word filters. Apply consistently across Claude, Titan, Llama on Bedrock. Pay-per-use pricing." }, |
| GenAISafety.tsx:155 | GPT-4 | High | Footprint", desc: "Training GPT-3: ~500 tons CO2. GPT-4 likely 10-100x more. Significant environmental cost for frontier models."  |
| GenAIWorkingWithLLMs.tsx:118 | GPT-4 | High | 'JSON' in the prompt for best results. Works with GPT-4, GPT-4o, and GPT-3.5-turbo." }, |
| GenAIWorkingWithLLMs.tsx:118 | GPT-4o | High | in the prompt for best results. Works with GPT-4, GPT-4o, and GPT-3.5-turbo." }, |
| GenAIWorkingWithLLMs.tsx:118 | GPT-3.5-turbo | High | t for best results. Works with GPT-4, GPT-4o, and GPT-3.5-turbo." }, |
| GenAIWorkingWithLLMs.tsx:156 | GPT-4 Turbo | High | indows have grown from 4K tokens (GPT-3) to 128K (GPT-4 Turbo), 200K (Claude 3 Opus), and 2M (Gemini 1.5 Pro). This enables analyz |
| GenAIWorkingWithLLMs.tsx:156 | Claude 3 Opus | High | om 4K tokens (GPT-3) to 128K (GPT-4 Turbo), 200K (Claude 3 Opus), and 2M (Gemini 1.5 Pro). This enables analyzing entire codebases |
| GenAIWorkingWithLLMs.tsx:156 | Gemini 1.5 Pro | High | 128K (GPT-4 Turbo), 200K (Claude 3 Opus), and 2M (Gemini 1.5 Pro). This enables analyzing entire codebases, financial reports, and |
| GenAIWorkingWithLLMs.tsx:157 | GPT-4 | High | { title: "Context Window Comparison", desc: "GPT-4: 8K/32K. GPT-4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro:  |
| GenAIWorkingWithLLMs.tsx:157 | GPT-4 Turbo | High | Context Window Comparison", desc: "GPT-4: 8K/32K. GPT-4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. |
| GenAIWorkingWithLLMs.tsx:157 | GPT-4o | High | ow Comparison", desc: "GPT-4: 8K/32K. GPT-4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. Llama 3.1:  |
| GenAIWorkingWithLLMs.tsx:157 | Claude 3 Sonnet | High | , desc: "GPT-4: 8K/32K. GPT-4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. Llama 3.1: 128K. Longer c |
| GenAIWorkingWithLLMs.tsx:157 | Gemini 1.5 Pro | High | 4 Turbo/GPT-4o: 128K. Claude 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. Llama 3.1: 128K. Longer context = more cost per reque |
| GenAIWorkingWithLLMs.tsx:157 | Llama 3.1 | High | e 3 Sonnet/Opus: 200K. Gemini 1.5 Pro: 2M tokens. Llama 3.1: 128K. Longer context = more cost per request, but enables document-sc |
| GenAIWorkingWithLLMs.tsx:162 | GPT-4o-mini | High | ion Cascade", desc: "Use a cheaper, faster model (GPT-4o-mini, Claude 3 Haiku) to summarize long documents first. Feed the summary |
| GenAIWorkingWithLLMs.tsx:162 | Claude 3 Haiku | High |  desc: "Use a cheaper, faster model (GPT-4o-mini, Claude 3 Haiku) to summarize long documents first. Feed the summary to a more po |
| GenAIWorkingWithLLMs.tsx:162 | GPT-4 | High | ion Cascade", desc: "Use a cheaper, faster model (GPT-4o-mini, Claude 3 Haiku) to summarize long documents first. Feed the summary |
| GenAIWorkingWithLLMs.tsx:162 | GPT-4 | High | ion Cascade", desc: "Use a cheaper, faster model (GPT-4o-mini, Claude 3 Haiku) to summarize long documents first. Feed the summary |
| Kiro.tsx:64 | 2025 | Review | Launched July 2025 |
| Kiro.tsx:490 | Claude Sonnet 4.0 | Medium | <h3 className="font-semibold">Claude Sonnet 4.0</h3> |
| Kiro.tsx:503 | Claude Sonnet 3 | High | <h3 className="font-semibold">Claude Sonnet 3.7</h3> |
| KnowledgeGraphs.tsx:227 | Titan Embeddings | High | { name: "Amazon Titan Embeddings v2", dims: "1024", speed: "Fast", notes: "Native Bedrock, good general purpose" }, |
| KnowledgeGraphs.tsx:229 | text-embedding-3-large | High | { name: "OpenAI text-embedding-3-large", dims: "3072", speed: "Medium", notes: "Best quality, higher cost" }, |
| LegalCompliance.tsx:26 | Llama 3 | High | { license: "Llama 3 Community", type: "Restrictive", commercial: "Yes*", restrictions: "No use if >700M MAU", examples: "Llama 3,  |
| LegalCompliance.tsx:26 | Llama 3 | High | { license: "Llama 3 Community", type: "Restrictive", commercial: "Yes*", restrictions: "No use if >700M MAU", examples: "Llama 3,  |
| LegalCompliance.tsx:26 | Llama 3.1 | High | tions: "No use if >700M MAU", examples: "Llama 3, Llama 3.1" }, |
| LegalCompliance.tsx:32 | 2024 | Review | n public", requirements: "Prohibited", timeline: "2024" }, |
| LegalCompliance.tsx:33 | 2025 | Review | assessment, logging, human oversight", timeline: "2025-2026" }, |
| LegalCompliance.tsx:34 | 2025 | Review | s: "Must disclose AI nature to users", timeline: "2025" }, |
| LegalCompliance.tsx:43 | 2023 | Review | ant legal exposure. The New York Times v. OpenAI (2023) lawsuit alleges copyright infringement from training on news articles. Get |
| LegalCompliance.tsx:45 | 2023 | Review | ship cannot be copyrighted. Thaler v. Perlmutter (2023): Confirmed AI cannot be an 'author' under US law. Implications: Competitor |
| LegalCompliance.tsx:65 | 2024 | Review | ss, cybersecurity. Timeline: Entered force August 2024. Prohibitions effective February 2025. High-risk rules fully enforceable by |
| LegalCompliance.tsx:65 | 2025 | Review | orce August 2024. Prohibitions effective February 2025. High-risk rules fully enforceable by August 2026." }, |
| LegalCompliance.tsx:66 | 2023 | Review | { title: "US Executive Order on AI (Oct 2023)", desc: "Biden administration's AI safety framework. Key provisions: Dual-use founda |
| LegalCompliance.tsx:68 | 2023 | Review | t-out of personalization. Generative AI Measures (2023): Registration required for public-facing generative AI. Content must align |
| LegalCompliance.tsx:77 | Llama 2 | High | munity License", desc: "Meta's custom license for Llama 2/3 models. Key terms: Free for research and commercial use. Restriction:  |
| LegalCompliance.tsx:80 | Titan | High | udes IP indemnification. Amazon: Bedrock includes Titan model indemnification. Value: Shifts legal risk from your company to provi |
| MultiAgent.tsx:283 | anthropic.claude-sonnet-4-20250514 | Medium | model=BedrockModel("anthropic.claude-sonnet-4-20250514"), |
| MultiAgent.tsx:302 | anthropic.claude-sonnet-4-20250514 | Medium | model=BedrockModel("anthropic.claude-sonnet-4-20250514"), |
| MultiAgent.tsx:345 | anthropic.claude-sonnet-4-20250514 | Medium | model=BedrockModel("anthropic.claude-sonnet-4-20250514"), |
| Nova.tsx:149 | 2025 | Review | badge="re:Invent 2025 Launch" |
| Nova.tsx:157 | GPT-4.1 | Medium | "Nova 2 Pro outperforms GPT-4.1 in tool orchestration benchmarks", |
| Nova.tsx:187 | GPT-4.1 | Medium | "Outperforms GPT-4.1 in tool orchestration benchmarks", |
| Nova.tsx:318 | 2025 | Review | e="mb-4 bg-amber-500/20 text-amber-300">re:Invent 2025</Badge> |
| Observability.tsx:29 | anthropic.claude-3-sonnet | High | span.set_attribute("model.id", "anthropic.claude-3-sonnet") |
| Observability.tsx:248 | anthropic.claude-3-sonnet | High | model_id="anthropic.claude-3-sonnet" |
| Portfolio.tsx:38 | Claude 3 Sonnet | High | ce: "Model Inference", provider: "Amazon Bedrock (Claude 3 Sonnet)", unit: "Per 1k input tokens", price: "$0.003" }, |
| Portfolio.tsx:39 | Claude 3.5 Sonnet | High | ce: "Model Inference", provider: "Amazon Bedrock (Claude 3.5 Sonnet)", unit: "Per 1k input tokens", price: "$0.003" }, |
| Portfolio.tsx:40 | GPT-4 Turbo | High | vice: "Model Inference", provider: "Azure OpenAI (GPT-4 Turbo)", unit: "Per 1k input tokens", price: "$0.01" }, |
| Portfolio.tsx:41 | Gemini 1.5 Pro | High | : "Model Inference", provider: "Google Vertex AI (Gemini 1.5 Pro)", unit: "Per 1k input tokens", price: "$0.00125" }, |
| Portfolio.tsx:42 | Nova Pro | Medium | ce: "Model Inference", provider: "Amazon Bedrock (Nova Pro)", unit: "Per 1k input tokens", price: "$0.0008" }, |
| Portfolio.tsx:67 | GPT-4 | High | n Microsoft 365 integration with exclusive OpenAI GPT-4 access", |
| Portfolio.tsx:506 | AutoGen | High | <CardTitle className="text-lg">AutoGen</CardTitle> |
| Portfolio.tsx:534 | GPT-4 Turbo | High | "GPT-4 Turbo / GPT-4o (exclusive enterprise)", |
| Portfolio.tsx:534 | GPT-4o | High | "GPT-4 Turbo / GPT-4o (exclusive enterprise)", |
| Portfolio.tsx:535 | GPT-4 | High | "GPT-4 Vision for multimodal", |
| Portfolio.tsx:536 | DALL-E 3 | High | "DALL-E 3 for image generation", |
| Portfolio.tsx:537 | Whisper | Review | "Whisper for speech-to-text", |
| Portfolio.tsx:742 | Gemini 1.5 Pro | High | "Gemini 1.5 Pro: 1M+ token context", |
| Portfolio.tsx:743 | Gemini 1.5 Flash | High | "Gemini 1.5 Flash: Fast and cost-effective", |
| Portfolio.tsx:744 | Gemini Ultra | High | "Gemini Ultra: Most capable model", |
| Portfolio.tsx:958 | Llama 3.1 | High | "Llama 3.1 / 3.2 (Meta)", |
| Portfolio.tsx:959 | Mixtral | High | "Mixtral (Mistral AI)", |
| Portfolio.tsx:1102 | GPT-4 | High | "Deep OpenAI partnership (exclusive GPT-4 enterprise access)", |
| Portfolio.tsx:1183 | GPT-4 | High | "Need GPT-4 with enterprise compliance", |
| Portfolio.tsx:1248 | Nova Lite | Medium | "Use smaller models (Haiku, Nova Lite) for simple tasks", |
| ReinforcementFineTuning.tsx:253 | GPT-3.5 | High | Name="text-sm text-muted-foreground">RLHF-aligned GPT-3.5 achieved 85-95% user satisfaction, &lt;5% harmful outputs, and 100M+ use |
| ReinforcementFineTuning.tsx:260 | Llama 2 | High | <h4 className="font-semibold mb-2">Llama 2 Chat</h4> |
| ServicesCatalog.tsx:40 | Titan | High | features: ["Claude, Llama, Titan, Nova models", "Knowledge Bases for RAG", "Guardrails", "Fine-tuning"] |
| ServicesCatalog.tsx:184 | GPT-4o | High | nterprise-grade access to OpenAI models including GPT-4o, o1, and o3 with Azure security and compliance.", |
| ServicesCatalog.tsx:184 | o1 | High | e-grade access to OpenAI models including GPT-4o, o1, and o3 with Azure security and compliance.", |
| ServicesCatalog.tsx:184 | o3 | Medium | access to OpenAI models including GPT-4o, o1, and o3 with Azure security and compliance.", |
| ServicesCatalog.tsx:188 | GPT-4o | High | features: ["GPT-4o, o1, o3 models", "Content Safety", "Private endpoints", "Enterprise SLAs"] |
| ServicesCatalog.tsx:188 | o1 | High | features: ["GPT-4o, o1, o3 models", "Content Safety", "Private endpoints", "Enterprise SLAs"] |
| ServicesCatalog.tsx:188 | o3 | Medium | features: ["GPT-4o, o1, o3 models", "Content Safety", "Private endpoints", "Enterprise SLAs"] |
| ServicesCatalog.tsx:212 | GPT-4 | High | features: ["GPT-4 fine-tuning", "Distillation", "Provisioned throughput", "Custom models"] |
| ServicesCatalog.tsx:335 | Titan | High | y: "First-party models", aws: { service: "Nova 2, Titan", rating: "good" }, azure: { service: "None (partner only)", rating: "none |
| ServicesCatalog.tsx:341 | AutoGen | High | ands Swarm", rating: "good" }, azure: { service: "AutoGen integration", rating: "good" }, notes: "Both support multi-agent pattern |
| ServicesCatalog.tsx:638 | o1 | High | ou need exclusive access to latest OpenAI models (o1, o3)</span> |
| ServicesCatalog.tsx:638 | o3 | Medium | eed exclusive access to latest OpenAI models (o1, o3)</span> |
| SpecializedAgents.tsx:69 | GPT-4 | High | ction", improvement: "3-6x faster", description: "GPT-4-mini or Claude Haiku for speed" } |
| StrandsAgents.tsx:23 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model_id="anthropic.claude-3-sonnet-20240229-v1:0", |
| StrandsAgents.tsx:50 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0") |
| StrandsAgents.tsx:64 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0") |
| StrandsAgents.tsx:73 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0") |
| StrandsAgents.tsx:104 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0") |
| StrandsAgents.tsx:123 | anthropic.claude-3-sonnet-20240229-v1:0 | High | model_id=os.environ.get("BEDROCK_MODEL_ID", "anthropic.claude-3-sonnet-20240229-v1:0"), |
| StrandsAgents.tsx:133 | anthropic.claude-3-sonnet-4-20250514-v1:0 | High | model = BedrockModel(model_id="anthropic.claude-3-sonnet-4-20250514-v1:0") |
| StrandsAgents.tsx:432 | AutoGen | High | er py-3 px-4 font-semibold text-muted-foreground">AutoGen</th> |
| ToolsComparison.tsx:91 | AutoGen | High | name: "AutoGen", |
| ToolsComparison.tsx:235 | Claude Sonnet 4.0 | Medium | { name: "Multi-Model AI", description: "Claude Sonnet 4.0 (primary), Claude 3.7 (fallback), Anthropic Opus 4.5" }, |
| ToolsComparison.tsx:235 | Claude 3.7 | High | l AI", description: "Claude Sonnet 4.0 (primary), Claude 3.7 (fallback), Anthropic Opus 4.5" }, |
| ToolsComparison.tsx:526 | 2025 | Review | Map controls to OWASP Top 10 for LLMs 2025 (prompt injection, data leakage, toxicity). |
| ToolsComparison.tsx:793 | 2025 | Review | Launched in July 2025 and reaching general availability in November 2025. |
| ToolsComparison.tsx:793 | 2025 | Review | Launched in July 2025 and reaching general availability in November 2025. |
| ToolsComparison.tsx:845 | Claude 4 | Medium | bg-green-500/20 text-green-300">95% accuracy with Claude 4</Badge> |
| ToolsComparison.tsx:900 | 2025 | Review | internal developers on Kiro as of late 2025. |
| UseCases.tsx:20 | Claude 3 Sonnet | High | techStack: ["Amazon Bedrock", "Claude 3 Sonnet", "OpenSearch", "AgentCore"] |
| UseCases.tsx:32 | GPT-4 | High | techStack: ["GPT-4", "Strands Agents", "PostgreSQL", "LangChain"] |
| UseCases.tsx:44 | GPT-4o | High | techStack: ["GPT-4o", "Amazon Bedrock", "S3", "Batch Processing"] |
| UseCases.tsx:56 | Whisper | Review | techStack: ["Whisper", "Claude 3 Opus", "HIPAA-compliant infrastructure", "EHR integration"] |
| UseCases.tsx:56 | Claude 3 Opus | High | techStack: ["Whisper", "Claude 3 Opus", "HIPAA-compliant infrastructure", "EHR integration"] |
| server/knowledgeBase.ts:250 | AutoGen | High | ive, modular), LangGraph (graph-based workflows), AutoGen (multi-agent conversations), CrewAI (role-based agents), Strands (AWS-na |
| server/knowledgeBase.ts:270 | Titan | High | ils (safety), Fine-tuning. Models: Claude, Llama, Titan, Stable Diffusion.", |
| server/routes.ts:18 | Nova Pro | Medium | // AWS Bedrock client for Nova Pro |
| server/routes.ts:27 | Claude 3.5 Sonnet | High | // Claude 3.5 Sonnet v2 model ID (cross-region inference) |
| server/routes.ts:28 | anthropic.claude-3-5-sonnet-20241022-v2:0 | High | const CLAUDE_MODEL_ID = "us.anthropic.claude-3-5-sonnet-20241022-v2:0"; |
| server/routes.ts:48 | anthropic.claude-3-5-sonnet-20241022-v2:0 | High | { id: "us.anthropic.claude-3-5-sonnet-20241022-v2:0", name: "Claude 3.5 Sonnet v2", provider: "AWS Bedrock" }, |
| server/routes.ts:48 | Claude 3.5 Sonnet | High | nthropic.claude-3-5-sonnet-20241022-v2:0", name: "Claude 3.5 Sonnet v2", provider: "AWS Bedrock" }, |
| server/routes.ts:49 | anthropic.claude-3-5-haiku-20241022-v1:0 | High | { id: "us.anthropic.claude-3-5-haiku-20241022-v1:0", name: "Claude 3.5 Haiku", provider: "AWS Bedrock" }, |
| server/routes.ts:49 | Claude 3.5 Haiku | High | anthropic.claude-3-5-haiku-20241022-v1:0", name: "Claude 3.5 Haiku", provider: "AWS Bedrock" }, |
| server/routes.ts:50 | nova-pro-v1 | Medium | { id: "amazon.nova-pro-v1:0", name: "Amazon Nova Pro", provider: "AWS Bedrock" }, |
| server/routes.ts:50 | Nova Pro | Medium | { id: "amazon.nova-pro-v1:0", name: "Amazon Nova Pro", provider: "AWS Bedrock" }, |
| server/routes.ts:282 | AutoGen | High | nAI, LangChain, AWS Bedrock, Strands SDK, CrewAI, AutoGen, HuggingFace, etc.) to provide working Python code examples when request |
| server/routes.ts:295 | GPT-4o | High | and Agentic AI technologies. You are connected to GPT-4o and help users learn about AI concepts. |
