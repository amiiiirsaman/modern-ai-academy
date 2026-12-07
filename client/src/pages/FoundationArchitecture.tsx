import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Shield, Eye, Lock, Key, UserCheck, AlertTriangle, Activity, BarChart3, MessageSquare, DollarSign, Layers, Server, Laptop, Building2, Workflow, Mic, Monitor, FileText, Globe, Cog, Database, Router, Bot, Cloud, ArrowDown } from "lucide-react";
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
            Enterprise agentic AI systems are built as a layered architecture, with each layer providing specific capabilities. Upper layers depend on lower layers; lower layers never depend on higher ones. Security and Observability are cross-cutting concerns that touch all layers.
          </p>
          
          {/* Architecture Overview Diagram */}
          <Card className="border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-blue-500/5 mb-6">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Architecture Overview</h3>
              <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                {/* Main Layer Stack */}
                <div className="flex-1 space-y-2">
                  <div className="p-3 bg-purple-500/20 rounded-md text-center border border-purple-500/30">
                    <span className="font-medium text-purple-300">L1: Workflow & Integration</span>
                  </div>
                  <div className="p-3 bg-blue-500/20 rounded-md text-center border border-blue-500/30">
                    <span className="font-medium text-blue-300">L2: Agent & Domain Services</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-green-500/20 rounded-md text-center border border-green-500/30">
                      <span className="font-medium text-green-300 text-sm">L4: Data & Persistence</span>
                    </div>
                    <div className="flex-1 p-3 bg-orange-500/20 rounded-md text-center border border-orange-500/30">
                      <span className="font-medium text-orange-300 text-sm">L5: AI Gateway</span>
                    </div>
                  </div>
                  <div className="p-3 bg-pink-500/20 rounded-md text-center border border-pink-500/30">
                    <span className="font-medium text-pink-300">L6: Model & Inference</span>
                  </div>
                  <div className="p-3 bg-slate-500/20 rounded-md text-center border border-slate-500/30">
                    <span className="font-medium text-slate-300">L7: Platform & Infrastructure</span>
                  </div>
                </div>
                {/* Side Pillar */}
                <div className="lg:w-32 p-3 bg-cyan-500/20 rounded-md border border-cyan-500/30 flex items-center justify-center">
                  <span className="font-medium text-cyan-300 lg:writing-mode-vertical text-center">L3: Observability & Quality</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                <strong>Dependency Rule:</strong> Upper layers call down to lower layers. L3 (Observability) instruments all layers via telemetry.
              </p>
            </CardContent>
          </Card>
          
          <div className="space-y-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-workflow-layer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center shrink-0">
                    <Workflow className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 1: Workflow & Integration Layer</CardTitle>
                    <Badge variant="outline" className="mt-1">Application</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Coordinates end-to-end workflows and external integrations. Exposed to UIs and external systems via REST/GraphQL, webhooks, events, and file/SFTP channels.
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Workflow before agent:</strong> deterministic workflows with models inside individual steps carry most production value. Use an agent (the model chooses the next step) only where the path truly varies per case.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Down To</h4>
                    <FeatureList features={[
                      "Calls Agent & Domain Services (L2) as workflow steps",
                      "Invokes AI Gateway (L5) for lightweight LLM calls",
                      "Reads/writes via Data Layer (L4) for state & audit"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up To Clients</h4>
                    <FeatureList features={[
                      "REST/GraphQL APIs for web & mobile",
                      "Webhooks for event-driven triggers",
                      "File/SFTP channels for batch processing"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Capabilities</h4>
                    <FeatureList features={[
                      "Idempotency + retry strategy per step",
                      "Versioned workflows & blue/green rollout",
                      "Central error-handling & compensation (sagas)"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-purple-500/10 rounded-md">
                  <p className="text-xs text-muted-foreground">
                    <strong>Enterprise Integrations:</strong> Oracle, Salesforce, PEGA, ServiceNow, Microsoft Dynamics 365, Snowflake, DocuSign, OneDrive.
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
                    <CardTitle className="text-lg">Layer 2: Agent & Domain Services Layer</CardTitle>
                    <Badge variant="outline" className="mt-1">Service / Domain</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Encapsulates agent behaviors and domain rules behind APIs. Invoked from Workflow Layer with clear request/response contracts.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up To L1</h4>
                    <FeatureList features={[
                      "Invoked as services from Workflow Layer",
                      "Clear request/response contracts",
                      "Contract tests between L1 and L2"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Down To L4-L6</h4>
                    <FeatureList features={[
                      "Uses AI Gateway (L5) for all model calls, including embeddings",
                      "Uses Data Layer (L4) for domain state & RAG",
                      "Reaches tools only through the tool gateway (L5)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Capabilities</h4>
                    <FeatureList features={[
                      "Agent runtime: AgentCore Runtime or harness (AWS), Foundry Agent Service, Agent Engine",
                      "Memory: AgentCore Memory, scoped per user and tenant",
                      "Human review queue as an explicit component, not an afterthought"
                    ]} />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Agent Type</TableHead>
                        <TableHead>Core Capabilities</TableHead>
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
                        <TableCell className="text-sm">Real-time speech, telephony integration, conversation flow</TableCell>
                        <TableCell className="text-sm">Call centers, IVR replacement, meeting bots</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Monitor className="w-4 h-4 text-blue-400" />
                            UI Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Browser automation, element detection, visual understanding</TableCell>
                        <TableCell className="text-sm">RPA, testing, legacy system integration</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-green-400" />
                            Doc & RAG Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Document understanding, semantic search, knowledge extraction</TableCell>
                        <TableCell className="text-sm">Knowledge bases, document Q&A, research</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-orange-400" />
                            Web Agent
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Web automation, data extraction, multi-page navigation</TableCell>
                        <TableCell className="text-sm">Web scraping, competitive analysis, monitoring</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <Cog className="w-4 h-4 text-red-400" />
                            Rule Builder
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">Business rules, validation, code generation</TableCell>
                        <TableCell className="text-sm">Compliance, policy enforcement, rule engines</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5" data-testid="card-agent-platform">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">Agent Platform Components (in L2 and L5) <NewBadge /></CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The pieces that make a 2026 agent architecture different from a 2023 chatbot. Name an owner for each one.
                </p>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Component</TableHead>
                        <TableHead>AWS</TableHead>
                        <TableHead>Azure</TableHead>
                        <TableHead>Google Cloud</TableHead>
                        <TableHead>Databricks</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        ["Agent runtime (L2)", "AgentCore Runtime; AgentCore harness (GA 2026-06-17)", "Foundry Agent Service", "Agent Engine", "Agent Bricks"],
                        ["Tool gateway and MCP (L5)", "AgentCore Gateway", "Foundry Agent Service tools", "Agent Gateway", "Unity Catalog MCP, Unity AI Gateway"],
                        ["Agent identity (L5/L7)", "AgentCore Identity; AWS IAM for agents (preview)", "Entra Agent ID", "Agent Identity", "Unity Catalog permissions"],
                        ["Policy outside the model (L5)", "AgentCore Policy (Cedar, GA 2026-03-03); AWS Greenlight (preview)", "Foundry guardrails, Agent 365", "Agent Gateway policies", "Contextual Policies"],
                        ["Memory (L2/L4)", "AgentCore Memory", "Foundry Agent Service (memory features to confirm)", "Memory Bank", "Lakebase agent memory"],
                        ["Human review queue (L1/L2)", "Built by you (Step Functions task tokens plus a review UI)", "Built by you", "Built by you", "Built by you"],
                      ].map(([c, ...cells]) => (
                        <TableRow key={c}>
                          <TableCell className="font-medium">{c}</TableCell>
                          {cells.map((v, i) => (
                            <TableCell key={i} className="text-sm text-muted-foreground">{v}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Preview features (IAM for agents, Greenlight) are outside the AWS HIPAA eligible list: keep them away from PHI until listed.
                </p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="card-observability-layer">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shrink-0">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Layer 3: Observability & Quality Layer</CardTitle>
                    <Badge variant="outline" className="mt-1">Governance / Cross-Cutting</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Cross-cuts the stack to measure, evaluate, and alert. Uses standard telemetry schema with trace IDs and correlation IDs propagated across all layers.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects to All Layers</h4>
                    <FeatureList features={[
                      "L1: Workflow metrics, throughput, failure modes",
                      "L2: Per-agent success rate, reasoning traces",
                      "L4: Slow queries, DB errors",
                      "L5-L6: Model latencies, cache hit-rates, fallbacks",
                      "L7: Infra health, autoscaling behavior"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Evaluation Pipelines</h4>
                    <FeatureList features={[
                      "Batch + streaming eval for LLM outputs",
                      "Accuracy vs ground truth measurement",
                      "Faithfulness to retrieved context",
                      "Relevance scoring for RAG quality"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">SLOs & SLIs</h4>
                    <FeatureList features={[
                      "P95 latency targets per surface",
                      "Accuracy thresholds by agent type",
                      "Incident budgets and error margins",
                      "Quality score regression alerts"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-cyan-500/10 rounded-md flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-muted-foreground font-medium">Key Tools:</span>
                  <Badge variant="outline" className="text-xs">OpenTelemetry</Badge>
                  <Badge variant="outline" className="text-xs">Langfuse</Badge>
                  <Badge variant="outline" className="text-xs">LangSmith</Badge>
                  <Badge variant="outline" className="text-xs">AgentCore Observability</Badge>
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
                    <CardTitle className="text-lg">Layer 4: Data & Persistence Layer</CardTitle>
                    <Badge variant="outline" className="mt-1">Data</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Provides consistent data access and storage patterns. Canonical store for RAG corpora, logs, configuration, and domain entities.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up to L1-L2</h4>
                    <FeatureList features={[
                      "Exposes repositories/DB APIs for workflows",
                      "Serves as canonical store for agents",
                      "Provides RAG corpora access"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Down to L7</h4>
                    <FeatureList features={[
                      "Managed databases (RDS, Cloud SQL)",
                      "Data lakes (S3, GCS, ADLS)",
                      "Vector stores (OpenSearch, Pinecone)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Capabilities</h4>
                    <FeatureList features={[
                      "Data contracts and versioning (schema registry)",
                      "Data quality checks (Great Expectations-style)",
                      "OLTP vs analytics vs vector store separation"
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
                    <CardTitle className="text-lg flex flex-wrap items-center gap-2">Layer 5: AI Gateway, Tool Gateway & Policy Layer <NewBadge kind="updated" /></CardTitle>
                    <Badge variant="outline" className="mt-1">Gateway</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Mediates every model call and every tool call with identity, policy, spend limits and logging. Provides a unified inference interface, serves tools over MCP, and enforces per-tenant limits. The PHI boundary and its log redaction sit here.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up to L1-L2</h4>
                    <FeatureList features={[
                      "Unified /llm or /inference interface",
                      "Per-tenant rate limits and routing",
                      "Central prompt templates / library"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Down to L6-L7</h4>
                    <FeatureList features={[
                      "Routes to multiple model providers (L6)",
                      "Tracks provider health and availability",
                      "Runs on L7 infra (serverless, mesh)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Capabilities</h4>
                    <FeatureList features={[
                      "Prompt caching: cache reads cost 0.05x input price on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2",
                      "Tool calls checked by policy (AgentCore Policy, Cedar) before they run",
                      "Audit log pipeline feeding L3 and L4"
                    ]} />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-orange-500/10 rounded-md flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-muted-foreground font-medium">Key Tools:</span>
                  <Badge variant="outline" className="text-xs">Kong AI Gateway</Badge>
                  <Badge variant="outline" className="text-xs">LiteLLM Proxy</Badge>
                  <Badge variant="outline" className="text-xs">Portkey</Badge>
                  <Badge variant="outline" className="text-xs">AgentCore Gateway (tools)</Badge>
                  <Badge variant="outline" className="text-xs">Amazon Bedrock Gateway (gated preview; spend limits; not HIPAA eligible yet)</Badge>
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
                    <CardTitle className="text-lg">Layer 6: Model & Inference Layer <NewBadge kind="updated" /></CardTitle>
                    <Badge variant="outline" className="mt-1">Model</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Hosts or brokers foundation models and ML services. Receives normalized requests from AI Gateway (not directly from random services).
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up to L5</h4>
                    <FeatureList features={[
                      "Normalized requests from AI Gateway",
                      "Never called directly by L1/L2",
                      "Standardized response format"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Down to L7</h4>
                    <FeatureList features={[
                      "GPUs/TPUs/Trainium/Inferentia",
                      "CPU clusters for lighter models",
                      "Storage for model artifacts"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Capabilities <NewBadge kind="updated" /></h4>
                    <FeatureList features={[
                      "Online inference vs offline/batch jobs",
                      "Model registry (versions, metadata, scores)",
                      "Shadow testing, canary, A/B rollouts"
                    ]} />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Provider</TableHead>
                        <TableHead>Key Models</TableHead>
                        <TableHead>Strengths</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">OpenAI</TableCell>
                        <TableCell className="text-sm">GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Luna</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Broad capabilities, vision, function calling, built-in reasoning with effort control</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Anthropic</TableCell>
                        <TableCell className="text-sm">Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Long context (1M), coding, safety</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Google</TableCell>
                        <TableCell className="text-sm">Gemini 4 Carbon, Neon, Hydrogen</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Multimodal, 1M token context</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Amazon</TableCell>
                        <TableCell className="text-sm">Ergo (open weights, Dec 2026), Nova 2 Lite</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Low token cost on Bedrock; Ergo can also be self-hosted</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Meta</TableCell>
                        <TableCell className="text-sm">Muse Wonder (closed), Muse Spark Open (open weights)</TableCell>
                        <TableCell className="text-sm text-muted-foreground">Open weights (Muse Spark Open), self-hostable</TableCell>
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
                    <CardTitle className="text-lg">Layer 7: Platform & Infrastructure Layer</CardTitle>
                    <Badge variant="outline" className="mt-1">Infrastructure</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Role:</strong> Provides compute, storage, networking, identity, and CI/CD. Hosts microservices, gateways, DBs, vector stores, and UIs.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Connects Up to All Layers</h4>
                    <FeatureList features={[
                      "Hosts all microservices and gateways",
                      "Provides IAM, secrets, networking",
                      "Supplies autoscaling and deployment pipelines"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Environment Strategy</h4>
                    <FeatureList features={[
                      "Dev / test / stage / prod environments",
                      "Multi-region deployment options",
                      "Infrastructure as Code (Terraform/CDK/Bicep)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Global Traffic</h4>
                    <FeatureList features={[
                      "DNS and CDN management",
                      "API gateways for latency and resilience",
                      "Standardized deployment patterns"
                    ]} />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">AWS</h4>
                    <FeatureList features={[
                      "Bedrock for models",
                      "AgentCore Runtime for agents (Lambda as a tool host)",
                      "OpenSearch or S3 Vectors for vectors"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Azure <NewBadge kind="updated" /></h4>
                    <FeatureList features={[
                      "Microsoft Foundry (Foundry Models)",
                      "Azure Functions",
                      "Azure AI Search (current name unverified)"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Google Cloud <NewBadge kind="updated" /></h4>
                    <FeatureList features={[
                      "Gemini Enterprise Agent Platform for models",
                      "Cloud Run for agents",
                      "Vector Search"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Databricks <NewBadge kind="updated" /></h4>
                    <FeatureList features={[
                      "Agent Bricks for agents",
                      "Unity Catalog and Unity AI Gateway",
                      "Lakebase agent memory; MLflow tracing"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Architecture Principles */}
          <Card className="border-purple-500/30 bg-purple-500/5 mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Architecture Principles & Extensibility</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <ArrowDown className="w-4 h-4 text-purple-400" />
                    Dependency Direction
                  </h4>
                  <FeatureList features={[
                    "Upper layers depend on lower layers",
                    "Lower layers never import higher ones",
                    "L4 should not import L1/L2 code"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-400" />
                    Cross-Cutting Concerns
                  </h4>
                  <FeatureList features={[
                    "Security (authn/authz, data access) via L3 + L5",
                    "Compliance (PII, audit) via L3 + L5",
                    "Telemetry propagated across all layers"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <Cog className="w-4 h-4 text-blue-400" />
                    Extensibility Points
                  </h4>
                  <FeatureList features={[
                    "New agent type: Add to L2 with L5 contracts",
                    "New model provider: Add adapter in L6 via L5",
                    "New data source: Add to L4 without changing L1/L2"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" data-testid="section-data-classes">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Lock className="w-6 h-6 text-red-400" />
            Data Classes and Trust Boundaries <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            Classify the data and draw the lines it may not cross before drawing any boxes. In healthcare this decides the shape of the system: if PHI cannot leave the client boundary, processing goes to the data.
          </p>
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Rules to set per engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Classes: public, internal, confidential, restricted. PHI and PII are restricted, and the highest class in a flow sets the rules for the whole flow",
                  "Layers that may hold PHI: L2 (in memory during a run), L4 (encrypted stores), L5 (in transit). L3 receives redacted traces only",
                  "BAA scope: only HIPAA-eligible services under the client's BAA; preview features are out of scope",
                  "Redaction happens at the gateway (L5) before logs and traces leave it, and before any third-party tool",
                  "Audit logs (inputs, retrieved sources, model and version, reviewer) kept for the client's records retention period",
                ]} />
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Trust boundaries to draw</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Internet to edge (client users and SFTP drops)",
                  "Our account to the model provider (Bedrock in the same AWS account and Region)",
                  "Tenant to tenant (one health plan never sees another's data, memory or cache)",
                  "Agent to tool (each tool call checked by policy; tool output treated as untrusted)",
                ]} />
              </CardContent>
            </Card>
          </div>
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Running example: 40,000 scanned provider contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                A health plan wants every rate, term and termination clause extracted with a page citation, searchable by analysts and fed into claims configuration. The flow is a workflow with models inside it, not a free-roaming agent.
              </p>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Step</TableHead>
                      <TableHead>Layer</TableHead>
                      <TableHead>What happens</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      ["Upload and land", "L1, L4", "Client SSO or SFTP; encrypted, versioned object storage in a private network; API returns a job ID"],
                      ["Queue", "L1", "A storage event queues the job; a workflow engine owns it from here"],
                      ["OCR", "L2, L6", "Asynchronous OCR (Textract) returns text with layout and page coordinates"],
                      ["Classify", "L2, L5", "A small, cheap model labels the document type through the gateway"],
                      ["Extract with citations", "L2, L5", "A larger model extracts fields per section, each with page, passage and confidence"],
                      ["Validate in code", "L2", "Plain code checks types, dates and rate formats; no model involved"],
                      ["Human review", "L1", "Anything below the confidence threshold or failing validation goes to the review queue"],
                      ["Store and deliver", "L4, L1", "Approved terms to a relational store, clause embeddings to a vector index, export to claims configuration"],
                      ["Observe", "L3", "Redacted traces, cost per contract, review rate and accuracy against a labeled sample"],
                    ].map(([st, l, d]) => (
                      <TableRow key={st}>
                        <TableCell className="font-medium">{st}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{l}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{d}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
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
                  "AgentCore Evaluations: built-in evaluators (current list via ListEvaluators) plus custom",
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

      </ContentPage>
    </PageLayout>
  );
}
