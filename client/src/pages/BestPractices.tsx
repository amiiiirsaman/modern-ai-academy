import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Shield, Zap, Eye, DollarSign, CheckCircle } from "lucide-react";

const securityPractices = [
  {
    title: "IAM Least Privilege",
    description: "Ensure the agent's IAM role has only the minimum necessary permissions to invoke models, retrieve from knowledge bases, and execute queries."
  },
  {
    title: "Network Security",
    description: "Use VPC endpoints for all AWS services to keep traffic within the AWS network."
  },
  {
    title: "Credential Management",
    description: "Use AWS Secrets Manager for database credentials with automatic rotation enabled."
  },
  {
    title: "Query Sanitization",
    description: "Implement validation and sanitization for generated SQL to prevent injection attacks."
  }
];

const performancePractices = [
  {
    title: "Schema Caching",
    description: "Cache database schema to avoid querying on every request. Invalidate when schema changes."
  },
  {
    title: "Query Caching",
    description: "Implement caching for frequently asked questions to reduce latency and cost."
  },
  {
    title: "Error Handling",
    description: "Build robust error handling with retry logic for transient failures and circuit breakers."
  },
  {
    title: "Monitoring",
    description: "Use Amazon CloudWatch to monitor latency, errors, and token usage. Log all LLM invocations."
  }
];

const costPractices = [
  {
    title: "Model Selection",
    description: "Choose the most cost-effective model that meets requirements. Smaller models may suffice."
  },
  {
    title: "Prompt Optimization",
    description: "Continuously refine prompts to reduce token usage while maintaining quality."
  },
  {
    title: "Token Limits",
    description: "Implement strict token limits to prevent runaway costs from long conversations."
  },
  {
    title: "Context Engineering",
    description: "Provide targeted, relevant context instead of dumping entire documents."
  }
];

export default function BestPractices() {
  return (
    <PageLayout>
      <ContentPage
        title="Best Practices"
        subtitle="Production-ready patterns for security, performance, and cost optimization."
        badge="Enterprise Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/best-practices" },
          { label: "Best Practices", href: "/implementation/best-practices" },
        ]}
      >
        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  The gap between a working prototype and production-grade system is enormous. Focus on security, observability, and governance from day one. These are not afterthoughts—they are requirements for enterprise AI that delivers real business value.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Security Best Practices
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {securityPractices.map((practice) => (
              <Card key={practice.title} className="border-red-500/20 bg-red-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-red-400" />
                    {practice.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{practice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-blue-400" />
            Performance & Reliability
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {performancePractices.map((practice) => (
              <Card key={practice.title} className="border-blue-500/20 bg-blue-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                    {practice.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{practice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-400" />
            Cost Optimization
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {costPractices.map((practice) => (
              <Card key={practice.title} className="border-green-500/20 bg-green-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    {practice.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{practice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-purple-400" />
            Observability Checklist
          </h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Metrics</Badge>
                  <p className="text-muted-foreground text-sm">Track latency, token usage, error rates, and throughput for all agent invocations</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Logging</Badge>
                  <p className="text-muted-foreground text-sm">Log all LLM invocations, tool calls, and generated outputs for debugging and auditing</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Tracing</Badge>
                  <p className="text-muted-foreground text-sm">Use AWS X-Ray or AgentCore tracing to follow requests through multi-agent systems</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Evaluation</Badge>
                  <p className="text-muted-foreground text-sm">Deploy AgentCore Evaluators to continuously assess agent quality with LLM-as-judge</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Alerts</Badge>
                  <p className="text-muted-foreground text-sm">Set up CloudWatch alarms for error rate spikes, latency thresholds, and cost limits</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
