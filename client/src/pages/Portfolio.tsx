import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import FeatureList from "@/components/FeatureList";
import { Cpu, Layers, Bot, AppWindow, Shield, Database, Sparkles, Code2, Server, Cloud, Building, Boxes } from "lucide-react";

const vendorColumns: TableColumn[] = [
  { key: "capability", label: "Capability", sortable: true },
  { key: "aws", label: "AWS", sortable: false },
  { key: "azure", label: "Azure", sortable: false },
  { key: "gcp", label: "Google Cloud", sortable: false },
];

const vendorData: TableRow[] = [
  { capability: "Main Platform", aws: "Amazon Bedrock", azure: "Microsoft Foundry", gcp: "Gemini Enterprise Agent Platform (formerly Vertex AI)" },
  { capability: "Agent Runtime", aws: "AgentCore", azure: "Foundry Agent Service", gcp: "Agent Engine (Gemini Enterprise Agent Platform)" },
  { capability: "Model Access", aws: "Bedrock (19 providers)", azure: "Foundry Models (11,000+ models)", gcp: "Model Garden" },
  { capability: "Proprietary Models", aws: "Amazon Ergo (open weights), Nova 2 Lite / Sonic", azure: "MAI models (e.g., MAI Code 2) plus OpenAI", gcp: "Gemini 4 Family" },
  { capability: "Open Source SDK", aws: "Strands Agents", azure: "Microsoft Agent Framework", gcp: "Agent Development Kit (ADK 2.0)" },
  { capability: "Managed RAG", aws: "Bedrock Managed Knowledge Base", azure: "Foundry IQ", gcp: "RAG Engine, Vector Search" },
  { capability: "Safety & Guardrails", aws: "Bedrock Guardrails, AgentCore Policy", azure: "Foundry safety controls", gcp: "Content security, Agent Gateway" },
  { capability: "Custom Silicon", aws: "Trainium3", azure: "Cobalt 200", gcp: "TPUs (Ironwood)" },
  { capability: "Key Differentiator", aws: "Managed Agent Runtime", azure: "Deep OpenAI Integration", gcp: "Data & Analytics Ecosystem" },
];

const pricingColumns: TableColumn[] = [
  { key: "service", label: "Service", sortable: true },
  { key: "provider", label: "Provider" },
  { key: "unit", label: "Unit" },
  { key: "price", label: "Example Price", sortable: true },
];

const pricingData: TableRow[] = [
  { service: "Model Inference", provider: "Claude Opus 5.5 (Anthropic list price)", unit: "Per 1k input tokens", price: "$0.004" },
  { service: "Model Inference", provider: "Claude Sonnet 5.5 (Anthropic list price)", unit: "Per 1k input tokens", price: "$0.002" },
  { service: "Model Inference", provider: "GPT-6.2 Sol (OpenAI list price)", unit: "Per 1k input tokens", price: "$0.002" },
  { service: "Model Inference", provider: "Gemini 4 Neon (Google list price)", unit: "Per 1k input tokens", price: "$0.003" },
  { service: "Model Inference", provider: "Amazon Bedrock (Amazon Ergo)", unit: "Per 1k input tokens", price: "$0.001" },
  { service: "Vector Database", provider: "Amazon OpenSearch Serverless", unit: "Per OCU-hour", price: "$0.24" },
  { service: "Vector Database", provider: "Azure AI Search (Basic)", unit: "Per hour", price: "$0.10" },
  { service: "Vector Database", provider: "Google Vector Search (Agent Platform)", unit: "Per node-hour", price: "$0.15" },
  { service: "Agent Runtime", provider: "AWS Lambda", unit: "Per 1M requests", price: "$0.20" },
  { service: "Agent Runtime", provider: "Azure Functions", unit: "Per 1M executions", price: "$0.20" },
  { service: "Agent Runtime", provider: "Google Cloud Functions", unit: "Per 1M invocations", price: "$0.40" },
  { service: "Knowledge Base", provider: "Amazon Bedrock Knowledge Bases", unit: "Per 1k queries", price: "$0.035" },
];

