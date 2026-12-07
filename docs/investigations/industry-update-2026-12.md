# AI Industry Update: December 2026

**As of:** 2026-12-06
**Audience:** VP of AI, curriculum owners, and the automated stale-content check
**Method:** Web research on 2026-12-06. Primary sources (vendor docs, model pages, official blogs, regulators) are preferred. Every claim carries an inline source with its publication date, or "accessed 2026-12-06" for living documentation pages that carry no date.

**Conventions used in this file**

- **Two sources:** capability or benchmark claims cite two independent sources. Where only one could be found, the claim is tagged **(single source)**.
- **Vendor-reported:** a benchmark number published only by the model's own vendor is tagged **(vendor-reported)**. Treat it as a claim, not a measurement.
- **UNVERIFIED:** could not be confirmed on 2026-12-06. Do not teach it as fact.
- Prices are list prices per million tokens (MTok), input / output, standard tier, USD.

---

## 0. Executive summary (read this first)

- The frontier is a four-way race: **Anthropic (Claude Fable 5.2 / Opus 5.5)**, **OpenAI (GPT-6.2 Astra / Sol)**, **Google (Gemini 4 Carbon / Neon / Hydrogen)** and, since October, **Meta (Muse Wonder)**. All four flagships ship 1M-token context windows.
- Frontier list prices **converged around $4-8 input / $20-40 output** for the top tier, and around **$2 / $10** for the "workhorse" tier. Small models from Anthropic and OpenAI are both **$0.10 / $0.50**.
- **Reasoning is no longer a separate model class.** Thinking is built into every flagship and steered by an "effort" setting. Several Claude models no longer allow thinking to be turned off.
- **Open weights are near the frontier and mostly Chinese, but US labs are back:** Kimi K3.1 Pro (Moonshot) leads open models; Meta (Muse Spark Open), Mistral (Large 4) and Amazon (Ergo, released 2026-12-01) all shipped trillion-scale or near-trillion open-weight MoE models this fall.
- **MCP won the tool-integration layer** and is governed by the Linux Foundation's Agentic AI Foundation (AAIF). A2A reached 1.0 and moved into the same foundation.
- **EU AI Act:** GPAI enforcement and Article 50 transparency started 2026-08-02. The Digital Omnibus moved high-risk (Annex III) obligations to **2027-12-02** and product-embedded (Annex I) to **2028-08-02**.
- **US:** no federal preemption statute. Executive Order 14365 drives litigation against state laws. Colorado replaced its AI Act (new law effective 2027-01-01).

---

## 1. Frontier and notable LLMs (as of 2026-12-06)

### 1.1 Anthropic (Claude 5 family)

Current lineup per Anthropic's models overview [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview). Release dates corroborated by the deprecations table ("retirement not sooner than" = one year after release) [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/model-deprecations) and by [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Claude_(language_model)).

| Model | API ID | Released | Context / max output | Thinking (default effort) | Price in / out |
|---|---|---|---|---|---|
| **Claude Fable 5.2** | `claude-fable-5-2` | 2026-11-09 | 1M / 128K | Adaptive, always on (`high`) | $8 / $40 |
| **Claude Opus 5.5** | `claude-opus-5-5` | 2026-09-22 | 1M / 128K | Adaptive, always on (`medium`) | $4 / $20 |
| **Claude Sonnet 5.5** | `claude-sonnet-5-5` | 2026-09-28 | 1M / 128K | Adaptive (`high`) | $2 / $10 |
| **Claude Haiku 5.5** | `claude-haiku-5-5` | 2026-10-07 | 1M / 128K | Adaptive (`medium`) | from $0.10 / $0.50 |
| Claude Mythos 5.2 (limited access) | `claude-mythos-5-2` | 2026-11-09 | 1M / 128K | Adaptive | $8 / $40 |

