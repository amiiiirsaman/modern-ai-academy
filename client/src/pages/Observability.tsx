import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Activity, Eye, MessageSquare, BarChart3, Shield, AlertTriangle, Gauge, ThumbsUp, Target, Zap, Database, LineChart } from "lucide-react";

const openTelemetryCode = `# OpenTelemetry Instrumentation for Agents
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.trace.export import BatchSpanProcessor

# Initialize tracer provider
provider = TracerProvider()
processor = BatchSpanProcessor(OTLPSpanExporter(endpoint="otel-collector:4317"))
provider.add_span_processor(processor)
trace.set_tracer_provider(provider)

tracer = trace.get_tracer("agentic-ai-app")

# Instrument agent operations
with tracer.start_as_current_span("agent_request") as span:
    span.set_attribute("agent.name", "research-agent")
    span.set_attribute("model.id", "anthropic.claude-3-sonnet")
    span.set_attribute("request.tokens", 1500)
    span.set_attribute("response.tokens", 800)
    span.set_attribute("latency_ms", 2340)
    
    # Agent execution
    response = agent.invoke(user_query)
    
    span.set_attribute("status", "success")`;

const cloudWatchCode = `# CloudWatch Metrics for GenAI Dashboard
import boto3
from datetime import datetime

cloudwatch = boto3.client('cloudwatch')

def publish_agent_metrics(agent_name, latency_ms, token_count, cost):
    cloudwatch.put_metric_data(
        Namespace='AgenticAI/Metrics',
        MetricData=[
            {
                'MetricName': 'AgentLatency',
                'Dimensions': [{'Name': 'AgentName', 'Value': agent_name}],
                'Timestamp': datetime.utcnow(),
                'Value': latency_ms,
                'Unit': 'Milliseconds'
            },
            {
                'MetricName': 'TokensUsed',
                'Dimensions': [{'Name': 'AgentName', 'Value': agent_name}],
                'Value': token_count,
                'Unit': 'Count'
            },
            {
                'MetricName': 'InferenceCost',
                'Dimensions': [{'Name': 'AgentName', 'Value': agent_name}],
                'Value': cost,
                'Unit': 'None'
            }
        ]
    )`;

const evaluatorCode = `# AgentCore Evaluations - 13 Pre-built Evaluators
from bedrock_agentcore.evaluations import (
    FaithfulnessEvaluator,
    CorrectnessEvaluator,
    HelpfulnessEvaluator,
    HallucinationEvaluator,
    RetrievalRelevanceEvaluator,
    ToolSelectionEvaluator,
    ToxicityEvaluator,
    PIILeakageEvaluator,
    BiasEvaluator,
    InjectionAttemptEvaluator
)

# Configure evaluator thresholds
evaluator = FaithfulnessEvaluator(
    threshold=0.85,  # Minimum faithfulness score
    model_id="anthropic.claude-3-sonnet"
)

# Evaluate agent response
result = evaluator.evaluate(
    query="What is our return policy?",
    response=agent_response,
    context=retrieved_documents
)

print(f"Faithfulness Score: {result.score}")
print(f"Passed Threshold: {result.passed}")
print(f"Explanation: {result.explanation}")`;