export default function Portfolio() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic AI Portfolio"
        subtitle="The complete, end-to-end stacks for building production-ready agent systems across major cloud providers."
        badge="Complete Stack"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/portfolio" },
          { label: "Portfolio", href: "/platform/portfolio" },
        ]}
      >
        <TLDRBox points={[
          "AWS leads with AgentCore serverless runtime, Bedrock model choice, and Trainium cost savings",
          "Azure excels in Microsoft 365 integration and a deep OpenAI partnership",
          "GCP offers Gemini with 1M+ context and TPU custom silicon for training",
          "Databricks provides unified data + AI platform ideal for existing Spark users",
          "Choose based on existing ecosystem, model preferences, and integration needs"
        ]} />

        <Tabs defaultValue="stack" className="mb-12" data-testid="portfolio-tabs">
          <TabsList className="grid w-full grid-cols-3 h-auto gap-1">
            <TabsTrigger value="stack" data-testid="tab-stack">Stack</TabsTrigger>
            <TabsTrigger value="comparison" data-testid="tab-comparison">Multi-Vendor Comparison</TabsTrigger>
            <TabsTrigger value="pricing" data-testid="tab-pricing">Pricing Reference</TabsTrigger>
          </TabsList>
          
          <TabsContent value="stack" className="mt-6">
            <Tabs defaultValue="aws" className="mb-8" data-testid="stack-tabs">
              <TabsList className="grid w-full grid-cols-4 h-auto gap-1">
                <TabsTrigger value="aws" data-testid="tab-aws" className="text-orange-400 data-[state=active]:bg-orange-500/20">AWS</TabsTrigger>
                <TabsTrigger value="azure" data-testid="tab-azure" className="text-blue-400 data-[state=active]:bg-blue-500/20">Azure</TabsTrigger>
                <TabsTrigger value="gcp" data-testid="tab-gcp" className="text-green-400 data-[state=active]:bg-green-500/20">GCP</TabsTrigger>
                <TabsTrigger value="databricks" data-testid="tab-databricks" className="text-red-400 data-[state=active]:bg-red-500/20">Databricks</TabsTrigger>
              </TabsList>

              {/* AWS Stack */}
              <TabsContent value="aws" className="mt-6">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">AWS Agentic AI Portfolio</h2>
                  <p className="text-muted-foreground mb-6">
                    AWS's complete three-layer stack spans from foundational Infrastructure through AI & Agent Development Software to end-user Applications. The entire portfolio is wrapped by Interfaces & Protocols (MCP/A2A) on one side and Security & Policies on the other.
                  </p>
                </section>

                {/* Visual Stack Diagram */}
                <div className="relative mb-12">
                  {/* Side Pillars */}
                  <div className="hidden lg:flex absolute left-0 top-0 bottom-0 w-8 flex-col items-center justify-center z-10">
                    <div className="bg-gradient-to-b from-purple-600 to-purple-800 text-white text-xs font-bold py-4 px-1 rounded-l-lg writing-mode-vertical h-full flex items-center justify-center" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
                      INTERFACES & PROTOCOLS (MCP/A2A)
                    </div>
                  </div>
                  <div className="hidden lg:flex absolute right-0 top-0 bottom-0 w-8 flex-col items-center justify-center z-10">
                    <div className="bg-gradient-to-b from-purple-600 to-purple-800 text-white text-xs font-bold py-4 px-1 rounded-r-lg writing-mode-vertical h-full flex items-center justify-center" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                      SECURITY & POLICIES
                    </div>
                  </div>

                  {/* Main Stack Container */}
                  <div className="lg:mx-10 space-y-2">
                    
                    {/* Layer 3: Applications (Top - Cyan) */}
                    <div className="rounded-lg border-2 border-cyan-500/50 bg-gradient-to-r from-cyan-500/10 to-cyan-600/10 p-4">
                      <div className="text-center mb-3">
                        <Badge className="bg-cyan-700 text-white font-bold">APPLICATIONS</Badge>
                      </div>
                      <div className="flex flex-wrap justify-center gap-2">
                        {["Kiro", "AWS Quick", "AWS Transform", "Amazon Connect", "AWS Marketplace"].map((app) => (
                          <Badge key={app} variant="outline" className="bg-white/10 text-cyan-200 border-cyan-400/50 px-3 py-1">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Layer 2: AI & Agent Development Software (Middle - Purple/Magenta) */}
                    <div className="rounded-lg border-2 border-purple-500/50 bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 p-4">
                      <div className="text-center mb-4">
                        <Badge className="bg-purple-500 text-white font-bold">AI & AGENT DEVELOPMENT SOFTWARE & SERVICES</Badge>
                      </div>
                      
                      {/* SDKs for Agents */}
                      <div className="mb-4 p-3 rounded-lg bg-purple-500/10 border border-purple-400/30">
                        <p className="text-xs text-purple-300 font-semibold text-center mb-2">SDKS FOR AGENTS</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-2 rounded bg-purple-500/20 border border-purple-400/40">
                            <p className="text-xs text-purple-300 mb-1">Vertically Integrated</p>
                            <Badge variant="outline" className="bg-white/10 text-purple-200 border-purple-400/50">Nova Act</Badge>
                          </div>
                          <div className="text-center p-2 rounded bg-blue-500/20 border border-blue-400/40">
                            <p className="text-xs text-blue-300 mb-1">Flexible/OSS</p>
                            <Badge variant="outline" className="bg-white/10 text-blue-200 border-blue-400/50">Strands Agents</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Amazon Bedrock */}
                      <div className="p-3 rounded-lg bg-fuchsia-500/10 border border-fuchsia-400/30">
                        <p className="text-xs text-fuchsia-300 font-semibold text-center mb-3">AMAZON BEDROCK</p>
                        <div className="grid md:grid-cols-3 gap-3">
                          {/* Models */}
                          <div className="p-2 rounded bg-fuchsia-500/20 border border-fuchsia-400/40">
                            <p className="text-xs text-fuchsia-300 font-medium mb-2">Models</p>
                            <div className="flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs bg-white/5 text-fuchsia-200 border-fuchsia-400/30">Amazon Nova</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-fuchsia-200 border-fuchsia-400/30">3P Models</Badge>
                            </div>
                          </div>
                          {/* Capabilities */}
                          <div className="p-2 rounded bg-fuchsia-500/20 border border-fuchsia-400/40">
                            <p className="text-xs text-fuchsia-300 font-medium mb-2">Capabilities</p>
                            <div className="flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs bg-white/5 text-fuchsia-200 border-fuchsia-400/30">Optimization</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-fuchsia-200 border-fuchsia-400/30">Guardrails</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-fuchsia-200 border-fuchsia-400/30">Customization</Badge>
                            </div>
                          </div>
                          {/* AgentCore */}
                          <div className="p-2 rounded bg-orange-500/20 border border-orange-400/40">
                            <p className="text-xs text-orange-300 font-medium mb-2">AgentCore</p>
                            <div className="flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">Runtime</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">Gateway</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">Memory</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">1P Tools</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">Identity</Badge>
                              <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">Observability</Badge>
                            </div>
                          </div>
                        </div>
                        {/* Knowledge Bases */}
                        <div className="mt-3 text-center">
                          <Badge variant="outline" className="bg-white/10 text-fuchsia-200 border-fuchsia-400/50 px-4">Knowledge Bases</Badge>
                        </div>
                      </div>
                    </div>

                    {/* Layer 1: Infrastructure (Bottom - Blue) */}
                    <div className="rounded-lg border-2 border-blue-500/50 bg-gradient-to-r from-blue-500/10 to-blue-600/10 p-4">
                      <div className="text-center mb-4">
                        <Badge className="bg-blue-500 text-white font-bold">INFRASTRUCTURE</Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-3">
                        {/* Amazon SageMaker */}
                        <div className="md:col-span-2 p-3 rounded-lg bg-blue-500/10 border border-blue-400/30">
                          <p className="text-xs text-blue-300 font-semibold text-center mb-3">AMAZON SAGEMAKER</p>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="p-2 rounded bg-blue-500/20 border border-blue-400/40">
                              <p className="text-xs text-blue-300 font-medium mb-2">Custom Model Building</p>
                              <div className="flex flex-wrap gap-1">
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Model building</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Model training</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">MLOps</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Deployment</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Hyperpod</Badge>
                              </div>
                            </div>
                            <div className="p-2 rounded bg-blue-500/20 border border-blue-400/40">
                              <p className="text-xs text-blue-300 font-medium mb-2">Data Foundation for AI</p>
                              <div className="flex flex-wrap gap-1">
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Data Processing</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Governance</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Storage and Databases</Badge>
                                <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Vector Search</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* AI Compute */}
                        <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-400/30">
                          <p className="text-xs text-indigo-300 font-semibold text-center mb-3">AI COMPUTE</p>
                          <div className="flex flex-wrap justify-center gap-1">
                            <Badge variant="outline" className="bg-white/10 text-indigo-200 border-indigo-400/50">Trainium</Badge>
                            <Badge variant="outline" className="bg-white/10 text-indigo-200 border-indigo-400/50">Inferentia</Badge>
                            <Badge variant="outline" className="bg-white/10 text-indigo-200 border-indigo-400/50">GPUs</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile-friendly side pillars note */}
                <div className="lg:hidden mb-8 grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30 text-center">
                    <p className="text-xs text-purple-300 font-semibold">INTERFACES & PROTOCOLS</p>
                    <p className="text-xs text-muted-foreground">MCP / A2A</p>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30 text-center">
                    <p className="text-xs text-purple-300 font-semibold">SECURITY & POLICIES</p>
                    <p className="text-xs text-muted-foreground">IAM, Guardrails</p>
                  </div>
                </div>

                {/* Detailed Explanations */}
                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">Layer Details & Explanations</h3>
                  
                  {/* Layer 3 Explanation */}
                  <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AppWindow className="w-5 h-5 text-cyan-400" />
                        Layer 3: Applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">End-user facing applications that leverage the underlying AI infrastructure.</p>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <h5 className="font-medium text-cyan-300 mb-2">Kiro</h5>
                          <p className="text-xs text-muted-foreground">Spec-driven agentic IDE and CLI; HIPAA eligible (excludes Kiro Web). Shared Kiro Crew adds a team agent workspace.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-cyan-300 mb-2">AWS Quick (formerly Amazon Quick Suite) <NewBadge kind="updated" /></h5>
                          <p className="text-xs text-muted-foreground">AWS Quick for work chat and docs; Q Developer IDE plugins sunset 2027-04-30; Q Business reported closed to new customers.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-cyan-300 mb-2">AWS Transform</h5>
                          <p className="text-xs text-muted-foreground">Business transformation tools powered by AI for modernization and optimization.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-cyan-300 mb-2">Amazon Connect</h5>
                          <p className="text-xs text-muted-foreground">AI-powered contact center with intelligent routing, transcription, and agent assist.</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-cyan-300 mb-2">AWS Marketplace</h5>
                          <p className="text-xs text-muted-foreground">Third-party AI/ML solutions, pre-trained models, and SaaS applications.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Layer 2 Explanation */}
                  <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Layers className="w-5 h-5 text-purple-400" />
                        Layer 2: AI & Agent Development Software
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">The core platform for building, deploying, and managing AI agents.</p>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-medium text-purple-300 mb-2">SDKs for Agents</h5>
                          <div className="grid gap-3 md:grid-cols-2">
                            <div className="p-3 rounded bg-purple-500/10 border border-purple-400/20">
                              <p className="font-medium text-sm">Nova Act (Vertically Integrated)</p>
                              <p className="text-xs text-muted-foreground">AWS's opinionated approach using MCP and A2A protocols. The "golden path" with tight AWS integration.</p>
                            </div>
                            <div className="p-3 rounded bg-blue-500/10 border border-blue-400/20">
                              <p className="font-medium text-sm">Strands Agents (Flexible/OSS)</p>
                              <p className="text-xs text-muted-foreground">Open-source, model-agnostic framework. Install with pip install strands-agents. Works anywhere.</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-fuchsia-300 mb-2">Amazon Bedrock</h5>
                          <div className="grid gap-3 md:grid-cols-3">
                            <div className="p-3 rounded bg-fuchsia-500/10 border border-fuchsia-400/20">
                              <p className="font-medium text-sm">Models</p>
                              <p className="text-xs text-muted-foreground">Amazon Nova family + 30+ third-party models (Claude, Llama, Mistral, Cohere).</p>
                            </div>
                            <div className="p-3 rounded bg-fuchsia-500/10 border border-fuchsia-400/20">
                              <p className="font-medium text-sm">Capabilities</p>
                              <p className="text-xs text-muted-foreground">Optimization (distillation, caching), Guardrails (content safety, PII), Customization (fine-tuning).</p>
                            </div>
                            <div className="p-3 rounded bg-orange-500/10 border border-orange-400/20">
                              <p className="font-medium text-sm">AgentCore (The Star)</p>
                              <p className="text-xs text-muted-foreground">Serverless runtime with Gateway, Memory, 1P Tools, Identity (OAuth 2.0), and Observability.</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-fuchsia-300 mb-2">Knowledge Bases</h5>
                          <p className="text-xs text-muted-foreground">Managed RAG service connecting agents to enterprise data. Supports S3, web crawlers, and databases.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Layer 1 Explanation */}
                  <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-blue-400" />
                        Layer 1: Infrastructure
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">The foundational compute and data infrastructure for AI workloads.</p>
                      
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h5 className="font-medium text-blue-300 mb-2">Amazon SageMaker</h5>
                          <div className="space-y-2">
                            <div className="p-2 rounded bg-blue-500/10 border border-blue-400/20">
                              <p className="font-medium text-xs">Custom Model Building</p>
                              <p className="text-xs text-muted-foreground">Model building, training at scale, MLOps pipelines, Deployment automation, Hyperpod clusters.</p>
                            </div>
                            <div className="p-2 rounded bg-blue-500/10 border border-blue-400/20">
                              <p className="font-medium text-xs">Data Foundation for AI</p>
                              <p className="text-xs text-muted-foreground">Data Processing, Governance controls, Storage and Databases, Vector Search for embeddings.</p>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-indigo-300 mb-2">AI Compute (Custom Silicon)</h5>
                          <div className="space-y-2">
                            <div className="p-2 rounded bg-indigo-500/10 border border-indigo-400/20">
                              <p className="font-medium text-xs">Trainium</p>
                              <p className="text-xs text-muted-foreground">Up to 50% cost savings vs GPU training. Trainium 3 offers 4.4x more compute than v2.</p>
                            </div>
                            <div className="p-2 rounded bg-indigo-500/10 border border-indigo-400/20">
                              <p className="font-medium text-xs">Inferentia</p>
                              <p className="text-xs text-muted-foreground">Up to 70% lower cost per inference. Optimized for high-throughput, low-latency inference.</p>
                            </div>
                            <div className="p-2 rounded bg-indigo-500/10 border border-indigo-400/20">
                              <p className="font-medium text-xs">GPUs</p>
                              <p className="text-xs text-muted-foreground">NVIDIA partnerships with P5, P6e instances for workloads requiring GPU flexibility.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Cross-cutting Concerns */}
                  <Card className="border-purple-500/30 bg-purple-500/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        Cross-Cutting Concerns
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h5 className="font-medium text-purple-300 mb-2">Interfaces & Protocols (MCP/A2A)</h5>
                          <p className="text-xs text-muted-foreground mb-2">Standardized communication between agents and systems:</p>
                          <FeatureList features={[
                            "Model Context Protocol (MCP): Tool and context sharing",
                            "Agent-to-Agent (A2A): Multi-agent coordination",
                            "Unified API patterns across services"
                          ]} />
                        </div>
                        <div>
                          <h5 className="font-medium text-purple-300 mb-2">Security & Policies</h5>
                          <p className="text-xs text-muted-foreground mb-2">Enterprise-grade security across all layers:</p>
                          <FeatureList features={[
                            "IAM: Fine-grained access control",
                            "Guardrails: Content filtering and safety",
                            "Data encryption at rest and in transit",
                            "Audit logging and compliance"
                          ]} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              </TabsContent>

              {/* Azure Stack */}
              <TabsContent value="azure" className="mt-6">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Azure Three-Layer Stack</h2>
                  <p className="text-muted-foreground mb-6">
                    Microsoft's AI portfolio is deeply integrated with the Microsoft 365 ecosystem, anchored by their exclusive OpenAI partnership and enterprise-grade security.
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-blue-400" />
                    Layer 1: Infrastructure (The Foundation)
                  </h3>
                  
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Database className="w-5 h-5 text-blue-400" />
                          Azure Machine Learning
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Enterprise MLOps platform for end-to-end ML lifecycle.</p>
                        <FeatureList features={[
                          "Automated ML: No-code model training",
                          "Designer: Visual drag-and-drop pipeline builder",
                          "MLOps: CI/CD for model deployment",
                          "Compute Clusters: Managed training infrastructure"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Server className="w-5 h-5 text-blue-400" />
                          AI Compute
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Azure's compute options for AI workloads.</p>
                        <FeatureList features={[
                          "Maia 100: Custom AI accelerator (in development)",
                          "Cobalt: ARM-based CPU for efficiency",
                          "NVIDIA H100/A100: GPU instances (ND-series)",
                          "Azure Boost: DPU for network acceleration"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    Layer 2: AI & Agent Development Software
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">SDKs for Agents</h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card className="border-blue-500/30 bg-blue-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">Microsoft Agent Framework <NewBadge kind="updated" /></CardTitle>
                              <Badge className="bg-blue-500/20 text-blue-300">Open Source</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Microsoft's agent framework. It superseded Semantic Kernel (now fixes only) and AutoGen (archived) for agent work.</p>
                            <FeatureList features={[
                              "Recommended path for new Microsoft agent projects",
                              "Tool and plugin architecture",
                              "Multi-agent orchestration",
                              "Migration path from the legacy Semantic Kernel and AutoGen"
                            ]} />
                          </CardContent>
                        </Card>
                        
                        <Card className="border-purple-500/30 bg-purple-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">AutoGen (legacy) <NewBadge kind="updated" /></CardTitle>
                              <Badge className="bg-purple-500/20 text-purple-300">Multi-Agent</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Multi-agent conversational framework, now archived; use Microsoft Agent Framework for new work.</p>
                            <FeatureList features={[
                              "Multi-agent orchestration",
                              "Human-in-the-loop support",
                              "Code execution capabilities",
                              "Flexible conversation patterns"
                            ]} />
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">Microsoft Foundry <NewBadge kind="updated" /></h4>
                      <Card className="border-blue-500/20 bg-blue-500/5">
                        <CardContent className="pt-6">
                          <div className="grid gap-6 md:grid-cols-2">
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-blue-400" />
                                Foundry Models
                              </h5>
                              <FeatureList features={[
                                "OpenAI models first-party in Foundry Models",
                                "Text and image input on current OpenAI models",
                                "OpenAI image generation models",
                                "Whisper for speech-to-text",
                                "Enterprise SLAs and compliance"
                              ]} />
                            </div>
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-blue-400" />
                                Capabilities
                              </h5>
                              <FeatureList features={[
                                "Foundry Agent Service: managed agent runtime (GA)",
                                "Entra Agent ID: per-agent identity",
                                "Foundry IQ: knowledge layer for RAG",
                                "Managed Training: SFT and RL (preview)"
                              ]} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground flex flex-wrap items-center gap-2">Foundry Agent Service <NewBadge kind="updated" /></h4>
                      <div className="grid gap-4 md:grid-cols-3">
                        {[
                          { title: "Managed runtime", desc: "GA, with identity and authorization" },
                          { title: "Evaluation", desc: "Multi-turn evaluation, production insights" },
                          { title: "Agent Optimizer", desc: "GA in the continuous improvement loop" },
                          { title: "Guardrails", desc: "Agent-level controls in Foundry Control Plane" },
                          { title: "Tracing", desc: "Integrated tracing (GA)" },
                          { title: "Foundry on AKS", desc: "Agents on your own clusters (preview)" },
                        ].map((item) => (
                          <Card key={item.title} className="border-blue-500/20 bg-blue-500/5">
                            <CardContent className="pt-4 pb-4">
                              <h5 className="font-medium mb-1">{item.title}</h5>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <AppWindow className="w-5 h-5 text-blue-400" />
                    Layer 3: Applications (End-User Experience)
                  </h3>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Bot className="w-5 h-5 text-blue-400" />
                          Microsoft 365 Copilot
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">AI assistant embedded across Microsoft 365 suite.</p>
                        <FeatureList features={[
                          "Word, Excel, PowerPoint, Outlook integration",
                          "Teams meeting summaries and action items",
                          "Microsoft Graph data access",
                          "$30/user/month enterprise pricing",
                          "Semantic Index for personalization"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Code2 className="w-5 h-5 text-blue-400" />
                          GitHub Copilot
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">AI pair programmer for developers.</p>
                        <FeatureList features={[
                          "Code completion and generation",
                          "Chat interface in IDE",
                          "Copilot Workspace for planning",
                          "Enterprise: $39/user/month",
                          "VS Code, JetBrains, Neovim support"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </section>
              </TabsContent>

              {/* GCP Stack */}
              <TabsContent value="gcp" className="mt-6">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">GCP Three-Layer Stack</h2>
                  <p className="text-muted-foreground mb-6">
                    Google Cloud's AI portfolio leverages decades of AI research, featuring Gemini models with massive context windows and TPU custom silicon for training and inference.
                  </p>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-green-400" />
                    Layer 1: Infrastructure (The Foundation)
                  </h3>
                  
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Database className="w-5 h-5 text-green-400" />
                          Gemini Enterprise Agent Platform (formerly Vertex AI)
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Google Cloud's model and agent platform, renamed from Vertex AI on 2026-04-22.</p>
                        <FeatureList features={[
                          "AutoML: No-code model training",
                          "Custom Training: Bring your own code",
                          "Pipelines: Kubeflow-based orchestration",
                          "Feature Store: Managed feature engineering"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Server className="w-5 h-5 text-green-400" />
                          AI Compute (TPUs)
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Google's custom Tensor Processing Units.</p>
                        <FeatureList features={[
                          "TPU v5p: Latest generation for training",
                          "TPU v5e: Cost-optimized for inference",
                          "Multislice Training: Scale to 8,960 chips",
                          "NVIDIA GPUs: A100, H100 alternatives"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Layers className="w-5 h-5 text-green-400" />
                    Layer 2: AI & Agent Development Software
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">SDKs for Agents</h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card className="border-green-500/30 bg-green-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">Agent Development Kit (ADK 2.0) <NewBadge kind="updated" /></CardTitle>
                              <Badge className="bg-green-500/20 text-green-300">Open Source</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Google's agent SDK; 2.0 GA for Python, Go and TypeScript with a graph-based Workflow Runtime (Java on 1.x).</p>
                            <FeatureList features={[
                              "Deploys to Agent Engine",
                              "Sessions and Memory Bank",
                              "Agent Gateway and Agent Identity",
                              "Confirmation workflows for human approval"
                            ]} />
                          </CardContent>
                        </Card>
                        
                        <Card className="border-yellow-500/30 bg-yellow-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">LangChain on Google Cloud</CardTitle>
                              <Badge className="bg-yellow-500/20 text-yellow-300">Open Source</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Open-source framework (1.x) with Gemini Enterprise Agent Platform integration.</p>
                            <FeatureList features={[
                              "Native Gemini model support",
                              "Vector Search integration",
                              "Document loaders for GCS",
                              "LangGraph for agent orchestration"
                            ]} />
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">Model Garden <NewBadge kind="updated" /></h4>
                      <Card className="border-green-500/20 bg-green-500/5">
                        <CardContent className="pt-6">
                          <div className="grid gap-6 md:grid-cols-2">
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-green-400" />
                                Gemini Family
                              </h5>
                              <FeatureList features={[
                                "Gemini 4 Carbon: hardest reasoning, 1M token context",
                                "Gemini 4 Neon (balanced) and Gemini 4 Hydrogen (fast)",
                                "Gemini 3.8 Flash: low cost, high volume",
                                "Native multimodal (text, image, video, audio)",
                                "Long-context understanding"
                              ]} />
                            </div>
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-green-400" />
                                Capabilities
                              </h5>
                              <FeatureList features={[
                                "Gemini, Gemma and partner models in Model Garden",
                                "RAG Engine and Vector Search",
                                "Grounding: Reduce hallucinations",
                                "Safety Filters: Content moderation"
                              ]} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground flex flex-wrap items-center gap-2">Agent Engine (Gemini Enterprise Agent Platform) <NewBadge kind="updated" /></h4>
                      <div className="grid gap-4 md:grid-cols-3">
                        {[
                          { title: "Agent Engine", desc: "Managed deployment for ADK and other agents" },
                          { title: "Agent Gateway", desc: "Governed access to tools and agents" },
                          { title: "Grounding", desc: "Connect to Google Search or data" },
                          { title: "Evaluation", desc: "Automated agent testing" },
                          { title: "Monitoring", desc: "Cloud Monitoring integration" },
                          { title: "Data Connectors", desc: "BigQuery, Cloud Storage, APIs" },
                        ].map((item) => (
                          <Card key={item.title} className="border-green-500/20 bg-green-500/5">
                            <CardContent className="pt-4 pb-4">
                              <h5 className="font-medium mb-1">{item.title}</h5>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <AppWindow className="w-5 h-5 text-green-400" />
                    Layer 3: Applications (End-User Experience)
                  </h3>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Bot className="w-5 h-5 text-green-400" />
                          Google Workspace with Gemini
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">AI features across Google's productivity suite.</p>
                        <FeatureList features={[
                          "Gmail: Smart compose and summarization",
                          "Docs: Help me write and edit",
                          "Sheets: Formula generation and analysis",
                          "Meet: Real-time transcription and notes",
                          "Duet AI for developers in Cloud Console"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Code2 className="w-5 h-5 text-green-400" />
                          NotebookLM
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">AI-powered research and note-taking assistant.</p>
                        <FeatureList features={[
                          "Upload documents for analysis",
                          "Generate summaries and insights",
                          "Create study guides and outlines",
                          "Grounded in your uploaded sources",
                          "Free tier available"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </section>
              </TabsContent>

              {/* Databricks Stack */}
              <TabsContent value="databricks" className="mt-6">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Databricks AI Stack</h2>
                  <p className="text-muted-foreground mb-6">
                    Databricks offers a unified data + AI platform, ideal for organizations already using Apache Spark or with significant data engineering investments. They compete in the agent space with Mosaic AI.
                  </p>
                  <Card className="border-yellow-500/20 bg-yellow-500/5 mb-6">
                    <CardContent className="pt-4">
                      <p className="text-sm text-yellow-300">
                        <strong>Note:</strong> Databricks is not a hyperscaler like AWS/Azure/GCP, but competes in the AI platform space with a focus on data-centric AI development.
                      </p>
                    </CardContent>
                  </Card>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-red-400" />
                    Layer 1: Data Foundation
                  </h3>
                  
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <Card className="border-red-500/20 bg-red-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Database className="w-5 h-5 text-red-400" />
                          Unity Catalog
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Unified governance for data and AI assets.</p>
                        <FeatureList features={[
                          "Data discovery and lineage",
                          "Fine-grained access control",
                          "AI model governance",
                          "Cross-workspace sharing"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-red-500/20 bg-red-500/5">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Boxes className="w-5 h-5 text-red-400" />
                          Delta Lake
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Open-source lakehouse storage layer.</p>
                        <FeatureList features={[
                          "ACID transactions on data lakes",
                          "Schema enforcement and evolution",
                          "Time travel for versioning",
                          "Optimized for Spark and AI workloads"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Layers className="w-5 h-5 text-red-400" />
                    Layer 2: Mosaic AI Platform
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">Agent Development</h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card className="border-red-500/30 bg-red-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">Mosaic AI Agent Framework</CardTitle>
                              <Badge className="bg-red-500/20 text-red-300">Managed</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Build, deploy, and monitor production AI agents.</p>
                            <FeatureList features={[
                              "Agent evaluation and testing",
                              "Tool calling with Unity Catalog functions",
                              "RAG with Vector Search",
                              "MLflow tracking integration"
                            ]} />
                          </CardContent>
                        </Card>
                        
                        <Card className="border-purple-500/30 bg-purple-500/5">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <CardTitle className="text-lg">Genie</CardTitle>
                              <Badge className="bg-purple-500/20 text-purple-300">Data Agent</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">AI-powered data analyst for natural language queries.</p>
                            <FeatureList features={[
                              "Text-to-SQL generation",
                              "Domain-specific training",
                              "Automatic visualization",
                              "Governed data access"
                            ]} />
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">Model Serving</h4>
                      <Card className="border-red-500/20 bg-red-500/5">
                        <CardContent className="pt-6">
                          <div className="grid gap-6 md:grid-cols-2">
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-red-400" />
                                Foundation Model APIs
                              </h5>
                              <FeatureList features={[
                                "DBRX: Databricks' open LLM",
                                "Llama 3.1 / 3.2 (Meta, legacy)",
                                "Mixtral (Mistral AI)",
                                "Pay-per-token pricing",
                                "Optimized for Databricks workloads"
                              ]} />
                            </div>
                            <div>
                              <h5 className="font-medium mb-3 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-red-400" />
                                Capabilities
                              </h5>
                              <FeatureList features={[
                                "Model Serving: Serverless endpoints",
                                "Vector Search: Managed embeddings",
                                "Feature Serving: Real-time features",
                                "AI Guardrails: Safety controls"
                              ]} />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium mb-4 text-foreground">Key Differentiators</h4>
                      <div className="grid gap-4 md:grid-cols-3">
                        {[
                          { title: "Data Lakehouse", desc: "Unified data + AI on one platform" },
                          { title: "MLflow", desc: "Open-source ML lifecycle management" },
                          { title: "Delta Sharing", desc: "Secure data sharing across orgs" },
                          { title: "Notebooks", desc: "Collaborative development environment" },
                          { title: "Workflows", desc: "Orchestrate data and AI pipelines" },
                          { title: "Lineage", desc: "End-to-end data and model tracking" },
                        ].map((item) => (
                          <Card key={item.title} className="border-red-500/20 bg-red-500/5">
                            <CardContent className="pt-4 pb-4">
                              <h5 className="font-medium mb-1">{item.title}</h5>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                    <Building className="w-5 h-5 text-red-400" />
                    When to Choose Databricks
                  </h3>
                  
                  <Card className="border-red-500/20 bg-red-500/5">
                    <CardContent className="pt-6">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h5 className="font-medium mb-2 text-green-400">Ideal For</h5>
                          <FeatureList features={[
                            "Existing Spark/Databricks users",
                            "Data-centric AI applications",
                            "Unified data + AI governance needs",
                            "MLOps-heavy workflows with MLflow",
                            "Cross-cloud deployments (runs on AWS, Azure, GCP)"
                          ]} />
                        </div>
                        <div>
                          <h5 className="font-medium mb-2 text-yellow-400">Considerations</h5>
                          <FeatureList features={[
                            "Agent runtime less mature than AgentCore",
                            "Smaller model selection than hyperscalers",
                            "No proprietary frontier models (uses DBRX/open models)",
                            "Additional cost on top of cloud infrastructure",
                            "Less focus on end-user applications"
                          ]} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              </TabsContent>
            </Tabs>
          </TabsContent>

          <TabsContent value="comparison" className="mt-6">
            <section className="mb-8">
              <ComparisonTable
                title={<>Multi-Vendor AI/Agent Platform Comparison <NewBadge kind="updated" /></>}
                description="Head-to-head comparison of AWS, Azure, and GCP for enterprise AI and agent development"
                columns={vendorColumns}
                data={vendorData}
                highlightColumn="capability"
              />
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <Cloud className="w-5 h-5 text-blue-400" />
                Detailed Vendor Analysis
              </h3>
              
              <div className="grid gap-4">
                <Card className="border-orange-500/20 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <CardTitle className="text-lg">AWS (Amazon Web Services)</CardTitle>
                      <Badge className="bg-green-500/20 text-green-300">Leader</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">Strengths</h5>
                        <FeatureList features={[
                          "Complete end-to-end stack from silicon to applications",
                          "AgentCore: purpose-built serverless agent runtime",
                          "Trainium/Inferentia: 50-70% cost savings",
                          "Bedrock: widest model selection (Claude, Llama, Nova)",
                          "Strands: production-ready open-source SDK"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-yellow-400">Considerations</h5>
                        <FeatureList features={[
                          "Learning curve for full portfolio",
                          "Some services still maturing (AgentCore in preview)",
                          "Multi-region agent deployment complexity"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-blue-500/20 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <CardTitle className="text-lg">Microsoft Azure <NewBadge kind="updated" /></CardTitle>
                      <Badge className="bg-blue-500/20 text-blue-300">Strong Contender</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">Strengths</h5>
                        <FeatureList features={[
                          "Deep OpenAI partnership with enterprise access to OpenAI models",
                          "Copilot integration across Microsoft 365",
                          "Strong enterprise security (Azure AD, Entra)",
                          "Microsoft Agent Framework, which superseded Semantic Kernel"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-yellow-400">Considerations</h5>
                        <FeatureList features={[
                          "Limited model choice (OpenAI-centric)",
                          "No custom AI silicon (depends on NVIDIA)",
                          "Agent runtime less mature than AgentCore",
                          "Higher costs for enterprise features"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <CardTitle className="text-lg">Google Cloud Platform (GCP)</CardTitle>
                      <Badge className="bg-yellow-500/20 text-yellow-300">Innovator</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">Strengths</h5>
                        <FeatureList features={[
                          "Gemini models with 1M+ context window",
                          "TPU custom silicon for training/inference",
                          "Gemini Enterprise Agent Platform (formerly Vertex AI)",
                          "Strong research/innovation heritage"
                        ]} />
                      </div>
                      <div>
                        <h5 className="font-medium mb-2 text-yellow-400">Considerations</h5>
                        <FeatureList features={[
                          "Agent tooling less mature",
                          "Consumer-first DNA (search, ads)",
                          "Enterprise security catching up",
                          "Limited agent memory solutions"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <Building className="w-5 h-5 text-cyan-400" />
                When to Choose Each Platform
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Choose AWS When</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Building production agent systems",
                      "Need model flexibility (not OpenAI-only)",
                      "Cost optimization is critical",
                      "Want end-to-end platform control",
                      "Multi-agent orchestration required"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Choose Azure When <NewBadge kind="updated" /></CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Already heavily invested in Microsoft 365",
                      "Need OpenAI models with Azure enterprise compliance",
                      "Copilot integration is priority",
                      "Windows/Office ecosystem focus",
                      "Existing Azure security setup"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Choose GCP When</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Need massive context windows (1M+)",
                      "Custom ML/research workloads",
                      "BigQuery/data analytics integration",
                      "TPU for specific training needs",
                      "Gemini multimodal capabilities"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-red-500/30 bg-red-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Choose Databricks When</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Already using Spark/Databricks",
                      "Data-centric AI applications",
                      "Need unified data + AI governance",
                      "MLflow for experiment tracking",
                      "Cross-cloud flexibility required"
                    ]} />
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="pricing" className="mt-6">
            <section className="mb-8">
              <ComparisonTable
                title={<>Agentic AI Services Pricing Reference <NewBadge kind="updated" /></>}
                description="Example pricing for key agentic AI services across cloud providers"
                columns={pricingColumns}
                data={pricingData}
                highlightColumn="service"
              />
              <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <p className="text-xs text-yellow-300/80">
                  <strong>Disclaimer:</strong> Pricing shown is for illustrative purposes only and subject to change. 
                  Always verify current pricing on the respective cloud provider's official pricing pages. 
                  Actual costs may vary based on region, volume discounts, and specific configuration.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-yellow-300 mb-3">Cost Optimization Tips</h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <FeatureList features={[
                      "Use smaller models (Claude Haiku 5.5, Nova 2 Lite, Amazon Ergo) for simple steps",
                      "Prompt caching: Claude cache reads cost 0.1x input on most models; put the stable prefix first",
                      "Batch requests during off-peak hours",
                      "Use model distillation for production workloads"
                    ]} />
                    <FeatureList features={[
                      "Evaluate Trainium3 for training and inference; benchmark on your workload",
                      "Per-team spend caps: Bedrock Gateway (gated preview)",
                      "Reserved capacity for predictable workloads",
                      "Monitor token usage with CloudWatch"
                    ]} />
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
