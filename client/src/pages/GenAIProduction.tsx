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

const quantizationComparison = [
  { format: "FP32", bits: "32-bit", memoryVsBaseline: "1x (baseline)", throughput: "1x", qualityLoss: "None", useCase: "Research, maximum accuracy" },
  { format: "FP16", bits: "16-bit", memoryVsBaseline: "2x reduction", throughput: "1.5-2x", qualityLoss: "None", useCase: "Production default, all GPUs" },
  { format: "BF16", bits: "16-bit", memoryVsBaseline: "2x reduction", throughput: "1.5-2x", qualityLoss: "None", useCase: "Training, Ampere+ GPUs" },
  { format: "INT8", bits: "8-bit", memoryVsBaseline: "4x reduction", throughput: "2-3x", qualityLoss: "1-2%", useCase: "Cost-sensitive production" },
  { format: "INT4/GPTQ", bits: "4-bit", memoryVsBaseline: "8x reduction", throughput: "3-4x", qualityLoss: "2-5%", useCase: "Edge, consumer GPUs" },
  { format: "GGUF/llama.cpp", bits: "2-8 bit", memoryVsBaseline: "Up to 16x", throughput: "CPU inference", qualityLoss: "Varies", useCase: "No GPU, M1/M2 Macs" },
];

const speculativeDecodingComparison = [
  { technique: "Standard Decoding", draftModel: "None", speedup: "1x baseline", memory: "Single model", bestFor: "Simple deployments" },
  { technique: "Speculative (Small Draft)", draftModel: "1-3B model", speedup: "2-3x", memory: "+5-10%", bestFor: "Production throughput" },
  { technique: "Speculative (Quantized Draft)", draftModel: "INT4 same model", speedup: "1.5-2x", memory: "+20%", bestFor: "Quality-sensitive tasks" },
  { technique: "Medusa", draftModel: "Multi-head prediction", speedup: "2-3x", memory: "+10%", bestFor: "vLLM deployments" },
  { technique: "Lookahead Decoding", draftModel: "N-gram based", speedup: "1.5-2x", memory: "Minimal", bestFor: "Memory-constrained" },
];

