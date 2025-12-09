import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Shield, Eye, Lock, Key, UserCheck, AlertTriangle, Activity, BarChart3, MessageSquare, DollarSign, Layers, Server, Laptop, Building2 } from "lucide-react";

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
