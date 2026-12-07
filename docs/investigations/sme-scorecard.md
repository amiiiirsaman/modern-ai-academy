# SME Scorecard: Baseline (2026-12-06)

Rubric (1 to 5 each): **C** = Completeness (covers what a VP of AI must know on the topic), **S** = Sharpness (to the point, executive ready, plain language, no padding or unsourced statistics), **R** = Recency (correct as of December 2026). **Pass bar: 4 or higher on all three.**

Basis: one auditor applying the rubric on 2026-12-06 from page structure, spot reads, and the regex stale sweep in `academy-gap-map.md` Appendix A. The recency reference docs (`industry-update-2026-12.md`, `cloud-services-2026-12.md`) do not exist yet, so R scores penalize claims that were already superseded or wrong, not unverified December 2026 facts. Re-score with the agents in `.claude/agents/` (sme-genai, sme-agentic, sme-exec-tech, sme-cloud-architect, sme-recency-auditor) once those docs exist.

Result: **2 of 63 pages pass** (AgentTools, HITLWorkflows). Average scores are C 3.2, S 3.1, R 2.6. Recency is the most common failure.

## Executive track (17 pages)

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| ExecutiveHome | 2 | 2 | 4 | No | Catalog of 75 chapter titles with no tech section; titles promise more than the books deliver |
| ExecutiveTechnicalLiteracy | 3 | 4 | 2 | No | Plain-language jargon translations are good, but no architecture, evals or cost; GPT-4 Turbo 128K as context example (:36) |
| ExecutiveFrameworks | 3 | 3 | 3 | No | OPM, UNESCO, McKinsey, BCG, CAIO; no NIST AI RMF, ISO/IEC 42001 or EU AI Act; sources stop at 2024 (:14-24) |
| ExecutiveAgenticAI | 3 | 4 | 3 | No | Clear risks and HITL/guardrail pillars; lacks workflow vs agent, MCP, agent identity, cost math |
| ExecutiveDataStrategy | 3 | 3 | 4 | No | Layers, pipeline and RACI present; no OLTP vs OLAP, store-per-question, data classes or trust boundaries |
| ExecutiveAIProduct | 3 | 4 | 2 | No | Technical-to-business metric table is sharp; lifecycle is classical ML; GPT-4 at $0.03/1K (:126) |
| ExecutiveNetwork | 3 | 3 | 4 | No | Professional networks list; marginal for tech literacy and orphaned from nav |
| ExecutiveBook1 | 3 | 2 | 2 | No | Broad but card-list depth with unsourced figures; GPT-4 pricing and "agents 2024+ trend" (:326, :337, :348) |
| ExecutiveBook1CaseStudies | 3 | 3 | 3 | No | STAR cases read well but are fictional companies with precise results, not labeled illustrative |
| ExecutiveBook2 | 3 | 2 | 2 | No | 1,758 lines; risk and change content useful but padded with uncited McKinsey/Gartner stats; GPT-4 Turbo and GPT-3.5 cards (:1177-1182) |
| ExecutiveBook2CaseStudies | 3 | 3 | 3 | No | Templated cases; good checklists (severity levels, baselines) buried |
| ExecutiveBook3 | 3 | 3 | 2 | No | Only architecture content in Executive, but classical MLOps and microservices-first; "Azure OpenAI for GPT-4" (:320), past "By 2025" prediction (:413) |
| ExecutiveBook3CaseStudies | 3 | 3 | 3 | No | Operating model case (hub and spoke) is relevant but generic |
| ExecutiveBook4 | 2 | 3 | 4 | No | Finance and soft skills; little a VP of AI needs on technology |
| ExecutiveBook4CaseStudies | 3 | 3 | 4 | No | Business case and board cases are relevant; fictional numbers unlabeled |
| ExecutiveBook5 | 3 | 3 | 2 | No | Agentic implications chapter useful; "Current State (2024-2025)" and 2022-2024 framing (:588, :608) |
| ExecutiveBook5CaseStudies | 3 | 3 | 3 | No | Future-leadership cases, light on technical decisions |

