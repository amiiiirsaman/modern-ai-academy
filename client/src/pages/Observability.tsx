import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Activity, Eye, MessageSquare, BarChart3, Shield, AlertTriangle, Gauge, ThumbsUp, Target, Zap, Database, LineChart, ChevronLeft, ChevronRight } from "lucide-react";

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

// LLMOps Observability Tools Data
const llmOpsTools = [
  {
    name: "LangSmith",
    provider: "LangChain",
    badge: "Most Popular",
    color: "green",
    description: "The most widely adopted LLMOps platform, built by the LangChain team. Deep integration with LangChain/LangGraph, comprehensive tracing, and powerful evaluation suite.",
    pricing: "Free tier: 5K traces/mo. Plus: $39/seat/mo. Enterprise: Custom",
    specs: [
      { category: "Tracing", feature: "Trace Visualization", value: "Nested spans, tool calls, streaming" },
      { category: "Tracing", feature: "Auto-Instrumentation", value: "LangChain, LangGraph, OpenAI SDK" },
      { category: "Tracing", feature: "Manual Instrumentation", value: "@traceable decorator, wrap_openai" },
      { category: "Tracing", feature: "Trace Storage", value: "14 days free, 90 days paid, custom enterprise" },
      { category: "Evaluation", feature: "Built-in Evaluators", value: "15+ (correctness, faithfulness, toxicity)" },
      { category: "Evaluation", feature: "Custom Evaluators", value: "Python functions, LLM-as-judge" },
      { category: "Evaluation", feature: "Datasets", value: "Upload, version, split train/test" },
      { category: "Evaluation", feature: "Regression Testing", value: "Compare runs, A/B experiments" },
      { category: "Monitoring", feature: "Real-time Dashboard", value: "Latency, tokens, cost, errors" },
      { category: "Monitoring", feature: "Alerting", value: "Slack, email, webhooks" },
      { category: "Collaboration", feature: "Annotation Queue", value: "Human labeling workflows" },
      { category: "Collaboration", feature: "Prompt Hub", value: "Version control for prompts" },
    ],
    strengths: ["Best LangChain integration", "Mature evaluation framework", "Large community", "Prompt versioning"],
    weaknesses: ["Vendor lock-in concerns", "Can be expensive at scale", "UI can be slow with many traces"]
  },
  {
    name: "Langfuse",
    provider: "Langfuse GmbH",
    badge: "Open Source",
    color: "purple",
    description: "Open-source LLMOps platform with self-hosting option. Framework-agnostic with native OpenAI, Anthropic, and LangChain support. Strong on cost tracking and prompt management.",
    pricing: "Self-hosted: Free (MIT). Cloud: Free tier 50K obs/mo. Pro: $59/mo. Team: $359/mo",
    specs: [
      { category: "Tracing", feature: "Trace Visualization", value: "Hierarchical spans, generations, scores" },
      { category: "Tracing", feature: "Auto-Instrumentation", value: "OpenAI, Anthropic, LangChain, LlamaIndex" },
      { category: "Tracing", feature: "Manual Instrumentation", value: "@observe decorator, SDK wrappers" },
      { category: "Tracing", feature: "Self-Hosting", value: "Docker, Kubernetes, Railway (MIT license)" },
      { category: "Evaluation", feature: "Built-in Evaluators", value: "8+ (hallucination, relevance, sentiment)" },
      { category: "Evaluation", feature: "Custom Evaluators", value: "Python SDK, LLM-as-judge templates" },
      { category: "Evaluation", feature: "Datasets", value: "Create from traces, manual upload" },
      { category: "Evaluation", feature: "Experiments", value: "Compare prompt versions, model swaps" },
      { category: "Monitoring", feature: "Cost Analytics", value: "Per-trace, per-user, per-model breakdown" },
      { category: "Monitoring", feature: "Dashboards", value: "Custom metrics, filtering, export" },
      { category: "Collaboration", feature: "Prompt Management", value: "Versioning, deployment, rollback" },
      { category: "Collaboration", feature: "User Feedback", value: "Thumbs up/down, scores, comments" },
    ],
    strengths: ["Open source / self-host", "Framework agnostic", "Strong cost tracking", "GDPR-friendly"],
    weaknesses: ["Smaller community than LangSmith", "Fewer built-in evaluators", "Self-hosting requires ops effort"]
  },
  {
    name: "Weights & Biases Weave",
    provider: "Weights & Biases",
    badge: "ML Platform",
    color: "yellow",
    description: "LLMOps extension from the leading ML experiment tracking platform. Seamless integration with W&B ecosystem for teams already using it for traditional ML.",
    pricing: "Free tier: 100 hours compute. Teams: $50/user/mo. Enterprise: Custom",
    specs: [
      { category: "Tracing", feature: "Trace Visualization", value: "Call graphs, inputs/outputs, metadata" },
      { category: "Tracing", feature: "Auto-Instrumentation", value: "OpenAI, Anthropic, Cohere, custom" },
      { category: "Tracing", feature: "Manual Instrumentation", value: "@weave.op() decorator" },
      { category: "Tracing", feature: "Integration", value: "Native W&B runs, artifacts, models" },
      { category: "Evaluation", feature: "Built-in Evaluators", value: "5+ (basic metrics, LLM-as-judge)" },
      { category: "Evaluation", feature: "Custom Evaluators", value: "Python scorers, model-based" },
      { category: "Evaluation", feature: "Datasets", value: "W&B Tables, versioned datasets" },
      { category: "Evaluation", feature: "Experiments", value: "Sweeps, hyperparameter optimization" },
      { category: "Monitoring", feature: "Dashboards", value: "W&B workspace, custom panels" },
      { category: "Monitoring", feature: "Model Registry", value: "Version, stage, deploy prompts" },
      { category: "Collaboration", feature: "Team Features", value: "Reports, annotations, discussions" },
      { category: "Collaboration", feature: "Artifacts", value: "Track datasets, models, outputs" },
    ],
    strengths: ["Best for existing W&B users", "Strong ML lineage", "Experiment tracking heritage", "Model registry"],
    weaknesses: ["Less LLM-specific features", "Overkill if not using W&B ecosystem", "Learning curve for new users"]
  },
  {
    name: "Phoenix (Arize)",
    provider: "Arize AI",
    badge: "Open Source",
    color: "orange",
    description: "Open-source observability from Arize AI. Strong on embedding analysis, drift detection, and production monitoring. OpenTelemetry-native architecture.",
    pricing: "Phoenix OSS: Free. Arize Cloud: Usage-based ($0.01/1K spans). Enterprise: Custom",
    specs: [
      { category: "Tracing", feature: "Trace Visualization", value: "OpenTelemetry-native, OTLP export" },
      { category: "Tracing", feature: "Auto-Instrumentation", value: "OpenAI, LangChain, LlamaIndex, DSPy" },
      { category: "Tracing", feature: "Manual Instrumentation", value: "OpenTelemetry SDK, Phoenix wrappers" },
      { category: "Tracing", feature: "Self-Hosting", value: "Docker, pip install, notebook mode" },
      { category: "Evaluation", feature: "Built-in Evaluators", value: "10+ (QA, retrieval, hallucination)" },
      { category: "Evaluation", feature: "Custom Evaluators", value: "LLM-as-judge, Python functions" },
      { category: "Evaluation", feature: "Evals in Production", value: "Online evaluation, sampling" },
      { category: "Evaluation", feature: "Benchmarks", value: "Pre-built eval datasets" },
      { category: "Monitoring", feature: "Embedding Analysis", value: "UMAP visualization, clustering" },
      { category: "Monitoring", feature: "Drift Detection", value: "Distribution shift, outliers" },
      { category: "Collaboration", feature: "Notebooks", value: "Inline tracing, debugging" },
      { category: "Collaboration", feature: "Export", value: "Parquet, OpenTelemetry backends" },
    ],
    strengths: ["OpenTelemetry native", "Best embedding analysis", "Drift detection", "Notebook-friendly"],
    weaknesses: ["Smaller ecosystem", "Less prompt management", "Arize cloud can get expensive"]
  },
  {
    name: "Helicone",
    provider: "Helicone",
    badge: "Proxy-Based",
    color: "blue",
    description: "Lightweight, proxy-based observability. Zero-code integration via URL swap. Focuses on cost tracking, caching, and rate limiting. Best for quick starts.",
    pricing: "Free tier: 100K requests/mo. Growth: $20/mo. Enterprise: Custom",
    specs: [
      { category: "Tracing", feature: "Integration Method", value: "Proxy URL swap (no SDK needed)" },
      { category: "Tracing", feature: "Supported Providers", value: "OpenAI, Anthropic, Azure, Google" },
      { category: "Tracing", feature: "Request Logging", value: "Full request/response, latency, tokens" },
      { category: "Tracing", feature: "User Tracking", value: "Custom properties, user IDs" },
      { category: "Cost", feature: "Cost Analytics", value: "Per-request, per-user, per-model" },
      { category: "Cost", feature: "Budgets & Alerts", value: "Spending limits, notifications" },
      { category: "Cost", feature: "Cost Projections", value: "Usage trends, forecasting" },
      { category: "Performance", feature: "Caching", value: "Semantic cache, exact match cache" },
      { category: "Performance", feature: "Rate Limiting", value: "Per-user, per-key limits" },
      { category: "Performance", feature: "Retries", value: "Automatic retry with backoff" },
      { category: "Monitoring", feature: "Dashboard", value: "Real-time metrics, filtering" },
      { category: "Monitoring", feature: "Alerts", value: "Error rates, latency spikes" },
    ],
    strengths: ["Zero-code setup", "Best cost tracking", "Built-in caching", "Rate limiting"],
    weaknesses: ["No deep tracing (spans)", "Limited evaluation", "Proxy adds latency (~10-20ms)"]
  },
  {
    name: "OpenTelemetry",
    provider: "CNCF",
    badge: "Industry Standard",
    color: "cyan",
    description: "The vendor-neutral, open-source observability framework adopted as the industry standard. Provides traces, metrics, and logs with semantic conventions for GenAI. Maximum flexibility but requires infrastructure setup.",
    pricing: "Free (Apache 2.0). Backend costs depend on chosen storage (Jaeger, Grafana, Datadog, etc.)",
    specs: [
      { category: "Tracing", feature: "Trace Model", value: "Spans, contexts, baggage (W3C Trace Context)" },
      { category: "Tracing", feature: "GenAI Semantic Conventions", value: "gen_ai.* attributes: model, tokens, prompts" },
      { category: "Tracing", feature: "Auto-Instrumentation", value: "Python, JS, Go, Java SDKs + contrib libs" },
      { category: "Tracing", feature: "Exporters", value: "OTLP, Jaeger, Zipkin, Prometheus, custom" },
      { category: "Metrics", feature: "Metric Types", value: "Counters, gauges, histograms" },
      { category: "Metrics", feature: "GenAI Metrics", value: "Token counts, latency, cost (custom)" },
      { category: "Metrics", feature: "Aggregation", value: "Delta, cumulative, exponential histograms" },
      { category: "Collector", feature: "OTel Collector", value: "Receive, process, export pipeline" },
      { category: "Collector", feature: "Processors", value: "Batch, filter, attributes, tail sampling" },
      { category: "Collector", feature: "Backends", value: "Jaeger, Grafana Tempo, X-Ray, Datadog, Honeycomb" },
      { category: "Ecosystem", feature: "Vendor Support", value: "All major APM vendors accept OTLP" },
      { category: "Ecosystem", feature: "Community", value: "CNCF graduated, 1000+ contributors" },
    ],
    strengths: ["Vendor neutral", "Industry standard", "Maximum flexibility", "No lock-in", "Works with any backend"],
    weaknesses: ["Requires infrastructure setup", "No built-in UI", "No evaluators", "Steeper learning curve"]
  }
];

