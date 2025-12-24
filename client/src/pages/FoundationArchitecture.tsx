import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Shield, Eye, Lock, Key, UserCheck, AlertTriangle, Activity, BarChart3, MessageSquare, DollarSign, Layers, Server, Laptop, Building2, Workflow, Mic, Monitor, FileText, Globe, Cog, Database, Router, Bot, Cloud } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function FoundationArchitecture() {
  return (
    <PageLayout>
      <ContentPage
        title="Foundation Architecture"
        subtitle="Enterprise-grade architecture pillars for building secure, observable, and scalable agentic AI systems."
        badge="Architecture Reference"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/foundation" },
          { label: "Foundation", href: "/architecture/foundation" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Two Foundational Pillars</h2>
          <p className="text-muted-foreground mb-6">
            Every enterprise agentic AI deployment must be built on two foundational pillars: Security and Observability. These pillars ensure your AI systems are trustworthy, compliant, and maintainable at scale.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Security Pillar</CardTitle>
                    <Badge className="mt-1 bg-red-500/20 text-red-300">Trust & Compliance</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Comprehensive security controls that protect your AI systems and ensure compliance with enterprise policies.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Observability Pillar</CardTitle>
                    <Badge className="mt-1 bg-blue-500/20 text-blue-300">Insights & Control</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete visibility into AI system behavior, performance, and quality for continuous improvement.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" data-testid="section-logical-architecture">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Logical Architecture Layers</h2>
          <p className="text-muted-foreground mb-6">
            Enterprise agentic AI systems are built as a layered architecture, with each layer providing specific capabilities. From workflow orchestration at the top to infrastructure at the bottom, understanding these layers helps you design, build, and operate production-ready AI agents.
          </p>
          
          <div className="space-y-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-workflow-layer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center shrink-0">
                    <Workflow className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 1: Workflow Orchestration</CardTitle>
                    <Badge variant="outline" className="mt-1">Top Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The workflow layer orchestrates multi-step processes, connecting agents to business logic. It defines how data flows between systems, when agents are triggered, and how results are processed.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Flow & Logic</h4>
                    <FeatureList features={[
                      "Flow Builder: Visual DAG design for multi-step workflows",
                      "Classify: Route requests based on intent (95%+ accuracy)",
                      "Condition: If-then-else branching logic",
                      "Data Mapping: Transform schemas between systems"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Document Processing</h4>
                    <FeatureList features={[
                      "Email: Parse, classify, auto-respond (Gmail, Outlook)",
                      "Excel Parser: Extract tables, formulas, named ranges",
                      "Doc Parser: PDF, Word, PowerPoint extraction",
                      "Code Editor: In-workflow code transformations"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Integration</h4>
                    <FeatureList features={[
                      "API: REST/GraphQL connectors with auth",
                      "SFTP: Secure file transfer for batch processing",
                      "Upload: File ingestion with validation",
                      "Data Format: JSON, XML, CSV transformations"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-purple-500/10 rounded-md">
                  <p className="text-xs text-muted-foreground">
                    <strong>Enterprise Integrations:</strong> Oracle, Salesforce, PEGA, ServiceNow, Microsoft Dynamics 365, Snowflake, DocuSign, OneDrive. These connectors enable agents to read/write enterprise data securely.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-agent-types">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 2: Specialized Agent Types</CardTitle>
                    <Badge variant="outline" className="mt-1">Agent Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Different domains require specialized agent capabilities. Each agent type is optimized for its modality (voice, UI, documents, web) with domain-specific tools and processing pipelines.
                </p>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Agent Type</TableHead>
                        <TableHead>Core Capabilities</TableHead>
                        <TableHead>Key Components</TableHead>
                        <TableHead>Use Cases</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Mic className="w-4 h-4 text-purple-400" />
                            Voice Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Real-time speech processing, telephony integration, conversation flow</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Pipecat framework, TTS (Cartesia, ElevenLabs), Transport (Daily.co), Telephony (Twilio), Data Schema, Call Settings</TableCell>
                        <TableCell className="text-sm">Call centers, voice assistants, IVR replacement, meeting bots</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Monitor className="w-4 h-4 text-blue-400" />
                            UI Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Browser automation, element detection, visual understanding</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Element Inspector, Workflow/Action mapping, Health Checker, Bolt.diy, Visual Designer, Chat Interface, Workbench</TableCell>
                        <TableCell className="text-sm">RPA automation, testing, legacy system integration, form filling</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-green-400" />
                            Doc & RAG Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Document understanding, semantic search, knowledge extraction</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Semantic Chunking, Reranking Vectors, Image Rotate/Crop, Qdrant Vector DB, ColBERT Embedding, Colqwen Embedding, LLM Extractive</TableCell>
                        <TableCell className="text-sm">Knowledge bases, document Q&A, contract analysis, research</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-orange-400" />
                            Web Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Web automation, data extraction, multi-page navigation</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Web Automation, Data Extraction, Task Reasoning, Browser Use, WebSocket, Remote Web (Anchor), LLM Extractive</TableCell>
                        <TableCell className="text-sm">Web scraping, competitive analysis, price monitoring, data collection</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Cog className="w-4 h-4 text-red-400" />
                            Rule Builder
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Business rules, validation, code generation, condition logic</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Validation, Trigger Actions, Generate Condition, LangChain integration, Generate Code, Test Generated Code, LLM Generate</TableCell>
                        <TableCell className="text-sm">Compliance automation, policy enforcement, business logic, rule engines</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="card-observability-layer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shrink-0">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 3: Observability & Evaluations</CardTitle>
                    <Badge variant="outline" className="mt-1">Monitoring Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Production agents require comprehensive monitoring, evaluation, and alerting. This layer tracks agent behavior, measures quality, and enables continuous improvement through automated evaluation pipelines.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Monitoring</h4>
                    <FeatureList features={[
                      "Latency tracking (p50, p95, p99 percentiles)",
                      "Token usage and cost attribution",
                      "Error rates and failure analysis",
                      "Agent step-by-step tracing"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Evaluations</h4>
                    <FeatureList features={[
                      "Accuracy: Answer correctness vs ground truth",
                      "Efficiency: Tokens/steps per task completion",
                      "Faithfulness: Grounding in retrieved context",
                      "Relevance: Context quality for RAG"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Alerting & Notification</h4>
                    <FeatureList features={[
                      "Threshold-based alerts (latency > 5s)",
                      "Anomaly detection (quality score drops)",
                      "PagerDuty, Slack, email integrations",
                      "Automated escalation workflows"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-cyan-500/10 rounded-md flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-muted-foreground font-medium">Key Tools:</span>
                  <Badge variant="outline" className="text-xs">OpenTelemetry</Badge>
                  <Badge variant="outline" className="text-xs">Langfuse</Badge>
                  <Badge variant="outline" className="text-xs">LangSmith</Badge>
                  <Badge variant="outline" className="text-xs">Weights & Biases</Badge>
                  <Badge variant="outline" className="text-xs">AgentCore Evaluations</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-500/30 bg-green-500/5" data-testid="card-database-builder">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shrink-0">
                    <Database className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 4: Database Builder</CardTitle>
                    <Badge variant="outline" className="mt-1">Data Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Agents need to read, write, and transform data across multiple databases. The database builder layer provides unified access, schema management, and natural language interfaces for data operations.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Database Access</h4>
                    <FeatureList features={[
                      "Connection pooling and management",
                      "Multi-database support (Postgres, MySQL, MongoDB)",
                      "Read replicas for query scaling",
                      "Credential vault integration"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Data Operations</h4>
                    <FeatureList features={[
                      "Text-to-SQL generation (natural language queries)",
                      "Schema introspection and documentation",
                      "Data validation and type checking",
                      "Batch operations for bulk processing"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Management</h4>
                    <FeatureList features={[
                      "Database Transfer: Cross-DB sync",
                      "Import/Export: CSV, JSON, Parquet",
                      "Chat Interface: NL queries to SQL",
                      "One-Click Deployment: Managed setup"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5" data-testid="card-ai-proxy">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0">
                    <Router className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 5: AI Proxy / Gateway</CardTitle>
                    <Badge variant="outline" className="mt-1">Gateway Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The AI proxy layer sits between your agents and LLM providers. It handles routing, caching, rate limiting, and security - essential for production deployments with multiple models and high traffic.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Traffic Management</h4>
                    <FeatureList features={[
                      "Routing: Model selection based on cost/latency",
                      "Cache: Semantic caching (30-70% cost reduction)",
                      "Retry: Automatic retry with exponential backoff",
                      "Rate Limiting: Per-user, per-model quotas"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Security & Compliance</h4>
                    <FeatureList features={[
                      "Audit: Full request/response logging",
                      "Guardrails: Content filtering, PII redaction",
                      "Authentication: API key management",
                      "Encryption: TLS 1.3, at-rest encryption"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Fallback & Resilience</h4>
                    <FeatureList features={[
                      "Model fallback chains (GPT-4 to Claude)",
                      "Circuit breakers for provider outages",
                      "Load balancing across regions",
                      "Timeout management (default: 30s)"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-orange-500/10 rounded-md flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-muted-foreground font-medium">Key Tools:</span>
                  <Badge variant="outline" className="text-xs">Kong AI Gateway</Badge>
                  <Badge variant="outline" className="text-xs">LiteLLM Proxy</Badge>
                  <Badge variant="outline" className="text-xs">Portkey</Badge>
                  <Badge variant="outline" className="text-xs">AWS Bedrock Gateway</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-pink-500/30 bg-pink-500/5" data-testid="card-llm-models">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 6: LLM & Models</CardTitle>
                    <Badge variant="outline" className="mt-1">Model Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The model layer provides access to foundation models from multiple providers. Choose based on capability, cost, latency, and compliance requirements. Most production systems use multiple models.
                </p>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provider</TableHead>
                        <TableHead>Key Models</TableHead>
                        <TableHead>Strengths</TableHead>
                        <TableHead>Pricing (per 1M tokens)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">OpenAI</TableCell>
                        <TableCell className="text-sm">GPT-4o, GPT-4o-mini, o1, o3</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Broad capabilities, vision, function calling</TableCell>
                        <TableCell className="text-sm">$2.50-$15 input, $10-$60 output</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Anthropic</TableCell>
                        <TableCell className="text-sm">Claude Sonnet 4, Claude Haiku, Opus</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Long context (200K), coding, safety</TableCell>
                        <TableCell className="text-sm">$0.25-$15 input, $1.25-$75 output</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Google</TableCell>
                        <TableCell className="text-sm">Gemini 2.5 Pro, Gemini Flash</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Multimodal, long context (1M tokens)</TableCell>
                        <TableCell className="text-sm">$1.25-$2.50 input, $5-$10 output</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Meta</TableCell>
                        <TableCell className="text-sm">Llama 3.1 70B, Llama 3.1 405B</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Open source, self-hostable, fine-tunable</TableCell>
                        <TableCell className="text-sm">$0.50-$5 (hosted), free (self-hosted)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Hugging Face</TableCell>
                        <TableCell className="text-sm">Mixtral, Phi-3, custom models</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Model variety, fine-tuning, inference endpoints</TableCell>
                        <TableCell className="text-sm">Varies by model and instance</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-500/30 bg-slate-500/5" data-testid="card-db-hosting">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center shrink-0">
                    <Cloud className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 7: Database & Hosting</CardTitle>
                    <Badge variant="outline" className="mt-1">Infrastructure Layer</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The infrastructure layer provides compute, storage, and networking for your agentic AI systems. Choose based on existing infrastructure, compliance requirements, and global distribution needs.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">AWS</h4>
                    <FeatureList features={[
                      "Bedrock for models",
                      "Lambda for agents",
                      "OpenSearch for vectors",
                      "RDS/DynamoDB for data"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">Azure</h4>
                    <FeatureList features={[
                      "Azure OpenAI Service",
                      "Azure Functions",
                      "Cognitive Search",
                      "Cosmos DB"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">Google Cloud</h4>
                    <FeatureList features={[
                      "Vertex AI for models",
                      "Cloud Run for agents",
                      "Vector Search",
                      "AlloyDB / BigQuery"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">Supabase</h4>
                    <FeatureList features={[
                      "pgvector for embeddings",
                      "Edge Functions",
                      "Realtime subscriptions",
                      "Auth + Storage"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Security Pillar Components</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Key className="w-5 h-5 text-purple-400" />
                  Identity & Auth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "OAuth 2.0 / OIDC integration",
                  "AgentCore Identity service",
                  "Connect to IdP (Okta, Entra, Cognito)",
                  "Agent identity management",
                  "Token-based authentication"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-blue-400" />
                  Access Control
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Role-based access control (RBAC)",
                  "Fine-grained permissions",
                  "Resource-level policies",
                  "Cross-agent authorization",
                  "Least privilege enforcement"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  Guardrails
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Bedrock Guardrails integration",
                  "Content filtering (toxicity, hate)",
                  "PII redaction for GDPR/HIPAA",
                  "Topic restrictions",
                  "Prompt injection detection"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  Risk Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Threat modeling for AI systems",
                  "Vulnerability assessment",
                  "Incident response procedures",
                  "Data loss prevention",
                  "Model output validation"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="w-5 h-5 text-green-400" />
                  Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policy-as-code enforcement",
                  "Audit logging and trails",
                  "Compliance reporting",
                  "Model registry controls",
                  "Change management"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Observability Pillar Components</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-400" />
                  Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Real-time health dashboards",
                  "Error rate tracking",
                  "Latency percentiles (P50/P95/P99)",
                  "Throughput metrics",
                  "Resource utilization"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Tracing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "OpenTelemetry instrumentation",
                  "Distributed trace correlation",
                  "Multi-agent request flows",
                  "Tool call tracking",
                  "Span attribute enrichment"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  User Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Explicit ratings (thumbs, stars)",
                  "User comments collection",
                  "Implicit signals (abandonment)",
                  "Satisfaction scoring",
                  "Feedback loop integration"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-400" />
                  Evaluation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "AgentCore Evaluations (13 evaluators)",
                  "Quality metrics tracking",
                  "Offline/online evaluation",
                  "A/B testing framework",
                  "Regression detection"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-yellow-400" />
                  Cost Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Per-request cost attribution",
                  "Per-user cost breakdown",
                  "Per-agent cost analysis",
                  "Budget alerts and limits",
                  "Optimization recommendations"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Core Architecture Layers</h2>
          
          <div className="space-y-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Laptop className="w-5 h-5 text-purple-400" />
                  Client Access Layer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Multiple entry points for users and applications to interact with your agentic AI systems.
                </p>
                <div className="grid gap-4 md:grid-cols-5">
                  {[
                    { label: "Web Clients", desc: "Browser-based interfaces" },
                    { label: "IDEs", desc: "Developer tools integration" },
                    { label: "Local Apps", desc: "Desktop applications" },
                    { label: "Playground", desc: "Testing environment" },
                    { label: "Enterprise Apps", desc: "Business integrations" }
                  ].map((item) => (
                    <div key={item.label} className="text-center p-3 rounded-lg bg-background/50 border border-border/50">
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  Orchestration Layer (Gateway)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Central control plane that routes, authenticates, and manages all AI requests.
                </p>
                <div className="grid gap-4 md:grid-cols-4">
                  <FeatureList features={["API Gateway", "Authentication"]} />
                  <FeatureList features={["Load Balancing", "Rate Limiting"]} />
                  <FeatureList features={["Request Routing", "Caching"]} />
                  <FeatureList features={["Policy Enforcement", "Logging"]} />
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="w-5 h-5 text-cyan-400" />
                  Runtime Layer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Execution environment where agents, models, and tools operate.
                </p>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <h4 className="font-medium mb-2 text-sm">Compute</h4>
                    <FeatureList features={["EKS/ECS clusters", "Lambda functions", "SageMaker endpoints"]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-sm">Storage</h4>
                    <FeatureList features={["Vector databases", "Knowledge bases", "Session stores"]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-sm">AI Services</h4>
                    <FeatureList features={["Bedrock models", "Custom models", "Tool integrations"]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Implementation Tips</h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-400" />
                    Security Best Practices
                  </h4>
                  <FeatureList features={[
                    "Use AgentCore Identity for OAuth 2.0 integration",
                    "Connect to existing IdP (Okta, Entra, Cognito)",
                    "Enable Bedrock Guardrails for content filtering",
                    "Configure PII redaction for GDPR/HIPAA compliance",
                    "Implement least-privilege access for all agents"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-blue-400" />
                    Observability Best Practices
                  </h4>
                  <FeatureList features={[
                    "Enable OpenTelemetry tracing from day one",
                    "Use AgentCore Evaluations (13 pre-built evaluators)",
                    "Tag all resources for cost allocation",
                    "Implement caching to reduce costs",
                    "Set up CloudWatch alarms for anomaly detection"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
