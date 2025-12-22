import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Code, Gauge, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "Streaming First", desc: "Stream tokens to reduce perceived latency from seconds to milliseconds", color: "text-indigo-400" },
  { icon: TrendingUp, title: "Semantic Caching", desc: "Cache similar queries with embeddings - 50-90% cost reduction possible", color: "text-purple-400" },
  { icon: AlertTriangle, title: "Fallback Models", desc: "Chain GPT-4 to GPT-3.5 to cached response to avoid total failure", color: "text-amber-400" },
  { icon: Zap, title: "Quantization", desc: "INT8/INT4 gives 2-4x memory reduction with minimal quality loss", color: "text-cyan-400" },
];

const llmopsTools = [
  { tool: "LangSmith", purpose: "Tracing & debugging", features: "Request tracing, prompt playground", pricing: "Free tier + paid" },
  { tool: "Langfuse", purpose: "Observability", features: "Open source, self-hostable", pricing: "Free / Enterprise" },
  { tool: "Phoenix", purpose: "ML observability", features: "Arize AI, evaluation tools", pricing: "Open source" },
  { tool: "Weights & Biases", purpose: "Experiment tracking", features: "Prompts, traces, evals", pricing: "Free tier + paid" },
];

const latencyOptimizations = [
  { technique: "Streaming", impact: "10x perceived latency", complexity: "Low", tradeoff: "None" },
  { technique: "Prompt optimization", impact: "10-30% faster", complexity: "Medium", tradeoff: "May reduce context" },
  { technique: "Model downsizing", impact: "2-5x faster", complexity: "Low", tradeoff: "Quality reduction" },
  { technique: "Caching", impact: "100x for hits", complexity: "Medium", tradeoff: "Stale responses" },
  { technique: "Parallel requests", impact: "Nx speedup", complexity: "High", tradeoff: "Complexity" },
];

const selfHostOptimizations = [
  { technique: "Quantization (INT8)", reduction: "2x memory", speedup: "1.5x", qualityLoss: "Minimal" },
  { technique: "Quantization (INT4)", reduction: "4x memory", speedup: "2x", qualityLoss: "Small" },
  { technique: "Speculative Decoding", reduction: "None", speedup: "2-3x", qualityLoss: "None" },
  { technique: "Continuous Batching", reduction: "None", speedup: "3-5x throughput", qualityLoss: "None" },
  { technique: "PagedAttention", reduction: "2-4x KV cache", speedup: "More concurrent users", qualityLoss: "None" },
];

