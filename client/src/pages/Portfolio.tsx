import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Cpu, Layers, Bot, AppWindow, Shield, Database, Sparkles, Code2, Server } from "lucide-react";

export default function Portfolio() {
  return (
    <PageLayout>
      <ContentPage
        title="AWS Agentic AI Portfolio"
        subtitle="The complete, end-to-end stack AWS has assembled for building production-ready agent systems."
        badge="Complete Stack"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/portfolio" },
          { label: "Portfolio", href: "/platform/portfolio" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Three-Layer Stack</h2>
          <p className="text-muted-foreground mb-6">
            AWS's Agentic AI Portfolio spans from foundational Infrastructure and the core Amazon Bedrock platform, through AI & Agent Development Software, to end-user Applications.
          </p>
        </section>

        <section className="mb-12">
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

        <section className="mb-12">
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

        <section className="mb-12">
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

        <section className="mb-12">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Competitive Positioning</h3>
          
          <div className="grid gap-4">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">vs. Microsoft</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Better BI (QuickSight vs. Power BI)",
                  "Better infrastructure (Trainium vs. Azure AI)",
                  "Complete platform, not just AI bolted onto Office",
                  "Model choice, not just OpenAI"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">vs. Google</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "More complete agent platform (AgentCore vs. Vertex AI)",
                  "Better enterprise security and governance",
                  "Enterprise-first, not consumer-focused",
                  "Control the full stack from silicon to applications"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">vs. OpenAI/Anthropic</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Model choice—use AWS models or theirs",
                  "Infrastructure they don't provide",
                  "Build proprietary models you own (Nova Forge)",
                  "Production-ready runtime (AgentCore)"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
