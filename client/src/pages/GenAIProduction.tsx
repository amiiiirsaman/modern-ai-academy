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
        name: "A/B Testing Prompt Variants",
        items: [
          { title: "What are Prompt Variants?", desc: "Different versions of the same prompt that accomplish the same goal. Variant A: 'Summarize this article in 3 bullet points.' Variant B: 'You are a professional editor. Extract the 3 most important takeaways from this article.' Same task, different phrasing, potentially different results." },
          { title: "Why A/B Test Prompts?", desc: "Small wording changes can cause 10-30% quality differences. Intuition often wrong about which prompt is better. Production traffic reveals edge cases you didn't anticipate. Data-driven decisions beat guesswork. Continuous improvement over time." },
          { title: "What to Vary", desc: "Instruction phrasing: 'Summarize' vs 'Extract key points'. Persona/role: 'You are an expert' vs no role. Output format: bullets vs paragraphs vs JSON. Few-shot examples: 0 vs 2 vs 5 examples. Constraints: 'Be concise' vs 'Be thorough'. Temperature: 0.3 vs 0.7 for same prompt." },
          { title: "Traffic Splitting", desc: "Random assignment: 50/50 split for equal comparison. Gradual rollout: 10% new prompt, 90% baseline (safer). User-sticky: same user always sees same variant. Session-sticky: consistent within conversation. Tools: LaunchDarkly, Split.io, custom random routing." },
          { title: "Metrics to Measure", desc: "Quality: LLM-as-judge scores (1-5), human ratings, task success rate. Latency: Does new prompt add/remove tokens? Cost: Token count changes (longer prompts = higher cost). User behavior: Thumbs up/down, regeneration rate, conversation length, abandonment." },
          { title: "Statistical Significance", desc: "Don't declare winner too early. Need enough samples: typically 100-1000 per variant. Use p-value < 0.05 or 95% confidence interval. Watch out for novelty effects (new = temporarily better). Run for 1-2 weeks minimum to capture variance." },
          { title: "Example A/B Test", desc: "Hypothesis: Adding 'Think step by step' improves math accuracy. Variant A (control): 'Solve this math problem: {problem}'. Variant B (treatment): 'Think step by step. Solve this math problem: {problem}'. Metric: % correct answers. Result: B is 15% more accurate, 20% more tokens. Decision: Use B for math, A for simple queries." }
        ]
      },
      {
        name: "Prompt Variant Strategies",
        items: [
          { title: "Persona Variants", desc: "Test different role assignments. 'You are a helpful assistant' vs 'You are a senior software engineer' vs 'You are a concise technical writer'. Different personas excel at different tasks. Measure: accuracy, tone appropriateness, user preference." },
          { title: "Instruction Style Variants", desc: "Direct: 'Summarize this in 3 sentences.' Elaborate: 'Read the following article carefully. Identify the main theme and key supporting points. Write a 3-sentence summary.' Test which style your model/task responds to better." },
          { title: "Few-Shot Example Variants", desc: "Zero-shot: No examples, just instruction. One-shot: Single example of input/output. Few-shot: 2-5 examples. Trade-off: More examples = more accurate but more tokens/cost. Test optimal number for your specific task." },
          { title: "Output Format Variants", desc: "Free-form text vs structured (bullets, numbered). JSON vs natural language. Short (tweet-length) vs long (paragraph). Format affects both quality and downstream processing. Test what users prefer AND what's easiest to parse." },
          { title: "Chain-of-Thought Variants", desc: "Direct answer: 'What is 15% of 340?' With reasoning: 'Show your work step by step, then give the final answer.' Hidden reasoning: 'Think through this carefully in your head, then give only the final answer.' Different accuracy/latency/cost trade-offs." },
          { title: "Constraint Variants", desc: "Length: 'Be concise' vs 'Be thorough' vs 'Maximum 50 words'. Tone: 'Professional' vs 'Friendly' vs 'Casual'. Audience: 'Explain to a beginner' vs 'Assume technical expertise'. Test which constraints improve output for your use case." },
          { title: "Multi-Variate Testing", desc: "Test multiple dimensions simultaneously. Example: Persona × Format × Length = 8 variants. Requires more traffic but finds interactions. Use fractional factorial designs to reduce combinations. Tools: Optimizely, custom experiment frameworks." }
        ]
      },
      {
        name: "Implementing Prompt A/B Tests",
        items: [
          { title: "Infrastructure Setup", desc: "Prompt registry: Store variants with version IDs. Router: Assign users/requests to variants. Logger: Record variant ID with every request. Metrics pipeline: Aggregate outcomes by variant. Dashboard: Visualize results in real-time." },
          { title: "LangSmith A/B Testing", desc: "Create prompt versions in Prompt Hub. Use LangSmith SDK to fetch by version. Log runs with metadata: {prompt_version: 'v2'}. Filter analytics by prompt_version. Compare metrics across versions." },
          { title: "Custom Implementation", desc: "Store prompts in database with version IDs. Hash user_id % 100 for deterministic assignment. Log: {user_id, variant, input, output, quality_score}. Query: GROUP BY variant, compute avg(quality_score). Statistical test: scipy.stats.ttest_ind()." },
          { title: "Evaluation Pipeline", desc: "Automated: LLM-as-judge rates every response. Sampled: Human reviews random 5% of responses. Implicit: Track user behavior (regenerate, thumbs down). Explicit: Prompt users for feedback. Combine multiple signals for robust decisions." },
          { title: "Rollout Process", desc: "1. Develop variants in staging with test cases. 2. Shadow mode: run both, log results, don't show B. 3. Small rollout: 5% traffic to new variant. 4. Monitor for regressions (quality, latency, errors). 5. Increase to 50/50 if no issues. 6. Declare winner after statistical significance. 7. 100% rollout to winner." },
          { title: "Common Pitfalls", desc: "Ending test too early (random noise looks like signal). Not accounting for user segments (variant B better for experts, worse for beginners). Ignoring cost (better quality but 2x tokens). Prompt injection risks with new variants. Not testing on diverse inputs." },
          { title: "Documentation", desc: "Record for every test: Hypothesis, variants tested, metrics measured, sample size, duration, winner, magnitude of improvement. Build institutional knowledge. Some 'obvious' improvements fail; document why." }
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
        name: "Understanding Latency Percentiles",
        items: [
          { title: "What is a Percentile?", desc: "Sort all request latencies from fastest to slowest. p50 = the value where 50% are faster. p95 = the value where 95% are faster. p99 = the value where 99% are faster. If you have 1000 requests: p50 is the 500th fastest, p95 is the 950th, p99 is the 990th." },
          { title: "Why Not Use Average?", desc: "Average hides outliers. Example: 99 requests at 1s + 1 request at 60s = 1.6s average. Looks fine! But 1 in 100 users waits a full minute. With 10K users/day, 100 people have terrible experience. p99 = 60s reveals the problem immediately." },
          { title: "p50 (Median)", desc: "The 'typical' experience. Half of users are faster, half are slower. LLM typical range: 500ms-2s for chat, 2-5s for complex reasoning. Use p50 for capacity planning and baseline monitoring. If p50 is slow, most users are affected." },
          { title: "p95", desc: "The 'almost everyone' experience. 95% of users are faster than this. Catches most slow requests before they become p99 outliers. LLM typical range: 2-5s. Common SLA target. Alert threshold: when p95 exceeds your target, investigate." },
          { title: "p99", desc: "The 'tail latency' experience. 1 in 100 users hits this. These are real people having bad experiences! LLM typical range: 5-15s. Often caused by: cold starts, rate limiting, retries, long prompts. p99 is the hardest to optimize but most impactful for user trust." },
          { title: "p99.9 and Beyond", desc: "1 in 1000 users. Important at scale: 1M requests/day = 1000 users hitting p99.9. Often caused by: infrastructure issues, provider outages, edge cases. Diminishing returns to optimize, but monitor for catastrophic failures." },
          { title: "LLM-Specific Latency Factors", desc: "Input tokens: more context = longer prompt processing. Output tokens: 30-100 tokens/second generation rate. Model size: GPT-4 slower than GPT-3.5. Provider load: varies by time of day. Streaming: TTFT matters more than total time for UX." }
        ]
      },
      {
        name: "Latency SLAs for LLM Applications",
        items: [
          { title: "Defining Your SLA", desc: "SLA = Service Level Agreement. Example: 'p95 latency under 3 seconds for 99.9% uptime'. Must be measurable, achievable, and meaningful to users. Include: percentile target, latency threshold, measurement window, excluded scenarios." },
          { title: "Chatbot SLA Example", desc: "Target: p95 TTFT < 500ms, p95 total < 3s. Why TTFT: users expect immediate feedback. Why 3s total: conversation feels responsive. Streaming required to hit TTFT target. Alert if p95 > 4s for 5 minutes." },
          { title: "Batch Processing SLA Example", desc: "Target: p99 < 30s per document. Higher tolerance (no user waiting). Throughput matters more than latency. SLA: process 10K documents in 1 hour. Alert on queue depth, not individual latency." },
          { title: "Multi-Step Agent SLA", desc: "Agents with tool calls have variable latency. Set per-step budgets: LLM call < 2s, tool execution < 5s, total < 30s. Track: steps per request, time per step type. Alert on step count (runaway loops) and total time." },
          { title: "Setting Realistic Targets", desc: "Measure baseline for 1-2 weeks before setting SLA. Account for: model provider variability, peak hours, prompt complexity. Start conservative (p95 < 5s), tighten after optimization. Never promise what you can't control (provider uptime)." },
          { title: "Error Budgets", desc: "SLA: p95 < 3s for 99% of time. Error budget: 1% of time can exceed. Monthly budget: 7.2 hours of SLA breach allowed. When budget exhausted: freeze changes, focus on reliability. Balances velocity with stability." },
          { title: "Alerting Strategy", desc: "Warning: p95 > 80% of target for 5 min. Critical: p95 > 100% of target for 2 min. Page on-call: p99 > 2x target OR error rate > 5%. Avoid alert fatigue: tune thresholds to actionable events only." }
        ]
      },
      {
        name: "Measuring and Improving Latency",
        items: [
          { title: "Where to Measure", desc: "Client-side: includes network, most accurate for UX. Server-side: excludes network, easier to instrument. Provider-side: what the LLM API reports. Measure all three to identify bottlenecks. Discrepancy = network or client issues." },
          { title: "Instrumentation", desc: "Wrap every LLM call with timing. Record: start time, TTFT, end time, token counts. Use structured logging: {latency_ms, input_tokens, output_tokens, model, status}. Aggregate with percentile-aware tools (not just averages)." },
          { title: "Tools for Percentile Tracking", desc: "Prometheus: histogram_quantile() for percentiles. Datadog: Distribution metrics with p50/p95/p99. CloudWatch: Extended statistics. Grafana: Histogram panels. LangSmith/Langfuse: Built-in latency percentiles." },
          { title: "Diagnosing p99 Issues", desc: "Common causes: Cold starts (first request after idle). Rate limiting (429s trigger retries). Long prompts (variable input length). Provider issues (check status page). Queue backup (batch processing). Fix: warm-up requests, retry budgets, prompt length limits." },
          { title: "Reducing p50", desc: "Affects all users. Strategies: Use faster models (GPT-3.5 vs GPT-4). Shorter prompts (remove redundant context). Streaming (lower perceived latency). Caching (instant for cache hits). Expected improvement: 2-5x." },
          { title: "Reducing p95/p99", desc: "Fixes outliers. Strategies: Retry with timeout (kill slow requests). Fallback models (if primary slow, use backup). Request hedging (send to multiple providers). Circuit breakers (fail fast when provider is slow). Expected improvement: 50-80% reduction in tail." },
          { title: "Continuous Improvement", desc: "Review percentiles weekly. Set quarterly improvement targets. A/B test latency optimizations. Document what works for your workload. Latency budgets: allocate ms to each component." }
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
      },
      {
        name: "What is Quantization?",
        items: [
          { title: "The Core Idea", desc: "Neural network weights are numbers (floats). FP32 uses 32 bits per number. Quantization represents the same weights with fewer bits: 16, 8, or 4. Fewer bits = less memory, faster math. The trick: maintain accuracy while using less precise numbers." },
          { title: "Why It Matters", desc: "A 70B parameter model in FP32 = 70B × 4 bytes = 280GB. Won't fit on any single GPU. In FP16 = 140GB. Still needs multiple A100s. In INT4 = 35GB. Fits on a single A100 80GB or two consumer GPUs. Quantization makes large models accessible." },
          { title: "How FP32 to FP16 Works", desc: "FP32: 1 sign bit + 8 exponent bits + 23 mantissa bits. FP16: 1 sign bit + 5 exponent bits + 10 mantissa bits. Smaller range and precision, but neural networks are robust to this. Hardware (Tensor Cores) is optimized for FP16. Virtually lossless for inference." },
          { title: "How INT8 Works", desc: "Map floating point weights to 8-bit integers (-128 to 127). Find min/max of weight tensor. Scale: (max - min) / 255. Quantize: int8_weight = round((fp_weight - min) / scale). Dequantize at inference: fp = int8 × scale + min. Per-tensor or per-channel scaling for better accuracy." },
          { title: "How INT4 Works", desc: "Same principle as INT8 but with only 16 possible values (-8 to 7 or 0 to 15). Much coarser representation. Group quantization: quantize in groups of 32-128 weights with separate scales. AWQ (Activation-aware): preserve weights that matter most to activations. GPTQ: layer-by-layer optimization to minimize error." },
          { title: "Weight-Only vs Full Quantization", desc: "Weight-only: quantize weights, compute in FP16. Lower memory, same compute speed. Full quantization: quantize weights AND activations. Faster compute (INT8 ops) but harder to maintain accuracy. Weight-only is more common for LLMs." },
          { title: "Calibration Data", desc: "Some quantization methods need sample data to calibrate. GPTQ: runs ~128 samples through model to measure weight importance. AWQ: uses activation patterns to determine which weights to preserve. PTQ (Post-Training Quantization): no retraining, just calibration." }
        ]
      },
      {
        name: "INT8 Quantization How-To",
        items: [
          { title: "When to Use INT8", desc: "Production deployments where cost matters. 2x memory reduction vs FP16 with 1-2% quality loss. Good middle ground: significant savings, minimal risk. Widely supported by all inference frameworks." },
          { title: "bitsandbytes (Easiest)", desc: "HuggingFace Transformers integration. One-line change: model = AutoModelForCausalLM.from_pretrained(model_id, load_in_8bit=True). Automatic quantization on load. No pre-quantized model needed. Works with any HuggingFace model." },
          { title: "LLM.int8() Method", desc: "bitsandbytes uses LLM.int8() paper technique. Key insight: outlier features (0.1% of values) cause quality loss. Solution: identify outliers, keep them in FP16, quantize the rest to INT8. Mixed-precision: 99.9% INT8 + 0.1% FP16." },
          { title: "GPTQ INT8", desc: "Pre-quantize model offline for faster loading. Uses calibration data for accuracy. Available on HuggingFace: search 'GPTQ' or 'int8'. Load with: AutoModelForCausalLM.from_pretrained(model_id, device_map='auto'). Faster inference than bitsandbytes." },
          { title: "vLLM INT8", desc: "Production inference server with INT8 support. Command: python -m vllm.entrypoints.openai.api_server --model model_id --quantization int8. Or use pre-quantized AWQ models. Best for high-throughput production." },
          { title: "TensorRT-LLM INT8", desc: "NVIDIA's optimized inference. Highest performance for NVIDIA GPUs. Build quantized engine: trtllm-build with --int8_kv_cache. SmoothQuant for weight+activation quantization. More setup but best speed." },
          { title: "Quality Benchmarking", desc: "Always test on YOUR tasks before deploying. Compare: perplexity on held-out text, task-specific accuracy, human evaluation samples. Typical INT8 results: <1% perplexity increase, often unnoticeable in practice." }
        ]
      },
      {
        name: "INT4 Quantization How-To",
        items: [
          { title: "When to Use INT4", desc: "Maximum memory efficiency. 4x reduction vs FP16. Run 70B on single 24GB GPU (with offloading). Consumer hardware (RTX 3090, 4090). Edge deployment. Accept 2-5% quality trade-off." },
          { title: "GGUF Format (llama.cpp)", desc: "Most popular for local/edge. Download pre-quantized: TheBloke on HuggingFace. Variants: Q4_K_M (recommended balance), Q4_K_S (smaller), Q4_0 (fastest). Run with: ./llama.cpp -m model.gguf. CPU + GPU hybrid inference." },
          { title: "AWQ (Activation-aware)", desc: "High-quality INT4 for GPUs. Key idea: not all weights equally important. Preserve weights that affect activations most. 1% of weights kept at higher precision. Better quality than naive INT4. Use with vLLM: --quantization awq." },
          { title: "GPTQ INT4", desc: "Layer-by-layer quantization optimization. Uses calibration data to minimize reconstruction error. Pre-quantized models on HuggingFace. Load with AutoGPTQ or native Transformers. Good balance of speed and quality." },
          { title: "bitsandbytes 4-bit", desc: "One-line: load_in_4bit=True. Uses NF4 (NormalFloat4) data type. Optimized for normally-distributed weights. QLoRA uses this for fine-tuning. Good for experimentation, AWQ better for production inference." },
          { title: "ExLlamaV2", desc: "Fastest INT4 inference for consumer GPUs. Optimized CUDA kernels for RTX cards. Supports GPTQ and EXL2 formats. 2-3x faster than llama.cpp on GPU. Best for local chatbots and dev environments." },
          { title: "Choosing INT4 Format", desc: "llama.cpp/GGUF: CPU inference, Mac M1/M2, memory-constrained. AWQ: Production GPU inference, vLLM serving. GPTQ: Wide compatibility, good quality. EXL2: Gaming GPUs, local apps. Test quality on your specific tasks." }
        ]
      },
      {
        name: "Advanced Self-Hosting",
        items: [
          { title: "PagedAttention (vLLM)", desc: "KV cache is the memory bottleneck for concurrent users. Traditional: pre-allocate max sequence length per request (wasteful). PagedAttention: allocate KV cache in pages, like OS virtual memory. 2-4x more concurrent users on same GPU. Enabled by default in vLLM." },
          { title: "Speculative Decoding Deep Dive", desc: "Draft model generates N tokens speculatively. Target model verifies all N in parallel (one forward pass). Accept correct prefix, reject from first wrong token. Example: draft suggests 'The quick brown fox', target accepts 'The quick brown' (3/4). 2-3x speedup, zero quality loss." },
          { title: "Tensor Parallelism", desc: "Split model across multiple GPUs horizontally. Each GPU holds part of each layer. Requires fast GPU-to-GPU connection (NVLink). vLLM: --tensor-parallel-size 2. Use for models that don't fit on single GPU." },
          { title: "Pipeline Parallelism", desc: "Split model across GPUs vertically (by layers). GPU 1: layers 0-15, GPU 2: layers 16-31. Works with slower interconnects than tensor parallelism. Higher latency but simpler setup. DeepSpeed, Accelerate support this." },
          { title: "Flash Attention", desc: "Optimized attention implementation. 2-4x faster, 5-20x less memory for long contexts. IO-aware: minimizes GPU memory transfers. Standard in all modern inference servers. Enables 32K-128K context windows." },
          { title: "KV Cache Optimization", desc: "Store key-value pairs from previous tokens. Without cache: recompute all tokens every step (quadratic). With cache: only compute new token (linear). Quantize KV cache to INT8 for 2x memory savings. vLLM, TGI handle this automatically." },
          { title: "Inference Server Comparison", desc: "vLLM: Best throughput, production-ready, PagedAttention. TGI (HuggingFace): Easy setup, good features, Rust-based. Ollama: Simplest local setup, good for dev. llama.cpp: CPU/hybrid, edge deployment. TensorRT-LLM: Maximum NVIDIA performance." }
        ]
      },
      {
        name: "Speculative Decoding Techniques",
        items: [
          { title: "The Problem It Solves", desc: "LLMs generate one token at a time (autoregressive). Each token requires a full forward pass through billions of parameters. A 70B model: ~1 second per token. 500 tokens = 500 forward passes = 500 seconds. GPU is memory-bound, not compute-bound—most capacity is wasted waiting for memory." },
          { title: "The Core Insight", desc: "Verification is cheaper than generation. Given N candidate tokens, the large model can verify all N in a single forward pass (parallel). Generation: N forward passes. Verification: 1 forward pass. If we can guess tokens correctly, we skip most forward passes." },
          { title: "How It Works", desc: "Step 1: Small 'draft' model generates N tokens quickly (e.g., 5 tokens). Step 2: Large 'target' model runs one forward pass on all N tokens. Step 3: Compare draft vs target probabilities. Step 4: Accept longest matching prefix, reject from first disagreement. Step 5: Repeat from accepted position." },
          { title: "Acceptance Rate", desc: "Key metric: what % of draft tokens does target accept? Typical: 60-80% acceptance rate. Higher acceptance = more speedup. Depends on: draft model quality, task type, temperature settings. Easy text (common phrases): 90%+ acceptance. Hard text (technical, creative): 50-60% acceptance." },
          { title: "Speedup Math", desc: "Without speculation: 1 token per forward pass. With speculation (5 draft tokens, 70% acceptance): Average 3.5 tokens per target forward pass. Draft model is 10-50x faster than target. Net speedup: 2-3x typical. Best case (high acceptance): 4-5x. Worst case (low acceptance): 1.2x (still faster)." },
          { title: "Draft Model Selection", desc: "Same architecture family works best (Llama 70B + Llama 7B). Draft should be 5-20x smaller than target. Too small: low acceptance rate. Too large: draft overhead cancels gains. Fine-tuned draft on target's training data improves acceptance. Some use quantized version of target as draft." },
          { title: "Rejection Sampling", desc: "When draft token is rejected, don't just use target's token. Use rejection sampling to maintain exact target distribution. Compare: P_target(token) vs P_draft(token). Accept with probability min(1, P_target/P_draft). Ensures output is statistically identical to target-only generation. Zero quality loss guaranteed." }
        ]
      },
      {
        name: "Speculative Decoding Variants",
        items: [
          { title: "Standard Speculative Decoding", desc: "Separate draft model (e.g., 7B) + target model (e.g., 70B). Both must be loaded in memory. Best for: dedicated inference servers with enough VRAM. Implementation: vLLM --speculative-model, TGI speculation. Typical speedup: 2-3x." },
          { title: "Self-Speculative Decoding", desc: "Use early layers of target model as draft. No separate model needed. Exit after layer 8 for draft, full 32 layers for verify. Saves memory (one model). Slightly lower acceptance rate. Good for memory-constrained setups." },
          { title: "Medusa", desc: "Add multiple 'heads' to target model that predict future tokens. Each head predicts token at position +1, +2, +3, etc. No separate draft model—heads are tiny (<1% params). Tree-structured verification for multiple candidates. Integrated into vLLM. 2-3x speedup with minimal memory overhead." },
          { title: "Lookahead Decoding", desc: "Use n-gram statistics from generated text to predict next tokens. Draft based on patterns already seen in current generation. No neural draft model at all. Lower acceptance rate but zero additional memory/compute for draft. Good for repetitive or structured text." },
          { title: "EAGLE (Extrapolation Algorithm)", desc: "Train small model to predict target's hidden states directly. Draft in hidden space, not token space. Higher acceptance rates than token-level drafting. More complex training but better speedup. State-of-the-art for some benchmarks." },
          { title: "Staged Speculative Decoding", desc: "Multiple draft stages: tiny → small → medium → target. Each stage verifies previous stage's output. Example: 1B → 7B → 70B. More complex but handles varying difficulty. Easy tokens: caught by tiny model. Hard tokens: escalate to larger models." },
          { title: "Parallel Decoding (SpecInfer)", desc: "Multiple draft models generate candidates in parallel. Target verifies best candidates from each draft. Better GPU utilization for multi-GPU setups. More complex orchestration. Best for high-throughput serving." }
        ]
      },
      {
        name: "Speculative Decoding Implementation",
        items: [
          { title: "vLLM Implementation", desc: "Enable with: --speculative-model draft_model_name --num-speculative-tokens 5. Automatically handles acceptance/rejection. Supports Medusa with: --speculative-model [medusa]. Monitor acceptance rate in logs. Tune num-speculative-tokens based on your acceptance rate." },
          { title: "HuggingFace TGI", desc: "Use --speculate N flag (N = number of speculative tokens). Requires compatible draft model. Automatic fallback if speculation fails. Check /health endpoint for speculation stats. Works with quantized models." },
          { title: "llama.cpp", desc: "Use --draft-model flag with GGUF draft model. Set --draft N for number of speculative tokens. Works with CPU inference too. Good for local development. Example: ./main -m llama-70b.gguf --draft-model llama-7b.gguf --draft 8" },
          { title: "Tuning Parameters", desc: "num_speculative_tokens: Start with 4-5, increase if high acceptance. Draft model size: 5-20x smaller than target. Temperature: Lower temp = higher acceptance. Batch size: Speculation works best with batch=1 or small batches. Monitor: acceptance rate, tokens/second, latency." },
          { title: "When to Use", desc: "Best for: Single/few concurrent requests, latency-sensitive applications, interactive chat. Less beneficial for: High-throughput batch processing (batching already parallelizes), very short outputs, high-temperature creative generation (low acceptance)." },
          { title: "Memory Requirements", desc: "Standard: target VRAM + draft VRAM. Example: 70B (35GB INT4) + 7B (3.5GB INT4) = 38.5GB. Medusa: target + ~1% for heads. Self-speculative: same as target only. Consider memory vs speedup trade-off for your hardware." },
          { title: "Combining with Other Optimizations", desc: "Speculative + Quantization: INT4 target + INT4 draft works great. Speculative + Continuous Batching: Some conflict, tune carefully. Speculative + KV Cache: Works well together. Speculative + Tensor Parallel: Supported in vLLM. Stack optimizations for maximum throughput." }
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
