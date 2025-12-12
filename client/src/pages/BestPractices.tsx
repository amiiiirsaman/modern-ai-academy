import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Eye, DollarSign, CheckCircle, Server, Cloud } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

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

const architecturePractices = [
  {
    title: "Microservices Pattern",
    description: "Each agent as separate service. Benefits: independent scaling, isolated failures, technology flexibility. Challenges: distributed complexity, network latency."
  },
  {
    title: "Event-Driven Architecture",
    description: "Agents communicate via publish/subscribe. Use Kafka, Kinesis, or Event Hubs. Best for: variable sequences, real-time processing, system integration."
  },
  {
    title: "Horizontal Scalability",
    description: "Design stateless agents. Store state externally. Linear scaling: double instances = double capacity. Enables fault tolerance and cost efficiency."
  },
  {
    title: "Container Orchestration",
    description: "Use Kubernetes for automatic scaling, load balancing, service discovery, self-healing. Appropriate for scale but adds operational complexity."
  }
];

const deploymentPractices = [
  {
    title: "Serverless (Lambda)",
    description: "Pay per invocation. Limits: 15min execution, 10GB memory, cold starts. Best for: variable workloads, event-triggered, rapid prototyping."
  },
  {
    title: "Server-Based (Containers)",
    description: "Full control, consistent performance. Best for: continuous running agents, high-volume, long-running tasks."
  },
  {
    title: "High Availability",
    description: "Redundancy at every level. Multiple instances across availability zones. Load balancers + health checks for self-healing."
  },
  {
    title: "Performance Targets",
    description: "P50 <1s, P95 <3s, P99 <5s latency. Use faster LLMs (30-50% reduction), parallel execution (50-70%), caching (60-80%)."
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
        <TLDRBox points={[
          "Production requires 2-3x the effort of prototype - plan for security, observability, governance from day one",
          "Architecture patterns: Microservices (scaling), Event-driven (flexibility), Kubernetes (orchestration)",
          "Performance targets: P50 <1s, P95 <3s, P99 <5s latency for user-facing agents",
          "Latency reduction: faster LLMs (30-50%), parallel execution (50-70%), caching (60-80%)",
          "Serverless for variable workloads, containers for high-volume continuous processing"
        ]} />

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
            <Server className="w-6 h-6 text-cyan-400" />
            Architecture Patterns
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {architecturePractices.map((practice) => (
              <Card key={practice.title} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-architecture-${practice.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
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
            <Cloud className="w-6 h-6 text-orange-400" />
            Deployment Patterns
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {deploymentPractices.map((practice) => (
              <Card key={practice.title} className="border-orange-500/20 bg-orange-500/5" data-testid={`card-deployment-${practice.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-400" />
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