const latencyMetrics = [
  { percentile: "p50 (Median)", meaning: "50% of requests faster", typicalLLM: "500ms-2s", what: "Normal user experience" },
  { percentile: "p75", meaning: "75% of requests faster", typicalLLM: "1-3s", what: "Majority of users" },
  { percentile: "p95", meaning: "95% of requests faster", typicalLLM: "2-5s", what: "SLA target (common)" },
  { percentile: "p99", meaning: "99% of requests faster", typicalLLM: "5-15s", what: "Tail latency, real users!" },
  { percentile: "p99.9", meaning: "99.9% of requests faster", typicalLLM: "10-30s+", what: "Extreme outliers" },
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
        name: "What is Streaming?",
        items: [
          { title: "The Latency Problem", desc: "LLMs generate tokens sequentially at 30-100 tokens/second. A 500-token response takes 5-15 seconds. Without streaming, users stare at a blank screen until the entire response is ready. This feels broken, even if the model is working perfectly." },
          { title: "Streaming Defined", desc: "Streaming sends each token to the client immediately after generation, instead of waiting for the complete response. User sees text appear word-by-word in real-time. Time-to-first-token (TTFT) becomes the perceived latency: typically 100-500ms instead of 5-15s." },
          { title: "How It Works (SSE)", desc: "Server-Sent Events (SSE): HTTP connection stays open. Server pushes 'data: {token}' events as tokens generate. Client appends each token to the UI. Connection closes when 'data: [DONE]' is received. All major APIs support SSE: OpenAI, Anthropic, Google, Azure." },
          { title: "How It Works (WebSockets)", desc: "WebSockets: Bidirectional, persistent connection. Better for real-time apps with user interruption. Higher complexity than SSE. Used by some self-hosted solutions. Overkill for simple request-response patterns." },
          { title: "Implementation (OpenAI)", desc: "Set stream=true in API call. Response is a generator/async iterator. Each chunk contains delta.content (the new token). Concatenate deltas to build full response. Handle [DONE] signal to close connection. Example: 'for chunk in client.chat.completions.create(..., stream=True)'." },
          { title: "Implementation (Anthropic)", desc: "Use client.messages.stream() method. Returns MessageStream with events. Listen for 'content_block_delta' events. Each event has delta.text (the new token). Handle 'message_stop' event for completion. Supports streaming tool use results too." },
          { title: "Frontend Patterns", desc: "React: useState for accumulated text, useEffect for stream handling. Append each token: setText(prev => prev + newToken). Show typing indicator during TTFT. Handle errors gracefully (network drops, rate limits). Consider debouncing rapid updates for performance." },
          { title: "Streaming with Tools/Functions", desc: "Tool calls can also stream. First: function name streams in. Then: function arguments stream as JSON. Parse partial JSON carefully (use streaming JSON parsers). Execute tool when arguments complete. Stream tool result back to model for final response." },
          { title: "When NOT to Stream", desc: "Batch processing (no user watching). When you need full response for validation before showing. Structured output that must be complete JSON. Very short responses (overhead not worth it). Backend-to-backend calls where latency isn't perceived." },
          { title: "Streaming Metrics", desc: "TTFT (Time to First Token): 100-500ms ideal. User perceives response as 'instant'. TPOT (Time Per Output Token): 20-50ms typical. Determines how fast text appears. Total time = TTFT + (tokens × TPOT). Monitor both for performance optimization." }
        ]
      },
      {
        name: "Advanced Latency Techniques",
        items: [
          { title: "Semantic Caching", desc: "Cache responses for semantically similar queries, not just exact matches. Use embeddings to find similar past queries. If similarity > threshold (0.95+), return cached response. Tools: GPTCache, LangChain cache, Redis with vector search. 50-90% cost reduction for repetitive workloads." },
          { title: "Prompt Compression", desc: "Reduce prompt tokens without losing meaning. LLMLingua: 2-10x compression with minimal quality loss. Selective context: only include relevant chunks from RAG. Summarize long documents before including. Benchmark quality vs. latency trade-off for your use case." },
          { title: "Model Cascading", desc: "Route queries to smallest capable model. Simple queries: GPT-3.5/Claude Haiku (50-100ms). Medium: GPT-4o-mini/Claude Sonnet (200-500ms). Complex: GPT-4/Claude Opus (1-3s). Use classifier to predict complexity. 70% of queries often handleable by fast models." },
          { title: "Parallel Generation", desc: "For multi-part responses, generate sections in parallel. Example: Generate intro, body, conclusion simultaneously. Merge results. 3x speedup for 3-section documents. Requires careful prompt design for consistency. Use same system prompt across parallel calls." },
          { title: "Speculative Execution", desc: "Predict likely follow-up queries and pre-compute responses. User asks about topic A → pre-generate responses for related topics B, C. Show cached result if prediction correct. Increases cost but dramatically reduces perceived latency for predicted paths." },
          { title: "Edge Deployment", desc: "Run smaller models at edge (Cloudflare Workers AI, Lambda, etc.). 10-50ms network latency vs 100-200ms to central cloud. Use quantized models (INT4) that fit in limited memory. Best for: classification, simple extraction, low-latency requirements." },
          { title: "Connection Pooling", desc: "Reuse HTTP connections to API providers. Avoid TLS handshake overhead (50-100ms per new connection). Most HTTP clients support this automatically. Configure keep-alive settings. Critical for high-throughput applications." },
          { title: "Request Prioritization", desc: "Queue management with priority levels. Interactive requests: highest priority, immediate processing. Background tasks: lower priority, can wait. Implement fair queuing to prevent starvation. Tools: Redis with sorted sets, custom priority queues." }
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

          <Card className="border-purple-500/20 bg-purple-500/5" data-testid="table-quantization">
            <CardHeader>
              <CardTitle className="text-lg">Quantization Formats Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Format</TableHead>
                    <TableHead>Bits</TableHead>
                    <TableHead>Memory vs FP32</TableHead>
                    <TableHead>Throughput</TableHead>
                    <TableHead>Quality Loss</TableHead>
                    <TableHead>Best Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quantizationComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-quant-${idx}`}>
                      <TableCell className="font-medium">{row.format}</TableCell>
                      <TableCell>{row.bits}</TableCell>
                      <TableCell>{row.memoryVsBaseline}</TableCell>
                      <TableCell>{row.throughput}</TableCell>
                      <TableCell>
                        <Badge variant={row.qualityLoss === "None" ? "default" : "outline"} className="text-xs">
                          {row.qualityLoss}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="table-speculative">
            <CardHeader>
              <CardTitle className="text-lg">Speculative Decoding Techniques</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Draft Model</TableHead>
                    <TableHead>Speedup</TableHead>
                    <TableHead>Memory Overhead</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {speculativeDecodingComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-spec-${idx}`}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.draftModel}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.speedup}</Badge>
                      </TableCell>
                      <TableCell>{row.memory}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-percentiles">
            <CardHeader>
              <CardTitle className="text-lg">Latency Percentiles (p50, p95, p99)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Percentile</TableHead>
                    <TableHead>Meaning</TableHead>
                    <TableHead>Typical LLM Range</TableHead>
                    <TableHead>Why It Matters</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {latencyMetrics.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-perc-${idx}`}>
                      <TableCell className="font-medium">{row.percentile}</TableCell>
                      <TableCell>{row.meaning}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.typicalLLM}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.what}</TableCell>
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
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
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
