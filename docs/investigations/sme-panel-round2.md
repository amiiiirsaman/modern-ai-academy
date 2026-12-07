# SME panel, round 2 (fix pass + rescore, 2026-12-06)

---

I edited all 10 assigned files in D:\ai_Academy\modern-ai-academy\client\src\pages\. `npx tsc --noEmit -p .` shows only the allowed server/storage.ts(32,11) error, and `npx vitest run tests/unit/staleModels.test.ts` passes (236 tests).

Fixed:
- **Evaluation.tsx** (#4-6): SWE-bench card replaced by SWE-bench Pro; added Terminal-Bench 4.0 and OSWorld 2.x; TRAIL now described as trace debugging; AgentBench removed. Added the "public benchmarks rank models" line, a new Trajectory category, cost per successful task, and time to task completion in place of the P50/P95/P99 rows. Added a managed evals card. The unsourced 80-90% judge claim is now the kappa validation text. TLDR rewritten. The unsourced targets (>90%, 100-500 examples, 60/30/10 split, quarterly updates) are gone.
- **SecuritySafety.tsx** (#7): threats now ASI01 Goal Hijack (finding's exact text), ASI02 Tool Misuse, MCP tool poisoning, ASI10 Rogue Agents. Added an agent identity and policy card and an EU AI Act compliance card with the dossier dates. Input safety now leads with treating content as untrusted. The ">$1,000" approval threshold is gone. TLDR rewritten.
- **Memory.tsx** (#8, #9): TLDR lines replaced; context sizes now "up to about 1M"; removed the 2K-20K rows and the 40%, 20-30% and 15-25% claims; deleted "Three Types of Intelligence". The AgentCore Memory text is rewritten. The marketing Benefits card is replaced by a memory poisoning card. Added a Compaction and Caching section. Unsourced latency and throughput figures removed.
- **EmergingTrends.tsx** (#10): stats card deleted; every benefit now reads "Unquantified; measure on your golden set". The pruning list is now compaction, prompt caching and tool-result trimming. The 1,000+ agents tiers are replaced by the 2026 patterns plus a note that token cost multiplies. The made-up edge speedup and size-reduction numbers are cut; edge now cites the Gemma 4 fact. Marketplaces card labeled "Speculative". TLDR updated.
- **FrameworksDeepDive.tsx** (#11): AutoGen column replaced by a Vendor SDKs column using the finding's values, plus a Managed Runtime row. Agno's "fastest" and other performance claims removed. Added a short "Vendor SDKs and Managed Runtimes" section, the deep dive the panel said was missing. The Agno selection line is replaced with a managed-runtime line.
- **MultiAgent.tsx** (#12): `return str(result)`; `report_agent` and `delegate_to_report_agent` now defined; added the fixed-order-is-a-workflow comment. `BedrockModel(...)` now passes `model_id=` (the positional form fails). New "Cost and Control" section on token multiplier, A2A vs subagents, identity and HITL; TLDR updated.
- **AgentBuilder.tsx** (#2, labeled only, per instructions): new note saying what is simulated. The panel is titled "Simulated tests (random, not a real evaluation)". Cost per call is labeled a placeholder, and the tool prices "illus.".
- **AgentPlayground.tsx** (#3, labeled only): added the finding's exact sandbox and trace disclaimers above the trace and in the header. The tools tab says toggles are not sent.
- **AgenticWhatsNew.tsx**: the Bedrock Agents Classic row now says the maintenance status is reported from a secondary source. Footer reworded to match. Added a cost-per-task card: compounding reliability, plus a worked example at Sonnet 5.5 list prices with illustrative volumes.
- **CommunicationProtocols.tsx**: the client sample no longer calls `list_tools` server/discover (it is now tools/list, with a separate server/discover note). The generic intro is replaced by "The Decision in One Screen". Four boilerplate pitfalls replaced with three specific ones.
- Spaced-hyphen dashes removed from prose in my files.

Beyond the findings:
- **Guardrail tips:** the Playground's guardrail tips claimed ML and Bedrock Guardrails. server/routes.ts actually runs only regex checks on the last message, so I rewrote the tips to say that.

Skipped, with reason:
- **server/routes.ts model list (must-fix #1):** not my file. AgentBuilder and AgentPlayground will keep calling retired models until another agent fixes it.
- **Real token-based cost and real test runs (#2), real toolConfig and trace (#3):** not re-engineered, per instructions; labeled as simulated.
- **Durable execution gap (AgenticWhatsNew):** neither dossier has facts on it.
- **LlamaIndex class names:** FunctionAgent and AgentWorkflow replacing the legacy OpenAIAgent come from my own knowledge, as the finding itself did. The dossier only confirms Workflows 1.0, so check them against the LlamaIndex docs.
- **Claude Managed Agents "memory stores":** left out of the memory section because no dossier mentions them.

---

All 9 assigned files are edited. Verification is clean: `npx tsc --noEmit -p .` shows only the existing server/storage.ts(32,11) error, and `npx vitest run tests/unit/staleModels.test.ts` passed 236/236. I did not open the app in a browser.

Files changed (all under D:\ai_Academy\modern-ai-academy\client\src):
- components/exec-tech/TechKit.tsx: added the `TECH_ROUTES.cloud` route and a /executive/tech/cloud card in the footer nav (fixes the nav gap). `Concept`, `RefTable`, `Callout`, `QAList` and `SubSteps` now take an optional `fresh` prop that shows a NewBadge or updated badge. Added a `Connects` callout ("How the pieces connect").
- pages/ExecutiveTechSecurity.tsx:
  - Rewrote the EU AI Act entry (Digital Omnibus dates) and the NIST entry (RMF 1.0 status, AI 600-1).
  - Added a "US state law" concept: EO 14365, Colorado SB 26-189, California SB 53.
  - Added an "Agent identity and policy outside the model" concept (Entra Agent ID, AgentCore Identity and Policy, IAM for agents, Google Agent Identity).
  - Replaced the OWASP agentic note with ASI01, ASI02 and ASI10.
  - Added BAA-scope and CMS-0057-F rows, and Connects callouts for steps 3 and 8.
- pages/ExecutiveTechnicalLiteracy.tsx:
  - Pricing is now per 1M tokens (Dec 2026 list). Product names are now SageMaker AI and Gemini Enterprise Agent Platform; the open-weight list is current; the drift example now says 2023/2026.
  - Removed every dollar cost range: cost cells now name the cost drivers, and timelines and metric targets are labeled illustrative.
  - Added Reasoning effort, Evaluation set and Model version pinning concepts, and a link to /executive/tech at the end.
- pages/ExecutiveAgenticAI.tsx:
  - Replaced the five impact statistics with "Measure: ..." lines and toned down the over-claiming "after" text.
  - Fixed the "learn" definition.
  - Added a "Five things to decide before an agent ships" section that links to architecture#step-6.
- pages/ExecutiveAIProduct.tsx:
  - Token pricing is now per 1M with current model names; removed the unverified retail prices.
  - Added a GenAI lifecycle card (eval gate, canary, model retirement) and labeled the classical ML lifecycle as illustrative.
  - Targets and the metrics-gap figures are labeled illustrative; replaced the "~$30/task" rule and the per-seat price examples.
- pages/GenAIExecutives.tsx:
  - Vendor table now lists Microsoft Foundry, adds a Meta row, and fixes the Anthropic compliance cell. Frontier pricing is updated, and the market-leader claim is replaced.
  - Removed all the uncited statistics; the Key Metrics card now shows four "measure this" tiles.
  - The ROI table is headed "Illustrative ranges, not benchmarks; replace with your baseline", and a "Dates That Bind" governance card is added.
- pages/ExecutiveTechArchitecture.tsx:
  - Cloud reviewer #12: the Gemini Enterprise Agent Platform row replaces Vertex AI, the Generative AI Lens row is added, and the cloud table note now covers BAA and preview scope with a link to the Cloud Services Guide.
  - The AgentCore row now includes Policy and Evaluations (GA 2026-03).
  - Added the user-facing layer table (5.5, including WCAG 2.1 AA) and Connects callouts for steps 1, 2, 4, 5, 6, 7 and 13.
- pages/ExecutiveTechOperations.tsx:
  - Added sub-steps 9.1-9.6, 10.1-10.6, 11.1-11.5 and 12.1-12.6, plus Connects callouts for steps 9-12.
  - Added the Testing table, the "Practices worth naming" table (IaC, trunk-based development, configuration over code), and the Q&As "What tools?", "Blue-green or canary?" and prompt release.
  - Added vertical vs horizontal scaling and stateless vs stateful to the scaling terms. The ownership concept now says development is the AI team's, with the business consulted; the change-adoption concept now says messages differ by department and seniority.
- pages/ExecutiveTechHub.tsx: added a cloud guide card to the page list.

Also removed every em dash and spaced hyphen in these files.

Skipped:
- Sub-steps for Architecture steps 2, 4, 5 and 7: the panel didn't ask for them, and leaving them out keeps the page short.
- "Azure Machine Learning", DataRobot and H2O.ai in the Literacy vendor cells: the cloud dossier marks the Azure ML name UNVERIFIED and the other two aren't in any dossier. I used Databricks instead.
- AWS Greenlight: details are UNVERIFIED, so I didn't teach it.
- Texas TRAIGA: single source, so I left it out of the main text.

---

I applied all 12 GenAI must-fix findings to my files, except for three partial fixes listed under "Skipped" below. `npx tsc --noEmit -p .` shows only the allowed server/storage.ts(32,11) error, and `npx vitest run tests/unit/staleModels.test.ts` passes 236/236, including all 10 of my files. No git, no .env, no other files touched.

Files changed (D:\ai_Academy\modern-ai-academy\client\src\pages\): GenAIWorkingWithLLMs.tsx, GenAIProduction.tsx, GenAISafety.tsx, GenAIFundamentals.tsx, GenAIRAG.tsx, GenAIEconomics.tsx, GenAIHome.tsx, GenAIModels.tsx, GenAIEvaluation.tsx. GenAIWhatsNew.tsx needed no change (it passed the panel).

Findings fixed:
- **WorkingWithLLMs #1, #2:** Claude structured outputs (GA) replace the "no JSON mode" text, with a Claude code box added. The temperature and top-p tables are replaced by an "Effort and sampling (Dec 2026)" card; temperature and top-p survive as one "Sampling Knobs (Open-Weight and Legacy Models Only)" topic. CoT and pinning text updated; the 20-40%, 10-30%, 15-25% and 80% figures are gone.
- **Production #3, #4:** 70B memory figures corrected. New "Model Lifecycle and Cost Levers" topic plus a retirement calendar and a cost-levers table (caching, batch, Gateway caps, OTel). A/B tests now use effort instead of temperature. Speculative decoding and quantization how-tos and the unsourced speedup figures are cut (602 to about 430 lines).
- **Fundamentals #5, #6:** B200 status, FP32 memory, vocabulary sizes and per-1M pricing corrected. Inference parameters fixed as specified, with the effort setting replacing the thinking budget. Hardware table captioned as a legacy snapshot. Model sizes now use current open models. CodeWhisperer and the unsourced productivity figures are removed, and em dashes removed.
- **RAG #7, #8:** The embedding table is retitled as a legacy snapshot, with a Gemini Embedding 2 row added and Titan marked legacy. Rerankers are labeled as a snapshot. ada-002 and the 40-60%, 10-20%, 5-15% and 10-30% figures are removed. New "2026 Design Decisions" topic. Bedrock section rewritten around Managed Knowledge Base and S3 Vectors, with Kendra noted as in maintenance.
- **Safety #9:** New card covering the OWASP agentic list, policy outside the model, restricted model variants, EU AI Act dates and US state law. Model names, the LLaMA Guard legacy labels and Industry Standards updated. Carbon and water figures labeled historical; agent identity, Article 50 disclosure and the AgentCore Policy row added.
- **Economics #10:** The ROI table is now "Hypothesis to measure" with an illustrative caption. The percentages and "3-5x" are removed, $24,515 corrected, and the Gateway spend-limits row added. Padding cut.
- **Models #11:** The roughly 700-line architectures tab is replaced by the 5-bullet card linking to /genai/nextgen (1562 to 542 lines). Claude API agents set to true. The Hydrogen date and thinking levels (marked UNVERIFIED in the dossier) are removed. The thinking card gets id="thinking" so links can scroll to it.
- **Home #12:** One chapter list now drives both the jump menu and the part cards. Economics and a What's New entry are added, Ch8 points to /genai/models#thinking, both buttons go to /genai/whats-new, the chapter count is computed rather than typed, and the typed item counts are removed.
- **Evaluation:** leaderboard names fixed. ARC-AGI-3 scores are no longer quoted. Added an "Agent and Managed Evaluation" topic (trajectory metrics, cost per task, AgentCore Evaluations, Foundry evaluations).

Skipped or partial:
- **Moving the architectures content (#11):** I deleted it from Models and linked to /genai/nextgen, but did not copy it there; GenAINextGen.tsx is not my file.
- **Chapter numbering (#12):** I used the numbers the destination pages already display rather than the panel's proposed scheme (28 Enterprise, 29 NextGen, 30 Economics, 31-35, 44 Healthcare). The panel's numbering would have contradicted those page badges. Healthcare stays Ch44 because GenAIHealthcare.tsx says 44; its owner can renumber it to 36.
- **OpenAI and Gemini schema modes (#1):** these are not in the dossiers. The page shows only the json_object and response_mime_type calls the old page already had, plus a note to check the vendor docs.

All new sections carry `<NewBadge />` and rewritten ones `<NewBadge kind="updated" />`.

---

I applied every panel finding that concerns my files. Both checks pass: `npx tsc --noEmit -p .` shows only the pre-existing server/storage.ts(32,11) error, and `npx vitest run tests/unit/staleModels.test.ts` passes all 236 tests.

Files changed (client/src/pages/ unless a path is given): AgentCore, Nova, StrandsAgents, ServicesCatalog, ToolsComparison, Bedrock, Portfolio, LegalCompliance, GettingStarted, BITools, KnowledgeGraphs, AgentTools, EnterprisePlatforms, Customization, ReinforcementFineTuning, Gateways, RAGTextToSQL, Applications, Vision; plus client/src/data/cloudServices.ts, server/knowledgeBase.ts and server/knowledgeRefresh2026.ts. CloudServicesGuide.tsx needed no change.

Findings fixed:
- **AgentCore #8, #9:** the made-up SDK classes are gone. The runtime sample is now the minimal `BedrockAgentCoreApp` / `@app.entrypoint` / `app.run()`, and the tools sample uses Strands `@tool`. Gateway is described as a tool/MCP gateway, not a model router. Memory is described as managed storage with episodic memory and fine-grained access. Identity and observability are prose. Added a pricing card and a "when not to use" card. Deleted the unsourced S3 Vectors stats (2B, 20T, 90%) and the "100+ tools" claim.
- **Nova #10:** the fake Forge and Kiro code is deleted. Act now uses `from nova_act import NovaAct`. Marketing copy replaced with fit / no-fit bullets and governance questions.
- **Strands #11:** the leaked author note is replaced. The comparison table now has columns for Strands, LangGraph, Microsoft Agent Framework, Claude Agent SDK, OpenAI Agents SDK and ADK 2.x, plus a "When not to use" row. Multi-agent is listed as Swarm, Graph, agents-as-tools and A2A. I also corrected the Swarm sample and switched streaming to `stream_async`.
- **ServicesCatalog #1-#4 and recency #4-#6:** model rows, Nova/Ergo card, Foundry names, Managed KB and S3 Vectors cards are fixed. Removed the 66% claim, "13 evaluators" and "30+ models". The comparison table is rebuilt from dossier facts, with links to the Cloud Services Guide.
- **ToolsComparison #5-#7 and recency #14:**
  - BI and Kiro: AWS Quick Sight rename, Q Business marked as maintenance (reported).
  - Pricing: vendor prices replaced with "verify" text; the Kiro price table, the 81%/70%/95% claims, cost/latency ranges and deflection-rate stats are removed.
  - The Kiro-vs-other-IDEs text is rewritten.
- **Recency #7-#15 and the R3 extras:**
  - Portfolio: Foundry Agent Service, Agent Engine, ADK, Ergo price, AWS Quick; Vertex names replaced; the savings percentages removed.
  - LegalCompliance: EU AI Act dates as amended by the Digital Omnibus; EO 14365 and NIST status; Colorado SB 26-189 and California SB 53.
  - GettingStarted: the Bedrock sample now uses `converse` with a `BEDROCK_MODEL_ID` env var, and the Strands tools import is fixed.
  - BITools: Q Business stack replaced; Quick Suite renamed to AWS Quick; 2025 prices labeled legacy.
  - KnowledgeGraphs: Kendra row replaced; embeddings table labeled as a 2024 snapshot.
  - AgentTools and EnterprisePlatforms: names updated; ACP replaced by MCP and A2A; unsourced percentages removed or labeled illustrative.
  - Model IDs: Customization, ReinforcementFineTuning and Gateways now use placeholders instead of retired IDs.
  - RAGTextToSQL marks Classic as legacy; Applications and Vision use AWS Quick.
- **Cloud data:** in cloudServices.ts, the empty "Private networking" row is replaced by a sourced "Pricing model" row.
- **Bedrock Agents Classic:** the dossier marks its maintenance status UNVERIFIED, so every statement of it as fact in my files now says "reported (secondary source)".
- **Knowledge base:** server/knowledgeBase.ts now covers MCP 2026-07-28 and AAIF, OWASP agentic, memory poisoning, managed evals, Managed KB, OTel status and model lifecycle. knowledgeRefresh2026.ts adds the Q Business, Kendra and CodeWhisperer status and the AgentCore Gateway clarification.
- **Style:** em dashes removed from LegalCompliance and KnowledgeGraphs.

Findings skipped:
- **server/routes.ts (not mine, report only):**
  - :29 and :60-62: the fallback and picker serve retired models. Replace them with Bedrock IDs for Opus 5.5, Sonnet 5.5, Haiku 5.5 and Ergo, copied from the console.
  - :291: "AutoGen" should become "Microsoft Agent Framework, Claude Agent SDK, OpenAI Agents SDK, Google ADK 2.0".
  - :190-195: no `toolConfig` is passed to Bedrock.
- **ExecutiveTechArchitecture:** owned by another agent, so not touched.
- **Kept, not verified:** "Azure AI Search" and "Content Safety" stay, labeled "name unverified", because the dossier gives no current name. BITools still carries the 2025 QuickSight price figures, but only inside a tab now labeled "legacy" and "verify".

---

Round 2, SME exec-tech (read-only; recency checked against industry-update-2026-12.md and cloud-services-2026-12.md)

All 12 round-1 must-fix findings for these pages were checked in the source and are fixed. Fixed items:
- Security: EU AI Act with the Digital Omnibus dates, NIST status, US state law, OWASP ASI01, agent identity and policy, BAA scope, CMS-0057-F.
- Architecture: Gemini Enterprise Agent Platform name, AgentCore Policy and Evals, Generative AI Lens, the BAA/preview note and the cloud link.
- Operations: the 9.1 to 12.6 SubSteps, the testing table, IaC and trunk-based development, the blue-green Q&A, the scaling terms, the "What tools?" answer, the ownership and seniority points, plus Connects paragraphs for each step.
- TechKit: the nav now includes /executive/tech/cloud.
- Literacy, Agentic, AI Product and GenAIExecutives: all the round-1 fixes are in.
- Prices match industry §1.1, 1.2 and 1.12. The 0.95^10 ≈ 60% figure checks out.

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| ExecutiveTechHub | 4 | 5 | 4 | Yes | Clean 13-step index with Connects callouts; nothing dated that can go stale |
| ExecutiveTechArchitecture | 5 | 4 | 5 | Yes | Gemini Enterprise Agent Platform rename, AgentCore Policy and Evals (GA 2026-03), Gen AI Lens and BAA/preview note are all in |
| ExecutiveTechSecurity | 5 | 4 | 5 | Yes | EU AI Act text matches the Digital Omnibus; adds NIST status, EO 14365, SB 26-189, OWASP ASI01/02/10, agent identity and policy, BAA scope, CMS-0057-F |
| ExecutiveTechOperations | 5 | 5 | 4 | Yes | Sub-steps, testing table, practices, scaling terms, Q&A and the ownership and seniority points are all added |
| ExecutiveTechnicalLiteracy | 4 | 4 | 5 | Yes | Per-1M prices, current vendor names, reasoning effort, golden set, pinning (GPT-5/o3 shutdown 2026-12-11 verified), link to the Tech section |
| ExecutiveAgenticAI | 4 | 4 | 4 | Yes | Measure-not-claim impacts, corrected definition, a five-decisions card; the risk mitigations are still generic |
| ExecutiveAIProduct | 4 | 4 | 4 | Yes | GenAI lifecycle card, per-1M prices, targets labeled illustrative; the ML lifecycle still comes first and nothing covers EU AI Act Article 50 |
| GenAIExecutives | 4 | 4 | 4 | Yes | Vendor table updated, Meta row added, Dec 2026 prices, ROI marked illustrative, Dates That Bind card; the vendor cards are still generic |

Remaining fixes (all minor; none blocks a pass)
1. ExecutiveAgenticAI.tsx:89 | The Security Vulnerabilities mitigation is generic and does not match the five-decisions card. | Replace it with: "Least-privilege tools; policy enforced outside the model (AgentCore Policy/Cedar, Entra Agent ID); human approval for writes; treat email, document and tool output as untrusted data (OWASP ASI01)."
2. ExecutiveAgenticAI.tsx:277 | The label "Business Impact:" now sits in front of text that begins "Measure: ...". | Change the label to "What to measure:" and drop the "Measure: " prefix from :28, :35, :42, :49 and :56.
3. ExecutiveAIProduct.tsx:77 | "Latency: 200ms p99" is unrealistic for an LLM product, even as an illustration. | Change it to "Time to first token: under 1s p95; full answer time set per use case".
4. ExecutiveAIProduct.tsx:180 (GenAI lifecycle area) | Nothing on product-level regulation. | Add: "EU AI Act Article 50 (in force 2026-08-02): disclose chatbots to users and mark AI-generated content machine-readably."
5. GenAIExecutives.tsx:38 | The AWS row reads flagship "Bedrock", compliance "Full suite", which is vague. | Change flagship to "Bedrock (Claude, GPT-6 Sol/Luna for eligible customers, Amazon Ergo, Nova 2)" and compliance to "HIPAA via BAA on eligible services". Apply the same compliance wording to the Google and Microsoft rows.
6. GenAIExecutives.tsx:286, 295 | The Anthropic and Google/AWS cards are marketing filler with no decision in them. | :286 becomes "Claude runs on the Claude API, Bedrock, Google Cloud and Microsoft Foundry, so you can choose the cloud separately from the model." :295 becomes "Pick the platform your data already lives on; check model-by-model, Region-by-Region availability and BAA scope."
7. GenAIExecutives.tsx:336 | The vendor lock-in advice is generic. | Change it to "Keep prompts, golden set and traces in your own store; put a model gateway in front of every provider; rerun the golden set on a second model each quarter so switching stays possible."

Files reviewed: D:\ai_Academy\modern-ai-academy\client\src\pages\ (all 8 pages), D:\ai_Academy\modern-ai-academy\client\src\components\exec-tech\TechKit.tsx

---

Round 2, GenAI panel (sme-genai rubric; both recency dossiers present; items the dossiers mark UNVERIFIED are not treated as established). I checked all 12 round-1 GenAI must-fix findings against the current files, and all 12 are fixed.

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| GenAIWhatsNew | 5 | 4 | 5 | Yes | Still matches the dossier, with source dates and flags. Nitpick: Ergo's $1/$3 is flagged "single source" (:111), but the cloud dossier cites the AWS product page and model card |
| GenAIModels | 5 | 4 | 5 | Yes | The architecture deep-dive was cut to a 5-bullet card that links to /genai/nextgen (:331-345). The VRAM error is gone, Claude API agents is set to true (:72), and the #thinking anchor exists (:236). Prices match the dossier |
| GenAIEconomics | 5 | 4 | 5 | Yes | The ROI column is now "Hypothesis to measure" with an "Illustrative" caption (:363-370). The 3-5x and percentage claims are gone, $24,515 is fixed, and the Bedrock Gateway spend-limit row is added (:53). The 13x/yr, 20% and 80x figures all trace to the dossier |
| GenAIEvaluation | 5 | 4 | 5 | Yes | Saturated, replaced and informative benchmarks are separated (:42-44). The AA v5 snapshot carries its caveat, and old leaderboards are marked legacy (:170) |
| GenAIHome | 4 | 4 | 4 | Yes | The map and the part cards now share one list. Economics (Ch30) and What's New (Ch0) are added, the buttons go to /genai/whats-new, and the chapter count is derived. Nitpick: chapter numbering jumps from 35 to 44 (:55) |
| GenAIFundamentals | 4 | 3 | 4 | No | The round-1 fixes are in (B200 GA, 280GB, 50,257, per-1M pricing, "open-weight and legacy only" labels, a 2026 timeline row). The page is still mostly GPT-3 internals, with factual errors I did not flag in round 1 (:101, :143, :214, :220) |
| GenAIRAG | 5 | 4 | 4 | Yes | The 2026 Design Decisions topic is added (:145-153), plus Managed Knowledge Base (GA 2026-06-17) and S3 Vectors. The legacy embedding and reranker tables are labeled 2024 snapshots, and the 40-60% claim is gone |
| GenAIWorkingWithLLMs | 4 | 4 | 5 | Yes | The page now leads with effort (:9-12, :159-190). Sampling knobs are fenced off as open-weight only (:59), and the Claude structured-outputs text is correct (:102) |
| GenAISafety | 4 | 4 | 4 | Yes | Adds OWASP ASI01/02/10, the EU AI Act dates, AgentCore Policy in Cedar and the restricted variants. LLaMA Guard is marked legacy and the carbon/water figures are marked historical. The environmental section is still padding |
| GenAIProduction | 5 | 4 | 5 | Yes | Adds pinning, the retirement calendar, golden set then 5% canary, caching multipliers, batch and OTel Development status. The memory figures are correct (:39-42, :163-165). Small gap: no drift monitoring |

Remaining must-fix findings (paths under client/src/pages/):

1. GenAIFundamentals.tsx:220 | "10,000-25,000 GPU-days for a 70B model" is wrong. Llama 2 70B used about 1.72M GPU-hours (about 72K GPU-days); I checked this from my own knowledge, not the dossiers. | Replace with: "Pre-training a 70B model takes on the order of 1-2M GPU-hours (Llama 2 70B: about 1.7M A100-hours). Frontier labs no longer publish figures."
2. GenAIFundamentals.tsx:101 | The two figures contradict each other: "355 years on a single GPU" vs "34 days on 10,000 GPUs", which is about 930 GPU-years. | Replace with: "GPT-3 would have taken an estimated 355 years on one V100; parallel training across thousands of GPUs cut that to weeks."
3. GenAIFundamentals.tsx:143 | The forward-pass example mixes GPT-2-small shapes (768 dims, 12 blocks) with GPT-3, and "~175B operations" is wrong: a forward pass costs about 2N FLOPs per token, roughly 350 GFLOPs for GPT-3. | Change the end to: "...Final layer outputs logits for the next token. Cost: about 2 x parameters FLOPs per token (about 350 GFLOPs per token for GPT-3)." Also label the shapes "(GPT-2 small)".
4. GenAIFundamentals.tsx:214 | "GPT-3 (2020): 4K" is wrong; GPT-3's context was 2,048 tokens. | Change it to "GPT-3 (2020): 2K".
5. GenAIFundamentals.tsx:130-182, 192-198 (Sharpness) | About 40 cards on GPT-3 heads, FFN neurons and Chinchilla arithmetic, plus a 2024-25 hardware buying guide ("Best value cloud: MI300X ~$1.85/hr", :198), have little decision value for a VP. | Collapse each of chapters 2-3 into one "What a VP needs" card: "Transformers predict the next token; cost scales with parameters and context; open-weight MoE at 40-105B active is the norm; self-host memory is about 2 bytes per parameter at FP16, 0.5 at 4-bit." Delete :198, or prefix it with "2024-25 snapshot:".
6. GenAIHome.tsx:55 | Healthcare is numbered 44 right after chapter 35, so the jump map shows a gap. | Renumber it to 36, or add a comment and a visible note that chapters 36-43 live in other tracks.
7. GenAIProduction.tsx (Monitoring topic, near :105-114) | Drift monitoring is still missing from the LLMOps checklist. | Add the item: "Drift: re-score a sampled slice of production traffic against the golden-set rubric weekly; alert on quality, refusal rate, cost per outcome and input mix shifts. A provider-side model update can look like drift, so log the model ID with every request."
8. GenAIWhatsNew.tsx:111 | The Ergo Bedrock price is flagged single source, but cloud-services-2026-12.md:22 cites the AWS product page and the Bedrock model card. | Remove the `<Flag kind="single source" />` from the price. Keep the flag on the parameter count, which the dossier marks UNVERIFIED.

---

(1) Scores, round 2

| Page | C | S | R | Pass | Reason |
|---|---|---|---|---|---|
| CloudServicesGuide (+data/cloudServices.ts) | 4 | 4 | 5 | Yes | A pricing-model row was added and UNVERIFIED flags are kept. The empty "Private networking" row was deleted rather than filled, so no private-networking row exists now |
| Bedrock | 4 | 4 | 4 | Yes | Catalog, legacy and EOL lists, Managed KB, preview items and the PHI rule are all current. The compliance table (:219-226) is generic and unsourced, with no HITRUST and no FedRAMP Region caveat |
| AgentCore | 4 | 4 | 4 | Yes | R1 #8 and #9 are fixed: a real BedrockAgentCoreApp entrypoint, Gateway described as a tool/MCP gateway rather than a router, plus pricing-model and when-not-to-use cards |
| Nova | 4 | 4 | 4 | Yes | R1 #10 is fixed: Forge and Kiro code removed, a real NovaAct sample, marketing copy gone, Forge has when-fits and when-not. The page does not state Ergo's HIPAA status |
| StrandsAgents | 4 | 4 | 4 | Yes | R1 #11 is fixed: the author note is gone, the table has six columns including the vendor SDKs, and there is a when-not row. The OpenAI Agents SDK multi-agent cell still says "See vendor docs" |
| ExecutiveTechArchitecture (cloud, integration) | 4 | 4 | 4 | Yes | R1 #12 is fixed: Gemini Enterprise Agent Platform, Generative AI Lens, AgentCore Policy/Evals, and the BAA and preview note. Two gaps remain: no tenant isolation model, and no object-store vectors |
| ServicesCatalog | 4 | 4 | 4 | Yes | R1 #1-4 are fixed: correct first-party and OpenAI rows, Foundry names, Managed KB, S3 Vectors, unverified names flagged, the 66% stat removed |
| ToolsComparison | 3 | 3 | 3 | No | The BI and Kiro sections are fixed (R1 #5-7). The Frameworks tab is still 2024-era: LangChain instead of LangGraph, AutoGen and Semantic Kernel still as main cards, no Microsoft Agent Framework, Claude Agent SDK, OpenAI Agents SDK or ADK 2.x, and unsourced line counts that favor Strands. The CloudWatch card says "zero-config" |

(2) Remaining must-fix findings

1. ToolsComparison.tsx:73-123 | The Frameworks tab is missing the 2026 frameworks. AutoGen is archived and Semantic Kernel is fixes-only, yet both are still main cards. | Replace the AutoGen card (:95-103) with `{ name: "Microsoft Agent Framework", tagline: "1.0 GA about April 2026; successor to AutoGen and Semantic Kernel agents", pros: ["Workflows and multi-agent", "Python and .NET", "Entra/Foundry integration"], cons: ["Microsoft-centric"], learningCurve: "Medium", productionReady: true, awsNative: false }`. Replace the Semantic Kernel card (:115-123) with a "Claude Agent SDK" card ("Claude Code's agent loop as a library; subagents, permission modes and hooks; single vendor"). Add "OpenAI Agents SDK" ("Apr 2026: native sandboxing, model harness; Responses API base") and "Google ADK 2.x" ("2.0 GA for Python, Go and TypeScript; graph Workflow Runtime"). Move the two legacy entries into one footnote line.
2. ToolsComparison.tsx:85-93 | The page reviews LangChain for agents. The agent layer is LangGraph 1.x, and `AgentExecutor` is deprecated. | Rename to `"LangGraph (LangChain)"` with tagline `"Graph-based agent orchestration, 1.x (1.2 added per-call approvals and built-in MCP)"`. Replace cons with `["More code for simple agents", "Graph concepts to learn"]`.
3. ToolsComparison.tsx:79, :89, :99, :109, :119 | The `codeLines` values ("5-10" vs "50-100+") are unsourced and tilt the comparison toward Strands. Strands pros at :77 ("Production-ready", "Type-safe") are marketing. | Delete the `codeLines` field and where it is rendered. Change Strands pros to `["AWS-native, deploys to AgentCore", "Python and TypeScript SDKs", "Swarm, Graph, agents-as-tools, A2A"]`.
4. ToolsComparison.tsx:63-69 | The CloudWatch + X-Ray card claims "zero-config" and "best choice", and leaves out the current agent observability features. | Use `description: "AgentCore Observability: OpenTelemetry traces into CloudWatch; CloudWatch Observations (preview) adds agent views; fleet cost visibility for chargeback"`, `awsIntegration: "Native with AgentCore (OpenTelemetry)"` and `considerations: "Default for AWS-native agents; add an eval tool for quality signals"`.
5. data/cloudServices.ts:166 (after the Identity row) | Private networking is gone from the four-cloud matrix. For a regulated payer this row is core. | Add `{ capability: "Private networking", cells: { aws: [{ name: "VPC endpoints (AWS PrivateLink) for Bedrock and AgentCore" }], azure: [{ name: "Private Endpoints (Azure Private Link)" }], gcp: [{ name: "Private Service Connect, VPC Service Controls" }], databricks: [{ name: "PrivateLink / Private Link per host cloud" }] } }`. Mark per-service support `unverified: true` where the dossier lacks it.
6. ExecutiveTechArchitecture.tsx:117 (NFR table) or step 8 | There is no tenant isolation model (silo, pool or bridge), which is a checklist item for any multi-client platform. | Add the row `["Tenant isolation", "Silo, pool or bridge", "Silo (separate account or database per client) for PHI clients; pool with row-level security and per-tenant keys only when the contract allows"]`.
7. ExecutiveTechArchitecture.tsx:199-202 | The vector store choice leaves out object-store vectors and managed RAG. | Append: `" A third option: object-store vectors (Amazon S3 Vectors, GA 2025-12) for the lowest cost at large scale with modest query rates, or a managed RAG service (Bedrock Managed Knowledge Base, Foundry IQ) when you do not want to run the index."`
8. Nova.tsx:79 and StrandsAgents.tsx:463 | Ergo launched 2026-12-01, after the AWS HIPAA list update of 2026-11-16, and the page gives no PHI guidance for it. The Strands table cell for OpenAI Agents SDK multi-agent says "See vendor docs". | Nova: add the bullet `"PHI: Bedrock is HIPAA eligible, but confirm Ergo's coverage with your AWS account team before PHI use; self-hosted weights fall under your own controls"`. Strands :463: replace "See vendor docs" with `"Handoffs and agents-as-tools"`. Also give Bedrock.tsx:219-226 a source and date, add "HITRUST: check AWS Artifact", and change FedRAMP to `"Authorized in specific Regions (incl. GovCloud); check per Region"`.

Files: D:\ai_Academy\modern-ai-academy\client\src\pages\ToolsComparison.tsx, D:\ai_Academy\modern-ai-academy\client\src\data\cloudServices.ts, D:\ai_Academy\modern-ai-academy\client\src\pages\ExecutiveTechArchitecture.tsx, D:\ai_Academy\modern-ai-academy\client\src\pages\Nova.tsx, D:\ai_Academy\modern-ai-academy\client\src\pages\StrandsAgents.tsx, D:\ai_Academy\modern-ai-academy\client\src\pages\Bedrock.tsx

---

## (1) Round 2 scores (agentic SME)

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| AgenticWhatsNew | 5 | 4 | 5 | Yes | The Agents Classic line is now hedged (:232) and the cost-per-task section is right (:340-352; 0.95^10 ≈ 60% and $0.83 per success both check out). Durable or long-running execution is still missing. |
| CommunicationProtocols | 5 | 5 | 5 | Yes | The intro is now a one-screen decision (MCP for tools, A2A only across boundaries, neither is a security control). Code is labeled pseudocode, and MCP 2026-07-28 and A2A 1.0 match the dossier. |
| FrameworksDeepDive | 4 | 4 | 4 | Yes | AutoGen is out of the comparison and the vendor SDK column and Managed Runtime row are in (:241-258). The Agno claims are gone, and FunctionAgent/AgentWorkflow replace OpenAIAgent. The TLDR (:445-449) still gives niche frameworks the same weight as the rest. |
| EmergingTrends | 4 | 4 | 5 | Yes | The made-up stats and the 1,000+ tier are removed. Compaction, caching and trimming were added (:121-124), and the trend facts match the dossier. The Learning and Edge tabs (Self-Improvement, Federated Learning) are still generic. |
| AgentBuilder | 3 | 4 | 2 | No | Simulated tests and cost are now labeled (:546, :1011). But the server still offers retired Claude 3.5 and Nova v1 models, the tests are still random, and the cost is still hard-coded even though the server already returns `usage`. |
| AgentPlayground | 3 | 4 | 2 | No | The mock trace and the tools that never run are labeled honestly (:344-348, :505-508). There is still no `toolConfig`, the same retired model list is served, and there is no effort control. |
| MultiAgent | 4 | 4 | 5 | Yes | Round-1 code bugs fixed (`str(result)`, `report_agent` defined, workflow comment at :357). "Cost and control" section added (:533-545). |
| Memory | 4 | 4 | 5 | Yes | 1M context with compaction and caching (:26, :195-206). AgentCore Memory is current (:323), the Memory Poisoning card is in (:353), the uncited percentages are gone, and the padding card is removed. |
| SecuritySafety | 5 | 4 | 5 | Yes | OWASP ASI01, ASI02 and ASI10 are covered, plus MCP tool poisoning, identity and on-behalf-of tokens (:163), policy outside the model, and EU AI Act dates (:83). Minor gap: nothing on BAA or preview-feature scope. |
| Evaluation | 4 | 4 | 5 | Yes | Trajectory metrics, cost per successful task, SWE-bench Pro, Terminal-Bench 4.0, OSWorld 2.x, the TRAIL fix, kappa validation (:216) and managed evals (:171) are all in. Minor gap: nothing on repeat trials for non-determinism. |

## (2) Remaining must-fix findings

1. **server/routes.ts:29, 60-62** | Not fixed, only relabeled "legacy". Without the env var, the fallback is still Claude 3.5 Sonnet v2, which is end-of-life on Bedrock. Every picker row is retired or legacy (3.5 Sonnet, 3.5 Haiku, `amazon.nova-pro-v1:0`). Both pages even tell users the list "has not been refreshed" (AgentBuilder.tsx:485-486, AgentPlayground.tsx:334-337). | Replace the rows with Claude Opus 5.5 (default), Sonnet 5.5, Haiku 5.5 and Amazon Ergo, copying the inference-profile IDs from the Bedrock catalog. Point the fallback at the Opus 5.5 ID, or `throw new Error("Set BEDROCK_MODEL_ID")`. Delete the 3.5 and Nova v1 rows.

2. **server/routes.ts:200** | Possible bug: `response.output?.message?.content?.[0]?.text` reads only the first content block. If a current model returns a reasoning block first, the code returns "empty response". | Use `content?.find(b => "text" in b && b.text)?.text`.

3. **client/src/pages/AgentBuilder.tsx:419** | `const modelCost = 0.003` is a fixed figure, yet `/api/chat` already returns `usage` (routes.ts:216-219). | Compute `usage.inputTokens * inPrice/1e6 + usage.outputTokens * outPrice/1e6` from a per-model price map (Sonnet 5.5 $2/$10, Opus 5.5 from the dossier). Then remove the "Illustrative" caption at :546.

4. **client/src/pages/AgentBuilder.tsx:395-403** | Tests still pass on `Math.random() > 0.3`. They are labeled now, but they still teach fake evaluation. | POST each scenario's `input` to `/api/chat` and pass it only if the response matches `expectedBehavior` (keyword or regex). Rename the panel "Smoke tests (keyword check; not a validated eval)".

5. **client/src/pages/AgentPlayground.tsx:226 + server/routes.ts:190-195** | The tools are never sent to `ConverseCommand` (no `toolConfig`), and the trace is `generateMockTrace()`. | Wire up one real tool (a calculator) through `toolConfig`, run the `toolUse`→`toolResult` loop on the server, and build the trace from those blocks. Keep the "illustrative" label only for tools that are not wired.

6. **server/routes.ts:291** | The system prompt still recommends "CrewAI, AutoGen, HuggingFace". AutoGen is archived and replaced by Microsoft Agent Framework. | Replace with "Claude Agent SDK, OpenAI Agents SDK, Google ADK 2.0, Strands, Microsoft Agent Framework, LangGraph, CrewAI".

7. **client/src/pages/AgentPlayground.tsx:693; AgentBuilder.tsx:720** | Both pages say current Claude is steered by effort, but the only tuning control is a temperature slider that current Claude ignores. | Add an Effort select (low/medium/high/xhigh/max, default medium). Pass it through Converse `additionalModelRequestFields`, checking the field name in Bedrock's Claude docs. Hide the temperature slider unless a legacy model is selected.

8. **client/src/pages/AgenticWhatsNew.tsx:~353 (after the cost card)** | No durable or long-running execution content, a round-1 gap still open. | Add a card "Long-running work": "Agents that run minutes to hours or wait on a human need checkpoints and resume: LangGraph 1.2 strict resume, ADK 2.0 Workflow Runtime, A2A input-required/auth-required task states, and Claude Managed Agents for long-running tasks. Ask the vendor: how does a run survive a crash or a day-long approval wait?"

Nit, not counted above: FrameworksDeepDive.tsx:249 and :256 say "Agent Engine". The industry dossier calls it "Agent Runtime (formerly Agent Engine)", while the cloud dossier says Google's docs still say Agent Engine. Write "Agent Engine (also called Agent Runtime)".

---

SME recency auditor, round 2 (2026-12-06). I used both dossiers. UNVERIFIED items are not treated as established. C and S were not re-scored: this pass covers recency only, so those columns read n/a.

**Round-1 fix status**
- **Fixed:** ServicesCatalog, Portfolio, LegalCompliance (EU AI Act dates and US federal and state posture), GettingStarted, ToolsComparison, KnowledgeGraphs, AgentTools capability tables, EnterprisePlatforms, Customization and ReinforcementFineTuning base-model IDs, ExecutiveAIProduct:87 and ExecutiveTechnicalLiteracy:159 per-1K pricing, Gateways:18, RAGTextToSQL:650.
- **Unchanged:** GenAIAdvanced, GenAIContent, ExecutiveBook1, GenAIHealthcare, and the ExecutiveBook2, 3 and 5 items.
- **Partly fixed:** server/routes.ts. The retired IDs were relabeled "(legacy)", but they are still the fallback and still served in the model picker.
- **Clean:** server/knowledgeBase.ts, server/knowledgeRefresh2026.ts and client/src/data/cloudServices.ts.

| Page | C | S | R | Pass | One-line reason |
|---|---|---|---|---|---|
| server/routes.ts | n/a | n/a | 2 | No | :29 fallback and :60-62 picker are still Claude 3.5 Sonnet v2, 3.5 Haiku and Nova Pro v1 (retired or EOL on Bedrock). :291 still recommends AutoGen |
| GenAIPlayground | n/a | n/a | 2 | No | NEW: default model "gpt-6.2-sol" (:106) goes to Bedrock Converse through /api/chat. That is an OpenAI API ID, not a Bedrock ID, and GPT-6.2 is not confirmed on Bedrock. Fallback picker :476-479 is OpenAI-only |
| GenAIContent | n/a | n/a | 2 | No | CodeWhisperer :61; Bedrock "Claude, Llama, Titan, Mistral" :188; "Azure OpenAI" :195 and "Google Vertex AI" :204 as headings; ada-002 :407; "40-60%" :401. The stale "Azure OpenAI" topic is badged UPDATED (:20) |
| FoundationArchitecture | n/a | n/a | 3 | No | :559-561 "Azure OpenAI Service", "Cognitive Search" (renamed 2023); :567 "Vertex AI for models" |
| GenAIEnterprise | n/a | n/a | 3 | No | :31-32 platform cards "Azure OpenAI" and "Google Vertex AI" presented as current |
| GenAIAdvanced | n/a | n/a | 3 | No | :21 Mixtral 8x22B "Strong open-source leader"; :155 Imagen "Available via Vertex AI" (Imagen 4 shut down) |
| GenAIHealthcare | n/a | n/a | 3 | No | :54 GPT-4V named as the imaging model; :76 Med-PaLM M as the multimodal example |
| LegalCompliance | n/a | n/a | 3 | No | Dates now fixed, but :81 says "Bedrock includes Titan model indemnification" and "indemnification for Vertex AI" |
| ExecutiveBook1 | n/a | n/a | 3 | No | :609 EU AI Act "Effective 2024-2026"; :328 "Azure (OpenAI Service, ML Studio), GCP (Vertex AI)" |
| ExecutiveBook5 | n/a | n/a | 3 | No | :608 "Current State (2024-2025)"; :508 "Multimodal: GPT-4V, Gemini" |
| ExecutiveBook3 | n/a | n/a | 3 | No | :414 a past "By 2025" Gartner prediction; :321 "Azure OpenAI ... GCP Vertex" |
| GenAIChatbots | n/a | n/a | 3 | No | STT and TTS tables :37-66 are a 2024 snapshot (whisper-1 rated "Best", tts-1-hd) with undated prices. No realtime speech-to-speech models (GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic) |
| GenAIImplementation | n/a | n/a | 3 | No | :82 InvokeModel "Supports Claude, Llama, Titan, Mistral" |
| ExecutiveBook2 | n/a | n/a | 4 | Yes | Only :665 "AI competence in 2024+" remains (dated wording) |
| BITools | n/a | n/a | 4 | Yes | Stack and rename note fixed. Old "QuickSight" name remains in integration cards :146-175 and :635 |

**Remaining must-fix findings** (file:line | problem | exact fix)

1. server/routes.ts:29, :60-62 | **High.** With BEDROCK_MODEL_ID unset, the AI Assistant, AgentBuilder and AgentPlayground call models that are retired on Bedrock: Claude 3.5 Sonnet v2 hit EOL 2026-09-10 to 11-27 (cloud §5.2), and Nova v1 is superseded (industry §1.7). The "(legacy)" label does not make them callable. | Delete the three hard-coded rows. Replace the fallback with fail-fast: `if (!process.env.BEDROCK_MODEL_ID) throw new Error("Set BEDROCK_MODEL_ID to a current Bedrock model, e.g. Claude Opus 5.5 or Sonnet 5.5")`. Then add rows for Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5 and Amazon Ergo, with the IDs copied from the Bedrock console (the dossiers give only the Anthropic API ID `claude-opus-5-5`).
2. server/routes.ts:291 | **Medium.** The system prompt lists "AutoGen" as a framework to write code for. The AutoGen repo was archived 2026-11-20 (industry §4.2). | Replace "CrewAI, AutoGen, HuggingFace" with "CrewAI, Microsoft Agent Framework, Claude Agent SDK, OpenAI Agents SDK, Google ADK 2.0, HuggingFace".
3. client/src/pages/GenAIPlayground.tsx:106, :476-479 | **High.** The default `model: "gpt-6.2-sol"` is passed as the Bedrock `modelId` (routes.ts:176, :189). It is not a Bedrock ID, so the first chat fails. Bedrock offers only GPT-6 Sol, Luna and Cyber, and only to eligible customers (industry §1.2). | Set `model: ""` and add the same effect AgentBuilder uses: `useEffect(() => { if (models.length && !config.model) setConfig(p => ({ ...p, model: models[0].id })); }, [models])`. Delete the hard-coded OpenAI SelectItems at :476-479, or relabel them "OpenAI API IDs (not served by this sandbox)".
4. client/src/pages/GenAIContent.tsx:20, :61, :188, :195, :204 | **Medium.** The page uses retired and renamed products, and the "Azure OpenAI" topic is badged UPDATED (:20) while still stale. CodeWhisperer was absorbed into Q Developer, Titan text models are superseded, Azure AI Studio became Microsoft Foundry, and Vertex AI became Gemini Enterprise Agent Platform (cloud §5.1). | :61 becomes "Code Generation: Claude Code, OpenAI Codex, GitHub Copilot, Kiro, Cursor, Google Antigravity". :188 becomes "Unified API for Claude, OpenAI GPT-6 (eligible customers), Amazon Ergo and Nova 2, Mistral, Meta and others". Rename :195 to "Microsoft Foundry (Foundry Models)" and :204 to "Gemini Enterprise Agent Platform (formerly Vertex AI)". Remove "Azure OpenAI" from UPDATED_TOPICS at :20 until the topic is rewritten.
5. client/src/pages/GenAIContent.tsx:401, :407 | **Medium.** "OpenAI ada-002 ... $0.10 per 1M" is presented as the current embedding model, and "Reduces hallucinations by 40-60%" is unsourced. | :407 becomes "Hosted: Gemini Embedding 2, OpenAI text-embedding-3, Cohere Embed (pin the version; re-embed the corpus when it changes)". At :401, delete "by 40-60%".
6. client/src/pages/FoundationArchitecture.tsx:559-561, :567; GenAIEnterprise.tsx:31-32 | **Medium.** Old cloud names are presented as current. | FoundationArchitecture: `["Microsoft Foundry (Foundry Models)", "Azure Functions", "Azure AI Search"]` and `"Gemini Enterprise Agent Platform for models"`. GenAIEnterprise: change the titles to "Microsoft Foundry" (desc "OpenAI, Claude and MAI models with Azure security...") and "Gemini Enterprise Agent Platform (formerly Vertex AI)".
7. client/src/pages/GenAIAdvanced.tsx:21, :155 | **Low.** Mixtral 8x22B is called "Strong open-source leader", and Imagen is described as available via Vertex AI after Imagen 4 shut down (industry §1.11, §2). | :21 set `performance: "Historical (2024) MoE example"` and add `{ model: "Mistral Large 4", totalParams: "about 1.05T", activeParams: "about 52B", performance: "Current open-weight MoE (Oct 2026)" }`. Delete the Imagen card at :155, or change it to "Nano Banana 2.1 (Google image model, Gemini API and Agent Platform)".
8. client/src/pages/LegalCompliance.tsx:81 | **Medium.** The indemnification examples cite Titan and Vertex AI as current. | Replace "Google Cloud: Similar indemnification for Vertex AI" with "Google Cloud: generative AI indemnification on Gemini Enterprise Agent Platform". Replace "Amazon: Bedrock includes Titan model indemnification" with "Amazon: indemnification for Amazon first-party models on Bedrock (check the current service terms per model)".
9. client/src/pages/GenAIHealthcare.tsx:54, :76 | **Low.** GPT-4V and Med-PaLM M are presented as the current multimodal medical models. | :54 becomes "multimodal frontier models (Claude Opus 5.5, GPT-6.x, Gemini 4) under a BAA". :76 prefix "Research example (2023, historical): Google's Med-PaLM M...".
10. client/src/pages/ExecutiveBook1.tsx:609, :328 | **Medium.** The EU AI Act dates are wrong, and the cloud names are old. | :609 becomes "In force Aug 2024; GPAI enforcement and Article 50 transparency Aug 2, 2026; high-risk Annex III Dec 2, 2027; Annex I Aug 2, 2028 (Digital Omnibus)". :328 becomes "AWS (SageMaker AI, Bedrock), Azure (Microsoft Foundry, Azure Machine Learning), GCP (Gemini Enterprise Agent Platform, TPUs)".
11. ExecutiveBook5.tsx:608, :508; ExecutiveBook3.tsx:414, :321; ExecutiveBook2.tsx:665; GenAIImplementation.tsx:82 | **Low.** Dated wording and stale names. | Book5 :608 becomes "Current State (Dec 2026)", and :508 becomes "Multimodal: Claude 5.5, GPT-6.x, Gemini 4". Book3 :414 becomes "Gartner (2021 prediction, for 2025): ..." or delete it. Book3 :321 becomes "Azure Foundry for OpenAI models, Gemini Enterprise Agent Platform for Gemini". Book2 :665 becomes "now". GenAIImplementation :82 becomes "Supports Claude, Amazon Ergo and Nova 2, Mistral, Meta and other Bedrock models (Converse is the preferred API)".
12. client/src/pages/GenAIChatbots.tsx:37-66, :99 | **Medium.** The voice stack is a 2024 snapshot, with no realtime speech-to-speech row. Every lab now ships one (industry §2). | Caption both tables "2024 snapshot, verify prices". Add rows `{ provider: "OpenAI", model: "GPT-Realtime-2.1", realtime: "Yes", bestFor: "Speech-to-speech agents" }`, `{ provider: "Google", model: "Gemini 4 Live" }` and `{ provider: "AWS", model: "Nova 2 Sonic" }`. :99 becomes "Choose speech-to-speech (GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic) for low-latency voice agents; use an STT + LLM + TTS pipeline when you need per-step control or logging".

**Totals:** 3 High (findings 1 and 3, plus the AgentBuilder and AgentPlayground breakage that finding 1 causes), 6 Medium, 4 Low. The most damaging items are routes.ts:29 and :60-62 and GenAIPlayground.tsx:106: all three interactive sandboxes call models that do not exist on Bedrock by default.