- **Modalities:** all current models take text and image input and produce text output [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview).
- **Positioning:** Anthropic recommends Opus 5.5 as the default for most workloads and Fable 5.2 for demanding reasoning and long-horizon agentic work [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview).
- **Fable vs Mythos:** both 5.2 models were announced together; Fable carries stronger cybersecurity and biology safeguards and is generally available, while Mythos is limited to vetted organizations (for example, the Cyber Verification Program) [Anthropic, 2026-11-09](https://www.anthropic.com/claude-fable-and-mythos-5-2); [CNBC, 2026-11-09](https://www.cnbc.com/2026/11/09/anthropic-claude-fable-5-2-mythos-5-2.html).
- **Opus 5.5:** priced 20% below Opus 5 ($5 / $25), effort levels Low, Medium, High, Xhigh, Max; thinking can no longer be turned off; fast mode at $8 / $40 [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5); [TechCrunch, 2026-09-22](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/).
- **Haiku 5.5:** Anthropic says about 75% cheaper to run than Haiku 4.5 on average **(vendor-reported)** [9to5Mac, 2026-10-07](https://9to5mac.com/2026/10/07/anthropic-upgrades-claude-with-new-haiku-5-5-model-details-here/).
- **Where available:** Claude API, Amazon Bedrock, Claude Platform on AWS, Google Cloud (Google-managed and Anthropic-managed), Microsoft Foundry [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview). Databricks: **UNVERIFIED** for the 5.5 generation (not checked).
- **API changes a course must reflect:**
  - Extended thinking (`thinking.type: "enabled"` + `budget_tokens`) is not accepted on models after the 4.6 generation; adaptive thinking plus `effort` replaces it [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview).
  - `temperature`, `top_p`, `top_k` were removed in API version `2026-10-21` (400 error) [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/model-deprecations).
  - Dateless model IDs (from the 4.6 generation on) are pinned snapshots, not moving aliases [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview).

**2026 Claude release cadence:** Opus 4.6 (Feb 5), Sonnet 4.6 (Feb 17), Mythos Preview (Apr 7, limited), Opus 4.7 (Apr 16), Opus 4.8 (May 28), Fable 5 + Mythos 5 (Jun 9), Sonnet 5 (Jun 30), Opus 5 (Jul 24), Fable 5.1 + Mythos 5.1 (Sep 1), Opus 5.5 (Sep 22), Sonnet 5.5 (Sep 28), Haiku 5.5 (Oct 7), Fable 5.2 + Mythos 5.2 (Nov 9) [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Claude_(language_model)); corroborated by retirement-date table [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/model-deprecations).

### 1.2 OpenAI (GPT-6 family)

Flagship table from OpenAI's model docs [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models). Release dates from OpenAI's launch posts and a tracker [OpenAI, 2026-11-17](https://openai.com/index/introducing-gpt-6-2-astra-sol/); [nocode.mba tracker, accessed 2026-12-06](https://www.nocode.mba/ai-release-tracker/providers/openai).

| Model | API ID | Released | Context / max output | Reasoning effort | Price in / out |
|---|---|---|---|---|---|
| **GPT-6.2 Astra** (frontier) | `gpt-6.2-astra` | 2026-11-17 | 1.05M / 128K | low to max | $8 / $40 |
| **GPT-6.2 Sol** (everyday) | `gpt-6.2-sol` | 2026-11-17 | 1.05M / 128K | low to max | $2 / $10 |
| GPT-6.1 Terra (fast, visual reasoning, computer use) | `gpt-6.1-terra` | 2026-10-26 | 1.05M / 128K | none to max | $1 / $5 |
| GPT-6 Luna (high volume) | `gpt-6-luna` | 2026-09-22 | 1.05M / 128K | none to max | $0.10 / $0.50 |

- **Modalities:** all latest models take text and image input and produce text output [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models). Voice: GPT-Live-1.1, GPT-Realtime-2.1 (and mini), GPT-Realtime-Translate. Image: GPT-Image-2.6 [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models).
- **Specialized/restricted:** GPT-6 Cyber (2026-11-05) and GPT-Rosalind (life sciences, approved organizations only) [OpenAI, accessed 2026-12-06](https://openai.com/index/introducing-gpt-6-cyber/); [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models).
- **2026 lineage:** GPT-5.3-Codex (Feb), GPT-5.4 (Mar 5), GPT-5.5 (Apr 23), GPT-5.6 Sol/Terra/Luna (Jun 26, limited preview), GPT-6 Astra (Sep 3), GPT-6 Sol and Luna (Sep 22), GPT-6.1 Sol (Sep 29), GPT-6.1 Terra (Oct 26), GPT-6.2 Astra and Sol (Nov 17) [nocode.mba tracker, accessed 2026-12-06](https://www.nocode.mba/ai-release-tracker/providers/openai); GPT-6 Astra date corroborated by [OpenAI, accessed 2026-12-06](https://openai.com/index/gpt-6-astra/).
- **Where available:** OpenAI API and ChatGPT (GPT-6.2 in ChatGPT Work and Codex for Plus, Pro, Enterprise, Edu) [OpenAI Developer Community, 2026-11-17](https://community.openai.com/t/gpt-6-2-astra-and-sol-are-now-available/1417531). On **Amazon Bedrock**, GPT-6 Cyber, GPT-6 Sol and GPT-6 Luna are offered to eligible customers through OpenAI's "Daybreak" programs (announced at re:Invent, 2026-12-01) [GeekWire, 2026-12-01](https://www.geekwire.com/2026/sam-altman-makes-aws-cameo-as-amazon-and-openai-expand-cybersecurity-partnership/); [FourWeekMBA, 2026-12](https://fourweekmba.com/ai-aws-openai-add-gpt-6-cyber-to-bedrock-with-25m-in-credits/). **Azure / Microsoft Foundry availability of GPT-6.2: UNVERIFIED** (not confirmed in this pass).
- **Open weights:** gpt-oss-120b and gpt-oss-20b (Apache 2.0, August 2025) remain OpenAI's only open-weight models; no successor found [OpenAI Help Center, accessed 2026-12-06](https://help.openai.com/en/articles/11870455) **(successor status: single source, UNVERIFIED after June 2026)**.

### 1.3 Google DeepMind (Gemini 4 family)

From Google's model and pricing docs [Google AI Studio docs, accessed 2026-12-06](https://aistudio.google.com/docs/models); [Google AI Studio pricing, accessed 2026-12-06](https://aistudio.google.com/docs/pricing).

| Model | Code | Released | Context / max output | Modalities in | Price in / out |
|---|---|---|---|---|---|
| **Gemini 4 Carbon** (hardest reasoning) | `gemini-4-carbon` | 2026-11-10 | 1M / 64K | text, image, audio, video, documents | $4 / $20 |
| **Gemini 4 Neon** (balanced) | `gemini-4-neon` | 2026-11-18 | 1M / 64K | same | $3 / $15 |
| **Gemini 4 Hydrogen** (fast, everyday coding/agentic) | `gemini-4-hydrogen` | 2026-11-12 | 1M / 64K | same | $1.50 / $7.50 |
| Gemini 3.8 Flash | `gemini-3.8-flash` | 2026-09-02 (GA) | not stated | not stated | $0.75 / $3.75 (rises to $1.50 / $7.50 on 2027-01-01) |
| Gemini 4 Live (real-time voice/video) | `gemini-4-live` | not stated | 128K / 64K | audio, video, image, text | not captured |

- Dates: Carbon [Google blog, 2026-11-10](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/); Neon [Google blog, 2026-11-18](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/); Hydrogen 2026-11-12 **(single source: secondary coverage)** [kju.ai, 2026-11](https://kju.ai/story/google-s-recap-revisits-gemini-4-neon-and-hydrogen); 3.8 Flash GA [mean.ceo roundup, 2026-12](https://blog.mean.ceo/google-gemini-latest-model-news-december-2026/).
- Carbon launched at an introductory $2 / $10 [Google blog, 2026-11-10](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/); the pricing page now lists $4 / $20 [Google AI Studio pricing, accessed 2026-12-06](https://aistudio.google.com/docs/pricing). Teach the pricing page figure.
- **Gemini 4 Argon** (launched about 2026-09-30 to 2026-10-13; sources conflict) is **deprecated**; after 2026-12-15 requests route to Carbon [Google AI Studio docs, accessed 2026-12-06](https://aistudio.google.com/docs/models).
- **Thinking:** Hydrogen supports four configurable thinking levels **(single source)** [kju.ai, 2026-11](https://kju.ai/story/google-s-recap-revisits-gemini-4-neon-and-hydrogen). Thinking controls for Carbon/Neon: not stated in the docs page fetched.
- **Where available:** Gemini API (AI Studio), Gemini Enterprise Agent Platform (the April 2026 rebrand and expansion of Vertex AI), Gemini app, Antigravity [Google blog, 2026-11-18](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/); [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Gemini_Enterprise_Agent_Platform).
- **Open weights:** Gemma 4 (2026-04-02; E2B, E4B, 26B MoE, 31B dense; Apache 2.0) [Hugging Face, 2026-04](https://huggingface.co/blog/gemma4); [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Gemma_(language_model)).
- **Other Google models:** Nano Banana 2.1 (image), Gemini Omni Flash (video generation/editing up to 15 s), Genie 4 (interactive world model), Gemini Embedding 2, Deep Research agents [Google AI Studio docs, accessed 2026-12-06](https://aistudio.google.com/docs/models).

### 1.4 Meta (Muse family; Llama is legacy)

- **Llama 4** (Scout, Maverick; April 2025) is the last Llama generation; Behemoth was never released; no Llama 5 confirmed [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Llama_(language_model)); [teamvoy, 2026-11](https://teamvoy.com/blog/llama-5-released/).
- Meta Superintelligence Labs ships under the **Muse** brand:

| Model | Released | Weights | Notes |
|---|---|---|---|
| **Muse Wonder** | 2026-10-12 | Closed | Meta Model API and Muse Code; $4 / $20 [Meta newsroom, 2026-10-12](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/); [TechCrunch, 2026-10-12](https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder/) |
| Muse Wonder Full | 2026-10-12 | Closed | Muse Code subscribers only [Meta newsroom, 2026-10-12](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/) |
| **Muse Spark Open** | 2026-10-15 | Open (Muse Model License) | 816B MoE, 42B active, 1M context, multimodal [PyTorch blog, 2026-10-15](https://pytorch.org/blog/muse-spark-open/); [Unite.AI, 2026-10](https://www.unite.ai/metas-816b-parameter-muse-spark-open-weights-are-now-public/) |
| Muse Glimmer | 2026-08-10 | Open (Apache 2.0) | 30B, agent tasks **(single source)** [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Meta_Superintelligence_Labs) |
| Muse Spark / Spark 1.1 | 2026-04-08 / 2026-07-09 | Closed | First MSL models **(single source)** [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Meta_Superintelligence_Labs) |

- Muse Spark Open is also on SageMaker AI, Google Cloud Model Garden and Microsoft Foundry [DEV Community, 2026-10](https://dev.to/clydaralab/muse-spark-open-what-metas-open-weight-license-actually-lets-you-do-5dib) **(single source)**.

### 1.5 xAI (Grok)

From xAI's model docs [xAI docs, accessed 2026-12-06](https://docs.grok.com/docs/models).

| Model | Released | Context | Price in / out (<200K prompt) |
|---|---|---|---|
| **grok-4.7** | 2026-09-21 | 500K | $2 / $6 |
| grok-4.6 | 2026-08-12 | 500K | $2 / $6 |
| grok-4.3 / grok-4.20 (reasoning, non-reasoning, multi-agent) | Apr / Mar 2026 | 1M | $1.25 / $2.50 |

- Release dates: [ai-toolbox, 2026](https://www.ai-toolbox.co/grok-models/grok-models-explained-2026); [sqmagazine, 2026-09](https://sqmagazine.co.uk/xai-launches-grok-4-7-coding-model/). Grok 5 not released.
- Requests at 200K+ tokens are billed at double rates; grok-4.7 returns encrypted reasoning on the Responses API [xAI docs, accessed 2026-12-06](https://docs.grok.com/docs/models).
- Retired from API on 2026-05-15: grok-3, grok-4-0709, Grok 4 Fast, Grok 4.1 Fast, grok-code-fast-1 **(single source)** [ai-toolbox, 2026](https://www.ai-toolbox.co/grok-models/grok-models-explained-2026).
- Also: grok-imagine image/video models and grok-voice-3.0 speech-to-speech [xAI docs, accessed 2026-12-06](https://docs.grok.com/docs/models).

### 1.6 Mistral AI

- **Mistral Large 4** ("v26.10"): public preview 2026-10-06, open weights released later in October; about 1.05T total parameters, about 52B active (one source says 49B), natively multimodal MoE; trained in Mistral's own European datacenters [Mistral, 2026-10-06](https://mistral.ai/news/mistral-large-4/); [Mistral, 2026-10](https://mistral.ai/news/mistral-large-4-oss/); [Euronews, 2026-10-29](https://www.euronews.com/2026/10/29/mistral-releases-latest-ai-model-for-download-giving-companies-more-control-over-their-cyb).
- **Mistral Small 4** ("v26.03", 2026-03-16): unifies reasoning (Magistral), multimodal (Pixtral) and agentic coding (Devstral) in one Apache 2.0 model **(single source)** [aizolo, 2026](https://aizolo.com/blog/mistral-ai-latest-models-2026/).
- **Mistral Medium 3.5** deprecated 2026-10-31, retirement 2027-04-30 [Mistral docs, accessed 2026-12-06](https://docs.mistral.ai/getting-started/models/models_overview/).
- Mistral's platform also hosts third-party open models (GLM 5.3, DeepSeek V4.1 Flash) [Mistral docs, accessed 2026-12-06](https://docs.mistral.ai/getting-started/models/models_overview/).

### 1.7 Amazon (Nova wind-down; Ergo)

- **Amazon Ergo** (2026-12-01, re:Invent): Amazon's first open-weight model; about 1.1T-parameter MoE, about 55B active; aimed at software engineering and agentic work; runs on Bedrock or downloadable from Hugging Face under the Amazon Ergo Open-Weights License [Amazon, 2026-12-01](https://www.aboutamazon.com/amazon-ergo); [AWS product page, accessed 2026-12-06](https://aws.amazon.com/products/ergo/); [MarkTechPost, 2026-12-01](https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/). Bedrock price reported at $1 / $3 **(single source)** [Neowin, 2026-12](https://www.neowin.net/news/amazon-releases-ergo-its-first-open-weight-ai-model-with-over-1t-parameters/).
- **Nova wind-down:** Amazon is retiring Nova Premier, Nova Omni, Nova Reel and Nova Canvas; Nova Premier end of life on Bedrock 2026-09-14, Canvas and Reel 2026-09-30; work shifted to a Frontier Model Research team [The Next Web, 2026-07](https://thenextweb.com/news/amazon-winds-down-nova-ai-models-frontier-model-research); [eWeek, 2026-07](https://www.eweek.com/news/amazon-nova-ai-overhaul/).
- **Surviving Nova products:** Nova 2 Lite, Nova 2 Sonic (speech) and Nova Forge (custom model training) [Yahoo Finance, 2026-07](https://finance.yahoo.com/technology/ai/articles/amazon-overhauls-ai-strategy-flagship-174413868.html). Nova 2.5 Sonic (2026-10-05) **(single source)** [arsentev.ai, 2026](https://arsentev.ai/news/amazon-nova-models-shutdown-frontier).
- A new Amazon closed frontier model at re:Invent 2026: **UNVERIFIED** (not found in post-event coverage reviewed).

### 1.8 Microsoft (MAI models; Foundry as a multi-vendor host)

- At Ignite (2026-11-17) Microsoft AI announced seven MAI models: **MAI Code 2**, MAI Code 2 Flash, MAI Cyber 2 Flash, MAI Image 2.7, MAI Realtime 1, Dragon Copilot Transcribe, Decision 1.1 (router) [InfoWorld, 2026-11](https://www.infoworld.com/article/4250152/microsoft-launches-mai-code-2-models-to-challenge-openai-and-anthropic-in-ai-coding.html); [mlq.ai, 2026-11](https://mlq.ai/news/microsoft-launches-seven-mai-models-at-ignite-pitching-its-coding-model-at-5-of-claude-opuss-price/).
- MAI Code 2 is GA in GitHub Copilot; Foundry status conflicts across sources (**UNVERIFIED**). Microsoft claims MAI Code 2 reaches 98% of GPT-6.1 Sol at 40% of price **(vendor-reported)** [The Next Web, 2026-11](https://thenextweb.com/news/mai-code-2-licensed-weights-ignite).
- A general-purpose MAI frontier model (MAI-2) has not been released; MAI-Base-2 (2.8T total / 80B active) was in post-training **(single source)** [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Microsoft_AI).
- Microsoft Foundry hosts Claude, OpenAI, Meta Muse Spark Open and others [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview).
- Phi small-model line 2026 status: **UNVERIFIED** (not found in this pass).

### 1.9 DeepSeek

- **V4 family** (open weights, MIT): V4-Pro (1.6T / 49B active) and V4-Flash (284B / 13B active) previewed 2026-04-24 with 1M context; V4-Pro GA 2026-08-13; **V4.1-Flash** 2026-09-10, updated as V4.1-Flash-1017 on 2026-10-17 [yottalabs, 2026](https://www.yottalabs.ai/post/deepseek-v4-release-date-specs-how-to-access-2026); [deepseekai.guide, 2026](https://deepseekai.guide/news/deepseek-v4-release-date/).
- V4.1 Flash 1017 is open weight with 1M context and image input [Mistral docs (third-party listing), accessed 2026-12-06](https://docs.mistral.ai/getting-started/models/models_overview/); it scores 32 on the Artificial Analysis Intelligence Index v5 [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5).
- V4.1 Pro: **UNVERIFIED** (named, not confirmed released).

### 1.10 Alibaba Qwen

From Alibaba Cloud Model Studio release notes [Alibaba Cloud, accessed 2026-12-06](https://www.alibabacloud.com/help/en/model-studio/newly-released-models):

| Model | Released | Weights | Notes |
|---|---|---|---|
| **Qwen4-Max** | 2026-11-16 | Closed | Deep reasoning, tools, structured outputs |
| **Qwen4-35B-A3B** | 2026-12-04 | Open (Apache 2.0 per secondary source) | 35B MoE, about 3B active, 1M context, multimodal |
| Qwen3.8-Max | 2026-08-02 | Closed | 2.4T MoE, 1M context |
| Qwen3.8-2.4T-A95B | 2026-08-12 | Open | Open version of 3.8 flagship |

- Qwen4-35B-A3B license and modality corroborated by [techresearchonline, 2026-12](https://techresearchonline.com/news/qwen4-open-weight-model/).

### 1.11 Others that matter

| Vendor | Current notable model | Notes |
|---|---|---|
| **Moonshot (Kimi)** | Kimi K3.1 Pro (API 2026-10-23; weights about 2026-11-04) | 2.8T MoE, 104B active, 1M context; custom MIT-style license with large-operator conditions [neuralbrew, 2026-11](https://neuralbrew.ai/en/articles/2026/11/moonshot-releases-kimi-k31-pro-weights-hugging-face/); [ai-tldr, 2026-11](https://ai-tldr.dev/releases/moonshot-kimi-k3-1-pro-open-weights/). Top open-weights model on AA Index v5 at 46 [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| **Z.ai (Zhipu)** | GLM-5.4 (2026-11-23) | Loop Transformer architecture; weights status unclear (**UNVERIFIED**) [letsdatascience, 2026-11](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7). GLM-5.3 is open weight, 1M context [Mistral docs, accessed 2026-12-06](https://docs.mistral.ai/getting-started/models/models_overview/) |
| **Tencent** | Hy4 | Mentioned as a leading open model; details **UNVERIFIED** [officechai, 2026-10](https://officechai.com/ai/artificial-analysis-launches-intelligence-index-v5-with-majority-private-datasets-openai-models-gain-muse-wonder-kimi-drop/) |
| Cohere, NVIDIA Nemotron, Apple Foundation Models | not researched in this pass | **UNVERIFIED** |

### 1.12 Price-tier convergence (list prices, December 2026)

| Tier | Anthropic | OpenAI | Google | Meta |
|---|---|---|---|---|
| Frontier / hardest | Fable 5.2 $8 / $40 | GPT-6.2 Astra $8 / $40 | Gemini 4 Carbon $4 / $20 | Muse Wonder $4 / $20 |
| Default flagship | Opus 5.5 $4 / $20 | n/a | Gemini 4 Neon $3 / $15 | n/a |
| Workhorse | Sonnet 5.5 $2 / $10 | GPT-6.2 Sol $2 / $10 | Gemini 4 Hydrogen $1.50 / $7.50 | n/a |
| Small / high volume | Haiku 5.5 from $0.10 / $0.50 | GPT-6 Luna $0.10 / $0.50 | Gemini 3.5 Flash-Lite $0.30 / $2.50 | n/a |

Sources: the per-vendor docs cited above.

---

## 2. Capability trends in 2026

| Trend | What changed in 2026 | Evidence |
|---|---|---|
| **Reasoning built in** | Thinking is a default property of flagships, steered by `effort` (Anthropic: low to max; OpenAI: none/low to max). Claude Fable 5.2 and Opus 5.5 do not allow thinking off. Manual thinking budgets are deprecated. | [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview); [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models) |
| **1M context is table stakes** | Every Anthropic, OpenAI and Gemini 4 flagship lists 1M (OpenAI 1.05M). Open models (DeepSeek V4, Kimi K3.1 Pro, Muse Spark Open, Qwen4) also ship 1M. | Vendor docs above |
| **Long outputs** | 128K synchronous output is standard at Anthropic and OpenAI; Anthropic offers 300K on Batches (beta). | [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview); [OpenAI docs, accessed 2026-12-06](https://developers.openai.com/api/docs/models) |
| **Computer use / browser agents** | OSWorld human baseline (about 72%) was passed early in 2026 (Claude Opus 4.6 at 72.7% in Feb). Opus 5.5 reports 81.8% on OSWorld 2.1 (partial) **(vendor-reported)**. Claude in Chrome GA in August 2026. | [aiwiki, 2026](https://aiwiki.ai/wiki/computer-use_agent); [OpenHermit, 2026](https://www.openhermit.com/blog/claude-vs-operator-browser-agents-2026); [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5); [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Claude_(language_model)) |
| **Coding agents** | Coding is the lead commercial use case: Claude Code, Codex, GitHub Copilot (now with MAI Code 2), Google Antigravity, Muse Code. Vendor launches now headline agentic coding benchmarks (Terminal-Bench, FrontierCode, CursorBench) rather than SWE-bench Verified. | [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5); [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| **Multimodal: voice** | Dedicated real-time voice models from every major lab: GPT-Live / GPT-Realtime-2.1, Gemini 4 Live, grok-voice-3.0, MAI Realtime 1, Nova 2 Sonic. | [OpenAI docs](https://developers.openai.com/api/docs/models); [Google docs](https://aistudio.google.com/docs/models); [xAI docs](https://docs.grok.com/docs/models), all accessed 2026-12-06 |
| **Multimodal: video and image** | OpenAI shut down Sora (app 2026-04-26, API 2026-09-24) with no replacement. Google's Gemini Omni Flash covers video generation/editing. Chinese models (Seedance, Kling, Wan) lead blind-vote video arenas **(single source for arena standings)**. | [OpenAI deprecations, accessed 2026-12-06](https://developers.openai.com/api/docs/deprecations); [capitalandcompute, 2026](https://capitalandcompute.net/blog/state-of-ai-video-models-2026/); [Google docs, accessed 2026-12-06](https://aistudio.google.com/docs/models) |
| **Small / on-device** | Gemma 4 E2B/E4B run in about 5 GB RAM at 4-bit; small API tier priced at $0.10 / $0.50 (Haiku 5.5, GPT-6 Luna); Qwen4-35B-A3B activates about 3B parameters. | [Hugging Face, 2026-04](https://huggingface.co/blog/gemma4); vendor docs above |
| **Open-weight state of the art** | Kimi K3.1 Pro leads open models (AA Index 46 vs 58 for the top closed model in October). US labs re-entered open weights: Muse Spark Open, Mistral Large 4 (EU), Amazon Ergo. Trillion-parameter MoE with 40-105B active is the open-weight norm. | [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5); [officechai, 2026-10](https://officechai.com/ai/artificial-analysis-launches-intelligence-index-v5-with-majority-private-datasets-openai-models-gain-muse-wonder-kimi-drop/) |
| **US vs China gap** | Stanford: the top US model led the best Chinese model by 2.7% as of March 2026. | [Stanford HAI, 2026-04-13](https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report) **(single source)** |
| **Cost curves** | Price for a fixed capability level falls about 13x per year since 2023, but the rate is slowing (from about 75x/yr early to about 4.7x/yr two years later). Flagship list prices also fell: Opus 5.5 is 20% cheaper than Opus 5; Fable 5.2 is 20% cheaper than Fable 5.1. | [Epoch AI, 2026-09](https://epoch.ai/publications/the-plunging-price-of-thought); [The Decoder, 2026](https://the-decoder.com/ai-performance-costs-are-falling-faster-than-those-of-any-previous-technology/); [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/models/overview) |
| **Tiered access for dual-use capability** | Labs now ship restricted variants for cyber/bio: Claude Mythos (verification program), GPT-6 Cyber and GPT-Rosalind (approved orgs). | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview); [OpenAI docs](https://developers.openai.com/api/docs/models), accessed 2026-12-06 |

**Leaderboard snapshot (Artificial Analysis Intelligence Index v5, published 2026-10-27):** Claude Opus 5.5 58, GPT-6 Astra 57, GPT-6.1 Sol 55, Gemini 4 Argon 50 [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5). Google later reported Gemini 4 Carbon at 59 on the same index **(vendor-reported)** [Google blog, 2026-11-10](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/). This predates Fable 5.2, GPT-6.2 and Gemini 4 Neon; current ranking is **UNVERIFIED**.

---

## 3. Generative AI engineering

### 3.1 Retrieval-augmented generation (RAG)

| Practice | 2026 state | Sources |
|---|---|---|
| **Hybrid search + reranking** | Consensus production baseline: dense embeddings plus keyword (BM25) plus a reranker. A 2026 financial benchmark found BM25 beat a dense-only method and a two-stage hybrid + reranker performed best. | [VentureBeat, 2026](https://venturebeat.com/data/the-retrieval-rebuild-why-hybrid-retrieval-intent-tripled-as-enterprise-rag-programs-hit-the-scale-wall); [DEV Community, 2026](https://dev.to/linou518/the-state-of-rag-in-2026-graphrag-agentic-rag-and-production-ready-hybrid-search-2a13) |
| **Agentic RAG** | The model decides what to search, checks sufficiency, reformulates and iterates. Works best on top of strong base retrieval, not as a replacement. | [Towards Data Science, 2026](https://towardsdatascience.com/why-rag-complexity-should-be-earned/); [DEV Community, 2026](https://dev.to/agdex_ai/rag-in-2026-from-naive-retrieval-to-agentic-rag-a-complete-implementation-guide-48lh) |
| **Long context vs RAG** | 1M-token windows did not replace RAG in enterprises; survey share calling long context "dominant" fell to single digits in early 2026 **(single source)**. | [VentureBeat, 2026](https://venturebeat.com/data/the-retrieval-rebuild-why-hybrid-retrieval-intent-tripled-as-enterprise-rag-programs-hit-the-scale-wall) |
| **GraphRAG** | Used for multi-hop and entity-centric corpora; remains a specialized pattern, not a default. | [DEV Community, 2026](https://dev.to/linou518/the-state-of-rag-in-2026-graphrag-agentic-rag-and-production-ready-hybrid-search-2a13) **(single source)** |
| **Contextual retrieval** | Prepending chunk-specific context before embedding/BM25 indexing (Anthropic, 2024) remains a standard technique; cheap to run with prompt caching. | Anthropic's 2024 post; 2026 status **(single source, not re-verified)** |
| **Document parsing** | Parsing and structured extraction are now benchmarked separately (for example, LlamaIndex ExtractBench with Kaggle, Sept 2026). | [rywalker research, 2026](https://rywalker.com/research/llamaindex) **(single source)** |

### 3.2 Fine-tuning vs distillation vs prompt/context engineering

- **Default order of operations:** context engineering (prompts, retrieval, tools, memory) first; distillation to a smaller model for cost at scale; fine-tuning last for format, style or narrow domains. This is the practitioner consensus; no single authoritative 2026 source found **(UNVERIFIED as a cited consensus)**.
- **Why context engineering won more ground in 2026:** 1M context, cheaper cache reads and stronger instruction following make prompt-side fixes cheaper than retraining. Evidence: cache reads at 2.5-5% of base input price on top Claude models [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).
- **Distillation as a product:** Amazon Nova Forge (custom model training) survived the Nova wind-down [Yahoo Finance, 2026-07](https://finance.yahoo.com/technology/ai/articles/amazon-overhauls-ai-strategy-flagship-174413868.html). Open weights (Ergo, Muse Spark Open, Qwen4, Gemma 4) make self-hosted fine-tuning practical again.
- **Sampling knobs are disappearing:** Anthropic removed `temperature` / `top_p` / `top_k` in API version 2026-10-21; behavior is steered by prompting and `effort` [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/about-claude/model-deprecations).

### 3.3 Evaluation

- **LLM-as-judge must be validated against humans:** measure human-human agreement first; use chance-corrected metrics (Cohen's or Fleiss' kappa) rather than raw match; use an expert-labeled holdout; stratify by length, complexity and domain [MLflow, 2026](https://mlflow.org/articles/llm-judge-calibration/); [Microsoft Foundry blog, 2026-03](https://techcommunity.microsoft.com/t5/microsoft-foundry-blog/evaluating-ai-agents-techniques-to-reduce-variance-and-boost/ba-p/4498571).
- Raw agreement overstates judge quality; kappa drops substantially below match rates [arXiv 2606.19544, 2026-06](https://arxiv.org/html/2606.19544). A 0-5 grading scale gave the strongest human-LLM agreement [arXiv 2601.03444, 2026-01](https://arxiv.org/html/2601.03444v1). High test-retest reliability does not rule out position bias [MLflow, 2026](https://mlflow.org/articles/llm-judge-calibration/) **(single source)**.

**Benchmarks: saturated vs still informative**

| Status | Benchmarks | Sources |
|---|---|---|
| **Saturated / retired** | MMLU (excluded from scoring by mirrors), GPQA Diamond (low-to-mid 90s), ARC-AGI-1; SWE-bench Verified (OpenAI stopped reporting it in Feb 2026; frontier estimated 96-97%) | [arXiv 2608.13675, 2026-08](https://arxiv.org/pdf/2608.13675); [primo.ai, 2026](https://primo.ai/wiki/Benchmarks) |
| **Replaced** | Humanity's Last Exam replaced by **HLE-Diamond** in AA Index v5; GDPval-AA, SciCode, AA-LCR removed from the index | [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) **(single source)** |
| **Still informative (Dec 2026)** | Terminal-Bench (4.0), Terminal-Bench-Science, FrontierCode 2.0 (private, merge-worthiness), SWE-bench Pro, OSWorld 2.x, CritPt v2, AA-Omniscience, ARC-AGI-3 (scores disputed) | [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5); [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5) |

- Trend: leaderboards are moving to **private** test sets to resist contamination (AA Index v5 is majority private) [officechai, 2026-10](https://officechai.com/ai/artificial-analysis-launches-intelligence-index-v5-with-majority-private-datasets-openai-models-gain-muse-wonder-kimi-drop/); [Artificial Analysis, 2026-10-27](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5).
- ARC-AGI-3 top score: sources disagree (about 30% verified vs claims of 97-100%) **(UNVERIFIED)** [capitalandcompute, 2026](https://capitalandcompute.net/ai-benchmarks/).

### 3.4 Guardrails

- Model-side: restricted model variants for dual-use domains (Mythos, GPT-6 Cyber) and stronger default safeguards on general models (Opus 5.5 ships Fable-class cyber/bio safeguards) [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5); [OpenAI Developer Community, 2026-11-17](https://community.openai.com/t/gpt-6-2-astra-and-sol-are-now-available/1417531).
- Application-side: policy engines outside agent code (Amazon Bedrock AgentCore Policy in Cedar, GA March 2026) [AWS, 2026-03](https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/); AWS "Greenlight" agent rules announced at re:Invent 2026 **(single source, details UNVERIFIED)** [itwire, 2026-12](https://itwire.com/business-it-news/data/aws-re-invent-2026-matt-garmans-keynote-takes-on-trust-cost-and-security-to-get-ai-agents-out-of-the-pilot-phase).

### 3.5 Prompt caching

- Anthropic: 5-minute default TTL, optional 1-hour; writes 1.25x (5 min) or 2x (1 h) base input; reads 0.1x on most models, **0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable/Mythos 5.1 and 5.2**; minimum cacheable prompt 512 tokens on current models; automatic caching via a top-level `cache_control` (not on Bedrock `bedrock-runtime`) [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).
- OpenAI: GPT-6.2 Astra cached input reported at $0.40 **(single source)** [testingcatalog, 2026-11](https://www.testingcatalog.com/openai-launches-gpt-6-2-astra-and-sol-on-chatgpt-and-apis/). xAI lists cached input rates per model [xAI docs, accessed 2026-12-06](https://docs.grok.com/docs/models).
- Implication for course content: cache-read discounts now reach 95-97.5%, so prompt structure (stable prefix first) is a first-order cost lever.

### 3.6 Structured outputs

- Anthropic structured outputs is **GA** on the Claude API, Bedrock, Google Cloud and Microsoft Foundry: JSON outputs constrained to a schema (`output_config.format`, `json_schema`) and strict tool use (`strict: true`). Limits: no recursive schemas, `oneOf` or `not`; first use of a schema adds grammar-compile latency [Anthropic docs, accessed 2026-12-06](https://platform.claude.com/docs/en/build-with-claude/structured-outputs).
- Qwen4-Max lists structured outputs among its features [Alibaba Cloud, accessed 2026-12-06](https://www.alibabacloud.com/help/en/model-studio/newly-released-models). Constrained decoding is now a standard vendor feature, not a library trick.

---

## 4. Agentic AI

### 4.1 Protocols

| Protocol | Status (Dec 2026) | Sources |
|---|---|---|
| **MCP (Model Context Protocol)** | Current spec **2026-07-28** (released 2026-07-28; RC 2026-05-21). Stateless: removes the initialize handshake and session header, adds mandatory `server/discover`, per-request version in `_meta`. Formal feature-deprecation policy (12 months minimum). Extensions: MCP Apps (UI), Enterprise-Managed Authorization, file transfer work. | [MCP spec, accessed 2026-12-06](https://modelcontextprotocol.io/specification/versioning); [MCP blog, accessed 2026-12-06](https://blog.modelcontextprotocol.io/) |
| MCP governance | Donated by Anthropic to the **Agentic AI Foundation (AAIF)** under the Linux Foundation on 2025-12-09; open SEP process; expanded maintainer team (Apr 2026); predictable release cycle announced 2026-11-11. | [MCP blog, accessed 2026-12-06](https://blog.modelcontextprotocol.io/); [taskade, 2026](https://www.taskade.com/blog/mcp-protocol-history) |
| **A2A (Agent2Agent)** | v1.0 released March 2026 (signed Agent Cards, multi-tenancy, multiple transports); v1.0.1 May 2026; v1.1 in RC. Moved into AAIF in August 2026. 150+ supporting organizations (project-reported). | [Linux Foundation, 2026](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year); [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Agent2Agent) |
| Agent identity building blocks | OAuth 2.1 + PKCE, resource indicators (RFC 8707), token exchange (RFC 8693), IETF on-behalf-of draft for agents. No single agent-identity standard. | [idenhq, 2026](https://articles.idenhq.com/ai-agent-identity-management-2026) **(single source)** |
| Telemetry | OpenTelemetry GenAI semantic conventions (agent spans such as `invoke_agent`, `execute_tool`) are widely emitted but still **Development** status, not Stable. | [praesidia, 2026](https://praesidia.ai/blog/opentelemetry-genai-semantic-conventions-status); [DEV Community, 2026](https://dev.to/shubhampalriwala/opentelemetry-genai-semantic-conventions-what-they-cover-their-status-in-2026-and-which-tools-4nhk) |

### 4.2 Frameworks and SDKs

| Framework | Status (Dec 2026) | Sources |
|---|---|---|
| **Claude Agent SDK** (Python, TypeScript) | Claude Code's agent loop as a library: built-in tools, hooks, subagents, MCP, permissions, sessions, skills, plugins. | [Claude Code docs, accessed 2026-12-06](https://code.claude.com/docs/en/agent-sdk/overview) |
| **Claude Managed Agents** | Anthropic-hosted agent harness with cloud or self-hosted sandboxes; public beta 2026-04-08; self-hosted variant 2026-11-12 (private beta). | [Claude Code docs, accessed 2026-12-06](https://code.claude.com/docs/en/agent-sdk/overview); [techjacksolutions, 2026-11](https://techjacksolutions.com/ai-brief/anthropic-self-hosted-claude-managed-agents-launch/) (dates **single source**) |
| **OpenAI Agents SDK** | April 2026 update added native sandboxing and a model harness. Responses API is the recommended base. **Assistants API shut down 2026-08-26.** AgentKit Agent Builder sunset 2026-11-30 **(UNVERIFIED, secondary only)**. | [DevOps.com, 2026-04](https://devops.com/openai-upgrades-its-agents-sdk-with-sandboxing-and-a-new-model-harness/); [OpenAI deprecations, accessed 2026-12-06](https://developers.openai.com/api/docs/deprecations) |
| **Google ADK** | ADK 2.0 GA: Python 2026-05-19, Go 2026-06-30, TypeScript 2026-08-21 (graph-based Workflow Runtime); Java on 1.x. Runtime is **Agent Runtime** on the Gemini Enterprise Agent Platform (formerly Vertex AI Agent Engine). | [rubinlake, 2026](https://rubinlake.com/en/technology-radar/ai-and-data-engineering/google-adk); [futureagi, 2026](https://futureagi.com/blog/what-is-google-adk-2026/) |
| **AWS Strands Agents** | Active open-source SDK; Python v1.69.0 (2026-12-03), TypeScript v1.26.0 (2026-11-19). | [Strands changelog, 2026-12-03](https://strandsagents.com/changelog/sdk/python-v1.69.0/) |
| **Amazon Bedrock AgentCore** | GA October 2025. 2026: Policy GA (Mar, Cedar-based), Memory fine-grained access control (Aug 28). re:Invent 2026 added IAM for agents and Greenlight governance **(details single source)**. | [AWS, 2026-03](https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/); [AWS, 2026-08](https://aws.amazon.com/about-aws/whats-new/2026/08/agentcorememory-fine-grained-access-control/); [tbreak, 2026-12](https://tbreak.com/aws-reinvent-2026-keynote-announcements-matt-garman/) |
| **Microsoft Agent Framework** | 1.0 GA about 2026-04-03; successor to both Semantic Kernel (agents) and AutoGen. AutoGen repo archived 2026-11-20 **(single source)**; Semantic Kernel gets fixes only. | [praesidia, 2026](https://praesidia.ai/blog/microsoft-agent-framework-autogen-semantic-kernel-governance); [atlan, 2026](https://atlan.com/know/ai-agent/microsoft/semantic-kernel/) |
| **LangGraph / LangChain** | Still 1.x (no 2.0). LangGraph 1.2 (May 2026) added per-call approvals, built-in MCP, node timeouts; latest 1.2.24 (2026-11-20). `AgentExecutor` deprecated. | [openorchestrators, 2026-11](https://openorchestrators.org/news/langgraph-1-2-24-strict-resume-stream-reconnects/); [developersdigest, 2026](https://www.developersdigest.tech/blog/langchain-langgraph-whats-new-2026) |
| **CrewAI** | v1.15.x line; v1.15.38 (2026-11-08) made `gpt-6-luna` the default model. | [CrewAI changelog, 2026-11](https://docs.crewai.com/en/changelog.md) **(single source)** |
| **LlamaIndex** | Workflows 1.0; LlamaAgents (hosted document agents) in open preview; Extract v2.5 (2026-10-01). | [rywalker research, 2026](https://rywalker.com/research/llamaindex) **(single source)** |
| **Amazon Bedrock Managed Agents for OpenAI** | Public preview at re:Invent 2026. | [FourWeekMBA, 2026-12](https://fourweekmba.com/ai-aws-openai-add-gpt-6-cyber-to-bedrock-with-25m-in-credits/) **(single source)** |

### 4.3 Memory

- Managed memory is now a platform feature: AgentCore Memory with episodic memory and Cedar-governed, tenant-partitioned access [AWS, 2026-08](https://aws.amazon.com/about-aws/whats-new/2026/08/agentcorememory-fine-grained-access-control/); Anthropic "Dreaming" memory consolidation for Managed Agents (research preview, May 2026) **(single source)** [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Claude_(language_model)).
- File-based project memory (for example `.claude/` skills and memory files loaded by the Claude Agent SDK) is a common pattern for coding agents [Claude Code docs, accessed 2026-12-06](https://code.claude.com/docs/en/agent-sdk/overview).

### 4.4 Multi-agent patterns and human-in-the-loop

- Orchestrator plus specialized subagents is the dominant pattern (Claude Agent SDK subagents; ADK 2.0 graph workflows; LangGraph graphs; Microsoft Agent Framework workflows) [Claude Code docs](https://code.claude.com/docs/en/agent-sdk/overview); [rubinlake](https://rubinlake.com/en/technology-radar/ai-and-data-engineering/google-adk), accessed 2026-12-06.
- Vendors also ship multi-agent models directly (xAI `grok-4.20-multi-agent`) [xAI docs, accessed 2026-12-06](https://docs.grok.com/docs/models).
- Human-in-the-loop is a framework primitive: permission modes and hooks (Claude Agent SDK), per-call approvals and strict resume (LangGraph 1.2), confirmation workflows (ADK Java 1.0), A2A `input-required` / `auth-required` task states [Claude Code docs](https://code.claude.com/docs/en/agent-sdk/overview); [developersdigest](https://www.developersdigest.tech/blog/langchain-langgraph-whats-new-2026); [Google Developers Blog](https://developers.googleblog.com/announcing-adk-for-java-100-building-the-future-of-ai-agents-in-java/); [bex.co, 2026-07-11](https://bex.co/blog/2026/07/11/a2a-v1-linux-foundation-deploy-agent-handshake).

### 4.5 Agent observability and evaluation

- Traces follow OpenTelemetry GenAI conventions (Development status); Claude Code, Codex and GitHub Copilot emit them **(single source for the tool list)** [DEV Community, 2026](https://dev.to/shubhampalriwala/opentelemetry-genai-semantic-conventions-what-they-cover-their-status-in-2026-and-which-tools-4nhk).
- Managed agent evaluation: AgentCore Evaluations (preview Dec 2025) [AWS, 2025-12](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-agentcore-policy-evaluations-preview); agent benchmarks such as Agents' Last Exam, AutomationBench, OSWorld [OpenAI Developer Community, 2026-11-17](https://community.openai.com/t/gpt-6-2-astra-and-sol-are-now-available/1417531); [Anthropic, 2026-09-22](https://www.anthropic.com/claude-opus-5-5).
- Stanford reports agent success on real-world tasks rose from 20% (2025) to 77.3% **(single source)** [Stanford HAI, 2026-04-13](https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report).

### 4.6 Agent security

- **OWASP Top 10 for Agentic Applications (2026):** ASI01 Agent Goal Hijack (indirect prompt injection via email, documents, tickets) is ranked first; ASI02 tool misuse; ASI10 rogue agents [Cycode, 2026](https://cycode.com/blog/owasp-top-10-agentic-applications/); [FutureAGI, 2026](https://futureagi.com/blog/owasp-agentic-top-10-2026/).
- Prompt injection remains unsolved by model hardening alone; defense in depth (least privilege tools, policy outside the model, human approval for high-risk actions) is the standard recommendation [arXiv 2604.12986, 2026-04](https://arxiv.org/pdf/2604.12986); [FutureAGI, 2026](https://futureagi.com/blog/owasp-agentic-top-10-2026/).
- **Tool permissioning:** policy engines outside agent code (AgentCore Policy, Cedar) [AWS, 2026-03](https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/); permission modes per tool (Claude Agent SDK) [Claude Code docs, accessed 2026-12-06](https://code.claude.com/docs/en/agent-sdk/overview); MCP tool annotations are hints, not enforcement [MCP blog, 2026-03-16](https://blog.modelcontextprotocol.io/).

### 4.7 Agent identity

| Platform | Agent identity offering | Sources |
|---|---|---|
| Microsoft | Entra Agent ID (agent identities as directory objects; GA reported April-May 2026; governance features need Agent 365 license) | [iancloud, 2026](https://iancloud.ai/blog/microsoft-agent-365-entra-agent-id-administer-tier-governance-2026); [cy5, 2026](https://cy5.io/blog/entra-agent-id/) |
| AWS | AgentCore Identity (GA Oct 2025); "IAM for agents" announced re:Invent 2026 | [AWS, 2025-10](https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available); [tbreak, 2026-12](https://tbreak.com/aws-reinvent-2026-keynote-announcements-matt-garman/) **(IAM for agents: single source)** |
| Google | Agent Identity, Agent Registry, Agent Gateway on Gemini Enterprise Agent Platform (announced 2026-04-22) | [Wikipedia, accessed 2026-12-06](https://en.wikipedia.org/wiki/Gemini_Enterprise_Agent_Platform); [futureagi, 2026](https://futureagi.com/blog/what-is-google-adk-2026/) |

- Cross-cloud agent identity federation remains the main gap [idenhq, 2026](https://articles.idenhq.com/ai-agent-identity-management-2026) **(single source)**.

---

## 5. Governance and regulation

### 5.1 EU AI Act (Regulation (EU) 2024/1689, amended by the Digital Omnibus, Regulation (EU) 2026/1744)

| Date | What applies | Source |
|---|---|---|
| 2025-02-02 | Prohibited practices; AI literacy | [European Commission, accessed 2026-12-06](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) |
| 2025-08-02 | GPAI model obligations; governance | [European Commission, accessed 2026-12-06](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) |
| 2026-07-27 | Digital Omnibus entered into force | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai); [Orrick, 2026-07-29](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) |
| **2026-08-02** | Act generally applicable; **AI Office GPAI enforcement powers live** (fines up to 3% of global turnover); **Article 50 transparency** (chatbot disclosure, machine-readable marking, deepfake labels) | [European Commission AI Act FAQ, accessed 2026-12-06](https://ai-act-service-desk.ec.europa.eu/en/faq); [Help Net Security, 2026-08-04](https://www.helpnetsecurity.com/2026/08/04/eu-ai-act-enforcement-ai-models/) |
| **2026-12-02** | New prohibition (non-consensual intimate imagery / "nudifier" apps, CSAM); Article 50(2) marking deadline for systems on the market before 2026-08-02 | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai); [Orrick, 2026-07-29](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) |
| **2027-12-02** | High-risk obligations, Annex III (employment, credit, education, biometrics, critical infrastructure); moved from 2026-08-02 | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai); [Orrick, 2026-07-29](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) |
| 2028-08-02 | High-risk obligations, Annex I (AI in regulated products) | Same two sources |
| 2030-08-02 | High-risk AI used by public authorities | [Orrick, 2026-07-29](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) **(single source)** |

- Other Omnibus changes: SME-style relief for "small mid-caps" (under 750 employees); narrower "safety component" definition; AI Office exclusive supervision of AI systems built on a provider's own GPAI model and of AI in very large online platforms [Orrick, 2026-07-29](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes).
- Voluntary tools: GPAI Code of Practice; Code of Practice on marking and labeling AI-generated content [European Commission, accessed 2026-12-06](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

### 5.2 United States

| Item | Status (Dec 2026) | Sources |
|---|---|---|
| Federal preemption | No federal statute preempts state AI laws. EO 14365 created a DOJ AI Litigation Task Force and funding pressure; it cannot itself override state law. A preemption bill stalled since June 2026. | [White & Case](https://www.whitecase.com/insight-alert/state-ai-laws-under-federal-scrutiny-key-takeaways-executive-order-establishing); [CASRAI, 2026](https://casrai.org/news/federal-ai-moratorium-state-preemption-fight-2026) |
| **Colorado** | SB 26-189 (signed 2026-05-14) repealed and reenacted the Colorado AI Act; main provisions effective **2027-01-01**; drops mandatory risk-management programs and annual impact assessments for employers | [Finnegan, 2026](https://www.finnegan.com/en/insights/articles/colorado-replaces-landmark-ai-act-an-overview-of-the-new-sb-26-189-framework.html); [Epstein Becker Green, 2026](https://www.ebglaw.com/workforce-bulletin/inside-colorados-senate-bill-26-189-impacts-and-implications-for-employers) |
| **California** | SB 53 (Transparency in Frontier AI Act) in force since 2026-01-01 | [MeshLaw, 2026](https://meshlaw.ai/en/blog/us-state-ai-laws-2026-guide-en); [astraea, 2026](https://astraea.law/insights/ai-regulation-tracker-2026) |
| Texas | TRAIGA in effect 2026 | [MeshLaw, 2026](https://meshlaw.ai/en/blog/us-state-ai-laws-2026-guide-en) **(single source)** |
| **NIST AI RMF** | AI RMF 1.0 (Jan 2023) still current; revision announced under the AI Action Plan, no draft published as of 2026-10-30. GenAI Profile (NIST AI 600-1, July 2024) current. Cyber AI Profile (NIST IR 8596) preliminary draft Dec 2025. Critical-infrastructure profile concept note 2026-04-07. | [vorplabs, 2026](https://vorplabs.com/security-framework-changes/nist-ai-rmf); [normgrid, 2026](https://www.normgrid.com/nist-ai-rmf/timeline/) |
| **ISO/IEC 42001** | ISO/IEC 42001:2023 remains the AI management system standard; no 2026 revision found | **UNVERIFIED** (absence of evidence only) |

### 5.3 Healthcare-relevant

| Item | Status | Sources |
|---|---|---|
| HIPAA Security Rule overhaul (NPRM Jan 2025) | Still proposed; HHS target for final action moved to July 2027; proposal would bring AI tools into risk analysis | [pact-one, 2026-09](https://www.pact-one.com/2026/09/hipaa-security-rule-2026-status/); [cyberz, 2026-07-30](https://cyberz.pro/blog/2026/07/30/hipaa-security-rule-changes-2026/) (secondary only; confirm in Federal Register) |
| CMS-0057-F (Interoperability and Prior Authorization) | MA, Medicaid, CHIP and QHP payers must implement FHIR Prior Authorization, Provider Access, Payer-to-Payer APIs by **2027-01-01** | [CMS fact sheet, 2024-01-17](https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f); [Federal Register, 2024-02-08](https://www.govinfo.gov/content/pkg/FR-2024-02-08/html/2024-00895.htm) |
| CMS WISeR model | Voluntary CMMI model using technology-assisted (including AI) prior authorization in Original Medicare, 2026-01-01 to 2031-12-31, six states | [DLA Piper, 2026-01](https://www.dlapiper.com/en/insights/publications/2026/01/cms-wiser-model); [Georgetown CHIR, 2025](https://medicare.chir.georgetown.edu/new-cms-wiser-model-revives-concerns-of-prior-authorization-and-artificial-intelligence/) |
| AI in MA coverage decisions | Congressional pushback (H.R. 6361 "Ban AI Denials in Medicare Act", introduced 2025-12-02). A 2026 CMS rule specifically on AI in MA prior authorization: **UNVERIFIED** | [Georgetown CHIR, 2025](https://medicare.chir.georgetown.edu/new-cms-wiser-model-revives-concerns-of-prior-authorization-and-artificial-intelligence/) |
| Section 1557 (ACA) nondiscrimination | Final rule (2024) includes obligations for patient-care decision support tools, including AI | [spryhealth, 2026](https://www.spryhealth.ai/blog/hipaa-compliance-ai-security-requirements) **(single source)** |
| Colorado insurance AI rulemaking | SB 26-189 gave the insurance commissioner rulemaking authority | [Finnegan, 2026](https://www.finnegan.com/en/insights/articles/colorado-replaces-landmark-ai-act-an-overview-of-the-new-sb-26-189-framework.html) **(single source)** |

---

## 6. What changed in 2026 (say it cold)

1. **Claude 5 arrived and iterated three times.** Current: Fable 5.2 (Nov 9), Opus 5.5 (Sep 22), Sonnet 5.5 (Sep 28), Haiku 5.5 (Oct 7). Opus 5.5 is the recommended default; Fable for the hardest work.
2. **OpenAI moved to GPT-6 with named tiers:** Astra (frontier), Sol (everyday), Terra (fast), Luna (cheap). Current: GPT-6.2 Astra and Sol (Nov 17).
3. **Google moved to Gemini 4 with element names:** Carbon (hardest), Neon (balanced), Hydrogen (fast). Argon is deprecated and routes to Carbon after Dec 15.
4. **Meta shifted from Llama to Muse.** Muse Wonder (closed, frontier, Oct 12) and Muse Spark Open (816B open weights, Oct 15). No Llama 5.
5. **Amazon wound down most Nova models** and released **Ergo**, a 1.1T open-weight model (Dec 1).
6. **1M-token context and 128K output are standard** across frontier vendors.
7. **Reasoning is a dial, not a model.** "Effort" replaces separate reasoning models and manual thinking budgets; `temperature` is gone on current Claude APIs.
8. **Frontier list prices fell and converged:** about $4-8 / $20-40 frontier, $2 / $10 workhorse, $0.10 / $0.50 small. Cache reads as low as 2.5% of input price.
9. **Open weights reached trillion scale.** Kimi K3.1 Pro leads open models; Mistral Large 4, Muse Spark Open, DeepSeek V4, Qwen4 and Ergo follow.
10. **Restricted-access frontier variants became normal** for cyber and bio (Claude Mythos, GPT-6 Cyber, GPT-Rosalind).
11. **Computer use passed the OSWorld human baseline** early in the year; browser agents went GA (Claude in Chrome, Aug).
12. **MCP 2026-07-28 made the protocol stateless** and MCP is governed by the Linux Foundation's AAIF. **A2A hit 1.0** and joined AAIF.
13. **Agent framework consolidation:** Microsoft Agent Framework replaced AutoGen and Semantic Kernel agents; Google ADK 2.0 GA; OpenAI Assistants API shut down (Aug 26).
14. **Agents got identities and policy engines:** Entra Agent ID, AgentCore Identity and Policy, Google Agent Identity, AWS IAM for agents.
15. **Benchmarks turned over:** MMLU, GPQA and SWE-bench Verified are saturated; private and agentic suites (Terminal-Bench, FrontierCode, HLE-Diamond, OSWorld 2.x) replaced them.
16. **EU AI Act enforcement began Aug 2, 2026** (GPAI and transparency); high-risk deadlines moved to Dec 2027 / Aug 2028.
17. **US has no federal preemption;** Colorado rewrote its AI Act (effective Jan 1, 2027); California SB 53 in force.
18. **OpenAI shut down Sora** (API Sep 24) and DALL-E (May 12); video leadership shifted to Google and Chinese labs.
19. **Healthcare:** CMS-0057-F prior-authorization APIs due Jan 1, 2027; CMS WISeR tests AI-assisted prior auth in Original Medicare; HIPAA Security Rule update still not final.

---

## 7. Superseded names (stale-content check list)

**How to use:** a course that presents any "Superseded name" as current is stale. "Status" distinguishes **Retired** (API calls fail), **Deprecated** (retirement scheduled), **Superseded** (still served, no longer current). Match on word boundaries: for example, `GPT-5` must not match `GPT-5.5`, and `Gemini 3` must not match `Gemini 3.8 Flash`. Suggested regex patterns are in the machine-readable block at the end.

### 7.1 Anthropic

| Superseded name | Status (2026-12-06) | Replacement | Source |
|---|---|---|---|
| Claude 1, Claude Instant, Claude 2, Claude 2.1 | Retired | Claude Haiku 5.5 / Opus 5.5 | [Anthropic deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | Retired (3 Haiku 2026-04-20) | Opus 5.5 / Sonnet 5.5 / Haiku 5.5 | same |
| Claude 3.5 Sonnet | Retired 2025-10-28 | Claude Sonnet 5.5 | same |
| Claude 3.5 Haiku | Retired 2026-02-19 | Claude Haiku 5.5 | same |
| Claude 3.7 Sonnet | Retired 2026-02-19 | Claude Sonnet 5.5 | same |
| Claude Sonnet 4 | Retired 2026-06-15 | Claude Sonnet 5.5 | same |
| Claude Opus 4 | Retired 2026-06-15 | Claude Opus 5.5 | same |
| Claude Opus 4.1 | Retired 2026-08-05 | Claude Opus 5.5 | same |
| Claude Sonnet 4.5 | Retired 2026-11-30 (Anthropic platforms) | Claude Sonnet 5.5 | same |
| Claude Opus 4.5 | Deprecated; retires 2027-01-22 | Claude Opus 5.5 | same |
| Claude Haiku 4.5 | Superseded (still active) | Claude Haiku 5.5 | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Claude Opus 4.6, Opus 4.7, Opus 4.8 | Superseded (still active) | Claude Opus 5.5 | same |
| Claude Sonnet 4.6, Claude Sonnet 5 | Superseded (still active) | Claude Sonnet 5.5 | same |
| Claude Opus 5 | Superseded (still active) | Claude Opus 5.5 | same |
| Claude Fable 5, Claude Fable 5.1 | Superseded (still active) | Claude Fable 5.2 | same |
| Claude Mythos Preview | Deprecated 2026-06-09 | Claude Mythos 5.2 (limited access) | [Anthropic deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| Claude Mythos 5, Mythos 5.1 | Superseded (still active) | Claude Mythos 5.2 | same |
| "Extended thinking" with `budget_tokens` | Not accepted on post-4.6 models | Adaptive thinking + `effort` | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| `temperature` / `top_p` / `top_k` on Claude | Removed in API version 2026-10-21 | Prompting and `effort` | [Anthropic deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| "Claude Code SDK" | Renamed | Claude Agent SDK | [Claude Code docs](https://code.claude.com/docs/en/agent-sdk/overview) (migration guide referenced) |

### 7.2 OpenAI

| Superseded name | Status (2026-12-06) | Replacement | Source |
|---|---|---|---|
| GPT-3.5, GPT-4, GPT-4 Turbo | Superseded (legacy) | GPT-6.2 Sol | [OpenAI models](https://developers.openai.com/api/docs/models) |
| GPT-4o | Retired 2026-10-23 (`gpt-4o-2024-05-13`) | GPT-6.2 Sol | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| chatgpt-4o-latest | Retired 2026-02-17 | GPT-6.2 Sol | same |
| GPT-4o mini | Superseded (retirement date not captured) | GPT-6 Luna | same; **date UNVERIFIED** |
| GPT-4o Realtime Preview, GPT-4o mini Realtime Preview | Retired 2026-05-07 | GPT-Realtime-2.1 / GPT-Realtime-2.1 mini | same |
| GPT-4.5 | Superseded | GPT-6.2 Astra | [OpenAI models](https://developers.openai.com/api/docs/models) |
| GPT-4.1, GPT-4.1 mini, GPT-4.1 nano | GPT-4.1 nano retired 2026-10-23; others superseded | GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| o1, o1-mini, o1-pro | Superseded | GPT-6.2 Sol (effort) | [OpenAI models](https://developers.openai.com/api/docs/models) |
| o3-mini | Retired 2026-10-23 | GPT-6.2 Sol | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| o3, o3-pro | Deprecated; shut down 2026-12-11 | GPT-6.2 Sol (o3-pro: `reasoning.mode: pro`) | same |
| o4-mini | Retired 2026-10-23 | GPT-6.1 Terra | same |
| o3-deep-research, o4-mini-deep-research | Retired 2026-07-23 | GPT-6.2 Sol | same |
| GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro | Deprecated; shut down 2026-12-11 | GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna / GPT-6.2 Sol (pro mode) | same |
| GPT-5.1, GPT-5.2, GPT-5.3 (chat-latest aliases) | Retired 2026-07-23 / 2026-08-10 | GPT-6.2 Sol | same |
| GPT-5-Codex, GPT-5.1-Codex, GPT-5.1-Codex-Max, GPT-5.2-Codex, codex-mini-latest | Retired 2026 | GPT-6.2 Sol (in Codex) | same |
| GPT-5.4, GPT-5.5, GPT-5.6 (Sol/Terra/Luna) | Superseded | GPT-6.2 Astra / Sol, GPT-6.1 Terra, GPT-6 Luna | [nocode.mba tracker](https://www.nocode.mba/ai-release-tracker/providers/openai) |
| GPT-6 Astra, GPT-6 Sol, GPT-6.1 Sol | Superseded | GPT-6.2 Astra / GPT-6.2 Sol | [OpenAI, 2026-11-17](https://openai.com/index/introducing-gpt-6-2-astra-sol/) |
| DALL-E 2, DALL-E 3 | Retired 2026-05-12 | GPT-Image-2.6 | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| Sora, Sora 2, Sora 2 Pro (Videos API) | Retired 2026-09-24 | No OpenAI replacement | same |
| Assistants API | Retired 2026-08-26 | Responses API + Conversations API | same |
| Operator, ChatGPT Atlas | Folded into other products; Atlas shutdown reported 2026-08-09 | ChatGPT Work agent features | [nohacks, 2026](https://nohacks.co/blog/agentic-browser-landscape-2026) **(UNVERIFIED)** |
| AgentKit Agent Builder | Sunset reported 2026-11-30 | Agents SDK | [ecorpit, 2026](https://ecorpit.com/openai-agent-api-selection-responses-agents-sdk-agentkit-2026/) **(UNVERIFIED)** |

### 7.3 Google

| Superseded name | Status (2026-12-06) | Replacement | Source |
|---|---|---|---|
| Bard, PaLM 2, Gemini 1.0, Gemini 1.5 | Superseded / retired | Gemini 4 family | [Google docs](https://aistudio.google.com/docs/models) (not listed as current) |
| Gemini 2.0 Flash, Gemini 2.0 Flash-Lite | Shut down | Gemini 3.5 Flash-Lite / 3.8 Flash | same |
| Gemini 2.5 Pro | Deprecated (routes to Gemini 3.8 Flash) | Gemini 4 Neon / Carbon | same |
| Gemini 2.5 Flash | Deprecated (routes to Gemini 3.5 Flash-Lite) | Gemini 4 Hydrogen / 3.8 Flash | same |
| Gemini 2.5 Computer Use (preview) | Shut down | Gemini 4 models | same |
| Gemini 3 Pro (preview) | Shut down | Gemini 4 Carbon | same |
| Gemini 3.1 Pro (preview) | Superseded (still listed) | Gemini 4 Carbon / Neon | same |
| Gemini 3 / Gemini 3.x as the flagship family | Superseded | Gemini 4 (Carbon, Neon, Hydrogen); 3.8 Flash remains current at the Flash tier | same |
| Gemini 4 Argon | Deprecated; routes to Carbon after 2026-12-15 | Gemini 4 Carbon | same |
| Imagen 4 | Shut down | Nano Banana 2.1 | same |
| Veo 3 / Veo 3.1 (in Google apps) | Replaced in apps by Gemini Omni Flash (June 2026); Veo 3.1 still on API | Gemini Omni Flash | [tech-insider, 2026](https://tech-insider.org/best-ai-video-generator-2026/) **(single source)** |
| Gemma 3 | Superseded | Gemma 4 | [Hugging Face, 2026-04](https://huggingface.co/blog/gemma4) |
| Vertex AI (as the platform name) | Renamed/expanded 2026-04-22 | Gemini Enterprise Agent Platform | [Wikipedia](https://en.wikipedia.org/wiki/Gemini_Enterprise_Agent_Platform) |
| Vertex AI Agent Engine | Renamed | Agent Runtime | [nhimg, 2026](https://nhimg.org/google-agent-development-kit-guide) **(single source)** |
| Google ADK 1.x (Python, Go, TypeScript) | Superseded | ADK 2.x | [rubinlake, 2026](https://rubinlake.com/en/technology-radar/ai-and-data-engineering/google-adk) |

### 7.4 Meta, xAI, Mistral, Amazon, Microsoft, Chinese labs

| Superseded name | Status (2026-12-06) | Replacement | Source |
|---|---|---|---|
| Llama 2, Llama 3, Llama 3.1, Llama 3.2, Llama 3.3 | Superseded | Muse Spark Open (open) / Muse Wonder (closed) | [Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model)); [PyTorch, 2026-10-15](https://pytorch.org/blog/muse-spark-open/) |
| Llama 4 Scout, Llama 4 Maverick (as Meta's current models) | Superseded | Muse Spark Open / Muse Wonder | same |
| Llama 4 Behemoth | Never released | n/a | [Wikipedia](https://en.wikipedia.org/wiki/Llama_(language_model)) |
| Grok 2, Grok 3 | Retired from API (Grok 3 on 2026-05-15) | grok-4.7 | [ai-toolbox, 2026](https://www.ai-toolbox.co/grok-models/grok-models-explained-2026) |
| Grok 4 (grok-4-0709), Grok 4 Fast, Grok 4.1 Fast, grok-code-fast-1 | Retired from API 2026-05-15 | grok-4.7 | same **(single source)** |
| Mistral Large 2, Mistral Large 3 | Superseded | Mistral Large 4 | [Mistral, 2026-10-06](https://mistral.ai/news/mistral-large-4/) |
| Mistral Medium 3.5 | Deprecated; retires 2027-04-30 | Mistral Large 4 / Small 4 | [Mistral docs](https://docs.mistral.ai/getting-started/models/models_overview/) |
| Magistral, Pixtral, Devstral (as separate current lines) | Unified into Mistral Small 4 | Mistral Small 4 | [aizolo, 2026](https://aizolo.com/blog/mistral-ai-latest-models-2026/) **(single source)** |
| Amazon Nova Premier | End of life 2026-09-14 | Amazon Ergo (open) or partner models on Bedrock | [eWeek, 2026-07](https://www.eweek.com/news/amazon-nova-ai-overhaul/) |
| Amazon Nova Canvas, Nova Reel | End of life 2026-09-30 | Partner image/video models on Bedrock | same |
| Amazon Nova Omni | Wound down | n/a | [The Next Web, 2026-07](https://thenextweb.com/news/amazon-winds-down-nova-ai-models-frontier-model-research) |
| Nova Pro, Nova Lite, Nova Micro (v1) | Superseded | Nova 2 Lite / Ergo | [newsbytes, 2025-12](https://www.newsbytesapp.com/news/science/aws-unveils-nova-2-ai-models-to-rival-google-openai/story) **(v1 status UNVERIFIED)** |
| AutoGen | Maintenance / archived (2026-11-20 reported) | Microsoft Agent Framework | [praesidia, 2026](https://praesidia.ai/blog/microsoft-agent-framework-autogen-semantic-kernel-governance) |
| Semantic Kernel (for agents) | Fixes only | Microsoft Agent Framework | [atlan, 2026](https://atlan.com/know/ai-agent/microsoft/semantic-kernel/) |
| Azure AI Foundry / Azure AI Studio (names) | Renamed | Microsoft Foundry | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview) (uses "Microsoft Foundry") |
| DeepSeek V3, V3.1, V3.2, DeepSeek R1 | Superseded | DeepSeek V4-Pro / V4.1-Flash | [yottalabs, 2026](https://www.yottalabs.ai/post/deepseek-v4-release-date-specs-how-to-access-2026) |
| DeepSeek V4-Flash | Retired from API 2026-09-10 | V4.1-Flash (`deepseek-flash`) | same **(single source)** |
| Qwen 2.5, Qwen3, Qwen3-Max | Superseded | Qwen4-Max / Qwen4-35B-A3B | [Alibaba Cloud](https://www.alibabacloud.com/help/en/model-studio/newly-released-models) |
| Kimi K2, Kimi K3 | Superseded | Kimi K3.1 Pro | [neuralbrew, 2026-11](https://neuralbrew.ai/en/articles/2026/11/moonshot-releases-kimi-k31-pro-weights-hugging-face/) |
| GLM-4.5, GLM-4.6, GLM-5, GLM-5.3 | Superseded | GLM-5.4 | [letsdatascience, 2026-11](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) |

### 7.5 Protocols, frameworks, regulation dates

| Superseded name or claim | Status | Replacement | Source |
|---|---|---|---|
| MCP spec 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25 as "current" | Superseded | MCP 2026-07-28 (stateless; `server/discover`) | [MCP spec](https://modelcontextprotocol.io/specification/versioning) |
| "MCP is Anthropic's protocol" | Outdated | Governed by AAIF (Linux Foundation) since 2025-12-09 | [MCP blog](https://blog.modelcontextprotocol.io/) |
| A2A v0.2 / v0.3 | Superseded | A2A 1.0 (AAIF) | [Linux Foundation](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year) |
| LangChain `AgentExecutor` | Deprecated | LangGraph | [developersdigest, 2026](https://www.developersdigest.tech/blog/langchain-langgraph-whats-new-2026) |
| "EU AI Act high-risk obligations apply August 2, 2026" | Outdated | Annex III 2027-12-02; Annex I 2028-08-02 | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) |
| "Colorado AI Act (SB 24-205) effective 2026" | Outdated | SB 26-189, effective 2027-01-01 | [Finnegan, 2026](https://www.finnegan.com/en/insights/articles/colorado-replaces-landmark-ai-act-an-overview-of-the-new-sb-26-189-framework.html) |
| "200K context" as the Claude default | Outdated | 1M on all current Claude models | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| "Reasoning models are a separate family (o-series)" | Outdated | Effort-controlled thinking in GPT-6.x | [OpenAI models](https://developers.openai.com/api/docs/models) |

### 7.6 Machine-readable list for the stale-content check

Patterns are case-insensitive regular expressions with word boundaries. `replacement` is the current equivalent to suggest.

```yaml
# industry-update-2026-12 superseded names; as_of: 2026-12-06
- {pattern: '\bClaude[- ]?(1|2|2\.1|Instant)\b', replacement: 'Claude Haiku 5.5 / Claude Opus 5.5', status: retired}
- {pattern: '\bClaude[- ]?3(\.0)?[- ](Opus|Sonnet|Haiku)\b|\bClaude (Opus|Sonnet|Haiku) 3\b', replacement: 'Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5', status: retired}
- {pattern: '\bClaude[- ]?3\.5[- ]Sonnet\b|\bClaude Sonnet 3\.5\b', replacement: 'Claude Sonnet 5.5', status: retired}
- {pattern: '\bClaude[- ]?3\.5[- ]Haiku\b|\bClaude Haiku 3\.5\b', replacement: 'Claude Haiku 5.5', status: retired}
- {pattern: '\bClaude[- ]?3\.7[- ]Sonnet\b|\bClaude Sonnet 3\.7\b', replacement: 'Claude Sonnet 5.5', status: retired}
- {pattern: '\bClaude (Sonnet|Opus) 4(?![.\d])\b|\bClaude[- ](Sonnet|Opus)[- ]4\b(?!\.)', replacement: 'Claude Sonnet 5.5 / Claude Opus 5.5', status: retired}
- {pattern: '\bClaude Opus 4\.1\b', replacement: 'Claude Opus 5.5', status: retired}
- {pattern: '\bClaude Sonnet 4\.5\b', replacement: 'Claude Sonnet 5.5', status: retired}
- {pattern: '\bClaude Opus 4\.5\b', replacement: 'Claude Opus 5.5', status: deprecated}
- {pattern: '\bClaude Haiku 4\.5\b', replacement: 'Claude Haiku 5.5', status: superseded}
- {pattern: '\bClaude Opus 4\.(6|7|8)\b', replacement: 'Claude Opus 5.5', status: superseded}
- {pattern: '\bClaude Sonnet (4\.6|5)(?![.\d])', replacement: 'Claude Sonnet 5.5', status: superseded}
- {pattern: '\bClaude Opus 5(?![.\d])', replacement: 'Claude Opus 5.5', status: superseded}
- {pattern: '\bClaude Fable 5(\.1)?(?![.\d])', replacement: 'Claude Fable 5.2', status: superseded}
- {pattern: '\bClaude Mythos (Preview|5(\.1)?(?![.\d]))', replacement: 'Claude Mythos 5.2', status: superseded}
- {pattern: '\bbudget_tokens\b|\bextended thinking\b', replacement: 'adaptive thinking + effort', status: removed_on_current_models}
- {pattern: '\bClaude Code SDK\b', replacement: 'Claude Agent SDK', status: renamed}
- {pattern: '\bGPT-3\.5\b|\bGPT-4(?![.\dop])\b|\bGPT-4 Turbo\b', replacement: 'GPT-6.2 Sol', status: superseded}
- {pattern: '\bGPT-4o\b(?![- ]mini)|\bchatgpt-4o-latest\b', replacement: 'GPT-6.2 Sol', status: retired}
- {pattern: '\bGPT-4o[- ]mini\b', replacement: 'GPT-6 Luna', status: superseded}
- {pattern: '\bGPT-4\.5\b', replacement: 'GPT-6.2 Astra', status: superseded}
- {pattern: '\bGPT-4\.1\b', replacement: 'GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna', status: superseded_or_retired}
- {pattern: '\bo1(-mini|-pro)?\b|\bo3(-mini|-pro|-deep-research)?\b|\bo4-mini\b', replacement: 'GPT-6.2 Sol (effort) / GPT-6.1 Terra', status: retired_or_deprecated}
- {pattern: '\bGPT-5(?![.\d])(\s?(mini|nano|pro))?\b', replacement: 'GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna', status: deprecated_shutdown_2026-12-11}
- {pattern: '\bGPT-5\.[1-6]\b', replacement: 'GPT-6.2 Astra / GPT-6.2 Sol', status: superseded_or_retired}
- {pattern: '\bGPT-5(\.\d)?-Codex\b|\bcodex-mini-latest\b', replacement: 'GPT-6.2 Sol in Codex', status: retired}
- {pattern: '\bGPT-6(\.1)? (Astra|Sol)\b', replacement: 'GPT-6.2 Astra / GPT-6.2 Sol', status: superseded}
- {pattern: '\bDALL[- ]?E( ?[23])?\b', replacement: 'GPT-Image-2.6', status: retired}
- {pattern: '\bSora( 2)?( Pro)?\b', replacement: 'none from OpenAI (Gemini Omni Flash is a competitor)', status: retired}
- {pattern: '\bAssistants API\b', replacement: 'Responses API + Conversations API', status: retired}
- {pattern: '\bgpt-4o(-mini)?-realtime-preview\b', replacement: 'GPT-Realtime-2.1 / GPT-Realtime-2.1 mini', status: retired}
- {pattern: '\bBard\b|\bPaLM ?2\b|\bGemini (1\.0|1\.5)\b', replacement: 'Gemini 4', status: retired}
- {pattern: '\bGemini 2\.0\b', replacement: 'Gemini 3.8 Flash / Gemini 4 Hydrogen', status: shut_down}
- {pattern: '\bGemini 2\.5 (Pro|Flash)(?!-Lite)\b', replacement: 'Gemini 4 Neon / Gemini 4 Hydrogen', status: deprecated}
- {pattern: '\bGemini 3(\.1)? Pro\b', replacement: 'Gemini 4 Carbon', status: shut_down_or_superseded}
- {pattern: '\bGemini 4 Argon\b', replacement: 'Gemini 4 Carbon', status: deprecated_routes_2026-12-15}
- {pattern: '\bImagen ?4\b', replacement: 'Nano Banana 2.1', status: shut_down}
- {pattern: '\bGemma ?3\b', replacement: 'Gemma 4', status: superseded}
- {pattern: '\bVertex AI Agent Engine\b', replacement: 'Agent Runtime (Gemini Enterprise Agent Platform)', status: renamed}
- {pattern: '\bLlama ?(2|3|3\.1|3\.2|3\.3|4)\b', replacement: 'Muse Spark Open / Muse Wonder', status: superseded}
- {pattern: '\bGrok[- ]?(2|3)\b|\bgrok-4-0709\b|\bGrok 4(\.1)? Fast\b|\bgrok-code-fast-1\b', replacement: 'grok-4.7', status: retired}
- {pattern: '\bMistral Large ?(2|3)\b', replacement: 'Mistral Large 4', status: superseded}
- {pattern: '\bMistral Medium 3(\.5)?\b', replacement: 'Mistral Large 4 / Mistral Small 4', status: deprecated}
- {pattern: '\bNova (Premier|Canvas|Reel|Omni)\b', replacement: 'Amazon Ergo or partner models on Bedrock', status: end_of_life}
- {pattern: '\bAutoGen\b', replacement: 'Microsoft Agent Framework', status: archived}
- {pattern: '\bSemantic Kernel\b', replacement: 'Microsoft Agent Framework', status: maintenance}
- {pattern: '\bAzure AI (Foundry|Studio)\b', replacement: 'Microsoft Foundry', status: renamed}
- {pattern: '\bDeepSeek[- ](V3(\.\d)?|R1)\b', replacement: 'DeepSeek V4-Pro / V4.1-Flash', status: superseded}
- {pattern: '\bQwen ?(2\.5|3)(?![.\d])(-Max)?\b', replacement: 'Qwen4-Max / Qwen4-35B-A3B', status: superseded}
- {pattern: '\bKimi K(2|3)(?![.\d])\b', replacement: 'Kimi K3.1 Pro', status: superseded}
- {pattern: '\bAgentExecutor\b', replacement: 'LangGraph', status: deprecated}
- {pattern: '\b(MCP|Model Context Protocol)[^.\n]{0,40}\b2025-(03-26|06-18|11-25)\b', replacement: 'MCP 2026-07-28', status: superseded}
```

Notes on the patterns: they are starting points. Run them against a sample before enforcing, because short tokens (`o1`, `o3`, `Sora`) can false-positive in non-AI text, and `Semantic Kernel` / `AutoGen` may appear legitimately in historical context.

---

## 8. UNVERIFIED items and known conflicts (do not teach as fact)

| Item | Why |
|---|---|
| Azure / Microsoft Foundry availability of GPT-6.2 | Not confirmed in sources reviewed |
| Databricks availability of Claude 5.5 / GPT-6.2 / Gemini 4 | Not checked |
| A new Amazon closed frontier model at re:Invent 2026 | Pre-event reporting predicted one; post-event coverage reviewed names only Ergo |
| Microsoft MAI Code 2 Foundry availability | Sources conflict (limited preview vs public preview vs none) |
| Microsoft Phi line in 2026; Cohere, NVIDIA Nemotron, Apple Foundation Models | Not researched |
| GLM-5.4 open-weights status; Tencent Hy4 details | Conflicting or thin sources |
| DeepSeek V4.1 Pro release | Named, not confirmed |
| OpenAI AgentKit Agent Builder sunset 2026-11-30; ChatGPT Atlas shutdown 2026-08-09 | Secondary sources only |
| Current overall leaderboard ranking (after Fable 5.2, GPT-6.2, Gemini 4 Neon) | Latest independent snapshot predates these releases |
| ARC-AGI-3 top scores | Sources range from about 30% to 97-100% |
| Gemini 4 Argon exact launch date | 2026-09-30 vs 2026-10-13 |
| A 2026 CMS rule specifically on AI in Medicare Advantage prior authorization | Not found in primary CMS sources |
| HIPAA Security Rule status | Secondary sources only; confirm in Federal Register |
| ISO/IEC 42001 revision | No evidence of a 2026 revision found; absence not confirmed |
| Gemini 4 Hydrogen release date and thinking levels | Secondary coverage only |
