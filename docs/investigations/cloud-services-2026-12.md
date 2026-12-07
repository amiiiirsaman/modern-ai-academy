# Cloud AI Services Guide for a VP of AI (as of 2026-12-06)

Scope: AWS re:Invent 2026 (Las Vegas, Nov 30 to Dec 4, 2026), the 2026 AWS launches leading up to it, and a cross-cloud capability matrix (AWS, Azure, GCP basics, Databricks) with a healthcare payer lens.

How to read this file:

- Every service fact carries an inline source link and a date. Dates are the publish date of the source, or "accessed 2026-12-06" for living docs pages with no date.
- "(URL)" after a date means the month comes from the What's New URL path; "status per URL slug" means AWS's link slug (for example `...-preview/`) is the only status signal found.
- **UNVERIFIED** means the item could not be confirmed against a primary vendor source in this session. Secondary sources are labeled "(secondary)".
- Status labels: GA (generally available), Preview, Gated preview (sign-up required), Coming (announced, not yet available).

---

## 1. AWS re:Invent 2026

Primary index: [AWS re:Invent 2026 News Briefing, aboutamazon.com, updated 2026-12-03](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates). The CEO keynote (Matt Garman) was Tuesday 2026-12-01.

### 1.1 Models and model access

| Announcement | Status | What it is | Why it matters to an enterprise AI leader | Source |
|---|---|---|---|---|
| **Amazon Ergo (Ergo-1.0)** | Available on Bedrock; open weights | Amazon's open-weights agentic reasoning model for software engineering and agents. Served on Bedrock on Trainium3; weights also downloadable. Bedrock price $1.00 / $3.00 per million input / output tokens; runs with Zero Data Retention and Zero Operator Access on Bedrock. | First Amazon model you can run both managed and self-hosted, at low token cost; a credible default for coding and agent workloads where Claude-class cost is too high. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/amazon-ergo); [AWS product page, accessed 2026-12-06](https://aws.amazon.com/products/ergo/); [Bedrock model card, launch date 2026-12-01](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html). Parameter count (reported 1.1T total, 55B active) is from (secondary) [GovConWire, 2026-12](https://www.govconwire.com/articles/aws-amazon-ergo-open-weight-model-bedrock-agentic-ai): **UNVERIFIED** against AWS. |
| **Claude on-premises via AWS AI Factories** | Status not stated by AWS | Claude (Opus, Sonnet, Haiku, Fable) inference through Bedrock inside the customer's own data center; AWS deploys and operates the hardware, customer supplies space and power. | Opens frontier-model use for workloads that cannot leave a facility (sovereignty, regulated data). | [aboutamazon, 2026-12-02](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents); [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-factories-claude-on-premises/) |
| **Claude Managed Agents for Amazon Bedrock** | Preview | AWS-operated Anthropic agent harness (plan, run code, call tools, long-running tasks, memory stores) inside the customer's AWS account; IAM access control; data not shared with Anthropic. | A managed alternative to building your own harness on AgentCore when Claude is the chosen model. | [aboutamazon, 2026-12-02](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents); [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/) |
| **OpenAI GPT-6 Cyber on Bedrock** | Available to eligible customers; GPT-6.2 Cyber "coming" | Security-specialized OpenAI model; up to $25M in AWS credits for eligible customers; AWS Continuum integrated with OpenAI Daybreak. | Signals OpenAI models are now a normal part of the Bedrock catalog, not only Azure. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai) |
| **Amazon Bedrock Gateway** | Gated preview | Dollar spend limits per user, group, or IAM role across all Bedrock models; changes logged in CloudTrail. | First native per-team AI budget control on Bedrock; addresses runaway agent spend. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/amazon-bedrock-gateway-smart-routing-reduced-ai-costs); [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/) |
| **Smart routing (Bedrock)** | Gated preview | Routes each request to the best-fit model within a model family to cut cost. | Cost lever without app changes; evaluate quality impact before enabling on regulated outputs. | Same as above |

### 1.2 Agents: building, identity, guardrails, cost

