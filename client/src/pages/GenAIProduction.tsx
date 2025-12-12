import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code, Gauge, CheckCircle2 } from "lucide-react";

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
          { title: "Lifecycle Management", desc: "Prompt development → testing → staging → production → monitoring → iteration. Continuous improvement loop." },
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
          { title: "Logging", desc: "Log all inputs, outputs, latency, tokens, cost. Essential for debugging and optimization. Privacy-aware logging." },
          { title: "Metrics", desc: "Track latency (p50, p95, p99), throughput, error rate, token usage, cost per request. Dashboard for visibility." },
          { title: "Quality Monitoring", desc: "Continuous evaluation of output quality. LLM-as-judge for automated scoring. Alert on quality degradation." },
          { title: "Tracing", desc: "Trace requests through multi-step pipelines. Identify bottlenecks. Debug failures. LangSmith, Phoenix, Langfuse." }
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
          { title: "Fallback Models", desc: "If primary model fails, fall back to alternative. GPT-4 → GPT-3.5 → cached response → error message." },
          { title: "Multi-Provider", desc: "Use multiple AI providers. OpenAI + Anthropic + local. Avoid single point of failure." },
          { title: "Graceful Degradation", desc: "When AI is unavailable, provide value without it. Default responses, human escalation, reduced functionality." }
        ]
      },
      {
        name: "Self-Hosting Optimization",
        items: [
          { title: "Quantization", desc: "Reduce model precision (FP16 → INT8 → INT4). 2-4x memory reduction. Minimal quality loss for most tasks." },
          { title: "Speculative Decoding", desc: "Use small model to draft, large model to verify. 2-3x speedup. Maintains large model quality." },
          { title: "Continuous Batching", desc: "Process multiple requests simultaneously. vLLM, TGI implementations. Better GPU utilization." },
          { title: "KV Cache Optimization", desc: "PagedAttention, compression. Reduce memory per request. Support more concurrent users." }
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
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