## GenAI track (22 pages)

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| GenAIHome | 4 | 3 | 3 | No | Comprehensive topic index; long and duplicative of GenAIContent |
| GenAIContent | 4 | 2 | 2 | No | 770-line monolith duplicating other pages; o1 "AIME 83%" as current (:132) |
| GenAIFundamentals | 4 | 4 | 3 | No | Solid basics and timeline; some current-tense model claims are dated |
| GenAIModels | 4 | 3 | 1 | No | Core comparison table is wrong and stale: Gemini 3 Ultra and Llama 4 405B never shipped, Opus 4.5 date and price wrong (:15-35, :426) |
| GenAIWorkingWithLLMs | 4 | 4 | 3 | No | Good parameter guidance; ignores how reasoning models change sampling controls |
| GenAIFineTuning | 4 | 3 | 2 | No | Covers LoRA, QLoRA and reasoning models; "o3 (Latest)" and Gemini 2.5 Pro flagship (:49, :67) |
| GenAIRAG | 4 | 4 | 3 | No | Strong on embeddings, vector DBs and chunking; embedding model list dated; no hybrid search or citations depth |
| GenAIChatbots | 3 | 3 | 3 | No | Platform and voice provider tables; thin on evaluation and handoff design |
| GenAIEvaluation | 4 | 3 | 1 | No | Good LLM-as-judge content; vendor benchmark scores (MMLU 91.4%, SWE-bench 72.7%) stale (:155-171) |
| GenAIAdvanced | 3 | 3 | 2 | No | MoE and hallucination sections; "DALL-E 3, OpenAI's latest" (:148), Mixtral as the example |
| GenAISafety | 4 | 4 | 3 | No | Clear input and output guardrails; no OWASP LLM Top 10 (2025) framing; guard model names dated |
| GenAIProduction | 4 | 3 | 3 | No | LLMOps, prompt A/B and caching covered; no model pinning or deprecation lifecycle |
| GenAIImplementation | 2 | 3 | 2 | No | 153 lines; teaches deprecated Assistants API (:62); no reference architecture |
| GenAIEnterprise | 2 | 3 | 3 | No | 151 lines of platform bullets; no decision criteria depth |
| GenAINextGen | 3 | 3 | 3 | No | SSMs, attention variants, compression; low decision value for a VP |
| GenAIEconomics | 3 | 3 | 1 | No | Pricing table stale and contradicts GenAIModels (:17-25); no cost per outcome or FinOps |
| GenAIEmerging | 3 | 3 | 3 | No | Synthetic data and continual learning; misses agents, computer use, small models |
| GenAIApplications | 2 | 3 | 2 | No | 128 lines, robotics only (RT-2, PaLM-E) |
| GenAIHealthcare | 3 | 3 | 2 | No | HIPAA and FDA framing useful; Med-PaLM 2 and "Epic + GPT-4" dated |
| GenAIExecutives | 3 | 3 | 2 | No | ROI and vendor table; flagships GPT-5, Claude 4.5, Gemini 3 (:32-34) |
| GenAIPlayground | 2 | 3 | 2 | No | Interactive tool, not a lesson; model list dated |
| ReinforcementFineTuning | 3 | 3 | 3 | No | Explains RFT; needs when-to-use economics and current platform support |

## Agentic track and platform pages (24 pages)

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| SingleAgentPatterns | 4 | 4 | 3 | No | ReAct, reflection and MCP tool use; lacks the workflow vs agent decision |
| MultiAgent | 4 | 3 | 2 | No | Patterns covered; code uses superseded `claude-sonnet-4-20250514` (:283, :302, :345) |
| AgentTools | 4 | 4 | 4 | Yes | Capability categories mapped to services; clear and current enough |
| Memory | 4 | 3 | 4 | No | Memory types covered; marketing tone ("Three Types of Intelligence") pads the page |
| KnowledgeGraphs | 3 | 3 | 3 | No | KB options table; embedding models dated (:227-229); GraphRAG trade-offs thin |
| PlanningReasoning | 3 | 3 | 3 | No | Classic CoT and ToT; no reasoning models or effort controls |
| CommunicationProtocols | 4 | 2 | 2 | No | 1,359 code-heavy lines; MCP "Anthropic, Growing (2024)", WebSocket transport, ACP listed though merged into A2A (:333-345) |
| HITLWorkflows | 4 | 4 | 4 | Yes | Five patterns with thresholds; could add EU AI Act Article 14 human oversight |
| FrameworksDeepDive | 3 | 3 | 2 | No | AutoGen presented as leading (:39); OpenAI Agents SDK, Claude Agent SDK, Google ADK missing |
| SpecializedAgents | 2 | 3 | 3 | No | Only code and voice agents; "GPT-4-mini" is not a real model (:69); no computer-use agents |
| StrandsAgents | 4 | 3 | 2 | No | Good framework walkthrough; retired `claude-3-sonnet-20240229` in samples (:23, :123) |
| AgentBuilder | 3 | 3 | 2 | No | Builder UI; model choices come from stale `availableModels` (server/routes.ts:47-51) |
| AgentPlayground | 3 | 3 | 2 | No | Sandbox runs on hardcoded Claude 3.5 Sonnet v2 |
| Evaluation | 3 | 4 | 3 | No | Clean eval loop; thin on trajectory metrics, agent benchmarks, online evals |
| Observability | 4 | 3 | 2 | No | OTel and AgentCore evaluators; `claude-3-sonnet` in samples (:29, :248) |
| SecuritySafety | 3 | 4 | 4 | No | Threat table is clear; no OWASP agentic framing, agent identity or tenancy |
| Gateways | 4 | 3 | 2 | No | LiteLLM, MCP and A2A gateway patterns; `claude-3-sonnet` sample (:14), 2024 dates |
| EnterprisePlatforms | 3 | 3 | 2 | No | Platform comparison missing Snowflake and late-2026 product names; Titan reference |
| EmergingTrends | 3 | 3 | 1 | No | "Emerging" multimodal leaders are GPT-4V, Claude 3, Gemini Pro Vision (:13, :140) |
| Bedrock | 4 | 3 | 1 | No | Model table "Latest (2025)" lists Claude 3.5, Gemini 2.5 on Bedrock, Llama 4 405B (:198-217) |
| AgentCore | 4 | 4 | 3 | No | Strong service walkthrough incl. Policy; `claude-3-haiku` fallback and Sonnet 4 IDs (:41, :95) |
| Kiro | 3 | 3 | 2 | No | Spec-driven intro is good; "Claude Sonnet 4.0" as Kiro model (:490); no pricing or limits |
| Nova | 4 | 3 | 3 | No | Nova 2 coverage from re:Invent 2025; benchmarks against GPT-4.1 (:157) |
| BuyVsMake | 3 | 3 | 3 | No | Useful decision content, but not linked from the Executive track and not per component |