| Announcement | Status | What it is | Why it matters | Source |
|---|---|---|---|---|
| **AWS Greenlight** | Preview | Automated reasoning service: rules written in natural language are converted to deterministic rules; an enforcement engine outside the agent blocks violating actions; proposes new rules after deployment. | Policy enforcement the agent cannot rewrite; the strongest AWS answer yet to "how do we prove the agent stayed in bounds" for auditors. Relationship to Bedrock Guardrails Automated Reasoning checks and AgentCore Policy is not stated by AWS: **UNVERIFIED**. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents); [product page](https://aws.amazon.com/greenlight/) |
| **AWS IAM for agents (agent and workload identities)** | Preview | Each agent or workload gets its own verifiable identity alongside IAM roles; usable in IAM policies and visible in CloudTrail. Works with EKS, AgentCore Runtime, AgentCore Gateway in all commercial Regions. Also IAM Credential Broker (preview). | Per-agent audit trail: answers "which agent did this" for access reviews and incident response. | [What's New, 2026-12-01](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/) |
| **EKS support for IAM for agents** | Preview (per URL slug) | Agent identities for agents running on EKS. | Same identity model for self-hosted agents on Kubernetes. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/eks-supports-iam-for-agents-preview/) |
| **AgentCore fleet cost visibility** | Not stated | Cost visibility across agent fleets. | Chargeback per agent and per team. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-agent-fleet-cost-visibility/) |
| **AI Cost Governance** | Not stated | Cost controls for AI usage. | Pairs with Bedrock Gateway for FinOps. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-cost-governance/) |
| **AgentCore connections (simplified external tool integration)** | Preview (per URL slug) | Easier connection of agents to external tools. | Fewer custom connectors to maintain. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-connections-preview/) |
| **AgentCore payments** | Not stated | Agent-initiated e-commerce payments. | Low relevance for payers today; note for member-facing commerce only. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/) |
| **Amazon CloudWatch Observations** | Preview (per URL slug) | Observability for agents. | Agent tracing inside the existing ops tool. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-cloudwatch-observations-preview/) |
| **CloudWatch Omni agent experiments and agent cost** | Not stated | Agent experiment and cost tracking in CloudWatch Omni. | A/B testing of agent versions with cost attached. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-omni-agent-observability-v2/) |
| **AWS Continuum for agents** | Gated preview (per URL slug) | Discovers and secures AI agents in an AWS environment. Continuum also added threats (gated preview), software supply chain (preview), continuous pentest (GA per URL slug). | Shadow-agent discovery is becoming an audit question. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-agents-gated-preview/); [pentest GA, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-continuous-pentest-ga/) |
| **Project C2** | Limited customer access | Agentic AI plus automated reasoning to find software bugs (800+ bugs in 22 open-source projects, per AWS). | Code assurance for AI-generated code. | [aboutamazon, accessed 2026-12-06](https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss) |
| **AWS Ops Agent** (formerly AWS DevOps Agent) | Renamed 2026-12-02; several new capabilities | Operations agent now covering networking (preview), FinOps, AI workload ops, code-change risk analysis, cross-team incident response ("constellations"). | Consolidates AIOps; update any internal docs that say "DevOps Agent". | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-constellations/); [domain expertise, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-adds-domain-expertise/) |
| **Shared Kiro Crew** | Not stated | Team-shared AI agent workspace in Kiro with shared memory, skills, schedules. | Moves Kiro from individual IDE to team agent platform. | [aboutamazon, accessed 2026-12-06](https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise); [kiro.dev blog](https://kiro.dev/blog/crew-for-teams/) |

### 1.3 Data foundation

| Announcement | Status | What it is | Why it matters | Source |
|---|---|---|---|---|
| **AWS Context** | GA | A "living map" (context graph) of how company data connects, giving agents shared business definitions and traceable sources; free to create context graphs. | Semantic layer for agents; reduces each team re-describing the same tables. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/); [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation) |
| **Amazon Athena powered by DuckDB** | Preview | Managed Athena engine using DuckDB over S3. AWS claims up to 2x faster and up to 50% lower cost on large jobs. DuckDB for EMR and Redshift "coming" through 2027. | Cheaper ad hoc analytics on the lake. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/amazon-athena-duckdb-faster-analytics-queries) |
| **AWS Glue Data Catalog discovery for Snowflake Horizon and Databricks Unity Catalog** | Not stated | Glue Data Catalog can discover assets in third-party catalogs. | Direct relevance for AWS plus Snowflake shops: one catalog view across platforms. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-third-party-catalog-integrations/) |
| **Glue Data Catalog semantic context and search** | Not stated | Semantic search over catalog metadata. | Agent and analyst data discovery. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-semantic-search/) |
| **Aurora PostgreSQL integration with S3 Tables** | Preview (per URL slug) | Aurora PostgreSQL works with S3 Tables (Iceberg). | Operational to lakehouse without ETL. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-s3-tables-preview/) |
| **Aurora database branching** | Preview (per URL slug) | Branch copies of Aurora PostgreSQL databases. | Safe agent and dev sandboxes on production-shaped data. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/) |
| **S3 Tables PutRows** | Not stated | Direct streaming ingestion into S3 Tables. | Simpler real-time Iceberg ingestion. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-tables-direct-streaming-ingestion/) |
| **S3 Files mount from agents outside your VPC** | Not stated | Agents outside a VPC can mount S3 as files. | File-style access for agent tools; review network controls. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-files-mount-agents-outside-vpc/) |
| **S3 Intelligent-Tiering as default storage class** | Not stated | Intelligent-Tiering can be set as the default. | Storage cost hygiene. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-intelligent-tiering-default-storage-class/) |
| **S3 Metadata live inventory tables: monthly fee removed** | Not stated | Price dimension removed. | Cheaper data inventory for governance. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-metadata-removes-monthly-fee-live-inventory-tables/) |
| **SageMaker AI Catalog** | Not stated | Cataloging of AI assets. | Model and asset inventory for model risk management. | [What's New, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/sagemaker-ai-asset-cataloging/) |
| **Redshift Serverless express configuration** | Not stated | Faster Redshift Serverless setup. | Minor. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/redshift-serverless-express-configuration/) |

### 1.4 Compute and storage infrastructure

| Announcement | Status | What it is | Why it matters | Source |
|---|---|---|---|---|
| **Trainium3SR** | Not stated | Inference system pairing Trainium3 with an SRAM-based chip. | Lower-latency, lower-cost inference on AWS silicon (Ergo is served on Trainium3). | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip) |
| **Trainium4** | Coming (2027) | Next-generation training chip. | Roadmap signal for multi-year capacity planning. | Same as above |
| **EC2 P7-VeraRubin UltraServers and P7-Rubin instances** | Launching | NVIDIA Vera Rubin GPU instances. | Current top-end NVIDIA option on AWS. | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/) |
| **Six Graviton5 instance types and Nitro v7** | Not stated | General-purpose compute refresh. | Price-performance for non-GPU pipeline steps. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip) |
| **EBS Adaptive Volumes, EBS Multi-AZ Volumes** | Not stated | New EBS volume types. | Resilience for stateful AI services. | [Adaptive, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes); [Multi-AZ, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes) |

### 1.5 AI for business users

