import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Activity, Eye, MessageSquare, BarChart3, Shield, AlertTriangle, Gauge, ThumbsUp, Target, Zap, Database, LineChart, ChevronLeft, ChevronRight } from "lucide-react";

const openTelemetryCode = `# OpenTelemetry GenAI semantic conventions (Development status, not Stable)
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.trace.export import BatchSpanProcessor

provider = TracerProvider()
provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter(endpoint="otel-collector:4317")))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("appeals-review")

# One span per agent run, named "invoke_agent {agent name}"
with tracer.start_as_current_span("invoke_agent policy-agent") as span:
    span.set_attribute("gen_ai.operation.name", "invoke_agent")
    span.set_attribute("gen_ai.agent.name", "policy-agent")
    span.set_attribute("gen_ai.request.model", "<your-claude-sonnet-5-5-bedrock-model-id>")

    # Child span per tool call
    with tracer.start_as_current_span("execute_tool retrieve_medical_policy") as tool_span:
        tool_span.set_attribute("gen_ai.operation.name", "execute_tool")
        tool_span.set_attribute("gen_ai.tool.name", "retrieve_medical_policy")
        result = retrieve_medical_policy(code, plan_id, dos)

    response = agent(user_query)
    input_tokens, output_tokens = token_usage(response)  # read from your SDK's usage fields
    span.set_attribute("gen_ai.usage.input_tokens", input_tokens)
    span.set_attribute("gen_ai.usage.output_tokens", output_tokens)
    # Do NOT record prompt or completion text when it can contain PHI`;