const chapters = [
  {
    num: 24,
    title: "LLMOps - Operations for LLMs",
    icon: Code,
    topics: [
      {
        name: "LLMOps Fundamentals",
        items: [
          { title: "What is LLMOps?", desc: "MLOps adapted for LLM-specific challenges. Prompt management, model versioning, evaluation pipelines, cost tracking." },
          { title: "Key Differences from MLOps", desc: "LLMs are often used via APIs, not deployed. Prompts are the 'model'. Evaluation is more subjective. Costs are per-token." },
          { title: "Lifecycle Management", desc: "Prompt development to testing to staging to production to monitoring to iteration. Continuous improvement loop." },
          { title: "Team Roles", desc: "Prompt engineers, ML engineers, platform engineers, domain experts. Cross-functional collaboration essential." }
        ]
      },
      {
        name: "Prompt Management",
        items: [
          { title: "Version Control", desc: "Track prompt changes like code. Git for prompts. Associate prompts with outputs and evaluations." },
          { title: "Prompt Templates", desc: "Parameterized prompts with variables. Separate logic from content. Reusable across applications." },
          { title: "A/B Testing", desc: "Test prompt variants in production. Measure impact on quality metrics. Data-driven prompt optimization." },
          { title: "Prompt Libraries", desc: "Centralized prompt repository. Sharing and discovery across teams. Best practices documentation." }
        ]
      },
      {
        name: "Monitoring and Observability",
        items: [
          { title: "Logging", desc: "Log all inputs, outputs, latency, tokens, cost. Essential for debugging and optimization. Privacy-aware logging: hash or redact PII. Structured logs (JSON) for easy querying. Retention: 30-90 days typical." },
          { title: "Latency Percentiles (p50, p95, p99)", desc: "p50 (median): 50% of requests are faster than this. Typical: 500ms-2s. p95: 95% of requests are faster. Catches most slow requests. p99: 99% of requests are faster. Reveals tail latency issues. Example: p50=800ms, p95=2.5s, p99=8s. p99 matters most for user experience—those slow requests are real users." },
          { title: "Why Percentiles Matter", desc: "Averages hide problems. If 99% of requests take 1s but 1% take 30s, average is 1.3s but 1 in 100 users waits 30s. Track p95/p99 for SLAs. Example SLA: 'p99 latency under 5 seconds'. Alert when p95 exceeds threshold." },
          { title: "Quality Monitoring", desc: "Continuous evaluation of output quality. LLM-as-judge for automated scoring (GPT-4 rates responses 1-5). Track quality metrics over time. Alert on quality degradation. A/B test prompt changes with quality metrics." },
          { title: "Tracing", desc: "Trace requests through multi-step pipelines: retrieval to rerank to LLM to post-processing. Identify bottlenecks: is latency from retrieval or LLM? Debug failures: which step failed? Tools: LangSmith, Phoenix, Langfuse, OpenTelemetry." }
        ]
      },
      {
        name: "Cost Management",
        items: [
          { title: "Cost Tracking", desc: "Monitor spend by model, application, team, customer. Allocate costs appropriately. Budget alerts." },
          { title: "Optimization Strategies", desc: "Use cheaper models for simple tasks. Cache common responses. Batch requests. Optimize prompt length." },
          { title: "Rate Limiting", desc: "Per-user and per-application limits. Prevent cost spikes from runaway usage or abuse." },
          { title: "Capacity Planning", desc: "Forecast token usage. Plan for growth. Negotiate volume discounts with providers." }
        ]
      }
    ]
  },
  {
    num: 25,
    title: "Scaling and Performance Optimization",
    icon: Gauge,
    topics: [
      {
        name: "Latency Optimization",
        items: [
          { title: "Streaming", desc: "Stream tokens as they're generated. Perceived latency drops from seconds to milliseconds. Essential for chat UX." },
          { title: "Prompt Optimization", desc: "Shorter prompts = faster responses. Remove redundant context. Front-load important information." },
          { title: "Model Selection", desc: "Smaller models are faster. GPT-3.5 vs GPT-4. Mistral 7B vs Llama 70B. Match model to latency requirements." },
          { title: "Caching", desc: "Cache identical requests. Semantic caching for similar queries. Redis, in-memory, or vector-based caching." },
          { title: "Parallel Requests", desc: "Split work across multiple requests. Aggregate results. Useful for independent sub-tasks." }
        ]
      },
      {
        name: "Throughput Scaling",
        items: [
          { title: "Horizontal Scaling", desc: "Multiple API keys, multiple providers. Load balance across endpoints. Handle rate limits gracefully." },
          { title: "Batching", desc: "Combine multiple requests into one API call where supported. Reduces per-request overhead." },
          { title: "Queue Management", desc: "Queue requests during traffic spikes. Process in order. Implement backpressure. Redis, SQS, Kafka." },
          { title: "Async Processing", desc: "Don't block on LLM responses. Use async/await, callbacks, or message queues. Better resource utilization." }
        ]
      },
      {
        name: "Reliability",
        items: [
          { title: "Retry Logic", desc: "Handle transient failures gracefully. Exponential backoff. Limit retry attempts. Circuit breakers." },
          { title: "Fallback Models", desc: "If primary model fails, fall back to alternative. GPT-4 to GPT-3.5 to cached response to error message." },
          { title: "Multi-Provider", desc: "Use multiple AI providers. OpenAI + Anthropic + local. Avoid single point of failure." },
          { title: "Graceful Degradation", desc: "When AI is unavailable, provide value without it. Default responses, human escalation, reduced functionality." }
        ]
      },
      {
        name: "Self-Hosting Optimization",
        items: [
          { title: "Quantization Overview", desc: "Reduce model precision from FP32/FP16 to lower bit formats. Trades slight accuracy for major memory and speed gains. Essential for deploying large models on limited hardware." },
          { title: "FP16 (Half Precision)", desc: "16-bit floating point. 2x memory reduction vs FP32. Virtually no quality loss. Safe default for production. A 70B model: 140GB in FP32 to 70GB in FP16. Supported by all modern GPUs." },
          { title: "INT8 Quantization", desc: "8-bit integers. 4x memory reduction vs FP32, 2x vs FP16. 1-2% quality loss on most tasks. A 70B model fits in ~35GB. Good for cost-sensitive deployments. Use bitsandbytes or GPTQ." },
          { title: "INT4 Quantization", desc: "4-bit integers. 8x memory reduction vs FP32. 2-5% quality loss. A 70B model fits in ~18GB (single GPU!). Best for edge deployment, consumer hardware. GGUF (llama.cpp), AWQ, GPTQ formats." },
          { title: "Quantization Best Practices", desc: "FP16: safe default, use everywhere. INT8: production with cost constraints. INT4: maximum efficiency, test quality carefully. Never quantize below INT4. Always benchmark on YOUR tasks—quality loss varies by domain." },
          { title: "Speculative Decoding", desc: "Use small 'draft' model to generate candidates, large model only verifies. 2-3x speedup with zero quality loss. Example: 1B draft + 70B verifier. Requires both models loaded. Supported by vLLM, TGI." },
          { title: "Continuous Batching", desc: "Process multiple requests simultaneously, adding new requests as old ones finish. vLLM, TGI implementations. 3-5x throughput improvement over naive batching. Pairs with PagedAttention for memory efficiency." }
        ]
      }
    ]
  }
];