| Announcement | Status | What it is | Source |
|---|---|---|---|
| **AWS Quick** updates (Quick Docs, industry solutions, legal) | Quick Docs, industry, legal: preview (per URL slug) | AI workspace (renamed from Amazon Quick in Nov 2026); adds document productivity, vertical solutions, Kiro integration under one license. | [aboutamazon, 2026-12-01](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work); [Quick Docs, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-docs-preview/) |
| **Amazon Connect Customer** agentic capabilities | Not stated | Contact center AI that predicts needs, resolves across teams, flags human handoff; evaluation scores for self-service AI agents. | [aboutamazon, accessed 2026-12-06](https://www.aboutamazon.com/news/aws/amazon-connect-new-agentic-ai-capabilities); [eval scores, Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-connect-customer-attributes-evaluation-scores-self-service-ai-agents/) |

### 1.6 2026 AWS launches leading up to re:Invent (current status)

| Service | Current status (2026-12-06) | Key dates | Source |
|---|---|---|---|
| **Amazon Bedrock AgentCore** (Runtime, Memory, Gateway, Identity, Observability, Code Interpreter, Browser) | GA | GA 2025-10-13 | [What's New, 2025-10](https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available) |
| **AgentCore Policy** | GA | Preview 2025-12; GA 2026-03-03 | [AWS News Blog, updated 2026](https://aws.amazon.com/blogs/aws/amazon-bedrock-agentcore-adds-quality-evaluations-and-policy-controls-for-deploying-trusted-ai-agents/) |
| **AgentCore Evaluations** | GA | Preview 2025-12; GA 2026-03-31 | Same as above |
| **AgentCore harness** (config-defined agents) | GA | 2026-06-17 (AWS Summit New York) | [aboutamazon, 2026-06-17](https://www.aboutamazon.com/news/aws/aws-summit-nyc-2026-ai-agents) |
| **AgentCore optimization: recommendations and A/B testing** | GA | 2026-06-17 | Same as above |
| **Web Search on AgentCore**; Bedrock Guardrails integrated into AgentCore policy | Status not stated | 2026-06-17 | Same as above |
| **Amazon Bedrock Managed Knowledge Base** (fully managed RAG, 6 connectors, managed vector storage, Agentic Retriever) | GA | GA 2026-06-17; auto sync scheduling 2026-09-04 | [What's New, 2026-06-17](https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-managed-knowledge-base/); [sync, 2026-09](https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-bedrock-managed-knowledge-base-automatic-sync-scheduling-data-source-connectors/) |
| **Amazon Bedrock Agents Classic** (formerly Amazon Bedrock Agents) | Maintenance: no new customers after 2026-07-30; no end date set | Announced 2026-06-30 | (secondary) [Classmethod, 2026-06-30](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/); AWS primary notice not located: **UNVERIFIED** |
| **Amazon S3 Vectors** | GA | GA 2025-12-02, 14 Regions; integrates with Bedrock Knowledge Bases | [What's New, 2025-12](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-s3-vectors-generally-available) |
| **Amazon EC2 Trn3 UltraServers (Trainium3)** | GA | 2025-12 (up to 144 Trainium3 chips) | [What's New, 2025-12](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers) |
| **Kiro** (agentic IDE, CLI) | GA; HIPAA eligible (excludes Kiro Web) | GA 2025-11-17 (secondary); iOS app 2026-06-17 | (secondary) [SiliconANGLE, 2025-11-17](https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/); [AWS HIPAA list, updated 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/) |
| **Amazon Nova** family | Nova Canvas, Nova Reel, Nova Sonic (v1) reached EOL on Bedrock (Sep 2026). Nova 2 Lite, Nova 2 Sonic, Nova Forge, Nova Act retained (secondary). Nova Act is HIPAA eligible. Nova Premier EOL is reported as 2026-09-14 (secondary) but is not on the AWS EOL table: **UNVERIFIED**. | Canvas/Reel EOL 2026-09-30; Sonic v1 EOL 2026-09-14 | [Bedrock model lifecycle (legacy), accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html); (secondary) [eWeek, 2026-07](https://www.eweek.com/news/amazon-nova-ai-overhaul/) |
| **Bedrock model lifecycle policy (new)** | Applies to models launched on or after 2026-09-07; per-model "EOL no sooner than" date and 6-month or 45-day Legacy period | 2026-09-07 | [Bedrock model lifecycle, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html) |
| **xAI Grok on Bedrock** | Available (Grok 4.3, 4.6, 4.7 listed) | Grok 4.3 week of 2026-06-22 | [Bedrock endpoint availability, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/models-endpoint-availability.html) |
| **AWS Continuum** (security; absorbed AWS Security Agent) | Preview components, launched 2026-06 | 2026-06-17 | [AWS News Blog, 2026-06-17](https://aws.amazon.com/blogs/aws/top-announcements-of-the-aws-summit-in-new-york-2026/) |
| **Amazon Bedrock Data Automation** | GA | GA 2025-03-03; GovCloud (US-West) 2025-08-25 | [What's New, 2025-03](https://aws.amazon.com/about-aws/whats-new/2025/03/amazon-bedrock-data-automation-generally-available) |

---

## 2. Capability matrix

Legend: names are the current vendor names as of 2026-12-06. Azure names follow the "Microsoft Foundry" and "Foundry Tools" branding ([Microsoft Learn SDK overview, accessed 2026-12-06](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview); [Foundry Tools page, accessed 2026-12-06](https://azure.microsoft.com/en-us/products/ai-foundry/tools)). GCP names follow "Gemini Enterprise Agent Platform" ([GCP docs, accessed 2026-12-06](https://docs.cloud.google.com/gemini-enterprise-agent-platform)).

### 2.1 Foundation model access and hosting

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| **Amazon Bedrock**: managed multi-provider catalog. Providers listed: AI21, Amazon (Nova 2, Ergo), Anthropic (Claude Fable, Opus, Sonnet, Haiku), Cohere, DeepSeek, Google (Gemma), Luma, Meta, MiniMax, Mistral, Moonshot, NVIDIA, OpenAI (GPT-6 family, gpt-oss), Qwen, Stability, TwelveLabs, Writer, xAI, Z.AI ([endpoint availability, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/models-endpoint-availability.html)). **Claude on-premises via AWS AI Factories** for in-facility inference ([aboutamazon, 2026-12-02](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)). | **Microsoft Foundry** (Foundry Models): 11,000+ models; model router; Microsoft MAI models (MAI-Code-2, Microsoft-Decision-1.1); GPT-6.2 announced as coming ([Ignite 2026 Book of News, Nov 17 to 20, 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). Anthropic Claude available in Foundry since Ignite 2025 ([Azure Ignite 2025 recap, 2025-11-18](https://azure.microsoft.com/en-us/blog/azure-at-microsoft-ignite-2025-all-the-intelligent-cloud-news-explained/)). Current full provider list: **UNVERIFIED**. | **Model Garden** in Gemini Enterprise Agent Platform: Gemini, Gemma, open and partner models ([product page, accessed 2026-12-06](https://cloud.google.com/vertex-ai)). Claude availability and Gemini 3.x versions are from (secondary) sources: **UNVERIFIED**. | **Model Serving** with pay-per-token Foundation Models, External Models, Custom Models ([Databricks HIPAA page, updated 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)). Agent Bricks model choice: OpenAI, Anthropic, Gemini, Qwen, Kimi, Grok ([Databricks blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)). |

### 2.2 Agent building and runtime

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| **Amazon Bedrock AgentCore**: Runtime, Memory, Gateway (tool gateway, MCP targets), Identity, Policy, Evaluations, Observability, Code Interpreter, Browser, harness ([GA 2025-10](https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available); [Policy/Evals GA 2026-03](https://aws.amazon.com/blogs/aws/amazon-bedrock-agentcore-adds-quality-evaluations-and-policy-controls-for-deploying-trusted-ai-agents/); [harness GA 2026-06-17](https://www.aboutamazon.com/news/aws/aws-summit-nyc-2026-ai-agents)). **Claude Managed Agents for Bedrock** (preview, [2026-12-02](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)). **AWS IAM for agents** (preview, [2026-12-01](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)). Strands Agents SDK (Harness SDK, Strands Shell, Strands Evals) ([AWS News Blog, 2026-06-17](https://aws.amazon.com/blogs/aws/top-announcements-of-the-aws-summit-in-new-york-2026/)). Legacy: Bedrock Agents Classic (maintenance). | **Foundry Agent Service**: GA managed runtime with identity and authorization ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). **Microsoft Entra Agent ID** for agent identity; **Microsoft Agent 365** for agent governance and cost (cost management preview) (same source). **Foundry on AKS** for agents on your own clusters (preview, same source). Microsoft Agent Framework SDK: current status **UNVERIFIED**. | **Agent Development Kit (ADK)**, Agent Garden, Agent Studio, **Agent Engine** (deploy), Sessions, **Memory Bank**, **Agent Gateway**, Identity and IAM ([GCP docs, accessed 2026-12-06](https://docs.cloud.google.com/gemini-enterprise-agent-platform)). Secondary sources call the runtime "Agent Runtime"; docs still say Agent Engine. | **Agent Bricks** (agent platform), Omnigent (managed meta-harness), agent memory service on Lakebase, Databricks Sandbox, Unity Catalog MCP support, Unity AI Gateway; deploy harnesses (LangGraph, CrewAI, Claude Code SDK, OpenAI Agents SDK) to Databricks Apps ([Databricks blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)). GA status of most items not stated. |

### 2.3 RAG and vector search

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| **Bedrock Managed Knowledge Base** (fully managed RAG, GA [2026-06-17](https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-managed-knowledge-base/)); **Bedrock Knowledge Bases** (configurable RAG); **Amazon S3 Vectors** (GA [2025-12](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-s3-vectors-generally-available)); Amazon OpenSearch Service vector engine ([HIPAA list, 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/)). Amazon Kendra is in maintenance (secondary, [2026-06-30](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/)). | **Foundry IQ** (knowledge layer; SharePoint indexed source GA, knowledge graphs preview, Microsoft-Retriever-1 preview) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). Underlying index service name "Azure AI Search": current name **UNVERIFIED**. | **RAG Engine**, **Vector Search** ([GCP docs, accessed 2026-12-06](https://docs.cloud.google.com/gemini-enterprise-agent-platform)). | **Vector Search** (Standard, Storage Optimized, High QPS, Reranker, Full-Text) ([HIPAA page, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)); Databricks Agent Tools document search subagent ([blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)). |

### 2.4 Document intelligence and OCR

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| **Amazon Textract** (OCR, forms, tables; HIPAA eligible) ([HIPAA list, 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/)); **Amazon Bedrock Data Automation** (multimodal document, image, audio, video to structured output; GA [2025-03-03](https://aws.amazon.com/about-aws/whats-new/2025/03/amazon-bedrock-data-automation-generally-available)); Managed Knowledge Base Smart Parsing ([2026-06-17](https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-managed-knowledge-base/)). | **Azure Document Intelligence** (text, key-value, tables) and **Azure Content Understanding** (documents, images, video to structured data), both Foundry Tools ([Foundry Tools page, accessed 2026-12-06](https://azure.microsoft.com/en-us/products/ai-foundry/tools)). | **Document AI**, Document AI Warehouse ([GCP HIPAA page, list updated 2026-11-11](https://docs.cloud.google.com/docs/security/compliance/hipaa)). | **ai_parse_document**, **ai_extract**, **ai_classify** (Document Intelligence; GA) ([blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)); ai_parse_document GA 2026-04-16 ([release notes, Apr 2026](https://docs.databricks.com/aws/en/release-notes/product/2026/april)). |

### 2.5 Speech, vision, translation

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| Amazon Transcribe (includes AWS HealthScribe), Amazon Polly, Amazon Translate, Amazon Rekognition, Amazon Comprehend / Comprehend Medical; Nova 2 Sonic for speech-to-speech (secondary) ([HIPAA list, 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/)). Some Rekognition and Comprehend features in maintenance since 2026-03-31 (secondary, [Classmethod](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/)). | **Azure Speech**, **Azure Translator**, **Azure Vision**, **Azure Language** (Foundry Tools) ([accessed 2026-12-06](https://azure.microsoft.com/en-us/products/ai-foundry/tools)). | Speech-to-Text ([GCP HIPAA page, 2026-11-11](https://docs.cloud.google.com/docs/security/compliance/hipaa)); Text-to-Speech, Translation, Vision API: names **UNVERIFIED** this session. | No first-party speech or vision services; use served models (multimodal LLMs) via Model Serving. **UNVERIFIED** whether any dedicated speech service exists. |

### 2.6 Model customization

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| Bedrock fine-tuning, distillation, Custom Model Import (feature names per Bedrock docs; current per-model support **UNVERIFIED**); **Amazon Nova Forge** (build custom frontier models on Nova; secondary); **Amazon SageMaker AI** training, HyperPod. Note: Legacy-state models block new fine-tuning jobs ([lifecycle, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)). | Foundry **Managed Training** and **Programmed Training** (SFT and RL on supported open-weight models; preview) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). | Training and tuning in Gemini Enterprise Agent Platform ([product page, accessed 2026-12-06](https://cloud.google.com/vertex-ai)). | **AI Runtime** for fine-tuning and RL of custom models ([blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)); serverless GPU compute ([HIPAA page, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)). |

### 2.7 Deployment and compute

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| Bedrock serverless inference (on-demand, cross-Region inference profiles), Provisioned Throughput; SageMaker AI endpoints; Lambda, ECS, EKS; Trainium3 (Trn3 GA 2025-12), Trainium3SR, Trainium4 (2027), P7-VeraRubin / P7-Rubin, Graviton5 ([re:Invent briefing, 2026-12-03](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)). | Foundry serverless deployments and provisioned throughput (PTU: name per Azure docs, **UNVERIFIED** this session); **AKS** (Agent Sandbox extension preview, Flex nodes preview); Azure Cobalt 200 VMs GA; NVIDIA GB300 support; Maia: **UNVERIFIED** ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). | Prediction endpoints in Agent Platform; GKE; Cloud Run; TPUs: Ironwood (7th gen) GA and TPU 8t / 8i announced at Next '26 (secondary, [Google recap](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-26-recap/); 8th-gen availability **UNVERIFIED**). | Model Serving (CPU/GPU, Throughput Optimized Serving Backend), serverless compute for jobs/notebooks/SQL, serverless GPU (H100), Databricks Apps ([HIPAA page, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)). Runs on AWS, Azure, GCP. |

### 2.8 Storage and data platform

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| Amazon S3 (S3 Tables for Apache Iceberg, S3 Vectors, S3 Metadata, S3 Files); Amazon Redshift; Amazon Athena (DuckDB engine preview); AWS Glue Data Catalog; AWS Lake Formation; Aurora; **Amazon SageMaker** (next-generation unified data and AI platform, Unified Studio). **Snowflake interop**: Glue Data Catalog discovery of Snowflake Horizon and Unity Catalog ([Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-third-party-catalog-integrations/)); Iceberg in S3 is the common format. | **Microsoft Fabric** / **OneLake** (Fabric IQ, Database Hub GA, Fabric HorizonDB preview, Salesforce Data Federation GA) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)); Azure Blob / ADLS Gen2; Azure Databricks. Azure Databricks can store Unity Catalog managed tables in OneLake (secondary, **UNVERIFIED**). Snowflake on Azure interop: **UNVERIFIED** this session. | Cloud Storage, BigQuery (Gemini in BigQuery) ([GCP HIPAA page, 2026-11-11](https://docs.cloud.google.com/docs/security/compliance/hipaa)); BigLake / Iceberg: **UNVERIFIED** this session. | Lakehouse on Delta Lake and Apache Iceberg; **Unity Catalog**; **Lakebase** (managed serverless Postgres; GA claim from a single secondary source, **UNVERIFIED**; available under the compliance security profile per [Databricks docs](https://docs.databricks.com/aws/en/oltp/projects/hipaa-compliance)); Lakeflow (ingest and pipelines). Unity Catalog is discoverable from AWS Glue ([Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-third-party-catalog-integrations/)). |

### 2.9 Orchestration and MLOps

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| SageMaker AI Pipelines, Model Registry, Feature Store; SageMaker AI Catalog ([Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/sagemaker-ai-asset-cataloging/)); Step Functions; Amazon MWAA. Several SageMaker AI features (Clarify, Model Monitor, Ground Truth, Debugger, others) moved to maintenance for new customers after 2026-07-30 (secondary, [Classmethod, 2026-06-30](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/)): **verify before designing on them**. | Azure Machine Learning (pipelines, registries; name per current Azure portal, **UNVERIFIED** this session); Foundry continuous improvement loop (multi-turn evaluation, production insights, Agent Optimizer GA) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). | Pipelines ($0.03 per run), Feature Store, Model Registry ([product page, accessed 2026-12-06](https://cloud.google.com/vertex-ai)). | Lakeflow Jobs (orchestration), MLflow (tracking, registry in Unity Catalog), feature engineering in Unity Catalog; Unity Catalog registry for agents, tools, models ([blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026)). Exact current product names for MLflow and feature store: **UNVERIFIED**. |

### 2.10 Governance, security, guardrails, observability, evaluation

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| **Amazon Bedrock Guardrails** (now integrated into AgentCore policy, [2026-06-17](https://www.aboutamazon.com/news/aws/aws-summit-nyc-2026-ai-agents)); **AgentCore Policy** and **Evaluations** (GA 2026-03); **AWS Greenlight** (preview); **AWS IAM for agents** (preview); **Bedrock Gateway** spend limits (gated preview); **AWS Continuum** (agents, threats, supply chain); **CloudWatch Observations** (preview); **AWS Context** (GA); Glue Data Catalog and Lake Formation for data governance. Sources in Section 1. | Foundry integrated tracing, evaluations, safety controls (GA); safety evaluation (preview); guardrails at agent level in Foundry Control Plane (Ignite 2025); Microsoft Purview AI data security (several preview items); Defender runtime protection for local agents (GA) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)); Entra Agent ID; Agent 365. | Agent Gateway, Semantic governance, Content security, Identity and IAM, Agent evaluation, Traces, Topology, Online monitoring ([GCP docs, accessed 2026-12-06](https://docs.cloud.google.com/gemini-enterprise-agent-platform)); Model Evaluation ([product page](https://cloud.google.com/vertex-ai)). | **Unity Catalog** (data and AI asset governance, MCP server policies); **Unity AI Gateway**; **Contextual Policies** (SQL); Agent Traces and Monitoring with **LakeWatch**; AI Guardrail ([blog, 2026-06-16](https://www.databricks.com/blog/agent-bricks-dais-2026); [HIPAA page, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)). |

### 2.11 Pricing model notes (high level)

| AWS | Azure | GCP (basics) | Databricks |
|---|---|---|---|
| Bedrock: per-token on-demand, batch, Provisioned Throughput; Legacy models can move to higher "public extended access" pricing before EOL ([lifecycle legacy, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html)). Example: Ergo $1 / $3 per M tokens ([AWS product page](https://aws.amazon.com/products/ergo/)). AgentCore: consumption-based per component (**UNVERIFIED** detail). Kiro: subscription tiers billed through AWS for enterprise ([kiro.dev billing docs](https://kiro.dev/docs/enterprise/billing/)). | Foundry Models: per-token and provisioned throughput; Agent 365 cost management (preview) ([Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)). Per-SKU detail **UNVERIFIED**. | Per-token model pricing; Vector Search priced by data size, QPS, nodes; Pipelines $0.03 per run ([product page, accessed 2026-12-06](https://cloud.google.com/vertex-ai)). Agent Engine compute rate (reported $0.085 per vCPU-hour) is secondary: **UNVERIFIED**. | DBU consumption across compute types; pay-per-token Foundation Models in Model Serving ([HIPAA page lists pay-per-token, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)). Rates **UNVERIFIED** this session. |

---

## 3. When to use which: decision rules

1. **Regulated payer on AWS with Snowflake as the warehouse**: keep Snowflake as the system of record; run model inference on Amazon Bedrock and agents on Bedrock AgentCore inside the AWS account under the AWS BAA; land shared tables as Iceberg in S3 and use Glue Data Catalog discovery of Snowflake Horizon for one catalog view ([Nov 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-data-catalog-third-party-catalog-integrations/)). Confirm the Snowflake side has its own BAA.
2. **New agent build on AWS**: start on AgentCore (Runtime, Gateway, Identity, Policy, Evaluations), not Bedrock Agents Classic, which is in maintenance.
3. **Agent must provably follow written business rules (claims, prior auth)**: put deterministic enforcement outside the model: AgentCore Policy now (GA), pilot AWS Greenlight (preview) for automated-reasoning rules; never rely on prompt instructions alone.
4. **Simple enterprise RAG over SharePoint, Confluence, S3**: AWS Managed Knowledge Base (GA) before hand-assembling Knowledge Bases plus a vector store; on Microsoft 365-centric estates, Foundry IQ with the SharePoint indexed source (GA).
5. **Lowest-cost vector storage at large scale with relaxed latency**: S3 Vectors; choose OpenSearch or Databricks Vector Search when you need high QPS or hybrid search.
6. **Claims, EOB, and fax/PDF document extraction**: Textract for deterministic OCR and forms; Bedrock Data Automation when you need schema-driven extraction across mixed modalities; on Databricks lakehouses, ai_parse_document plus ai_extract keeps the pipeline in SQL under Unity Catalog. Build a labeled golden set before choosing.
7. **Data and ML already centered on Databricks**: use Agent Bricks and Model Serving with Unity Catalog governance; enable the compliance security profile on every PHI workspace and check the regional feature table before using any AI function with PHI ([Databricks HIPAA, 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)).
8. **Microsoft 365, Entra, and Fabric-centric enterprise**: Microsoft Foundry with Foundry Agent Service, Entra Agent ID, and Purview; OpenAI models are first-party there.
9. **Gemini-first or BigQuery-centric analytics**: Gemini Enterprise Agent Platform with ADK and Agent Engine; keep PHI on GA products only (Google excludes pre-GA offerings from PHI use).
10. **Data cannot leave a facility**: evaluate Claude on-premises via AWS AI Factories, or Amazon Ergo open weights self-hosted; both are new, so plan a proof of concept, not a commitment.
11. **Cost control for many teams calling LLMs**: per-team spend limits (Bedrock Gateway, gated preview) plus fleet cost visibility; on Azure, Agent 365 cost management (preview); on Databricks, Unity AI Gateway.
12. **Model choice and lifecycle**: pin model versions, read each model card's EOL date, and plan migrations at least 6 months ahead; Bedrock retired Claude 3.x, Claude Sonnet 4, and several Nova models in 2026 ([lifecycle legacy, accessed 2026-12-06](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html)).

---

## 4. Healthcare payer lens: HIPAA eligibility and BAA coverage

General rule on all clouds: a BAA covers only the services named as in scope, and the customer still owns configuration, encryption, access control, and logging. Preview features are generally out of scope for PHI.

### 4.1 AWS

Mechanism: AWS BAA via AWS Artifact; only listed HIPAA eligible services may process PHI. List last updated 2026-11-16 ([AWS HIPAA Eligible Services Reference](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/)).

| Service | On HIPAA eligible list? | Note |
|---|---|---|
| Amazon Bedrock | Yes | Bedrock Data Automation, Knowledge Bases, Guardrails are not listed separately; treat as Bedrock features and confirm with your AWS account team. |
| Amazon Bedrock AgentCore | Yes | |
| Amazon SageMaker AI | Yes | SageMaker Unified Studio not listed by that name. |
| Amazon Textract, Comprehend, Comprehend Medical | Yes | |
| AWS Transcribe (includes AWS HealthScribe), Amazon Translate, Polly, Rekognition | Yes | Listed as "AWS Transcribe". |
| AWS HealthLake, AWS HealthOmics | Yes | |
| Amazon S3, Redshift, Athena, AWS Glue, Lake Formation, Lambda, EKS, OpenSearch Service | Yes | S3 Vectors and S3 Tables not listed separately. |
| Amazon Quick (formerly QuickSight) | Yes | Listed as "Amazon Quick"; the Nov 2026 rename to AWS Quick is not yet reflected. |
| Kiro | Yes | Excludes Kiro Web. |
| Amazon Nova Act | Yes | |
| Amazon Connect Customer, Amazon Connect Health | Yes | |
| Amazon Q Business, Amazon Kendra | Yes | Both in maintenance (no new customers). |
| Amazon Q Developer | Not found on list | |
| AWS Context, AWS Greenlight, Bedrock Gateway, Claude Managed Agents | Not on list | New or preview; do not use with PHI until listed. |
| Claude on-premises (AI Factories) | Not determined | **UNVERIFIED**. |

### 4.2 Azure

Mechanism: the HIPAA BAA is included by default in the Microsoft Product Terms through the Data Protection Addendum; no separate signature needed ([Microsoft Learn HIPAA offering, updated 2024-10-10](https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-hipaa-us)). The per-service in-scope list is in Appendix A/B of the Azure Compliance Offerings document on the Service Trust Portal ([audit scope page](https://learn.microsoft.com/en-us/azure/compliance/offerings/cloud-services-in-audit-scope)).

| Service | Status |
|---|---|
| Azure OpenAI in Foundry Models | Commonly treated as in scope; Microsoft community answers state scope is set at service level, not per model. Primary list not read this session: **UNVERIFIED**. |
| Partner and open models served in Foundry (serverless) | Not individually listed per community answers: **UNVERIFIED**. |
| Foundry Agent Service, Foundry IQ, Content Understanding, Document Intelligence, Speech | **UNVERIFIED** (check Service Trust Portal appendix). |
| Azure Databricks | HIPAA features documented by Microsoft; compliance security profile requirement wording differs between Microsoft pages ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/databricks/security/privacy/hipaa)): verify current text. |

### 4.3 Google Cloud

Mechanism: Google Cloud BAA; covered products list updated 2026-11-11; pre-GA offerings excluded from PHI unless noted ([GCP HIPAA page](https://docs.cloud.google.com/docs/security/compliance/hipaa)).

| Service | Covered? |
|---|---|
| Gemini Enterprise Agent Platform; Generative AI on Agent Platform | Yes (use regional APIs and resource locations for PHI) |
| Gemini Enterprise | Yes |
| Document AI, Document AI Warehouse | Yes |
| Speech-to-Text | Yes (do not opt in to data logging) |
| Cloud Healthcare API, BigQuery (incl. Gemini in BigQuery), Cloud Storage, GKE | Yes |
| "Vertex AI" as a standalone name | Not listed (only "Vertex AI Workbench instances") |

### 4.4 Databricks

Mechanism: enable the compliance security profile on every PHI workspace; enabling HIPAA with it means agreeing to the Databricks BAA unless a separate one exists; you also need the underlying cloud provider's BAA as applicable. Preview features are not supported for PHI except those in the regional table ([Databricks HIPAA, AWS, updated 2026-12-03](https://docs.databricks.com/aws/en/security/privacy/hipaa)).

| Feature | Listed for PHI (with regional gaps) |
|---|---|
| Serverless jobs, notebooks, SQL warehouses, Lakeflow pipelines, serverless GPU | Yes |
| Model Serving: Custom, External, pay-per-token Foundation Models, AI Gateway (v1), AI Guardrail | Yes |
| Vector Search (all tiers) | Yes |
| Agent Bricks AI Functions: ai_parse_document, ai_extract, ai_classify, others | Yes |
| Lakebase | Available under compliance security profile ([docs](https://docs.databricks.com/aws/en/oltp/projects/hipaa-compliance)) |
| Agent Bricks full agent platform, Omnigent, Databricks Sandbox | Not confirmed: **UNVERIFIED** |

---

## 5. Renamed or retired services (for automated stale-content checks)

Format: `old name` -> `current name` | type | effective date | source. Use the old-name column as the search pattern.

### 5.1 Renames

| Old name | Current name | Type | Date | Source |
|---|---|---|---|---|
| AWS DevOps Agent | AWS Ops Agent | Rename (CLI still `aws devops-agent`, secondary) | 2026-12-02 | [What's New, Dec 2026 (URL)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-constellations/) |
| Amazon Quick | AWS Quick | Rename | 2026-11-09 (secondary) | (secondary) [Classmethod, 2026-11-09](https://dev.classmethod.jp/en/articles/20261109-amazon-quick-aws-quick/) |
| Amazon Quick Suite | AWS Quick | Rename (via Amazon Quick) | 2026 | Same as above |
| Amazon Quick Sight | AWS Quick Sight | Rename | 2026-11-09 (secondary) | Same as above |
| Amazon QuickSight | AWS Quick Sight (part of AWS Quick) | Absorbed then renamed | 2025-10-09 / 2026-11-09 | [AWS HIPAA list shows "Amazon Quick [formerly Amazon QuickSight]", 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/) |
| Amazon Connect (the contact center product) | Amazon Connect Customer ("Amazon Connect" is now the family name) | Split/rename | 2026-04-28 (secondary) | [AWS HIPAA list, "formerly Amazon Connect", 2026-11-16](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/) |
| Amazon Q in Connect | agent assist (Amazon Connect Customer feature) | Rename | 2026 | (secondary) [konishi rename reference](https://hidekazu-konishi.com/entry/aws_service_renames_reference.html): **UNVERIFIED** |
| Amazon Bedrock Agents | Amazon Bedrock Agents Classic | Rename plus maintenance | 2026-06-30 | (secondary) [Classmethod, 2026-06-30](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/) |
| AWS Security Agent | Part of AWS Continuum | Absorbed | 2026-06-17 | [AWS News Blog, 2026-06-17](https://aws.amazon.com/blogs/aws/top-announcements-of-the-aws-summit-in-new-york-2026/) |
| AWS Application Migration Service | AWS Transform MGN | Rename | 2026-06-08 (secondary) | (secondary) [konishi rename reference](https://hidekazu-konishi.com/entry/aws_service_renames_reference.html) |
| Amazon SageMaker (ML service) | Amazon SageMaker AI ("Amazon SageMaker" now means the next-generation data and AI platform) | Split | 2024-12-03 | (secondary) [konishi rename reference](https://hidekazu-konishi.com/entry/aws_service_renames_reference.html) |
| Amazon CodeWhisperer | Amazon Q Developer | Absorbed | 2024-04-30 | Same as above |
| AWS Chatbot | Amazon Q Developer in chat applications | Rename | 2025-02-19 | Same as above |
| Amazon Kinesis Data Firehose | Amazon Data Firehose | Rename | 2024-02-09 | Same as above |
| Amazon AppStream 2.0 | Amazon WorkSpaces Applications | Rename | Date unconfirmed | Same as above |
| Azure AI Foundry (earlier: Azure AI Studio) | Microsoft Foundry | Rename | Ignite 2025 (2025-11-18) per secondary; exact date **UNVERIFIED** | [Microsoft Learn SDK overview, accessed 2026-12-06](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview) |
| Azure AI Services (earlier: Azure Cognitive Services) | Foundry Tools | Rename | 2025 to 2026 | [Foundry Tools page, accessed 2026-12-06](https://azure.microsoft.com/en-us/products/ai-foundry/tools) |
| Azure AI Document Intelligence (earlier: Azure Form Recognizer) | Azure Document Intelligence | Rename | 2025 to 2026 | Same as above |
| Azure AI Content Understanding | Azure Content Understanding | Rename | 2025 to 2026 | Same as above |
| Azure AI Speech / Azure AI Translator / Azure AI Vision / Azure AI Language | Azure Speech / Azure Translator / Azure Vision / Azure Language | Rename | 2025 to 2026 | Same as above |
| Azure AI Agent Service / Azure AI Foundry Agent Service | Foundry Agent Service | Rename | Ignite 2025 | [Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/) |
| Azure AI User / Azure AI Owner / Azure AI Account Owner / Azure AI Project Manager (RBAC roles) | Foundry User / Foundry Owner / Foundry Account Owner / Foundry Project Manager | Rename (role IDs unchanged) | 2025 to 2026 | [Microsoft Learn SDK overview, accessed 2026-12-06](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview) |
| Azure OpenAI Service | Azure OpenAI in Foundry Models | Rebrand | **UNVERIFIED** exact current name | Microsoft Q&A usage only |
| Project Perception | Microsoft Perception | Rename, GA | Nov 2026 | [Book of News, Nov 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/) |
| Vertex AI | Gemini Enterprise Agent Platform (marketing page titled "Gemini platform") | Rebrand | 2026-04-22 (secondary) | [GCP docs, accessed 2026-12-06](https://docs.cloud.google.com/gemini-enterprise-agent-platform); [GCP HIPAA list, 2026-11-11](https://docs.cloud.google.com/docs/security/compliance/hipaa) |
| Vertex AI Agent Engine | Agent Engine (in Gemini Enterprise Agent Platform); some secondary sources say "Agent Runtime" | Rebrand | 2026 | Same docs page: naming conflict, **UNVERIFIED** |
| Generative AI on Vertex AI | Generative AI on Agent Platform | Rebrand | 2026 | [GCP HIPAA list, 2026-11-11](https://docs.cloud.google.com/docs/security/compliance/hipaa) |
| Google Agentspace | Gemini Enterprise | Rebrand | Oct 2025 (**UNVERIFIED** date) | Gemini Enterprise appears on [GCP HIPAA list](https://docs.cloud.google.com/docs/security/compliance/hipaa) |

### 5.2 Retired, end-of-life, or maintenance

| Service or model | State | Date | Source |
|---|---|---|---|
| Amazon Bedrock Agents Classic | Maintenance (no new customers) | 2026-07-30 | (secondary) [Classmethod](https://dev.classmethod.jp/en/articles/aws-service-lifecycle-summary-20260630/) |
| Amazon Q Business | Maintenance (no new customers) | 2026-07-30 | Same as above |
| Amazon Kendra | Maintenance (no new customers) | 2026-07-30 | Same as above |
| SageMaker AI: A2I, Clarify, Debugger, GeoSpatial, Ground Truth, Model Monitor, Role Manager, Studio Lab | Maintenance (no new customers) | 2026-07-30 | Same as above |
| SageMaker AI Profiler | Sunset | Ends 2027-06-30 | Same as above |
| SageMaker Ground Truth Plus | End of support | 2026-06-30 | Same as above |
| Amazon Q Developer IDE plugins | Sunset | Ends 2027-04-30 | Same as above |
| Amazon Fraud Detector, Amazon Lookout for Equipment, Amazon FinSpace | Sunset ended | 2026-10-07 | Same as above |
| Amazon Lookout for Vision / Lookout for Metrics | End of support | 2025-10-31 / 2025-10-10 | Same as above |
| Amazon Connect Customer Voice ID | End of support | 2026-05-20 | Same as above |
| Amazon Comprehend Topic Modeling, Event Detection, Prompt Safety Classification | Maintenance | 2026-03-31 | Same as above |
| Amazon Rekognition Streaming Events, Batch Image Content Moderation | Maintenance | 2026-03-31 | Same as above |
| Amazon Nova Canvas (`amazon.nova-canvas-v1:0`) | EOL on Bedrock | 2026-09-30 | [Bedrock lifecycle legacy](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html) |
| Amazon Nova Reel (`amazon.nova-reel-v1:0`, `v1:1`) | EOL on Bedrock | 2026-09-30 | Same as above |
| Amazon Nova Sonic v1 (`amazon.nova-sonic-v1:0`) | EOL on Bedrock | 2026-09-14 | Same as above |
| Amazon Nova Premier | Reported EOL 2026-09-14 (secondary) | **UNVERIFIED** | (secondary) [eWeek](https://www.eweek.com/news/amazon-nova-ai-overhaul/) |
| Claude 3 Haiku, Claude 3 Sonnet, Claude 3.5 Sonnet (v1, v2), Claude 3.7 Sonnet | EOL on Bedrock (most Regions) | 2026-09-10 to 2026-11-27 by Region | [Bedrock lifecycle legacy](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html) |
| Claude Sonnet 4 (`anthropic.claude-sonnet-4-20250514-v1:0`) | EOL on Bedrock | 2026-10-14 | Same as above |
| Claude Opus 4.1 | Legacy; EOL | 2027-01-08 | Same as above |
| Claude Sonnet 4.5 | Legacy; EOL | 2027-04-08 (commercial), 2027-04-27 (GovCloud) | Same as above |
| Claude Opus 4.5 | Legacy; EOL | 2027-05-23 | Same as above |
| Llama 3.x, Llama 4 Maverick/Scout, DeepSeek-R1, DeepSeek-V3.1, Gemma 3, Mistral 7B, Mixtral 8x7B, Kimi K2 Thinking, Qwen3 Coder, GLM 4.7 on Bedrock | Legacy; EOL | 2027-03-30 | Same as above |
| Llama 3.1 405B, Llama 3.2 (1B, 3B, 11B, 90B) on Bedrock | EOL | 2026-07-07 | Same as above |
| Cohere Command R, Command R+ on Bedrock | EOL | 2026-08-19 | Same as above |

---

## UNVERIFIED items (summary)

- Amazon Ergo parameter counts (1.1T total / 55B active) and license name: secondary only.
- Relationship of AWS Greenlight to Bedrock Guardrails Automated Reasoning checks and AgentCore Policy.
- Claude on-premises (AI Factories) availability status and HIPAA eligibility.
- Bedrock Agents Classic, Q Business, Kendra maintenance dates: secondary (Classmethod); AWS lifecycle page did not render the table.
- Amazon Nova Premier EOL date.
- Microsoft Foundry rename effective date; Azure OpenAI current brand name; Azure AI Search current name; Microsoft Agent Framework status; Maia; Azure per-service HIPAA scope for Foundry Agent Service, Content Understanding, Document Intelligence, Speech.
- GCP: Claude and Gemini version list in Model Garden; Agent Engine vs "Agent Runtime" naming; TPU 8t / 8i availability; Agentspace to Gemini Enterprise date; Agent Engine pricing.
- Databricks: Lakebase GA; HIPAA status of Agent Bricks platform components beyond AI Functions; current MLflow and feature store product names; pricing.
