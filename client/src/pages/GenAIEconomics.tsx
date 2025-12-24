import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DollarSign, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "Smart Routing", desc: "Route simple queries to cheap models, complex to expensive - optimize cost/quality", color: "text-emerald-400" },
  { icon: TrendingUp, title: "Caching Wins", desc: "Semantic caching can reduce costs 50-90% for repetitive queries", color: "text-green-400" },
  { icon: AlertTriangle, title: "Hidden Costs", desc: "Don't forget embeddings, storage, re-ranking, infrastructure, dev time", color: "text-amber-400" },
  { icon: Zap, title: "Open Source", desc: "DeepSeek-R1 rivals o1 at 98% lower cost - open source catching up fast", color: "text-cyan-400" },
];

const pricingComparison = [
  { model: "GPT-5", provider: "OpenAI", inputCost: "$0.625/1M (batch)", outputCost: "$5.00/1M (batch)", context: "128K+", notes: "Flagship, SOTA benchmarks" },
  { model: "GPT-4o", provider: "OpenAI", inputCost: "$5.00/1M", outputCost: "$20.00/1M", context: "128K", notes: "Fast multimodal" },
  { model: "GPT-4o-mini", provider: "OpenAI", inputCost: "$0.15/1M", outputCost: "$0.60/1M", context: "128K", notes: "Best budget option" },
  { model: "Claude Opus 4.5", provider: "Anthropic", inputCost: "$5.00/1M", outputCost: "$25.00/1M", context: "200K", notes: "Best for coding (SWE-bench)" },
  { model: "Claude Sonnet 4.5", provider: "Anthropic", inputCost: "$3.00/1M", outputCost: "$15.00/1M", context: "1M", notes: "Balanced, long context" },
  { model: "Claude Haiku 3", provider: "Anthropic", inputCost: "$0.25/1M", outputCost: "$1.25/1M", context: "200K", notes: "Fastest, cheapest Claude" },
  { model: "Gemini 2.5 Pro", provider: "Google", inputCost: "$1.25/1M", outputCost: "$5.00/1M", context: "1M", notes: "Huge context window" },
  { model: "Gemini Flash", provider: "Google", inputCost: "$0.15/1M", outputCost: "$0.42/1M", context: "128K", notes: "Budget with caching" },
  { model: "DeepSeek-R1", provider: "DeepSeek", inputCost: "$0.55/1M", outputCost: "$2.19/1M", context: "64K", notes: "Open source reasoning" },
];

const roiMetrics = [
  { category: "Developer Productivity", metric: "20-40% faster coding", measurement: "Task completion time", example: "GitHub Copilot studies" },
  { category: "Content Creation", metric: "30-50% faster writing", measurement: "Time to publish", example: "Marketing teams" },
  { category: "Customer Service", metric: "40-60% ticket deflection", measurement: "Support volume", example: "Chatbot deployment" },
  { category: "Code Review", metric: "50% fewer bugs shipped", measurement: "Bug rate", example: "AI-assisted review" },
];

const costOptimizationStrategies = [
  { strategy: "Model Selection", savings: "30-100x", effort: "Low", risk: "Quality trade-off" },
  { strategy: "Prompt Optimization", savings: "10-30%", effort: "Medium", risk: "Context loss" },
  { strategy: "Caching", savings: "50-90%", effort: "Medium", risk: "Stale responses" },
  { strategy: "Batching", savings: "10-20%", effort: "Medium", risk: "Latency increase" },
  { strategy: "Hybrid Routing", savings: "40-70%", effort: "High", risk: "Complexity" },
];

const businessModels = [
  { layer: "Infrastructure", players: "NVIDIA, Cloud Providers", revenue: "Hardware + cloud", margin: "High", trend: "Booming" },
  { layer: "Foundation Models", players: "OpenAI, Anthropic, Google", revenue: "API usage", margin: "Medium", trend: "Commoditizing" },
  { layer: "Tooling/MLOps", players: "LangChain, Weights & Biases", revenue: "SaaS subscriptions", margin: "High", trend: "Growing" },
  { layer: "Applications", players: "Jasper, Copy.ai, Cursor", revenue: "Subscriptions", margin: "Varies", trend: "Competitive" },
];

