import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Network, Brain, Wrench, Bot, Shield, Zap, Database, Lock } from "lucide-react";

export default function Gateways() {
  return (
    <PageLayout>
      <ContentPage
        title="Gateway Patterns"
        subtitle="Architecture for building scalable, secure, and manageable agent systems at enterprise scale."
        badge="Session 2: Scaling Agentic AI"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/gateways" },
          { label: "Gateway Patterns", href: "/architecture/gateways" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Why Gateways Matter</h2>
          <p className="text-muted-foreground mb-6">
            The gateway pattern is fundamental to building scalable, secure, and manageable agent systems. Gateways serve as the control plane, sitting between agents and the resources they consume.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { icon: Shield, label: "Security", desc: "Centralized access control" },
              { icon: Zap, label: "Performance", desc: "Load balancing and caching" },
              { icon: Database, label: "Governance", desc: "Policy enforcement and audit" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <item.icon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <h4 className="font-medium">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Types of Gateways</h2>
          
          <div className="space-y-6">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">LLM Gateway (Model Registry)</CardTitle>
                    <Badge className="mt-1 bg-purple-500/20 text-purple-300">Foundation Models</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Provides a unified interface to multiple foundation models while adding enterprise-grade capabilities.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-3">Core Features</h4>
                    <FeatureList features={[
                      "Single integration point for multiple vendors",
                      "Consistent request/response formats",
                      "Model routing based on complexity and cost",
                      "Automatic failover between models"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Security Features</h4>
                    <FeatureList features={[
                      "Authentication and authorization",
                      "Rate limiting per user/agent",
                      "Cost tracking and budget enforcement",
                      "Prompt injection detection"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Tool Gateway</CardTitle>
                    <Badge className="mt-1 bg-blue-500/20 text-blue-300">APIs & Services</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Manages agent access to external tools, APIs, and services with policy controls and standardized integration.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-3">Core Features</h4>
                    <FeatureList features={[
                      "Automatic tool generation from APIs",
                      "Standardized tool discovery (MCP)",
                      "Parameter validation",
                      "Response transformation"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Policy Controls</h4>
                    <FeatureList features={[
                      "Action allowlists/blocklists",
                      "Data access restrictions",
                      "Usage quotas and limits",
                      "Audit logging for all tool calls"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">A2A Gateway (Agent-to-Agent)</CardTitle>
                    <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">Multi-Agent</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Enables secure communication between specialized agents working together on complex tasks.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-3">Communication Patterns</h4>
                    <FeatureList features={[
                      "Request/response for simple delegation",
                      "Streaming for real-time collaboration",
                      "Pub/sub for event-driven coordination",
                      "Context sharing between agents"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Security Features</h4>
                    <FeatureList features={[
                      "Agent authentication",
                      "Context boundary enforcement",
                      "Permission scoping",
                      "Delegation chains tracking"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Gateway Architecture Best Practices</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="w-5 h-5 text-purple-400" />
                  Security First
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Implement defense in depth at gateway level",
                  "Use least-privilege access for all agents",
                  "Enable comprehensive audit logging",
                  "Encrypt all inter-gateway communication"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-blue-400" />
                  Scalability Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Use horizontal scaling for all gateways",
                  "Implement intelligent request routing",
                  "Cache frequently used responses",
                  "Design for graceful degradation"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Sage UK Case Study: Agent Mesh Architecture</h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-4">
                Enterprise case study demonstrating how multiple specialized agents can work together through a mesh architecture to solve complex business problems.
              </p>
              <FeatureList features={[
                "Multiple specialized agents collaborate through A2A gateway",
                "Centralized policy enforcement for compliance",
                "Distributed tracing across agent boundaries",
                "Shared memory with namespace isolation"
              ]} />
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