const toolComparisonData = [
  { feature: "Open Source", langsmith: "No", langfuse: "Yes (MIT)", weave: "No", phoenix: "Yes (Apache 2)", helicone: "Partial", otel: "Yes (Apache 2)" },
  { feature: "Self-Hosting", langsmith: "Enterprise only", langfuse: "Yes", weave: "No", phoenix: "Yes", helicone: "No", otel: "Yes (required)" },
  { feature: "LangChain Integration", langsmith: "Native (best)", langfuse: "Good", weave: "Good", phoenix: "Good", helicone: "Basic", otel: "Manual" },
  { feature: "OpenAI SDK Integration", langsmith: "Good", langfuse: "Native", weave: "Native", phoenix: "Native", helicone: "Native (proxy)", otel: "Manual" },
  { feature: "Built-in Evaluators", langsmith: "15+", langfuse: "8+", weave: "5+", phoenix: "10+", helicone: "None", otel: "None (BYO)" },
  { feature: "Prompt Management", langsmith: "Excellent", langfuse: "Good", weave: "Good", phoenix: "Basic", helicone: "None", otel: "None" },
  { feature: "Cost Tracking", langsmith: "Good", langfuse: "Excellent", weave: "Good", phoenix: "Good", helicone: "Excellent", otel: "BYO metrics" },
  { feature: "Caching", langsmith: "No", langfuse: "No", weave: "No", phoenix: "No", helicone: "Yes", otel: "No" },
  { feature: "Free Tier", langsmith: "5K traces/mo", langfuse: "50K obs/mo", weave: "100 hrs", phoenix: "Unlimited (OSS)", helicone: "100K req/mo", otel: "Unlimited (OSS)" },
];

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