const chapters = [
  {
    num: 30,
    title: "Generative AI Economics and Costs",
    icon: DollarSign,
    topics: [
      {
        name: "Cost Structure",
        items: [
          { title: "Token-Based Pricing", desc: "Most APIs charge per 1,000 or 1,000,000 tokens. Input and output priced differently. GPT-5: $0.625/$5 (batch), Claude Opus 4.5: $5/$25 per 1M tokens." },
          { title: "Price Evolution", desc: "Costs dropping rapidly. GPT-4 Turbo is 3x cheaper than original GPT-4. Competition driving prices down." },
          { title: "Hidden Costs", desc: "Don't just count API calls. Consider: embedding generation, storage, re-ranking, infrastructure, development time." },
          { title: "Self-Hosting Economics", desc: "High upfront cost (GPUs). Low marginal cost per query. Break-even at high volume. Consider TCO." }
        ]
      },
      {
        name: "Cost Optimization",
        items: [
          { title: "Model Selection", desc: "Use cheapest model that meets quality requirements. GPT-4o-mini is 30x cheaper than GPT-5. DeepSeek-R1 rivals o1 at 95%+ lower cost." },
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
      },
      {
        name: "Total Cost of Ownership",
        items: [
          { title: "Direct Costs", desc: "API usage, compute, storage, embeddings. Track per-query costs. Monitor spending dashboards." },
          { title: "Indirect Costs", desc: "Development time, integration effort, testing, maintenance. Often 3-5x direct costs in year one." },
          { title: "Infrastructure", desc: "Load balancers, caching layers, monitoring, logging. Consider managed vs self-hosted trade-offs." },
          { title: "Human Oversight", desc: "Content review, quality assurance, prompt engineering. Budget for ongoing human involvement." }
        ]
      },
      {
        name: "Sustainability & Green AI",
        items: [
          { title: "Carbon Accounting", desc: "Track CO2 per query. Tools: CodeCarbon, ML CO2 Impact. Include in sustainability reporting." },
          { title: "Sustainability Metrics", desc: "Energy per inference, PUE of data centers, renewable energy percentage. Growing regulatory focus." },
          { title: "Green AI Practices", desc: "Use efficient models (smaller = greener). Batch processing off-peak. Choose green data centers." },
          { title: "Energy Optimization", desc: "Quantization reduces compute 4x. Knowledge distillation 10x. Route simple queries to efficient models." }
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-emerald-500/20 bg-emerald-500/5" data-testid={`tip-card-${idx}`}>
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

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-pricing">
            <CardHeader>
              <CardTitle className="text-lg">LLM API Pricing Comparison (Dec 2025)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Input Cost</TableHead>
                    <TableHead>Output Cost</TableHead>
                    <TableHead>Context</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pricingComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-pricing-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell>{row.inputCost}</TableCell>
                      <TableCell>{row.outputCost}</TableCell>
                      <TableCell>{row.context}</TableCell>
                      <TableCell className="text-muted-foreground">{row.notes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-roi">
            <CardHeader>
              <CardTitle className="text-lg">AI ROI Metrics by Use Case</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Typical Improvement</TableHead>
                    <TableHead>How to Measure</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roiMetrics.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-roi-${idx}`}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell>{row.metric}</TableCell>
                      <TableCell>{row.measurement}</TableCell>
                      <TableCell className="text-muted-foreground">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-optimization">
            <CardHeader>
              <CardTitle className="text-lg">Cost Optimization Strategies</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Strategy</TableHead>
                    <TableHead>Potential Savings</TableHead>
                    <TableHead>Effort</TableHead>
                    <TableHead>Risk/Trade-off</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costOptimizationStrategies.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-cost-${idx}`}>
                      <TableCell className="font-medium">{row.strategy}</TableCell>
                      <TableCell>{row.savings}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.effort}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.risk}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-business">
            <CardHeader>
              <CardTitle className="text-lg">AI Business Model Layers</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Layer</TableHead>
                    <TableHead>Key Players</TableHead>
                    <TableHead>Revenue Model</TableHead>
                    <TableHead>Margin</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {businessModels.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-business-${idx}`}>
                      <TableCell className="font-medium">{row.layer}</TableCell>
                      <TableCell>{row.players}</TableCell>
                      <TableCell>{row.revenue}</TableCell>
                      <TableCell>{row.margin}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.trend}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Explore AI Economics Topics
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-30"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-emerald-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-emerald-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-emerald-500/10">Chapter {chapter.num}</Badge>
                          </div>
                          <span className="text-lg font-semibold text-left">{chapter.title}</span>
                          <Badge variant="secondary" className="ml-auto mr-2 shrink-0">
                            {chapter.topics.length} topics
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <Accordion type="multiple" className="space-y-2 mt-2">
                          {chapter.topics.map((topic, topicIdx) => (
                            <AccordionItem 
                              key={topicIdx} 
                              value={`topic-${chapter.num}-${topicIdx}`}
                              className="border border-border/50 rounded-md px-3 bg-muted/30"
                              data-testid={`accordion-topic-${chapter.num}-${topicIdx}`}
                            >
                              <AccordionTrigger className="hover:no-underline py-3 text-sm" data-testid={`trigger-topic-${chapter.num}-${topicIdx}`}>
                                <div className="flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 text-emerald-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-emerald-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
                                        <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
