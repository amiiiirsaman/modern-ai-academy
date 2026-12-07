import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Code, Gauge, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, CalendarClock } from "lucide-react";

const tips = [
  { icon: CalendarClock, title: "Pin and Calendar", desc: "Pin exact model IDs and put every provider retirement date on the team calendar", color: "text-emerald-400" },
  { icon: TrendingUp, title: "Cache the Prefix", desc: "Stable prefix first: Claude cache reads cost 0.1x input, as low as 0.025x on Fable 5.2", color: "text-purple-400" },
  { icon: AlertTriangle, title: "Fallback Models", desc: "Chain a primary model to a cheaper tier (for example Claude Opus 5.5 to Sonnet 5.5), then to a cached response", color: "text-amber-400" },
  { icon: Lightbulb, title: "Streaming First", desc: "Stream tokens so time to first token, not total time, sets perceived latency", color: "text-indigo-400" },
];

const lifecycleRows = [
  { item: "o3 and GPT-5 (OpenAI, deprecated)", date: "Shut down 2026-12-11", action: "Move to GPT-6.2 Sol (or GPT-6.1 Terra / GPT-6 Luna for the small tiers)" },
  { item: "Gemini 4 Argon (deprecated)", date: "Routes to Carbon after 2026-12-15", action: "Re-run the golden set on Gemini 4 Carbon now; cost and behavior change" },
  { item: "Claude Opus 4.5 (deprecated)", date: "Retires 2027-01-22", action: "Move to Claude Opus 5.5 after the golden set passes" },
  { item: "Mistral Medium 3.5 (deprecated)", date: "Deprecated 2026-10-31; retires 2027-04-30", action: "Plan the switch in Q1 2027" },
];

const costLevers = [
  { lever: "Prompt caching", how: "Stable prefix first; track cache hit rate", note: "Claude reads 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2; writes 1.25x (5 min) or 2x (1 h)" },
  { lever: "Batch APIs", how: "Move non-interactive work (backfills, nightly scoring) to batch", note: "Anthropic Batches also allow 300K output (beta); Bedrock offers batch inference" },
  { lever: "Model tiering", how: "Route each step to the smallest model that passes its golden set", note: "Small tier $0.10 / $0.50 per 1M (Haiku 5.5, GPT-6 Luna) vs frontier $8 / $40 (Fable 5.2, GPT-6.2 Astra)" },
  { lever: "Effort setting", how: "Test one effort level lower per step", note: "Higher effort raises cost and latency per call" },
  { lever: "Spend limits", how: "Per-team or per-role caps", note: "Bedrock Gateway dollar caps per user, group or IAM role (gated preview, Dec 2026)" },
];

const llmopsTools = [
  { tool: "LangSmith", purpose: "Tracing & debugging", features: "Request tracing, prompt versions, evals" },
  { tool: "Langfuse", purpose: "Observability", features: "Open source, self-hostable" },
  { tool: "Phoenix (Arize)", purpose: "Observability and evaluation", features: "Open source, OpenTelemetry-based" },
  { tool: "Cloud-native", purpose: "Managed tracing and evaluation", features: "AgentCore Observability (CloudWatch), Foundry tracing and evaluations, Gemini Enterprise Agent Platform traces" },
];

const selfHostMemory = [
  { format: "FP32", bits: "32-bit", memory70B: "about 280GB", note: "Reference only; not used for serving" },
  { format: "FP16 / BF16", bits: "16-bit", memory70B: "about 140GB", note: "Lossless default; multiple 80GB GPUs" },
  { format: "INT8", bits: "8-bit", memory70B: "about 70GB", note: "One 80GB GPU; small quality loss, measure it" },
  { format: "INT4 (AWQ, GPTQ, GGUF)", bits: "4-bit", memory70B: "about 35GB", note: "One 48GB GPU or two 24GB GPUs; test quality on your tasks" },
];

const latencyMetrics = [
  { percentile: "p50 (Median)", meaning: "Half of requests are faster", what: "Typical experience; capacity planning" },
  { percentile: "p95", meaning: "95% of requests are faster", what: "Common SLA target" },
  { percentile: "p99", meaning: "99% of requests are faster", what: "Tail latency: real users waiting" },
];

