import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import FeatureList from "@/components/FeatureList";
import { Cpu, Layers, Bot, AppWindow, Shield, Database, Sparkles, Code2, Server, Cloud, Building } from "lucide-react";

const vendorColumns: TableColumn[] = [
  { key: "capability", label: "Capability", sortable: true },
  { key: "aws", label: "AWS", sortable: false },
  { key: "azure", label: "Azure", sortable: false },
  { key: "gcp", label: "Google Cloud", sortable: false },
];

const vendorData: TableRow[] = [
  { capability: "Main Platform", aws: "Amazon Bedrock", azure: "Azure AI Studio", gcp: "Vertex AI" },
  { capability: "Agent Runtime", aws: "AgentCore", azure: "AI Studio Prompt Flow", gcp: "Vertex AI Agents" },
  { capability: "Model Access", aws: "Bedrock (30+ models)", azure: "Azure OpenAI Service", gcp: "Model Garden (100+ models)" },
  { capability: "Proprietary Models", aws: "Nova 2 Family", azure: "(Relies on OpenAI)", gcp: "Gemini Family" },
  { capability: "Open Source SDK", aws: "Strands Agents", azure: "Semantic Kernel", gcp: "(Less emphasized)" },
  { capability: "Managed RAG", aws: "Knowledge Bases", azure: "Azure AI Search", gcp: "Vertex AI Search" },
  { capability: "Safety & Guardrails", aws: "Bedrock Guardrails", azure: "Azure AI Content Safety", gcp: "Vertex AI Safety Filters" },
  { capability: "Custom Silicon", aws: "Trainium / Inferentia", azure: "Maia / Cobalt", gcp: "TPUs" },
  { capability: "Key Differentiator", aws: "Managed Agent Runtime", azure: "Deep OpenAI Integration", gcp: "Data & Analytics Ecosystem" },
];

const pricingColumns: TableColumn[] = [
  { key: "service", label: "Service", sortable: true },
  { key: "provider", label: "Provider" },
  { key: "unit", label: "Unit" },
  { key: "price", label: "Example Price", sortable: true },
];

