import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DollarSign, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 30,
    title: "Generative AI Economics and Costs",
    icon: DollarSign,
    topics: [
      {
        name: "Cost Structure",
        items: [
          { title: "Token-Based Pricing", desc: "Most APIs charge per 1,000 or 1,000,000 tokens. Input and output often priced differently. GPT-4o: $5/$15 per 1M tokens." },
          { title: "Price Evolution", desc: "Costs dropping rapidly. GPT-4 Turbo is 3x cheaper than original GPT-4. Competition driving prices down." },
          { title: "Hidden Costs", desc: "Don't just count API calls. Consider: embedding generation, storage, re-ranking, infrastructure, development time." },
          { title: "Self-Hosting Economics", desc: "High upfront cost (GPUs). Low marginal cost per query. Break-even at high volume. Consider TCO." }
        ]
      },
      {
        name: "Cost Optimization",
        items: [
          { title: "Model Selection", desc: "Use cheapest model that meets quality requirements. GPT-3.5 is 30x cheaper than GPT-4. Mistral 7B is free to self-host." },
          { title: "Prompt Optimization", desc: "Shorter prompts = lower costs. Remove redundant context. Use few-shot efficiently. Consider prompt caching." },
          { title: "Caching", desc: "Cache identical or similar requests. Semantic caching with embeddings. 50-90% cost reduction for repetitive queries." },
          { title: "Batching", desc: "Combine multiple requests. Reduce per-request overhead. Some APIs offer batch pricing." },
          { title: "Hybrid Routing", desc: "Route simple queries to cheap models, complex to expensive. Classify query complexity first. Optimize cost/quality trade-off." }
        ]
      },
      {
        name: "ROI Calculation",
        items: [
          { title: "Productivity Gains", desc: "Measure time saved. Developer productivity: 20-40% improvement. Content creation: 30-50% faster." },
          { title: "Quality Improvements", desc: "Fewer errors, better consistency. Hard to quantify but real. Customer satisfaction metrics." },
          { title: "Cost Avoidance", desc: "Reduce need for additional hiring. Automate manual processes. 24/7 availability without overtime." },
          { title: "Revenue Impact", desc: "Faster time to market. New product capabilities. Better customer experience. Track attribution." }
        ]
      },
      {
        name: "Business Models",
        items: [
          { title: "API Providers", desc: "OpenAI, Anthropic, Google selling AI as a service. Margins under pressure. Differentiation through quality and features." },
          { title: "Application Layer", desc: "Build applications on top of APIs. Add value through UX, domain expertise, integrations. Higher margins." },
          { title: "Infrastructure", desc: "GPUs, cloud services, tooling. NVIDIA's AI revenue exploding. Cloud providers investing heavily." },
          { title: "Open Source", desc: "Meta, Mistral release models for free. Monetize through cloud services, enterprise support. Ecosystem play." }
        ]
      },
      {
        name: "Market Dynamics",
        items: [
          { title: "Commoditization", desc: "Base capabilities becoming commodity. Differentiation moving to specialized models, fine-tuning, applications." },
          { title: "Vertical Integration", desc: "Major players building full stack. OpenAI + Azure. Google Cloud + Gemini. AWS + Anthropic partnership." },
          { title: "Open vs Closed", desc: "Open source catching up to closed. DeepSeek-R1 rivals o1 at 98% lower cost. Pressure on proprietary pricing." },
          { title: "Investment Bubble?", desc: "Massive AI investment. Question of sustainable unit economics. Long-term value creation vs. hype." }
        ]
      }
    ]
  }
];

export default function GenAIEconomics() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XIV"
        title="AI Economics & Business"
        description="Understand the economics of generative AI: cost structures, optimization strategies, ROI calculation, and the evolving business landscape of AI providers."
        gradientColors="from-emerald-500 to-green-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-emerald-500/20 bg-emerald-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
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
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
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