/** Added or rewritten in the December 2026 refresh. */
const NEW_TOPICS = new Set(["Model Lifecycle and Cost Levers"]);
const UPDATED_TOPICS = new Set(["Monitoring and Observability", "Latency Percentiles and SLAs", "Latency Optimization", "Reliability", "Self-Hosting Optimization", "A/B Testing Prompt Variants", "Cost Management"]);

const chapters = [
  {
    num: 24,
    title: "LLMOps - Operations for LLMs",
    icon: Code,
    topics: [
      {
        name: "LLMOps Fundamentals",
        items: [
          { title: "What is LLMOps?", desc: "MLOps adapted for LLMs: prompt management, model version pinning, evaluation gates, cost tracking." },
          { title: "Key Differences from MLOps", desc: "LLMs are mostly consumed via APIs, so the provider controls the model's lifecycle. Prompts behave like code. Evaluation needs golden sets and validated judges. Costs are per token." },
          { title: "Lifecycle", desc: "Prompt development, golden-set evaluation, staging, canary, production monitoring, iteration." },
        ],
      },
      {
        name: "Model Lifecycle and Cost Levers",
        items: [
          { title: "Pin exact model IDs", desc: "Dateless Claude IDs from the 4.6 generation on are pinned snapshots, not moving aliases. Record the model ID and effort level with every logged request." },
          { title: "Retirement calendar", desc: "Put retirement dates for deprecated models on the team calendar: o3 and GPT-5 shut down 2026-12-11; Gemini 4 Argon routes to Carbon after 2026-12-15; Claude Opus 4.5 retires 2027-01-22. On Bedrock, Legacy-state models can move to higher extended-access pricing before end of life." },
          { title: "Switch like a release", desc: "Re-run the golden set before any model switch, then canary at 5% of traffic before full rollout. Keep the old model ID ready for rollback until the canary passes." },
          { title: "Prompt caching", desc: "Claude cache reads cost 0.1x input (0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2). Put the stable prefix first and track hit rate." },
          { title: "Batch", desc: "Move non-interactive work to batch APIs." },
          { title: "Telemetry", desc: "Emit OpenTelemetry GenAI spans (the convention is still in Development status, so expect attribute changes)." },
        ],
      },
      {
        name: "Prompt Management",
        items: [
          { title: "Version Control", desc: "Track prompt changes like code. Associate each prompt version with its outputs and evaluation results." },
          { title: "Prompt Templates", desc: "Parameterized prompts with variables. Separate logic from content." },
          { title: "Prompt Registry", desc: "A central store of prompt versions with IDs, so every logged request can be traced to the exact prompt that produced it." },
        ],
      },
      {
        name: "A/B Testing Prompt Variants",
        items: [
          { title: "Why test", desc: "Small wording changes can shift quality, and intuition is often wrong about which prompt is better. Offline golden-set results decide what reaches production; online tests confirm it." },
          { title: "What to Vary", desc: "Instruction phrasing, persona, output format, number of few-shot examples, constraints, and effort level (low vs medium) for the same prompt." },
          { title: "Traffic Splitting", desc: "Gradual rollout (5-10% to the new variant) is safer than 50/50. Keep assignment sticky per user or session." },
          { title: "Metrics", desc: "Quality (validated judge scores, human ratings, task success), latency, token cost, and user behavior (regeneration, abandonment)." },
          { title: "Statistical Significance", desc: "Do not declare a winner early. Fix the sample size in advance and watch for novelty effects." },
          { title: "Example", desc: "Hypothesis: raising effort from low to medium improves accuracy on claims-coding questions. Metric: percent correct on the golden set, plus cost per correct answer. Decide per step, not globally." },
          { title: "Rollout Process", desc: "1. Golden set in staging. 2. Shadow mode: run both, show only A. 3. 5% canary. 4. Watch quality, latency and errors. 5. Expand. 6. Record the hypothesis, result and decision." },
        ],
      },
      {
        name: "Monitoring and Observability",
        items: [
          { title: "Logging", desc: "Log inputs, outputs, model ID, effort, latency, tokens and cost. Hash or redact PII. Use structured logs." },
          { title: "Quality Monitoring", desc: "Score sampled production traffic with an LLM judge validated against human labels, plus reviewer override rate. Alert on degradation." },
          { title: "Tracing", desc: "Trace requests through multi-step pipelines (retrieval, rerank, model, tools, post-processing) to find which step failed or was slow. Tools: LangSmith, Phoenix, Langfuse, cloud-native tracing, OpenTelemetry." },
        ],
      },
      {
        name: "Latency Percentiles and SLAs",
        items: [
          { title: "Why Percentiles", desc: "Averages hide outliers: 99 requests at 1s plus 1 at 60s averages 1.6s, yet 1 in 100 users waits a minute. Track p95 and p99." },
          { title: "Set targets per use case", desc: "Measure a baseline before setting an SLA. Chat: target time to first token, with streaming. Multi-step agents with thinking run seconds to minutes; set time-to-task-completion targets and a step limit." },
          { title: "Diagnosing p99", desc: "Common causes: rate limiting and retries, long prompts, provider incidents, queue backup. Fixes: retry budgets with timeouts, prompt length limits, fallback models." },
          { title: "Error Budgets", desc: "If the SLA holds 99% of the time, 1% may breach (about 7.2 hours a month). When the budget is spent, freeze changes and fix reliability." },
        ],
      },
      {
        name: "Cost Management",
        items: [
          { title: "Cost Tracking", desc: "Monitor spend by model, application, team and customer. Report cost per successful task, not cost per call." },
          { title: "Rate and Spend Limits", desc: "Per-user and per-application limits prevent runaway usage. On AWS, Bedrock Gateway adds dollar caps per user, group or IAM role (gated preview)." },
          { title: "Capacity Planning", desc: "Forecast token usage, including thinking tokens, which count as output." },
        ],
      },
    ],
  },
  {
    num: 25,
    title: "Scaling and Performance Optimization",
    icon: Gauge,
    topics: [
      {
        name: "Latency Optimization",
        items: [
          { title: "Streaming", desc: "Stream tokens as they are generated so time to first token sets perceived latency. Skip streaming for batch work or when the full output must be validated before display." },
          { title: "Prompt Optimization", desc: "Remove redundant context; keep the cacheable prefix stable." },
          { title: "Model and effort selection", desc: "Smaller tiers (Claude Haiku 5.5, GPT-6 Luna) and lower effort are faster. Match each step to its latency requirement and check quality on the golden set." },
          { title: "Caching", desc: "Prompt caching for repeated prefixes; exact-match response caching for identical requests. Semantic caching (embedding similarity) can return a wrong answer for a near-miss query, so set a strict threshold and audit hits." },
          { title: "Parallel Requests", desc: "Split independent sub-tasks across concurrent calls and merge results." },
        ],
      },
      {
        name: "Throughput Scaling",
        items: [
          { title: "Quotas and Regions", desc: "Plan for provider rate limits. On Bedrock, cross-Region inference profiles spread load; Provisioned Throughput reserves capacity." },
          { title: "Queue Management", desc: "Queue requests during spikes and apply backpressure (SQS, Kafka, Redis)." },
          { title: "Async Processing", desc: "Do not block on model responses for long-running work; return a job ID and notify on completion." },
        ],
      },
      {
        name: "Reliability",
        items: [
          { title: "Retry Logic", desc: "Exponential backoff, a retry limit, and circuit breakers." },
          { title: "Fallback Models", desc: "Flagship to smaller tier (for example Claude Opus 5.5 to Sonnet 5.5, or across providers), then cached response, then a clear error. Each fallback model needs its own golden-set pass." },
          { title: "Multi-Provider", desc: "Claude, OpenAI and open-weight models are each available on more than one cloud. A second provider removes a single point of failure but doubles evaluation work." },
          { title: "Graceful Degradation", desc: "When the model is unavailable: default responses, human escalation, reduced functionality." },
        ],
      },
      {
        name: "Self-Hosting Optimization",
        items: [
          { title: "When it applies", desc: "Only for open-weight models you serve yourself (for example Kimi K3.1 Pro, Muse Spark Open, Mistral Large 4, Amazon Ergo, Gemma 4). API customers do not choose quantization." },
          { title: "FP16 (Half Precision)", desc: "A 70B model: 280GB in FP32 to 140GB in FP16. Lossless for inference." },
          { title: "INT8 Quantization", desc: "A 70B model needs about 70GB (one 80GB GPU)." },
          { title: "INT4 Quantization", desc: "A 70B model needs about 35GB (one 48GB GPU, or two 24GB GPUs). Formats: AWQ, GPTQ, GGUF." },
          { title: "MoE sizing", desc: "Open-weight leaders are trillion-scale MoE models with 40-105B active parameters. All weights must be in memory even though only the active experts compute, so size hardware by total parameters." },
          { title: "Serving stack", desc: "Use an inference server (vLLM, TGI, TensorRT-LLM) for continuous batching and paged KV cache. Benchmark quality after quantization on your own tasks." },
        ],
      },
    ],
  },
];