export default function Observability() {
  return (
    <PageLayout>
      <ContentPage
        title="Observability & Evaluation"
        subtitle="Comprehensive monitoring, tracing, and quality evaluation framework for production agentic AI systems."
        badge="Enterprise Operations"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Operations", href: "/operations/observability" },
          { label: "Observability", href: "/operations/observability" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Observability Stack</h2>
          <p className="text-muted-foreground mb-6">
            Production agentic AI systems require comprehensive observability across instrumentation, metrics, user feedback, and quality evaluation.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            {[
              { icon: Eye, label: "Instrumentation", desc: "OpenTelemetry tracing" },
              { icon: BarChart3, label: "Metrics", desc: "CloudWatch dashboards" },
              { icon: MessageSquare, label: "Feedback", desc: "User satisfaction signals" },
              { icon: Target, label: "Evaluation", desc: "Quality assessments" }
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
          <h2 className="text-2xl font-bold mb-4 text-foreground">Instrumentation with OpenTelemetry</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">OpenTelemetry Collector</CardTitle>
                  <Badge className="mt-1 bg-purple-500/20 text-purple-300">Distributed Tracing</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Instrument your agents with OpenTelemetry for end-to-end distributed tracing across multi-agent systems.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 mb-4">
                <div>
                  <h4 className="font-medium mb-3">Span Attributes</h4>
                  <FeatureList features={[
                    "Agent name and version",
                    "Model ID and provider",
                    "Token counts (input/output)",
                    "Latency measurements",
                    "Tool calls and responses",
                    "Error types and messages"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Storage Options</h4>
                  <FeatureList features={[
                    "S3 Parquet for cost-effective storage",
                    "Athena for ad-hoc queries",
                    "X-Ray for AWS-native tracing",
                    "Jaeger for open-source dashboards"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={openTelemetryCode} language="python" title="OpenTelemetry Instrumentation" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">CloudWatch Metrics & GenAI Dashboard</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <LineChart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Component Metrics</CardTitle>
                  <Badge className="mt-1 bg-blue-500/20 text-blue-300">CloudWatch</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Track performance, cost, and usage metrics across all agent components with CloudWatch dashboards.
              </p>
              
              <CodeBlock code={cloudWatchCode} language="python" title="CloudWatch Metrics Publishing" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Four Metrics Categories</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-green-400" />
                  Functional Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Error rates and types",
                  "Cost per request/user/agent",
                  "Latency (P50, P95, P99)",
                  "Throughput (requests/second)",
                  "Token consumption rates"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-blue-400" />
                  User Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Explicit Signals</p>
                    <FeatureList features={[
                      "Thumbs up/down ratings",
                      "Star ratings (1-5)",
                      "Written comments"
                    ]} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Implicit Signals</p>
                    <FeatureList features={[
                      "Repeated prompting (frustration)",
                      "Session abandonment",
                      "Task completion rates"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Quality Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Faithfulness to source documents",
                  "Correctness of answers",
                  "Helpfulness ratings",
                  "Hallucination rate",
                  "Q&A accuracy",
                  "Retrieval relevance",
                  "Tool selection accuracy"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  Safety Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Toxicity detection rate",
                  "PII leakage incidents",
                  "Bias detection scores",
                  "Injection attempt blocks",
                  "Guardrail trigger frequency"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Evaluation Framework</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">AgentCore Evaluations</CardTitle>
                  <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">13 Pre-built Evaluators</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Use AgentCore's pre-built evaluators with configurable thresholds for both offline and online evaluation.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 mb-4">
                <div>
                  <h4 className="font-medium mb-3">Offline Evaluation</h4>
                  <FeatureList features={[
                    "Batch evaluation on test datasets",
                    "A/B testing before deployment",
                    "Regression testing on updates",
                    "Model comparison benchmarks"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Online Evaluation</h4>
                  <FeatureList features={[
                    "Real-time quality monitoring",
                    "Sampling-based evaluation",
                    "Drift detection alerts",
                    "Continuous improvement loops"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={evaluatorCode} language="python" title="AgentCore Evaluators" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Implementation Tips</h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Quick Wins
                  </h4>
                  <FeatureList features={[
                    "Enable OpenTelemetry tracing from day one",
                    "Set up CloudWatch alarms for error rates",
                    "Implement thumbs up/down feedback buttons",
                    "Tag all resources for cost allocation"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    Common Pitfalls
                  </h4>
                  <FeatureList features={[
                    "Don't skip quality evaluation in production",
                    "Avoid high sampling rates that increase costs",
                    "Don't ignore implicit user feedback signals",
                    "Remember to correlate traces across agents"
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