const pricingData: TableRow[] = [
  { service: "Model Inference", provider: "Amazon Bedrock (Claude 3 Sonnet)", unit: "Per 1k input tokens", price: "$0.003" },
  { service: "Model Inference", provider: "Amazon Bedrock (Claude 3.5 Sonnet)", unit: "Per 1k input tokens", price: "$0.003" },
  { service: "Model Inference", provider: "Azure OpenAI (GPT-4 Turbo)", unit: "Per 1k input tokens", price: "$0.01" },
  { service: "Model Inference", provider: "Google Vertex AI (Gemini 1.5 Pro)", unit: "Per 1k input tokens", price: "$0.00125" },
  { service: "Model Inference", provider: "Amazon Bedrock (Nova Pro)", unit: "Per 1k input tokens", price: "$0.0008" },
  { service: "Vector Database", provider: "Amazon OpenSearch Serverless", unit: "Per OCU-hour", price: "$0.24" },
  { service: "Vector Database", provider: "Azure AI Search (Basic)", unit: "Per hour", price: "$0.10" },
  { service: "Vector Database", provider: "Google Vertex AI Vector Search", unit: "Per node-hour", price: "$0.15" },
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
        subtitle="The complete, end-to-end stack AWS has assembled for building production-ready agent systems."
        badge="Complete Stack"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/portfolio" },
          { label: "Portfolio", href: "/platform/portfolio" },
        ]}
      >
        <TLDRBox points={[
          "AWS leads in foundation model choice with Bedrock offering Claude, Llama, Mistral, and Nova",
          "AgentCore provides serverless agent runtime with identity, memory, and observability built-in",
          "Trainium chips offer up to 50% cost savings vs GPU-based training",
          "Complete stack from silicon (Trainium/Inferentia) to apps (Kiro, Q)",
          "Strands Agents: open-source alternative for multi-cloud flexibility"
        ]} />

        <Tabs defaultValue="aws-stack" className="mb-12" data-testid="portfolio-tabs">
          <TabsList className="grid w-full grid-cols-3 h-auto gap-1">
            <TabsTrigger value="aws-stack" data-testid="tab-aws-stack">AWS Stack</TabsTrigger>
            <TabsTrigger value="comparison" data-testid="tab-comparison">Multi-Vendor Comparison</TabsTrigger>
            <TabsTrigger value="pricing" data-testid="tab-pricing">Pricing Reference</TabsTrigger>
          </TabsList>
          
          <TabsContent value="aws-stack" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">The Three-Layer Stack</h2>
              <p className="text-muted-foreground mb-6">
                AWS's Agentic AI Portfolio spans from foundational Infrastructure and the core Amazon Bedrock platform, through AI & Agent Development Software, to end-user Applications.
              </p>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-400" />
                Layer 1: Infrastructure (The Foundation)
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Database className="w-5 h-5 text-purple-400" />
                      Amazon SageMaker
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">The Custom AI Factory for building proprietary models from scratch.</p>
                    <FeatureList features={[
                      "Custom Model Building: Tools for creating custom models",
                      "Model Training: Distributed training at scale",
                      "MLOps: Automated pipelines for model lifecycle",
                      "SageMaker Hyperpod: Resilient distributed training clusters"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Server className="w-5 h-5 text-blue-400" />
                      AI Compute
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">AWS's custom chips optimized for AI workloads.</p>
                    <FeatureList features={[
                      "Trainium: Up to 50% cost savings vs GPU-based training",
                      "Trainium 3: 4.4x more compute than Trainium 2",
                      "Inferentia: Up to 70% lower cost per inference",
                      "GPUs: NVIDIA partnerships (P5, P6e instances)"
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
                    <Card className="border-purple-500/30 bg-purple-500/5">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <CardTitle className="text-lg">Nova Act</CardTitle>
                          <Badge className="bg-purple-500/20 text-purple-300">Vertically Integrated</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">AWS's opinionated, tightly integrated approach using Model Context Protocol (MCP) and Agent-to-Agent (A2A) communication.</p>
                        <FeatureList features={[
                          "The 'golden path' with AWS",
                          "Tight integration across AWS services",
                          "Best practices baked in"
                        ]} />
                      </CardContent>
                    </Card>
                    
                    <Card className="border-blue-500/30 bg-blue-500/5">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <CardTitle className="text-lg">Strands Agents</CardTitle>
                          <Badge className="bg-blue-500/20 text-blue-300">Open Source</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Open-source, code-first framework that's model-agnostic and works with any cloud or on-premises.</p>
                        <FeatureList features={[
                          "Install with: pip install strands-agents",
                          "Multi-agent orchestration out of the box",
                          "Production-ready with built-in observability"
                        ]} />
                      </CardContent>
                    </Card>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium mb-4 text-foreground">Amazon Bedrock</h4>
                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h5 className="font-medium mb-3 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            Models
                          </h5>
                          <FeatureList features={[
                            "Amazon Nova (Lite, Pro, Sonic, Omni)",
                            "Anthropic Claude",
                            "Meta Llama",
                            "Cohere Command",
                            "Mistral"
                          ]} />
                        </div>
                        <div>
                          <h5 className="font-medium mb-3 flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-400" />
                            Capabilities
                          </h5>
                          <FeatureList features={[
                            "Optimization: Model distillation, quantization, caching",
                            "Guardrails: Content filtering, PII detection",
                            "Customization: Supervised and Reinforcement fine-tuning",
                            "Knowledge Bases: Managed RAG service"
                          ]} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium mb-4 text-foreground">AgentCore (The Star)</h4>
                  <div className="grid gap-4 md:grid-cols-3">
                    {[
                      { title: "Runtime", desc: "Serverless agent execution with auto-scaling" },
                      { title: "Gateway", desc: "API integration with policy controls" },
                      { title: "Memory", desc: "Persistent agent memory across sessions" },
                      { title: "IP Tools", desc: "Code Interpreter and Managed Browser" },
                      { title: "Identity", desc: "OAuth 2.0 with Okta, Entra, Cognito" },
                      { title: "Observability", desc: "Dashboards, tracing, and metrics" },
                    ].map((item) => (
                      <Card key={item.title} className="border-border/50">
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
                <AppWindow className="w-5 h-5 text-cyan-400" />
                Layer 3: Applications (End-User Experience)
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-purple-400" />
                      Kiro
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">The AI-Powered IDE and Autonomous Developer.</p>
                    <FeatureList features={[
                      "Interactive IDE mode for pair programming",
                      "Autonomous agent mode for independent development",
                      "Handles up to 10 concurrent tasks",
                      "Learns from team patterns and codebase",
                      "Available at kiro.dev"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-blue-400" />
                      Amazon Quick Suite
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">The All-in-One Agentic Workspace.</p>
                    <FeatureList features={[
                      "Amazon Q Business for enterprise chat",
                      "Amazon Q Developer for code assistance",
                      "Integration with existing workflows",
                      "Enterprise security and compliance"
                    ]} />
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="comparison" className="mt-6">
            <section className="mb-8">
              <ComparisonTable
                title="Multi-Vendor AI/Agent Platform Comparison"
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
                <Card className="border-purple-500/20 bg-purple-500/5">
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
                      <CardTitle className="text-lg">Microsoft Azure</CardTitle>
                      <Badge className="bg-blue-500/20 text-blue-300">Strong Contender</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="font-medium mb-2 text-green-400">Strengths</h5>
                        <FeatureList features={[
                          "Deep OpenAI partnership (exclusive GPT-4 enterprise access)",
                          "Copilot integration across Microsoft 365",
                          "Strong enterprise security (Azure AD, Entra)",
                          "Semantic Kernel agent framework"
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
                          "Vertex AI unified ML platform",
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
              
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-purple-500/30 bg-purple-500/5">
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
                    <CardTitle className="text-lg">Choose Azure When</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Already heavily invested in Microsoft 365",
                      "Need GPT-4 with enterprise compliance",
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
              </div>
            </section>
          </TabsContent>

          <TabsContent value="pricing" className="mt-6">
            <section className="mb-8">
              <ComparisonTable
                title="Agentic AI Services Pricing Reference"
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
                      "Use smaller models (Haiku, Nova Lite) for simple tasks",
                      "Enable prompt caching for repeated queries (90% savings)",
                      "Batch requests during off-peak hours",
                      "Use model distillation for production workloads"
                    ]} />
                    <FeatureList features={[
                      "Consider Trainium for training (50% savings)",
                      "Use Inferentia for inference (70% savings)",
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