const cloudWatchCode = `# CloudWatch Metrics for GenAI Dashboard
import boto3
from datetime import datetime, timezone

cloudwatch = boto3.client('cloudwatch')

def publish_agent_metrics(agent_name, latency_ms, token_count, cost):
    cloudwatch.put_metric_data(
        Namespace='AgenticAI/Metrics',
        MetricData=[
            {
                'MetricName': 'AgentLatency',
                'Dimensions': [{'Name': 'AgentName', 'Value': agent_name}],
                'Timestamp': datetime.now(timezone.utc),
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

const observabilityOptions = [
  { tool: "AgentCore Observability (CloudWatch)", selfHost: "Managed in your AWS account", otel: "Yes (OTel-based)", phi: "AgentCore is on the AWS HIPAA eligible list", fit: "AWS-first agents on AgentCore" },
  { tool: "MLflow tracing", selfHost: "Open source, or managed on Databricks", otel: "OTel-compatible", phi: "Databricks: compliance security profile and BAA; confirm the feature in the regional PHI table", fit: "Databricks-centered teams" },
  { tool: "Foundry tracing and evaluations", selfHost: "Managed on Azure", otel: "Yes", phi: "Per-service scope to confirm on the Service Trust Portal", fit: "Microsoft Foundry estates" },
  { tool: "Langfuse", selfHost: "Yes (open source)", otel: "Accepts OTLP", phi: "Self-hosted keeps traces in your account; cloud BAA: ask vendor", fit: "Cloud-neutral teams wanting self-host" },
  { tool: "LangSmith", selfHost: "Enterprise self-hosted option", otel: "Accepts OTel traces", phi: "Ask vendor for a BAA before sending PHI", fit: "LangGraph-heavy teams" },
  { tool: "Arize Phoenix", selfHost: "Yes (open source)", otel: "Yes (OTel-native)", phi: "Self-hosted keeps traces in your account", fit: "Evaluation and drift analysis" },
];

export default function Observability() {
  return (
    <PageLayout>
      <ContentPage
        title="Observability & Evaluation"
        subtitle="How to know an agent works, what it costs, and what it did, before the client or a regulator asks."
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
            Four parts: traces of every agent and tool call, operational metrics, user and reviewer feedback, and quality evaluation against labeled data.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            {[
              { icon: Eye, label: "Instrumentation", desc: "OpenTelemetry tracing" },
              { icon: BarChart3, label: "Metrics", desc: "Cost, latency, task success" },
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
                  <CardTitle className="text-xl">OpenTelemetry GenAI Conventions <NewBadge kind="updated" /></CardTitle>
                  <Badge className="mt-1 bg-purple-500/20 text-purple-300">Distributed Tracing</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Use the OpenTelemetry GenAI semantic conventions: gen_ai.operation.name (invoke_agent, execute_tool), gen_ai.request.model, gen_ai.usage.input_tokens and gen_ai.usage.output_tokens. They are widely emitted but still Development status, not Stable, so pin the convention version and expect renames. Strands, the Claude Agent SDK and most frameworks emit them already.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 mb-4">
                <div>
                  <h4 className="font-medium mb-3">Span Attributes</h4>
                  <FeatureList features={[
                    "gen_ai.agent.name and agent version",
                    "gen_ai.request.model (pinned model ID)",
                    "gen_ai.usage.input_tokens / output_tokens",
                    "execute_tool spans with gen_ai.tool.name",
                    "Trace ID shared across every agent in a task",
                    "Error types (no PHI in messages)"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Storage Options</h4>
                  <FeatureList features={[
                    "AgentCore Observability (CloudWatch) on AWS",
                    "S3 Parquet plus Athena for long retention and ad hoc queries",
                    "MLflow tracing on Databricks",
                    "Jaeger or Grafana Tempo for open-source dashboards"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={openTelemetryCode} language="python" title="OpenTelemetry Instrumentation" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" data-testid="section-platform-observability">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Platform Agent Observability <NewBadge /></h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">AWS</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "AgentCore Observability (GA since October 2025): agent traces, sessions and tool calls in CloudWatch",
                  "Amazon CloudWatch Observations (preview, November 2026): observability for agents inside CloudWatch",
                  "CloudWatch Omni agent experiments and agent cost (December 2026): compare agent versions with cost attached",
                  "AgentCore fleet cost visibility (December 2026): cost across agent fleets for chargeback by agent and team",
                ]} />
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Other platforms</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Databricks: MLflow tracing is native, with agent traces and monitoring under Unity Catalog",
                  "Azure: Microsoft Foundry integrated tracing and evaluations (GA)",
                  "Google Cloud: traces, topology, online monitoring and agent evaluation on Gemini Enterprise Agent Platform",
                  "Preview features are outside HIPAA scope: keep PHI traces on GA, eligible services",
                ]} />
              </CardContent>
            </Card>
          </div>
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
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Metrics Categories <NewBadge kind="updated" /></h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Agent Metrics (report these first) <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FeatureList features={[
                "Task success rate on a labeled golden set, end to end",
                "Trajectory and step correctness: right steps, right order, right handoffs",
                "Tool-call accuracy: right tool, valid parameters, no forbidden calls",
                "Cost per successful task (not cost per call)",
                "Human escalation and override rate",
              ]} />
              <p className="text-sm text-muted-foreground mt-3">
                LLM-as-judge scores count only after they are validated against expert labels. Measure human-to-human agreement first, then judge-to-human agreement with a chance-corrected statistic (Cohen's or Fleiss' kappa), not raw match rate, which overstates judge quality.
              </p>
            </CardContent>
          </Card>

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
                  <CardTitle className="text-xl">AgentCore Evaluations <NewBadge kind="updated" /></CardTitle>
                  <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">GA since 2026-03-31</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                AgentCore Evaluations scores agent traces with built-in evaluators (IDs such as Builtin.GoalSuccessRate, Builtin.Helpfulness, Builtin.Correctness) or your own. Run them on demand, in batch, or online against sampled production traffic. Built-in evaluator prompts and judge models cannot be modified; get the current list from the ListEvaluators API rather than a fixed count.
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
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Level</TableHead>
                      <TableHead>Built-in examples (December 2026 docs)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Session</TableCell>
                      <TableCell className="text-muted-foreground">Goal success rate, with or without ground-truth assertions</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Trace (one turn)</TableCell>
                      <TableCell className="text-muted-foreground">Correctness, faithfulness, helpfulness, instruction following, harmfulness, refusal, response relevance</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Tool call</TableCell>
                      <TableCell className="text-muted-foreground">Tool selection accuracy, tool parameter accuracy, skill selection</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" data-testid="section-observability-options">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Choosing an Observability Tool <NewBadge kind="updated" /></h2>
          <p className="text-muted-foreground mb-6">
            Compare on capabilities that decide a regulated deployment. Check each vendor's pricing page for current prices.
          </p>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tool</TableHead>
                  <TableHead>Self-host</TableHead>
                  <TableHead>OpenTelemetry</TableHead>
                  <TableHead>PHI and BAA</TableHead>
                  <TableHead>Best fit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {observabilityOptions.map((o) => (
                  <TableRow key={o.tool}>
                    <TableCell className="font-medium">{o.tool}</TableCell>
                    <TableCell className="text-muted-foreground">{o.selfHost}</TableCell>
                    <TableCell className="text-muted-foreground">{o.otel}</TableCell>
                    <TableCell className="text-muted-foreground">{o.phi}</TableCell>
                    <TableCell className="text-muted-foreground">{o.fit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section className="mb-12" data-testid="section-observability-phi">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Observability for Health Plan Work <NewBadge />
          </h2>
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <FeatureList features={[
                "Traces and evaluation datasets will contain PHI unless you stop it: redact before export and do not record prompt or completion text by default",
                "Set trace retention to match the client's records policy, not the tool's default",
                "Send traces to a SaaS observability vendor only under a BAA; otherwise self-host in the client's account",
                "Keep a decision audit trail for every claims or utilization-management output: inputs, retrieved policy and version, model and version, and the human reviewer. Regulators and clients will ask for it",
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Implementation Tips <NewBadge kind="updated" /></h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Quick Wins
                  </h4>
                  <FeatureList features={[
                    "Emit OpenTelemetry GenAI spans from day one",
                    "Build a labeled golden set before launch",
                    "Capture reviewer edits and overrides as feedback",
                    "Tag every request with client, team and agent for cost"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    Common Pitfalls
                  </h4>
                  <FeatureList features={[
                    "Trusting an LLM judge that was never validated against experts",
                    "Logging raw prompts that contain PHI",
                    "Measuring per-agent quality but not end-to-end task success",
                    "Online evaluation sampling rates that cost more than the agent"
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