export default function GenAIProduction() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part X"
        title="Production & Operations"
        description="Run LLM systems in production: model pinning and retirement planning, evaluation-gated releases, cost levers, monitoring and scaling."
        gradientColors="from-indigo-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-row items-start gap-3">
                      <Icon className={`w-5 h-5 ${tip.color} mt-0.5 shrink-0`} />
                      <div>
                        <p className="font-medium text-foreground text-sm">{tip.title}</p>
                        <p className="text-muted-foreground text-xs mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-model-lifecycle">
            <CardHeader>
              <CardTitle className="text-lg">Model retirement calendar (as of Dec 2026) <NewBadge /></CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Providers retire models on their own schedule. Every switch is a release: re-run the golden set, canary at 5%, then roll out.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lifecycleRows.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-lifecycle-${idx}`}>
                      <TableCell className="font-medium">{row.item}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{row.date}</Badge></TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.action}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20 bg-purple-500/5" data-testid="table-cost-levers">
            <CardHeader>
              <CardTitle className="text-lg">Cost levers <NewBadge /></CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lever</TableHead>
                    <TableHead>How</TableHead>
                    <TableHead>Fact to anchor on</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costLevers.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-cost-lever-${idx}`}>
                      <TableCell className="font-medium">{row.lever}</TableCell>
                      <TableCell>{row.how}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-indigo-500/5" data-testid="table-llmops-tools">
            <CardHeader>
              <CardTitle className="text-lg">LLMOps Observability Tools <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tool</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Features</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {llmopsTools.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-llmops-${idx}`}>
                      <TableCell className="font-medium">{row.tool}</TableCell>
                      <TableCell>{row.purpose}</TableCell>
                      <TableCell>{row.features}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-percentiles">
            <CardHeader>
              <CardTitle className="text-lg">Latency Percentiles (p50, p95, p99) <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Set numeric targets per use case from a measured baseline. Chat can target sub-second time to first token with
                streaming; multi-step agents with thinking run seconds to minutes.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Percentile</TableHead>
                    <TableHead>Meaning</TableHead>
                    <TableHead>Why It Matters</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {latencyMetrics.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-perc-${idx}`}>
                      <TableCell className="font-medium">{row.percentile}</TableCell>
                      <TableCell>{row.meaning}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.what}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="table-self-host">
            <CardHeader>
              <CardTitle className="text-lg">Self-hosting memory for a 70B dense model <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Format</TableHead>
                    <TableHead>Bits</TableHead>
                    <TableHead>Weights in memory</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selfHostMemory.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-selfhost-${idx}`}>
                      <TableCell className="font-medium">{row.format}</TableCell>
                      <TableCell>{row.bits}</TableCell>
                      <TableCell>{row.memory70B}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-xs text-muted-foreground mt-3">Weights only; the KV cache for long contexts and concurrent users needs more.</p>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                    <CardTitle className="text-xl leading-tight">{chapter.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3" data-testid={`topic-${chapter.num}-${topicIdx}`}>
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">
                          {topic.name}
                          {NEW_TOPICS.has(topic.name) && <> <NewBadge /></>}
                          {UPDATED_TOPICS.has(topic.name) && <> <NewBadge kind="updated" /></>}
                        </h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