function LLMOpsToolsSection() {
  const [currentToolIndex, setCurrentToolIndex] = useState(0);
  const currentTool = llmOpsTools[currentToolIndex];
  
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { border: string; bg: string; badge: string; text: string }> = {
      green: { border: "border-green-500/30", bg: "bg-green-500/5", badge: "bg-green-500/20 text-green-300", text: "text-green-400" },
      purple: { border: "border-purple-500/30", bg: "bg-purple-500/5", badge: "bg-purple-500/20 text-purple-300", text: "text-purple-400" },
      yellow: { border: "border-yellow-500/30", bg: "bg-yellow-500/5", badge: "bg-yellow-500/20 text-yellow-300", text: "text-yellow-400" },
      orange: { border: "border-orange-500/30", bg: "bg-orange-500/5", badge: "bg-orange-500/20 text-orange-300", text: "text-orange-400" },
      blue: { border: "border-blue-500/30", bg: "bg-blue-500/5", badge: "bg-blue-500/20 text-blue-300", text: "text-blue-400" },
      cyan: { border: "border-cyan-500/30", bg: "bg-cyan-500/5", badge: "bg-cyan-500/20 text-cyan-300", text: "text-cyan-400" },
    };
    return colorMap[color] || colorMap.purple;
  };
  
  const colors = getColorClasses(currentTool.color);
  
  // Group specs by category
  const groupedSpecs = currentTool.specs.reduce((acc, spec) => {
    if (!acc[spec.category]) acc[spec.category] = [];
    acc[spec.category].push(spec);
    return acc;
  }, {} as Record<string, typeof currentTool.specs>);

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-4 text-foreground">LLMOps Observability Tools</h2>
      <p className="text-muted-foreground mb-6">
        Deep-dive into each observability platform. Navigate between tools to compare features, pricing, and use cases.
      </p>
      
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <Button
          variant="outline"
          onClick={() => setCurrentToolIndex((prev) => (prev === 0 ? llmOpsTools.length - 1 : prev - 1))}
          className="flex items-center gap-2"
          data-testid="button-prev-tool"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>
        
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {llmOpsTools.map((tool, index) => (
            <Button
              key={tool.name}
              variant={index === currentToolIndex ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentToolIndex(index)}
              data-testid={`button-tool-${tool.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tool.name}
            </Button>
          ))}
        </div>
        
        <Button
          variant="outline"
          onClick={() => setCurrentToolIndex((prev) => (prev === llmOpsTools.length - 1 ? 0 : prev + 1))}
          className="flex items-center gap-2"
          data-testid="button-next-tool"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Tool Detail Card */}
      <Card className={`${colors.border} ${colors.bg} mb-8`} data-testid={`card-tool-${currentTool.name.toLowerCase().replace(/\s+/g, '-')}`}>
        <CardHeader>
          <div className="flex flex-row items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <CardTitle className="text-2xl">{currentTool.name}</CardTitle>
                <Badge className={colors.badge}>{currentTool.badge}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">by {currentTool.provider}</p>
            </div>
            <Badge variant="outline" className="shrink-0">{currentTool.pricing}</Badge>
          </div>
          <p className="text-muted-foreground mt-3">{currentTool.description}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Specs Table */}
          <div>
            <h4 className="font-medium mb-3">Feature Breakdown</h4>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Category</TableHead>
                    <TableHead className="w-[200px]">Feature</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(groupedSpecs).map(([category, specs]) =>
                    specs.map((spec, idx) => (
                      <TableRow key={`${category}-${idx}`}>
                        {idx === 0 && (
                          <TableCell rowSpan={specs.length} className={`font-medium ${colors.text} align-top`}>
                            {category}
                          </TableCell>
                        )}
                        <TableCell className="font-medium">{spec.feature}</TableCell>
                        <TableCell className="text-muted-foreground">{spec.value}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
          
          {/* Strengths & Weaknesses */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-green-400" />
                Strengths
              </h4>
              <FeatureList features={currentTool.strengths} />
            </div>
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400" />
                Considerations
              </h4>
              <FeatureList features={currentTool.weaknesses} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-400" />
            Tools Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">Feature</TableHead>
                  <TableHead>LangSmith</TableHead>
                  <TableHead>Langfuse</TableHead>
                  <TableHead>W&B Weave</TableHead>
                  <TableHead>Phoenix</TableHead>
                  <TableHead>Helicone</TableHead>
                  <TableHead>OpenTelemetry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {toolComparisonData.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    <TableCell className="text-muted-foreground">{row.langsmith}</TableCell>
                    <TableCell className="text-muted-foreground">{row.langfuse}</TableCell>
                    <TableCell className="text-muted-foreground">{row.weave}</TableCell>
                    <TableCell className="text-muted-foreground">{row.phoenix}</TableCell>
                    <TableCell className="text-muted-foreground">{row.helicone}</TableCell>
                    <TableCell className="text-muted-foreground">{row.otel}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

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

        {/* LLMOps Observability Tools Section */}
        <LLMOpsToolsSection />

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