export default function GenAIProduction() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part X"
        title="Production & Operations"
        description="Master LLMOps for production AI systems. Learn prompt management, monitoring, cost optimization, and scaling strategies for high-performance AI applications."
        gradientColors="from-indigo-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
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

          <Card className="border-indigo-500/20 bg-indigo-500/5" data-testid="table-llmops-tools">
            <CardHeader>
              <CardTitle className="text-lg">LLMOps Observability Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tool</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Features</TableHead>
                    <TableHead>Pricing</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {llmopsTools.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-llmops-${idx}`}>
                      <TableCell className="font-medium">{row.tool}</TableCell>
                      <TableCell>{row.purpose}</TableCell>
                      <TableCell>{row.features}</TableCell>
                      <TableCell>{row.pricing}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-indigo-500/5" data-testid="table-latency">
            <CardHeader>
              <CardTitle className="text-lg">Latency Optimization Techniques</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead>Complexity</TableHead>
                    <TableHead>Trade-off</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {latencyOptimizations.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-latency-${idx}`}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.impact}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.complexity}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.tradeoff}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-indigo-500/5" data-testid="table-self-host">
            <CardHeader>
              <CardTitle className="text-lg">Self-Hosting Optimization Techniques</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Memory Reduction</TableHead>
                    <TableHead>Speed Improvement</TableHead>
                    <TableHead>Quality Loss</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selfHostOptimizations.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-selfhost-${idx}`}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.reduction}</TableCell>
                      <TableCell>{row.speedup}</TableCell>
                      <TableCell>
                        <Badge variant={row.qualityLoss === "None" ? "default" : "outline"} className="text-xs">
                          {row.qualityLoss}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-indigo-500/20 bg-indigo-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3" data-testid={`topic-${chapter.num}-${topicIdx}`}>
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex gap-3 p-3 rounded-lg bg-background/50">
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
