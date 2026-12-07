import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Sparkles, Shield, Database, Zap, DollarSign,
  Lock, Cloud, GitBranch, FileText, Search, Bot,
  CheckCircle, Cpu
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";

export default function Bedrock() {
  const invokeCode = `import boto3

# Placeholder: copy the exact Claude Opus 5.5 model ID (or inference profile ID)
# from the Bedrock console. Pin it and read its end-of-life date on the model card.
CLAUDE_MODEL_ID = "<your-claude-opus-5-5-bedrock-model-id>"

bedrock = boto3.client("bedrock-runtime", region_name="us-east-1")

# Converse API: one request shape across Bedrock models, with tool use.
# No temperature or top_p: current Claude models steer with adaptive thinking and effort.
response = bedrock.converse(
    modelId=CLAUDE_MODEL_ID,
    messages=[{"role": "user", "content": [{"text": "Summarize the denial reasons for claim CLM-0001 and draft a member letter"}]}],
    inferenceConfig={"maxTokens": 4096},
    toolConfig={
        "tools": [{
            "toolSpec": {
                "name": "get_claim_status",
                "description": "Read-only lookup of claim status and denial reason codes",
                "inputSchema": {"json": {
                    "type": "object",
                    "properties": {
                        "claim_id": {"type": "string"}
                    },
                    "required": ["claim_id"]
                }}
            }
        }]
    },
)

for block in response["output"]["message"]["content"]:
    print(block)`;

  const knowledgeBaseCode = `import boto3

bedrock_agent = boto3.client('bedrock-agent')

# Create a Knowledge Base with OpenSearch
response = bedrock_agent.create_knowledge_base(
    name='ProductDocumentation',
    description='Product manuals, FAQs, and support articles',
    roleArn='arn:aws:iam::123456789:role/BedrockKBRole',
    knowledgeBaseConfiguration={
        'type': 'VECTOR',
        'vectorKnowledgeBaseConfiguration': {
            # Placeholder: copy the ARN of the embedding model you chose and pin it
            'embeddingModelArn': '<your-embedding-model-arn>'
        }
    },
    storageConfiguration={
        'type': 'OPENSEARCH_SERVERLESS',
        'opensearchServerlessConfiguration': {
            'collectionArn': 'arn:aws:aoss:us-east-1:123456789:collection/xxx',
            'vectorIndexName': 'product-docs-index',
            'fieldMapping': {
                'vectorField': 'embedding',
                'textField': 'content',
                'metadataField': 'metadata'
            }
        }
    }
)

# Sync data source from S3
bedrock_agent.create_data_source(
    knowledgeBaseId=response['knowledgeBase']['knowledgeBaseId'],
    name='S3ProductDocs',
    dataSourceConfiguration={
        'type': 'S3',
        's3Configuration': {
            'bucketArn': 'arn:aws:s3:::product-docs-bucket',
            'inclusionPrefixes': ['manuals/', 'faqs/']
        }
    }
)`;

  const guardrailsCode = `import boto3

bedrock = boto3.client('bedrock')

# Create a comprehensive guardrail
response = bedrock.create_guardrail(
    name='MemberServicesGuardrail',
    description='Guardrail for a member-facing health plan assistant',
    
    # Content filtering
    contentPolicyConfig={
        'filtersConfig': [
            {'type': 'SEXUAL', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'VIOLENCE', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'HATE', 'inputStrength': 'HIGH', 'outputStrength': 'HIGH'},
            {'type': 'INSULTS', 'inputStrength': 'MEDIUM', 'outputStrength': 'MEDIUM'},
        ]
    },
    
    # Sensitive information filtering
    sensitiveInformationPolicyConfig={
        'piiEntitiesConfig': [
            {'type': 'EMAIL', 'action': 'ANONYMIZE'},
            {'type': 'PHONE', 'action': 'ANONYMIZE'},
            {'type': 'US_SOCIAL_SECURITY_NUMBER', 'action': 'BLOCK'},
            {'type': 'CREDIT_DEBIT_CARD_NUMBER', 'action': 'BLOCK'},
        ],
        'regexesConfig': [
            {
                # Example member ID format; replace with each plan's real pattern
                'name': 'MemberId',
                'pattern': '[A-Z]{3}[0-9]{9}',
                'action': 'ANONYMIZE'
            }
        ]
    },
    
    # Topic denial
    topicPolicyConfig={
        'topicsConfig': [
            {
                'name': 'CoverageDetermination',
                'definition': 'Deciding whether a service is covered or medically necessary, or approving or denying a claim or prior authorization',
                'type': 'DENY'
            },
            {
                'name': 'ClinicalAdvice',
                'definition': 'Diagnosing conditions or recommending treatments or medications',
                'type': 'DENY'
            }
        ]
    },
    
    # Contextual grounding
    contextualGroundingPolicyConfig={
        'filtersConfig': [
            {'type': 'GROUNDING', 'threshold': 0.7},
            {'type': 'RELEVANCE', 'threshold': 0.5}
        ]
    },
    
    blockedInputMessaging='I cannot process this request.',
    blockedOutputsMessaging='I cannot provide this information.'
)`;

  // Prices per 1M tokens (input / output). Claude, OpenAI and xAI rows are vendor list
  // prices from the December 2026 dossier; confirm the Bedrock price in your Region.
  const modelPricing = [
    { model: "Claude Fable 5.2", provider: "Anthropic", input: "$8", output: "$40", context: "1M", bestFor: "Hardest reasoning, long-horizon agentic work", source: "Anthropic list price" },
    { model: "Claude Opus 5.5", provider: "Anthropic", input: "$4", output: "$20", context: "1M", bestFor: "Default for most workloads (Anthropic's recommendation)", source: "Anthropic list price" },
    { model: "Claude Sonnet 5.5", provider: "Anthropic", input: "$2", output: "$10", context: "1M", bestFor: "Workhorse tier", source: "Anthropic list price" },
    { model: "Claude Haiku 5.5", provider: "Anthropic", input: "from $0.10", output: "from $0.50", context: "1M", bestFor: "High volume, low latency", source: "Anthropic list price" },
    { model: "Amazon Ergo (Ergo-1.0)", provider: "Amazon", input: "$1.00", output: "$3.00", context: "-", bestFor: "Low-cost coding and agents; open weights", source: "Bedrock price" },
    { model: "Nova 2 Lite", provider: "Amazon", input: "see Bedrock", output: "see Bedrock", context: "-", bestFor: "Retained Nova model for high-volume tasks", source: "Price not in dossier" },
    { model: "GPT-6.2 Astra / GPT-6.2 Sol", provider: "OpenAI", input: "to confirm", output: "to confirm", context: "1.05M", bestFor: "Listed on Bedrock; Daybreak programs (GPT-6 Cyber, Daybreak Blue variants) for eligible customers", source: "Bedrock price to confirm" },
    { model: "grok-4.7", provider: "xAI", input: "$2", output: "$6", context: "500K", bestFor: "Coding; listed on Bedrock", source: "xAI list price" },
  ];

  // Providers listed on the Bedrock endpoint-availability page (accessed 2026-12-06).
  const bedrockProviders = [
    "AI21", "Amazon (Nova 2, Ergo)", "Anthropic", "Cohere", "DeepSeek", "Google (Gemma)", "Luma", "Meta", "MiniMax",
    "Mistral", "Moonshot", "NVIDIA", "OpenAI (GPT-6.2 Astra and Sol, GPT-6 family, gpt-oss)", "Qwen", "Stability", "TwelveLabs", "Writer", "xAI", "Z.AI",
  ];

  const complianceFeatures = [
    { standard: "HIPAA", status: "Eligible", notes: "Under the AWS BAA; new and preview features are not covered until listed" },
    { standard: "HITRUST CSF", status: "To confirm", notes: "Confirm Bedrock is in AWS's current HITRUST scope before citing it to a client" },
    { standard: "SOC 2 Type II", status: "Certified", notes: "Security & availability" },
    { standard: "ISO 27001", status: "Certified", notes: "Information security" },
    { standard: "GDPR", status: "Compliant", notes: "EU data protection" },
    { standard: "FedRAMP", status: "Per Region", notes: "Authorization differs by Region (commercial vs GovCloud) and by model; check before committing" },
    { standard: "PCI DSS", status: "Compliant", notes: "Payment card data" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock"
        subtitle="The unified AI platform for building, deploying, and scaling agentic applications with enterprise security and compliance."
        badge="Core Platform"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/bedrock" },
          { label: "Amazon Bedrock", href: "/services/bedrock" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Updated for AWS re:Invent 2026 (Nov 30 to Dec 4, 2026) and the December 2026 model lineup.</span>
        </div>

        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="heading-overview">Overview</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Bedrock is a fully managed service that provides access to high-performing foundation models from leading AI companies through a single API. It offers a comprehensive platform for building generative AI applications with enterprise-grade security, privacy, and responsible AI capabilities.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="stat-models">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-purple-400">{bedrockProviders.length}</div>
                <p className="text-sm text-muted-foreground">Model providers listed</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="stat-regions">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-blue-400">1M</div>
                <p className="text-sm text-muted-foreground">Context on current Claude models</p>
              </CardContent>
            </Card>
            <Card className="border-green-500/30 bg-green-500/5" data-testid="stat-reduction">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-green-400">$1 / $3</div>
                <p className="text-sm text-muted-foreground">Amazon Ergo per 1M tokens</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="stat-compliance">
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-cyan-400">HIPAA</div>
                <p className="text-sm text-muted-foreground">Bedrock and AgentCore are eligible</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50" data-testid="card-key-benefits">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Cloud className="w-5 h-5 text-blue-400" />
                    <h4 className="font-semibold">Fully Managed</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">No infrastructure to maintain, automatic scaling, pay-per-use pricing model</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="w-5 h-5 text-green-400" />
                    <h4 className="font-semibold">Enterprise Security</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Prompts and outputs not used for training, VPC endpoints, KMS encryption, CloudTrail audit logging. Cross-Region inference profiles move requests between Regions; see Security & Compliance.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GitBranch className="w-5 h-5 text-purple-400" />
                    <h4 className="font-semibold">AWS Integration</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">Integration with Lambda, S3, DynamoDB, Step Functions and other AWS services</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* re:Invent 2026 */}
        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4" data-testid="section-reinvent-2026">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">What Changed at re:Invent 2026 <NewBadge /></h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Announcement</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Status</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Amazon Ergo (open weights, on Bedrock)", "Available", "Amazon's first model you can run managed or self-hosted, at $1 / $3 per 1M tokens"],
                  ["Claude Managed Agents for Amazon Bedrock", "Preview", "AWS-operated Anthropic agent harness in your AWS account, IAM access control, data not shared with Anthropic"],
                  ["Claude on-premises via AWS AI Factories", "Status not stated by AWS", "Claude through Bedrock inside your own data center, for workloads that cannot leave a facility"],
                  ["Amazon Bedrock Gateway", "Gated preview", "Dollar spend limits per user, group or IAM role across all Bedrock models; changes logged in CloudTrail"],
                  ["Smart routing (Bedrock)", "Gated preview", "Routes each request to the best-fit model within a family to cut cost; test quality before using on regulated outputs"],
                  ["OpenAI GPT-6 Cyber on Bedrock", "Eligible customers", "OpenAI models are now a normal part of the Bedrock catalog"],
                  ["AWS IAM for agents", "Preview", "Per-agent identity in IAM policies and CloudTrail"],
                  ["AWS Greenlight", "Preview", "Natural-language rules compiled to deterministic rules, enforced outside the agent"],
                ].map(([a, st, why]) => (
                  <tr key={a} className="border-b border-border/50">
                    <td className="py-2 px-3 text-foreground">{a}</td>
                    <td className="py-2 px-3 text-muted-foreground">{st}</td>
                    <td className="py-2 px-3 text-muted-foreground">{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FeatureList features={[
            "Earlier in 2026: Amazon Bedrock Managed Knowledge Base went GA (2026-06-17) and Amazon Bedrock Agents was renamed Bedrock Agents Classic, reported to be in maintenance (secondary source; AWS notice not located)",
            "New model lifecycle policy for models launched on or after 2026-09-07: each model card states an end-of-life no-sooner-than date, followed by a 6-month or 45-day Legacy period; Legacy models block new fine-tuning jobs",
            "PHI: Bedrock and AgentCore are HIPAA eligible; Bedrock Gateway, Greenlight, AWS Context and Claude Managed Agents are not yet on the list, so keep PHI off them",
          ]} />
        </section>

        {/* Foundation Models Section with Pricing Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Foundation Models & Pricing <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            Prices are per 1 million tokens, December 2026. Where the dossier gives only the vendor list price, the row says so; confirm the Bedrock price for your Region before you budget.
          </p>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-model-pricing">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead className="text-right">Input/1M</TableHead>
                    <TableHead className="text-right">Output/1M</TableHead>
                    <TableHead className="text-right">Context</TableHead>
                    <TableHead>Best For</TableHead>
                    <TableHead>Price source</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {modelPricing.map((model) => (
                    <TableRow key={model.model}>
                      <TableCell className="font-medium">{model.model}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{model.provider}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">{model.input}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{model.output}</TableCell>
                      <TableCell className="text-right text-sm">{model.context}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{model.bestFor}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{model.source}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">Anthropic Claude <NewBadge kind="updated" /></CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">Claude 5 family</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Claude Opus 5.5: recommended default for most workloads",
                  "Claude Mythos 5.2: limited access for vetted organizations (for example, the Cyber Verification Program); Bedrock availability to confirm",
                  "Claude Fable 5.2: hardest reasoning and long-horizon agent work",
                  "Claude Sonnet 5.5 and Haiku 5.5: workhorse and high-volume tiers",
                  "1M-token context and 128K output on all current models",
                  "Adaptive thinking steered by effort; extended thinking with budget_tokens (legacy) is not accepted on current models",
                  "Claude Platform on AWS is a separate route to Claude (Anthropic docs); compare its BAA and HIPAA eligibility with Bedrock before choosing (to confirm)",
                  "Legacy on Bedrock: Claude 3.x and Claude Sonnet 4 reached end of life in 2026; Claude Opus 4.1 (EOL 2027-01-08), Sonnet 4.5 (2027-04-08) and Opus 4.5 (2027-05-23) are in Legacy"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">Amazon Models <NewBadge kind="updated" /></CardTitle>
                  <Badge className="bg-amber-500/20 text-amber-300">Nova wind-down</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Amazon Ergo: open-weight agentic and coding model, $1 / $3 on Bedrock (2026-12-01)",
                  "Retained: Nova 2 Lite, Nova 2.5 Sonic (current; Nova 2 Sonic retained), Nova Multimodal Embeddings, Nova Forge, Nova Act",
                  "Retired (end of life on Bedrock): Nova Canvas and Reel (2026-09-30), Nova Sonic v1 (2026-09-14); Nova Premier and Omni reported wound down (not on the AWS EOL table)",
                  "Nova Pro, Lite and Micro (v1): active, no EOL announced; plan a move",
                  "See the Nova page for the full status table"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Other Providers on Bedrock</CardTitle>
                  <Badge className="bg-green-500/20 text-green-300">Multi-vendor</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">{bedrockProviders.join(", ")}.</p>
                <FeatureList features={[
                  "OpenAI: GPT-6.2 Astra and GPT-6.2 Sol listed on Bedrock; Daybreak programs (GPT-6 Cyber, Daybreak Blue variants) for eligible customers; Bedrock price to confirm",
                  "GPT-6.1 Sol and GPT-6 Sol remain listed but are superseded by GPT-6.2 Sol; they follow OpenAI's own deprecation terms, not a Bedrock minimum-availability date (Bedrock model lifecycle page)",
                  "xAI Grok 4.3, 4.6 and 4.7 listed",
                  "Gemini models are not in the Bedrock provider list (Google is listed for Gemma)"
                ]} />
              </CardContent>
            </Card>

            <Card className="border-slate-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Legacy Open Models on Bedrock</CardTitle>
                  <Badge className="bg-slate-500/20 text-slate-300">Plan migrations</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Legacy, EOL 2027-03-30: Llama 3.x, Llama 4 Maverick and Scout, DeepSeek-R1, DeepSeek-V3.1, Gemma 3, Mistral 7B, Mixtral 8x7B, Kimi K2 Thinking, Qwen3 Coder, GLM 4.7",
                  "Retired 2026-07-07: Llama 3.1 405B and Llama 3.2",
                  "Retired 2026-08-19: Cohere Command R and Command R+",
                  "Plan migrations at least 6 months before a model's end-of-life date"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={invokeCode} language="python" title="Converse API with Tool Use (placeholder model ID)" /></div>
        </section>

        {/* Bedrock Data Automation */}
        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4" data-testid="section-data-automation">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            Document AI: Bedrock Data Automation and Textract <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-4">
            Document extraction is the core payer workload: claims, faxed prior authorization requests, EOBs, appeals and medical records.
          </p>
          <FeatureList features={[
            "Bedrock Data Automation (GA 2025-03-03): documents, images, audio and video to schema-defined output",
            "Use Amazon Textract for deterministic OCR, forms and tables; use Bedrock Data Automation for mixed formats and schema-driven extraction",
            "Build a labeled golden set of real documents per form type before choosing, and measure field-level accuracy, not page-level",
            "Textract is on the AWS HIPAA eligible list (updated 2026-11-16); Data Automation is not listed separately, so treat it as a Bedrock feature and confirm with your AWS account team",
          ]} />
        </section>

        {/* Bedrock Agents Classic (legacy) note */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Bot className="w-6 h-6 text-cyan-400" />
            Bedrock Agents Classic (legacy) <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground">
            Amazon Bedrock Agents was renamed Bedrock Agents Classic and is reported to be in maintenance, with no new customers after 2026-07-30 (secondary source; confirm with your account team). Keep existing Classic agents running and plan a move. Start new builds on <a href="/services/agentcore" className="text-primary underline">Amazon Bedrock AgentCore</a>, or on Claude Managed Agents for Amazon Bedrock (preview, not HIPAA-listed) when Claude is the chosen model.
          </p>
        </section>

        {/* Knowledge Bases Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            Knowledge Bases (Managed RAG)
          </h2>
          <p className="text-muted-foreground mb-6">
            Fully managed Retrieval-Augmented Generation (RAG) service. Connect agents to your enterprise data without building custom infrastructure. Automatic chunking, embedding, and retrieval.
          </p>
          <div className="mb-6 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4">
            <div className="mb-2"><NewBadge /></div>
            <p className="text-sm text-muted-foreground">
              Amazon Bedrock Managed Knowledge Base (GA 2026-06-17) is the fully managed option: 6 connectors, managed vector storage, Smart Parsing and an Agentic Retriever, with automatic sync scheduling added 2026-09-04. For simple RAG over SharePoint, Confluence or S3, start here before hand-assembling Knowledge Bases plus a vector store. For the lowest-cost vector storage at scale, Amazon S3 Vectors is GA (2025-12-02) and integrates with Knowledge Bases.
            </p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Data Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Amazon S3 (documents, PDFs, HTML)",
                  "Confluence pages and spaces",
                  "SharePoint sites",
                  "Salesforce records",
                  "Custom data sources via API"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Vector Stores</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Amazon S3 Vectors (GA 2025-12-02, lowest cost at scale)",
                  "Amazon OpenSearch Serverless",
                  "Pinecone",
                  "Redis Enterprise",
                  "MongoDB Atlas",
                  "Amazon Aurora PostgreSQL (pgvector)"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-border/50 mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Retrieval Strategies</CardTitle>
              <CardDescription>Choose the optimal strategy for your use case</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Search className="w-4 h-4 text-blue-400" />
                    Semantic Search
                  </h4>
                  <p className="text-sm text-muted-foreground">Vector similarity for conceptual matching. Best for natural language questions.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-green-400" />
                    Hybrid Search
                  </h4>
                  <p className="text-sm text-muted-foreground">Combines semantic + keyword search. Best for technical documents with specific terms.</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    Re-ranking
                  </h4>
                  <p className="text-sm text-muted-foreground">Cross-encoder reranking for precision. Best for high-stakes applications.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={knowledgeBaseCode} language="python" title="Creating a Knowledge Base with OpenSearch" /></div>
        </section>

        {/* Guardrails Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Guardrails
          </h2>
          <p className="text-muted-foreground mb-6">
            Implement responsible AI safeguards for your applications. Guardrails provide content filtering, PII protection, topic controls, and contextual grounding, all configurable per use case.
          </p>
          <p className="text-muted-foreground mb-6">
            <NewBadge className="mr-2" />
            Bedrock Guardrails is now integrated into AgentCore policy (2026-06-17). Guardrails also offers Automated Reasoning checks, which validate a response against a formal policy (for example, a benefit rule) and report which rule passed or failed. For agents that must provably follow business rules, put deterministic enforcement outside the model: AgentCore Policy (GA) now, and pilot AWS Greenlight (preview). AWS has not stated how Greenlight relates to Automated Reasoning checks.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Content Filtering</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Violence detection",
                  "Hate speech blocking",
                  "Sexual content filters",
                  "Configurable thresholds"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">PII Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "SSN and card number blocking",
                  "Email/phone anonymization",
                  "Custom regex patterns",
                  "Action: block or mask"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Topic Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Denied topic definitions",
                  "Coverage or medical-necessity decisions",
                  "Clinical advice",
                  "Custom topic rules"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Grounding Checks</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Factual accuracy validation",
                  "Source attribution",
                  "Hallucination detection",
                  "Relevance scoring"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={guardrailsCode} language="python" title="Member-facing guardrail (payer example)" /></div>
        </section>

        {/* Optimization Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-400" />
            Cost Optimization <NewBadge kind="updated" />
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Prompt Caching</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cache repeated prompt prefixes (system prompts, RAG context). Across vendors, cache reads now cost as little as 2.5% of the input price.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Right-size the Model</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Route easy steps to a small model (Claude Haiku 5.5, Amazon Ergo) and keep frontier models for the hard steps. Distillation and fine-tuning are options once a golden set proves the gap.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Provisioned Throughput and Batch</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Bedrock prices on-demand per token, batch, and Provisioned Throughput for reserved capacity. Legacy models can move to higher extended-access pricing before end of life.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/40 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">Spend Limits</CardTitle>
                  <NewBadge />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Bedrock Gateway (gated preview) sets dollar limits per user, group or IAM role across all Bedrock models; smart routing (gated preview) picks the cheapest fit within a model family. Pair with AgentCore fleet cost visibility for chargeback.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-green-400" />
            Security & Compliance <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-4">
            Bedrock does not use prompts or outputs to train models. Compliance scope is per service and per Region, so check AWS Artifact for the Region you deploy in.
          </p>
          <div className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4 text-sm text-muted-foreground" data-testid="note-cross-region">
            <span className="font-medium text-foreground">Data residency:</span> cross-Region inference profiles move requests between Regions, and global profiles can route outside the US. For PHI, use a US geographic profile, or in-Region on-demand, and confirm the Regions are in your BAA scope.
          </div>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-compliance">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Standard</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complianceFeatures.map((item) => (
                  <TableRow key={item.standard}>
                    <TableCell className="font-medium">{item.standard}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Data Privacy</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Customer data never used for training",
                  "VPC endpoints for network isolation",
                  "AWS PrivateLink support",
                  "Region choice: cross-Region profiles route requests to other Regions; use a US geographic profile or in-Region for PHI"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Access Control</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "IAM policies for fine-grained access",
                  "KMS encryption (customer-managed)",
                  "CloudTrail audit logging",
                  "Resource-based policies"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* When to Use Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-yellow-400" />
            Model Selection Guide <NewBadge kind="updated" />
          </h2>
          
          <div className="space-y-4">
            {[
              { name: "Claude Opus 5.5", border: "border-blue-500/30", badge: "bg-blue-500/20 text-blue-300", use: "Default for most workloads: reasoning, document analysis, agents", strengths: "1M context, effort control, Anthropic's recommended default", consider: "Claude Fable 5.2 for the hardest long-horizon work; Haiku 5.5 for high volume" },
              { name: "Claude Haiku 5.5", border: "border-purple-500/30", badge: "bg-purple-500/20 text-purple-300", use: "High-volume classification, extraction and routing steps", strengths: "From $0.10 / $0.50 per 1M tokens (list), 1M context", consider: "Validate quality on your golden set before switching a step down" },
              { name: "Amazon Ergo", border: "border-green-500/30", badge: "bg-green-500/20 text-green-300", use: "Cost-sensitive coding and agent workloads; self-hosting when data cannot leave a facility", strengths: "$1 / $3 per 1M tokens on Bedrock, open weights, Zero Data Retention on Bedrock", consider: "New in December 2026: run a proof of concept first" },
              { name: "Embedding model", border: "border-orange-500/30", badge: "bg-orange-500/20 text-orange-300", use: "RAG systems, semantic search, vector storage", strengths: "Pick from the Bedrock catalog, or let Managed Knowledge Base manage it", consider: "Pin the version; changing it means re-embedding the corpus" },
            ].map((m) => (
              <Card key={m.name} className={m.border}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 flex-wrap">
                    <Badge className={`${m.badge} shrink-0`}>{m.name}</Badge>
                    <div className="flex-1 min-w-[200px]">
                      <p className="text-muted-foreground mb-2">{m.use}</p>
                      <p className="text-sm"><span className="font-medium text-green-400">Strengths:</span> {m.strengths}</p>
                      <p className="text-sm"><span className="font-medium text-yellow-400">Consider:</span> {m.consider}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">When not to use Bedrock <NewBadge /></CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "The model you need is not in the Bedrock catalog: Gemini is not listed (Gemma is), so Gemini work runs on Google Cloud",
                  "The model is listed but gated: confirm access for Claude Mythos 5.2 and the OpenAI Daybreak programs before you design around them",
                  "The client's data platform is Databricks or Microsoft Fabric and governance lives there: serving models in that platform can avoid a second copy of PHI",
                  "Data cannot leave a facility: look at Claude on premises through AWS AI Factories or self-hosted open weights (Amazon Ergo) instead of the regional service",
                  "For each case, check the service is on the client's BAA and the AWS HIPAA-eligible list before any PHI flows"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