## Lowest-scoring pages (sum of C+S+R)

| Total | Pages | Main issue |
|---|---|---|
| 7 | GenAIEconomics, GenAIImplementation, GenAIApplications, GenAIPlayground, EmergingTrends, ExecutiveBook1, ExecutiveBook2 | Stale or contradictory pricing and models, thin pages, padded books with 2023-era figures |
| 8 | GenAIModels, GenAIContent, GenAIEvaluation, GenAIAdvanced, GenAIEnterprise, GenAIHealthcare, GenAIExecutives, Bedrock, CommunicationProtocols, FrameworksDeepDive, SpecializedAgents, EnterprisePlatforms, AgentBuilder, AgentPlayground, Kiro, ExecutiveHome, ExecutiveBook3, ExecutiveBook5 | Recency 1 or 2 on fact tables and code samples, or no tech content for a VP |

Fix first: GenAIModels (R1). Its facts feed GenAIEconomics, Bedrock, GenAIExecutives and the assistant, and it presents models that never shipped as the current frontier.

---

## Status after the December 2026 refresh (2026-12-06)

| Round | Scope | Pass |
|---|---|---|
| Baseline | 63 pages | 2 |
| Round 1 (after new pages and sweep) | 36 pages scored by four SME reviewers, plus a recency audit | 10 |
| Round 2 (after fix pass) | Same 36 pages | 32 |
| Final fix pass | The 4 round-2 failures plus 14 older pages flagged by the recency auditor | Fixed, not re-scored by the panel |

Full reviewer reports: `sme-panel-round1.md`, `sme-panel-round2.md`. Regression guard: `tests/unit/staleModels.test.ts` (fails on any retired model name presented as current; patterns in `shared/staleModels.ts`).

Open items:
- `BEDROCK_MODEL_ID` in `.env` points at `amazon.nova-pro-v1:0` (Nova wind-down). Set it to a current Claude model ID from the Bedrock console; the assistant, playgrounds and builder all read it.
- Playground and builder do not send effort settings or execute tools; the pages say so. Wiring them needs server work in `server/routes.ts`.

## VP of AI gate (2026-12-06, evening)

Scope: 82 pages (Executive and Tech for Leaders 22 plus the new VP of AI Playbook: Health Plans, GenAI 24, Agentic 29, Cloud 7). Five SME personas (exec-tech, genai, agentic, cloud-architect, recency-auditor).

| Round | Pass |
|---|---|
| Round 1 (before fixes) | 7 of 82 |
| After fix and re-review rounds 2 and 3 | 76 of 82 |
| Round 3 on the last six | 81 of 82 |
| Round 4 (GenAI Healthcare, Texas SB 815 wording) | 82 of 82 |

Recency sweep: staleModels test 239 of 239; full vitest suite 298 of 298; all 134 page modules compile under Vite. Per-page verdicts, scores and the reviewer's notes are in docs/review/page-status.json and shown on /admin/page-review. Pages the page agent changes later fall back to "not reviewed".
