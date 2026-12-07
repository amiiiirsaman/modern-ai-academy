import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Leaf, AlertTriangle, Shield, Lock, Users, Target,
  Lightbulb, Zap, Handshake, FileText, TrendingUp,
  RefreshCw, BarChart3, CheckCircle2, Globe, Sparkles,
  Quote, ListOrdered, ArrowRight, Building2, DollarSign,
  Layers, GitBranch, Scale, PieChart, Database, RefreshCcw
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";
import RelatedContent from "@/components/RelatedContent";

export default function ExecutiveBook2() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 of 5"
        title="Strategic Implementation & Risk"
        description="Chapters 16-30: Master AI strategy implementation, comprehensive risk management, vendor ecosystems, and organizational change leadership."
        gradientColors="from-emerald-500 to-teal-500"
      >
        <div className="mb-10">
          <Link href="/executive/book2/cases">
            <Button 
              size="lg" 
              className="h-auto w-full whitespace-normal py-4 text-base leading-snug sm:py-6 sm:text-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Diagrams Section */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start mb-10">
          <TimelineDiagram
            title="Strategic Implementation Journey"
            events={[
              { year: "Phase 1", title: "Governance (Ch 16-20)", description: "Sustainable AI, risk management, crisis response" },
              { year: "Phase 2", title: "Strategy (Ch 21-23)", description: "Implementation roadmaps, business models, scalability" },
              { year: "Phase 3", title: "Ecosystem (Ch 24-26)", description: "Vendor management, procurement, investments" },
              { year: "Phase 4", title: "Change (Ch 27-28)", description: "Transformation, adoption, organizational change" },
              { year: "Phase 5", title: "Value (Ch 29-30)", description: "Impact measurement, metrics, dashboards" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 2"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-emerald-400", "text-teal-400"]}
            items={[
              { label: "NIST AI RMF", values: ["Risk Assessment & Governance", "Ch 17, 18, 19"] },
              { label: "ISO 27001/42001", values: ["Security & AI Mgmt Systems", "Ch 18, 19, 20"] },
              { label: "McKinsey 7S", values: ["Organization & Change", "Ch 27, 28"] },
              { label: "Gartner AI Hype", values: ["Realistic Implementation", "Ch 21, 22, 23"] },
              { label: "ESG Frameworks", values: ["Sustainable AI", "Ch 16"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 2 Implementation Stack"
          layers={[
            { title: "Value Realization", subtitle: "Chapters 29-30", color: "from-amber-500/20 to-amber-600/20", items: ["Impact Measurement", "KPIs", "Dashboards"] },
            { title: "Organizational Change", subtitle: "Chapters 27-28", color: "from-purple-500/20 to-purple-600/20", items: ["Change Mgmt", "Adoption", "Transformation"] },
            { title: "Ecosystem & Vendors", subtitle: "Chapters 24-26", color: "from-blue-500/20 to-blue-600/20", items: ["Vendor Mgmt", "Procurement", "Portfolio"] },
            { title: "Strategic Implementation", subtitle: "Chapters 21-23", color: "from-green-500/20 to-green-600/20", items: ["Roadmaps", "Business Models", "Scalability"] },
            { title: "Governance & Risk", subtitle: "Chapters 16-20", color: "from-emerald-500/20 to-emerald-600/20", items: ["Sustainability", "Risk", "Crisis", "Privacy", "Board"] },
          ]}
        />

        {/* Part II Header */}
        <div className="mb-8 mt-8">
          <Badge variant="outline" className="mb-4 border-emerald-500/50 text-emerald-400">
            Part II: Chapters 16-20
          </Badge>
          <h2 className="text-2xl font-bold mb-2">AI Governance & Ethics (Continued)</h2>
          <p className="text-muted-foreground">
            Building on foundational governance, master sustainable AI, comprehensive risk management, crisis response, and board-level oversight.
          </p>
        </div>

        {/* Chapter 16 - Sustainable AI */}
        <Card className="mb-8 border-emerald-500/20" id="chapter-16" data-testid="chapter-16">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20">
                <Leaf className="w-5 h-5 text-emerald-400" />
              </div>
              <Badge variant="outline" className="border-emerald-500/30">Chapter 16</Badge>
            </div>
            <CardTitle className="text-xl">Sustainable AI & Environmental Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                As AI systems scale globally, their environmental impact has become a critical concern for executives. 
                Sustainable AI encompasses energy efficiency, carbon footprint reduction, responsible resource usage, 
                and alignment with broader ESG objectives.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-16-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-16-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">16.1</Badge>
                    <span>Understanding AI's Environmental Footprint</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    The environmental impact of AI occurs across multiple dimensions throughout the AI lifecycle.
                  </p>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-emerald-400 mb-2">Training Large Models</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        The most energy-intensive phase of AI development. Training a single large language model 
                        can consume as much energy as several households use in a year.
                      </p>
                      <div className="text-xs text-muted-foreground p-2 rounded bg-background/50">
                        Historical reference: GPT-3 training was estimated at about 552 metric tons CO2 equivalent (Patterson et al., 2021). Current frontier vendors do not publish comparable figures.
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-emerald-400 mb-2">Inference & Deployment</h4>
                      <p className="text-sm text-muted-foreground">
                        Ongoing environmental cost as models serve predictions. While individual inferences 
                        consume less energy, cumulative impact can be substantial given billions of daily queries.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-emerald-400 mb-2">Data Centers</h4>
                      <p className="text-sm text-muted-foreground">
                        Significant energy for computation, cooling systems, networking equipment, and storage. 
                        Leading cloud providers are committing to renewable energy.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-emerald-400 mb-2">Hardware Manufacturing</h4>
                      <p className="text-sm text-muted-foreground">
                        Production of specialized AI hardware (GPUs, TPUs) requires rare earth minerals and 
                        energy-intensive manufacturing processes.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-16-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-16-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">16.2</Badge>
                    <span>Strategies for Sustainable AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="p-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-emerald-400" />
                      Model Efficiency Techniques
                    </h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      <li>Model compression through pruning, quantization, and distillation</li>
                      <li>Efficient architectures (sparse models, mixture of experts)</li>
                      <li>Start with smaller models and scale only when necessary</li>
                      <li>Use pre-trained models and fine-tune for specific tasks</li>
                      <li>Optimize hyperparameters to reduce training iterations</li>
                    </ol>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 mt-4">
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-green-400 mb-2">Green Computing Practices</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Cloud regions powered by renewable energy</li>
                          <li>Optimizing data center PUE (Power Usage Effectiveness)</li>
                          <li>Dynamic scaling based on demand</li>
                          <li>Carbon-aware workload scheduling</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-blue-400 mb-2">ESG Integration <NewBadge kind="updated" /></h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>ISSB IFRS S2 climate disclosures (absorbs TCFD, which disbanded in 2023; SASB metrics are now maintained by the ISSB)</li>
                          <li>GRI for broader sustainability reporting</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Sustainable AI
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Track carbon footprint:</strong> Include AI carbon metrics in quarterly ESG reports; investors increasingly demand this transparency.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Right-size by tier:</strong> Small models (Claude Haiku 5.5 from $0.10/$0.50, GPT-6 Luna $0.10/$0.50 per 1M input/output tokens) for classification and routing; workhorse models ($2/$10, Sonnet 5.5 or GPT-6.2 Sol) for extraction; frontier ($4 to $8 input, $20 to $40 output) only where the golden set proves the cheaper tier falls short. Energy and cost fall together. <NewBadge className="ml-1" kind="updated" /></span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Choose regions deliberately:</strong> Each major cloud publishes customer carbon reporting by region. Use it, but for PHI workloads HIPAA-eligible service coverage, model availability and latency decide first.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Have a short answer ready:</strong> When a client asks about AI energy use, point to the levers you control: model tier, prompt caching, batch processing and not re-running work.</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chapter 17 - Risk Management */}
        <Card className="mb-8 border-red-500/20" id="chapter-17" data-testid="chapter-17">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <Badge variant="outline" className="border-red-500/30">Chapter 17</Badge>
            </div>
            <CardTitle className="text-xl">AI Risk Management & Enterprise Risk Integration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Comprehensive risk management is essential for responsible and effective AI deployment. AI introduces 
                unique risks while also intersecting with traditional enterprise risk categories. Executives must 
                understand the AI risk landscape and integrate it with enterprise risk management.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-17-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-17-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30">17.1</Badge>
                    <span>AI Risk Taxonomy</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <Tabs defaultValue="technical" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 bg-background/50">
                      <TabsTrigger value="technical" data-testid="tab-technical">Technical</TabsTrigger>
                      <TabsTrigger value="operational" data-testid="tab-operational">Operational</TabsTrigger>
                      <TabsTrigger value="business" data-testid="tab-business">Business</TabsTrigger>
                      <TabsTrigger value="strategic" data-testid="tab-strategic">Strategic</TabsTrigger>
                    </TabsList>
                    <TabsContent value="technical" className="mt-4 space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Technical risks relate to AI system performance and reliability:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Model performance degradation as data distributions shift</li>
                        <li>Data quality issues affecting model accuracy</li>
                        <li>System failures and outages</li>
                      </ul>
                      <div className="p-3 rounded bg-red-500/5 border border-red-500/20 space-y-2">
                        <p className="text-sm font-semibold text-red-400">GenAI and agent risks <NewBadge /></p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                          <li><strong>Ungrounded or hallucinated output:</strong> measure groundedness against the golden set before each release and in production sampling</li>
                          <li><strong>Prompt injection:</strong> including indirect injection through faxes, attachments, emails and tickets the model reads</li>
                          <li><strong>Excessive agency and tool misuse:</strong> agents taking actions beyond their task; enforce least privilege tools and policy outside the model</li>
                          <li><strong>PHI leakage:</strong> through prompts, logs, traces and eval datasets, not just model output</li>
                          <li><strong>Vendor model retirement:</strong> pinned versions retire on vendor schedules; keep a deprecation calendar and a re-qualification path</li>
                        </ul>
                        <p className="text-xs text-muted-foreground">
                          Reference lists: OWASP Top 10 for LLM Applications (2025) and OWASP Top 10 for Agentic Applications (2026), whose first entry is ASI01 Agent Goal Hijack. Controls and detail sit in{" "}
                          <a href="/executive/book5#chapter-70-5" className="text-red-400 underline">Book 5, Chapter 70.5, Section 4</a>.
                        </p>
                      </div>
                    </TabsContent>
                    <TabsContent value="operational" className="mt-4 space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Operational risks involve processes and controls around AI systems:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Inadequate model monitoring and maintenance</li>
                        <li>Insufficient documentation and knowledge transfer</li>
                        <li>Dependency on key personnel</li>
                        <li>Process failures in model deployment</li>
                        <li>Integration issues with existing systems</li>
                      </ul>
                    </TabsContent>
                    <TabsContent value="business" className="mt-4 space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Business risks affect commercial outcomes:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Adoption shortfalls below expectations</li>
                        <li>Competitive response negating advantages</li>
                        <li>Regulatory changes affecting AI use cases</li>
                        <li>Reputational damage from AI failures</li>
                        <li>Customer trust erosion</li>
                      </ul>
                    </TabsContent>
                    <TabsContent value="strategic" className="mt-4 space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Strategic risks impact long-term positioning:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Technology obsolescence as AI evolves</li>
                        <li>Market shifts changing AI value propositions</li>
                        <li>Misalignment with business objectives</li>
                        <li>Investment in wrong AI capabilities</li>
                        <li>Failure to build required organizational capabilities</li>
                      </ul>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-17-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-17-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30">17.2</Badge>
                    <span>Risk Response Strategies</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-red-400 mb-2">Risk Avoidance</h4>
                      <p className="text-sm text-muted-foreground">
                        Appropriate when risks are unacceptably high, mitigation is not feasible, 
                        or regulatory/ethical concerns preclude the activity.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-orange-400 mb-2">Risk Reduction</h4>
                      <p className="text-sm text-muted-foreground">
                        Implement controls and safeguards: technical controls, procedural controls, 
                        organizational controls. Defense in depth with multiple layers.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Risk Transfer</h4>
                      <p className="text-sm text-muted-foreground">
                        Shift risk through insurance, contracts, or outsourcing. AI liability insurance, 
                        vendor indemnification, cloud provider SLAs.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-green-400 mb-2">Risk Acceptance</h4>
                      <p className="text-sm text-muted-foreground">
                        Consciously accept when benefits outweigh costs and risks are within tolerance. 
                        Requires explicit decision-making and documentation.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-17-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-17-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30">17.3</Badge>
                    <span>Enterprise Risk Integration</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    AI risks must be integrated into enterprise risk management (ERM) frameworks rather than managed in isolation.
                  </p>

                  <div className="p-4 rounded-lg border border-red-500/20 bg-red-500/5">
                    <h4 className="font-semibold mb-3">Three Lines of Defense Model</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Badge className="mt-0.5">1st Line</Badge>
                        <div>
                          <p className="font-medium">Business Units & AI Teams</p>
                          <p className="text-sm text-muted-foreground">Own and manage risks in daily operations</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="mt-0.5">2nd Line</Badge>
                        <div>
                          <p className="font-medium">Risk & Compliance Functions</p>
                          <p className="text-sm text-muted-foreground">Provide oversight, frameworks, and challenge</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge className="mt-0.5">3rd Line</Badge>
                        <div>
                          <p className="font-medium">Internal Audit</p>
                          <p className="text-sm text-muted-foreground">Independent assurance on controls</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20">
              <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Risk Management
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Quantify risks in dollars:</strong> Use your own exposure figures (claims affected, rework, regulatory penalties). Healthcare has had the highest average breach cost of any industry in IBM's annual Cost of a Data Breach study for over a decade.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Re-test on a schedule and on every change:</strong> Re-run the golden set monthly and whenever a model, prompt or retrieval index changes. Input drift and vendor model retirements both move results without warning.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Map to existing ERM:</strong> Don't create parallel risk frameworks; integrate AI risks into existing enterprise risk register.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Insurance gap analysis:</strong> Review cyber insurance policies for AI exclusions; many don't cover algorithmic discrimination claims.</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chapter 18 - Crisis Response */}
        <Card className="mb-8 border-orange-500/20" id="chapter-18" data-testid="chapter-18">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20">
                <Shield className="w-5 h-5 text-orange-400" />
              </div>
              <Badge variant="outline" className="border-orange-500/30">Chapter 18</Badge>
            </div>
            <CardTitle className="text-xl">AI Crisis Response & Incident Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Despite best efforts at risk management, AI incidents and crises will occur. Effective response 
                requires preparation, clear protocols, and decisive action under pressure.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-18-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-18-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">18.1</Badge>
                    <span>AI Incident Types and Severity</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card className="border-yellow-500/20 bg-yellow-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-yellow-400 mb-2">Model Performance Failures</h4>
                        <p className="text-sm text-muted-foreground">
                          Incorrect, biased, or harmful outputs. Credit denials, medical misdiagnoses, 
                          content moderation failures.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-red-500/20 bg-red-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-red-400 mb-2">Security Breaches</h4>
                        <p className="text-sm text-muted-foreground">
                          Adversarial inputs, data poisoning, model theft, privacy violations, 
                          unauthorized access.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-purple-500/20 bg-purple-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-purple-400 mb-2">Ethical Incidents</h4>
                        <p className="text-sm text-muted-foreground">
                          Discrimination discovery, privacy violations, harmful content generation, 
                          unintended consequences.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-18-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-18-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">18.2</Badge>
                    <span>Crisis Communication</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Different stakeholders require different communication approaches during AI crises.
                  </p>
                  
                  <div className="grid gap-3">
                    <div className="flex items-center gap-4 p-3 rounded bg-card/50">
                      <Badge variant="outline">Regulators</Badge>
                      <span className="text-sm text-muted-foreground"><NewBadge kind="updated" /> For PHI, the HIPAA Breach Notification Rule (45 CFR 164.400 to 414) sets the clock. Individuals: without unreasonable delay, no later than 60 calendar days after discovery. HHS: within the same window if 500 or more people are affected; through the annual log if fewer. Prominent media: if more than 500 residents of one state are affected. A business associate, including a consulting firm, must notify the covered entity no later than 60 days after discovery. State breach laws can be stricter. The GenAI incident playbook in{" "}<a href="/executive/book4#chapter-46" className="text-orange-400 underline">Book 4, Chapter 46</a> follows this clock.</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded bg-card/50">
                      <Badge variant="outline">Customers</Badge>
                      <span className="text-sm text-muted-foreground">Clear explanations of impact and remedies</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded bg-card/50">
                      <Badge variant="outline">Employees</Badge>
                      <span className="text-sm text-muted-foreground">Context, direction, and support</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded bg-card/50">
                      <Badge variant="outline">Board/Investors</Badge>
                      <span className="text-sm text-muted-foreground">Strategic implications and management response</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded bg-card/50">
                      <Badge variant="outline">Media/Public</Badge>
                      <span className="text-sm text-muted-foreground">Factual statements, responsibility, and commitments</span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-18-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-18-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">18.3</Badge>
                    <span>Post-Incident Activities</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="p-4 rounded-lg border border-orange-500/20 bg-gradient-to-r from-orange-500/5 to-red-500/5">
                    <div className="flex items-start gap-3">
                      <Quote className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                      <blockquote className="text-muted-foreground italic">
                        "Post-incident reviews should be blameless, focusing on systemic improvements 
                        rather than individual fault. This encourages honest assessment and learning."
                      </blockquote>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 mt-4">
                    <div className="p-3 rounded bg-card/50">
                      <h5 className="font-medium mb-2">Post-Incident Review</h5>
                      <p className="text-sm text-muted-foreground">What happened, what went well, what could improve, root causes</p>
                    </div>
                    <div className="p-3 rounded bg-card/50">
                      <h5 className="font-medium mb-2">Remediation Tracking</h5>
                      <p className="text-sm text-muted-foreground">Assign ownership, set deadlines, track progress to completion</p>
                    </div>
                    <div className="p-3 rounded bg-card/50">
                      <h5 className="font-medium mb-2">Knowledge Sharing</h5>
                      <p className="text-sm text-muted-foreground">Incident reports, training updates, playbook improvements</p>
                    </div>
                    <div className="p-3 rounded bg-card/50">
                      <h5 className="font-medium mb-2">Regulatory Follow-Up</h5>
                      <p className="text-sm text-muted-foreground">Timely reporting, cooperation, improvement evidence</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
              <h4 className="font-semibold text-orange-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Crisis Response
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>First 60 minutes are critical:</strong> Have pre-drafted statements and a 24/7 on-call rotation; delays erode trust.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Run tabletop exercises quarterly:</strong> Simulate AI failures with cross-functional teams; stress-test your playbooks before real crises.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Build "kill switch" capabilities:</strong> Every production AI needs ability to gracefully degrade or disable within minutes.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Document everything in real-time:</strong> Crisis logs become legal evidence; assign someone to chronicle decisions and rationale.</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Governance anchors: regulation, standards, model inventory */}
        <Card className="mb-8 border-emerald-500/30" id="governance-anchors" data-testid="governance-anchors">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20">
                <Scale className="w-5 h-5 text-emerald-400" />
              </div>
              <Badge variant="outline" className="border-emerald-500/30">Chapters 17 to 20</Badge>
              <NewBadge />
            </div>
            <CardTitle className="text-xl">Governance Anchors: Regulation, Standards and the Model Inventory</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Risk, crisis, privacy and board oversight all rest on four anchors. Know the dates cold and know which artifact proves control.
            </p>

            <div className="p-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
              <h4 className="font-semibold text-emerald-400 mb-3">EU AI Act (Reg. (EU) 2024/1689, as amended by the Digital Omnibus, Reg. (EU) 2026/1744)</h4>
              <div className="grid gap-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2025-02-02</Badge><span>Prohibited practices and AI literacy duties apply.</span></div>
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2025-08-02</Badge><span>General-purpose AI (GPAI) model obligations apply.</span></div>
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2026-08-02</Badge><span>AI Office enforcement powers over GPAI providers are live (fines up to 3% of global turnover). Article 50 transparency applies: tell people they are dealing with a chatbot, mark AI-generated content in machine-readable form, label deepfakes.</span></div>
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2026-12-02</Badge><span>New prohibition on non-consensual intimate imagery ("nudifier") apps and CSAM; Article 50(2) machine-readable marking deadline for systems already on the market before 2026-08-02. <NewBadge /></span></div>
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2027-12-02</Badge><span>Annex III high-risk obligations (moved from 2026-08-02 by the Omnibus). Annex III point 5(c), risk assessment and pricing for life and health insurance, and 5(b), creditworthiness, are the categories closest to our clients.</span></div>
                <div className="flex items-start gap-3"><Badge variant="outline" className="shrink-0">2028-08-02</Badge><span>Annex I high-risk obligations (AI in products already regulated, such as medical devices).</span></div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                High-risk obligations: risk management system, data governance, technical documentation, record keeping (logs), transparency to deployers, human oversight, accuracy and robustness, conformity assessment before market entry. US health plans are in scope only where they place systems on the EU market or use outputs in the EU, but multinational clients standardize on it.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-blue-400 mb-2">United States (Dec 2026)</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>No federal statute preempts state AI laws. Executive Order 14365 set up DOJ litigation against state laws; it cannot itself override them.</li>
                  <li>Colorado SB 26-189 replaces the Colorado AI Act, effective 2027-01-01, and gives the insurance commissioner AI rulemaking authority.</li>
                  <li>California SB 53 (frontier model transparency) in force since 2026-01-01; Texas TRAIGA in effect.</li>
                  <li>Payers: ACA Section 1557 rule (2024) covers patient care decision support tools, including AI. CMS-0057-F prior authorization APIs are due 2027-01-01.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                <h4 className="font-semibold text-teal-400 mb-2">Standards to map controls to</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><strong>NIST AI RMF 1.0</strong> (Govern, Map, Measure, Manage), plus the <strong>Generative AI Profile, NIST AI 600-1</strong> (July 2024). A revision is announced but no draft is out.</li>
                  <li><strong>ISO/IEC 42001:2023</strong>: the certifiable AI management system standard. Clients increasingly ask vendors for it alongside ISO 27001 and SOC 2.</li>
                  <li>Map once: one control set, cross-referenced to NIST, ISO and the EU Act, not three parallel programs.</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
              <h4 className="font-semibold text-amber-400 mb-2">The anchor artifact: a model inventory</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Every regulation and standard above starts with the same question: what AI do you run? One row per AI system:
              </p>
              <p className="text-sm text-muted-foreground">
                Business owner; purpose and decision supported; whether it touches PHI and under which BAA; model, provider and pinned version; vendor retirement date; risk tier (EU Act, Colorado consequential decision, internal); golden set and latest eval result; human oversight point; agent tool permissions; incident history.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Chapters 19-20 Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-blue-500/20" id="chapter-19" data-testid="chapter-19">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Chapter 19</Badge>
              </div>
              <CardTitle className="text-lg">AI Privacy & Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Privacy principles and privacy-preserving AI techniques for compliant data processing.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Data Minimization:</span>
                  <span className="text-sm text-muted-foreground ml-2">Send the model only what the task needs; for PHI this is the HIPAA minimum necessary standard</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Differential Privacy:</span>
                  <span className="text-sm text-muted-foreground ml-2">Add calibrated noise for a mathematical privacy guarantee; the privacy budget (epsilon) is set per use case</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Federated Learning:</span>
                  <span className="text-sm text-muted-foreground ml-2">Train on-device, share only gradients; used by Apple/Google</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Anonymization:</span>
                  <span className="text-sm text-muted-foreground ml-2">k-anonymity, l-diversity, t-closeness techniques</span>
                </div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-muted-foreground"><strong>Scale of penalties:</strong> In 2023 the Irish Data Protection Commission fined Meta EUR 1.2B (May, EU-US data transfers) and TikTok EUR 345M (September, children's data). For US health plans the binding rules are HIPAA, BAAs and state privacy law; GDPR applies only to EU personal data. <NewBadge className="ml-1" kind="updated" /></p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-20" data-testid="chapter-20">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Chapter 20</Badge>
              </div>
              <CardTitle className="text-lg">Board-Level AI Oversight</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Equip boards with AI literacy and establish effective oversight governance.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">AI Literacy:</span>
                  <span className="text-sm text-muted-foreground ml-2">Capabilities, limitations, risk categories for directors</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Risk Awareness:</span>
                  <span className="text-sm text-muted-foreground ml-2">Bias, security, regulatory, reputational risks</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Fiduciary Duties:</span>
                  <span className="text-sm text-muted-foreground ml-2">Duty of care requires AI competence now</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Reporting:</span>
                  <span className="text-sm text-muted-foreground ml-2">Quarterly AI dashboards, annual deep dives</span>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>Board ask:</strong> A quarterly one-page summary of the model inventory: systems in production, risk tier, owner, incidents, and what changed.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
          <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Privacy & Board Oversight (Ch 19-20)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Privacy by design:</strong> Put the trust boundary, minimum necessary filtering and PHI logging rules in the architecture on day one. Retrofitting them after a pilot is slow and expensive.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Retention policy:</strong> Set retention for prompts, outputs and traces that contain PHI, and confirm the model provider's retention and abuse-monitoring terms in the BAA.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Automated decisions:</strong> GDPR Article 22 gives people the right not to be subject to solely automated decisions with legal or similarly significant effect; the information duties sit in Articles 13 to 15. For US payers, CMS requires Medicare Advantage medical necessity determinations to rest on the individual member's circumstances (CY 2024 MA final rule, CMS-4201-F, April 2023), and Section 1557 covers bias in decision support tools. Keep a clinician on every adverse determination and log the evidence the tool showed. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Board AI committee:</strong> Establish dedicated AI oversight subcommittee; don't burden full board with technical details.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Quarterly AI briefings:</strong> 15-min executive summaries covering risks, value delivered, and strategic initiatives; avoid technical jargon.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Privacy audits:</strong> Annual HIPAA risk analysis that names each AI tool, plus state privacy law reviews. The proposed HIPAA Security Rule update would make AI tools part of the risk analysis explicitly (still proposed as of Dec 2026).</span>
            </div>
          </div>
        </div>

        {/* Chapter 20.5 - Data Strategy for Health Plan AI */}
        <Card className="mb-8 border-teal-500/20" id="chapter-20-5" data-testid="chapter-20-5">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-teal-500/20 to-emerald-500/20">
                <Database className="w-5 h-5 text-teal-400" />
              </div>
              <Badge variant="outline" className="border-teal-500/30">Chapter 20.5</Badge>
            </div>
            <CardTitle className="text-xl">Data Strategy for Health Plan AI <NewBadge kind="updated" /></CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Models are interchangeable; a health plan's operational data and its labeled outcomes are not. The work is making that data usable for AI without breaking HIPAA, contracts or member trust.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-1" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Database className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 1: The Data Asset in a Health Plan</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="ml-2 text-sm text-muted-foreground space-y-1">
                    <p>• <strong>Claims and remits:</strong> 837 claims, 835 remittances, pend and denial codes, adjustment history.</p>
                    <p>• <strong>Authorizations:</strong> prior authorization requests, clinical attachments, determinations, appeals and overturns.</p>
                    <p>• <strong>Provider contracts:</strong> fee schedules, reimbursement terms, amendments, network rosters.</p>
                    <p>• <strong>Medical and payment policy text:</strong> coverage criteria, coding edits, benefit documents.</p>
                    <p>• <strong>Member and provider correspondence:</strong> letters, call transcripts, grievances.</p>
                  </div>
                  <div className="p-3 rounded bg-teal-500/10 border border-teal-500/20 text-sm text-muted-foreground">
                    <strong>Where the value is:</strong> labeled outcomes. Overturned denials, confirmed overpayments, SIU findings and reviewer corrections are the ground truth for golden sets and for proving value. Capture them on purpose; most plans throw them away in free-text notes.
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 2: Rules for Using PHI with AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="ml-2 text-sm text-muted-foreground space-y-1">
                    <p>• <strong>Minimum necessary:</strong> send the model the fields the task needs, not the whole record.</p>
                    <p>• <strong>BAAs down the chain:</strong> client to consultant, consultant to cloud, and any subcontractor. A BAA covers only the services it names.</p>
                    <p>• <strong>HIPAA-eligible services only:</strong> Amazon Bedrock and Bedrock AgentCore are on the AWS HIPAA eligible list; Gemini Enterprise Agent Platform is on Google Cloud's covered list. On Azure, check the service on the Service Trust Portal scope list. Preview features are generally out of scope for PHI.</p>
                    <p>• <strong>No training on client PHI without a contract right.</strong> Confirm the model provider does not train on inputs, and get the client's written permission before any fine-tuning or reuse of their data.</p>
                    <p>• <strong>De-identification:</strong> HIPAA Safe Harbor or Expert Determination (45 CFR 164.514) before data leaves the client's boundary for accelerator development.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-3" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Handshake className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 3: Payer and Provider Data Sharing</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="ml-2 text-sm text-muted-foreground space-y-1">
                    <p>• <strong>FHIR APIs under CMS-0057-F:</strong> Medicare Advantage, Medicaid, CHIP and QHP issuers must run Prior Authorization, Provider Access and Payer-to-Payer APIs by 2027-01-01. This is the structured channel AI intake will sit on.</p>
                    <p>• <strong>Clean rooms:</strong> AWS Clean Rooms or Snowflake data clean rooms let a payer and a provider analyze joined data without exchanging raw records. Useful for network and value-based contract analytics.</p>
                    <p>• <strong>Data rights in contracts:</strong> who may use derived data, model outputs and labeled outcomes after the engagement ends.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-4" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Scale className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 4: Governance Capabilities and Roles</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="ml-2 text-sm text-muted-foreground space-y-1">
                    <p>• <strong>Catalog and lineage:</strong> Unity Catalog, AWS Glue Data Catalog with Lake Formation, or Microsoft Purview. You must be able to say which data fed which model version and which golden set.</p>
                    <p>• <strong>Quality checks at ingestion:</strong> completeness and validity rules on claims and auth feeds before they reach a model.</p>
                    <p>• <strong>Link to the model inventory:</strong> each inventory row names its data sources and their PHI status.</p>
                    <p>• <strong>CDO and AI leader:</strong> the CDO owns data foundations and policy; the AI leader owns use cases, evaluation and outcomes. Disagreement on data access is the most common reason a pilot stalls, so settle the decision rights early.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="p-4 rounded-lg bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/20">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <h4 className="font-semibold text-teal-400">Executive Action Items: Data Strategy</h4>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Map the data for the top use cases:</strong> source system, owner, PHI status, BAA coverage, refresh rate.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Start capturing labeled outcomes:</strong> reviewer overrides, appeal overturns and recoveries, in structured fields.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Fix data rights in the SOW:</strong> what we may reuse (de-identified patterns, prompts, code) and what stays with the client.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Name one owner for data access decisions</strong> per engagement, so pilots do not wait on committees.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Part III Header */}
        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Part III: Chapters 21-30
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Strategic AI Implementation</h2>
          <p className="text-muted-foreground">
            Execute AI strategy with structured roadmaps, business model innovation, vendor management, and measurable value realization.
          </p>
        </div>

        {/* Chapters 21-23: Strategy Implementation */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-green-500/20" id="chapter-21" data-testid="chapter-21">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 21</Badge>
              </div>
              <CardTitle className="text-lg">Strategic AI Implementation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong>Roadmap:</strong> 18-24 month horizon, quarterly milestones</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong>Portfolio:</strong> Prioritize by value × feasibility matrix</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong>Resources:</strong> 70% core, 20% adjacent, 10% exploratory (a rule of thumb, not a benchmark)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong>Governance:</strong> Stage-gates at PoC, pilot, production</span>
              </div>
              <div className="p-2 rounded bg-green-500/10 border border-green-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Entry gate:</strong> No use case enters the roadmap without a baseline, a golden set plan and a named business owner.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-22" data-testid="chapter-22">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 22</Badge>
              </div>
              <CardTitle className="text-lg">Pricing AI Work <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Build:</strong> fixed fee, scoped on NFRs and cost per outcome</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Value:</strong> outcome-based or shared savings, on an agreed baseline</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Run:</strong> managed service priced per claim or document</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Margin:</strong> reuse of accelerators across clients</span>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Rule:</strong> Know your cost per outcome before you quote a price.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-23" data-testid="chapter-23">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 23</Badge>
              </div>
              <CardTitle className="text-lg">Scalability & Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span><strong>Infrastructure:</strong> Auto-scaling, serverless, edge compute</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span><strong>Optimization:</strong> Quantization, pruning, distillation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span><strong>MLOps:</strong> CI/CD for models, feature stores, A/B testing</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span><strong>GenAI ops:</strong> Eval gates on a golden set before every release, pinned model versions, prompt versioning <NewBadge className="ml-1" /></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span><strong>Monitoring:</strong> Latency, throughput, model drift, cost per outcome</span>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Latency targets:</strong> Sub-100 ms p99 applies to classical ML scoring only. For GenAI steps, set time to first token and end-to-end p95 per step, measured on your own workload; an LLM writing several hundred tokens takes seconds, not milliseconds. <NewBadge className="ml-1" kind="updated" /></p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapter 22 Extended: Pricing AI Consulting Work */}
        <Card className="mb-8 border-blue-500/20" id="chapter-22-cases" data-testid="chapter-22-cases">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 22 Extended</Badge>
              <NewBadge />
            </div>
            <CardTitle className="text-xl">Pricing AI Consulting Work</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              A consulting firm does not monetize AI the way a model vendor does. It sells outcomes to health plans, and AI changes the cost of producing them. Price on the outcome, know the unit cost underneath it, and keep the reuse margin.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="price-models" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-price-models">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">22.4</Badge>
                    <span>Four Pricing Models and When Each Fits</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-green-400 mb-2">Time and materials</h4>
                      <p className="text-sm text-muted-foreground">Discovery, data assessment and feasibility, where the scope is genuinely unknown. Keep it short and end it with a fixed-fee proposal.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Fixed fee build</h4>
                      <p className="text-sm text-muted-foreground">Scope on the NFRs (volume, latency, accuracy target on a named golden set, PHI boundary, integration points) and the estimated cost per outcome. Write the acceptance test into the SOW: the golden set, the threshold, and who signs.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-amber-400 mb-2">Outcome-based or shared savings</h4>
                      <p className="text-sm text-muted-foreground">Familiar in payment integrity, where contingency fees on recoveries are standard. Needs an agreed pre-go-live baseline, a measurement method both sides can audit, a dispute process, and attribution rules when other initiatives move the same number. Provider abrasion and appeal overturns must count against the savings.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-purple-400 mb-2">Managed service</h4>
                      <p className="text-sm text-muted-foreground">Price per claim, document or case processed, with model and cloud costs passed through or banded. Include re-qualification when a pinned model version is retired by the vendor.</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="cost-per-outcome" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-cost-per-outcome">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">22.5</Badge>
                    <span>Cost per Outcome: The Number Under Every Quote</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Cost per outcome = model tokens + OCR and parsing + human review + platform and hosting + support, divided by completed outcomes (not attempts).
                  </p>
                  <div className="grid gap-3 md:grid-cols-3">
                    <div className="p-3 rounded bg-background/50">
                      <p className="font-medium text-foreground">Small tier</p>
                      <p className="text-sm text-muted-foreground">$0.10 / $0.50 per 1M tokens</p>
                      <p className="text-xs text-muted-foreground">Claude Haiku 5.5 (from), GPT-6 Luna</p>
                    </div>
                    <div className="p-3 rounded bg-background/50">
                      <p className="font-medium text-foreground">Workhorse tier</p>
                      <p className="text-sm text-muted-foreground">$2 / $10 per 1M tokens</p>
                      <p className="text-xs text-muted-foreground">Claude Sonnet 5.5, GPT-6.2 Sol</p>
                    </div>
                    <div className="p-3 rounded bg-background/50">
                      <p className="font-medium text-foreground">Frontier tier</p>
                      <p className="text-sm text-muted-foreground">$4 to $8 / $20 to $40 per 1M tokens</p>
                      <p className="text-xs text-muted-foreground">Claude Opus 5.5, Fable 5.2, GPT-6.2 Astra</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">List prices, input / output, December 2026.</p>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <h4 className="font-semibold text-blue-400 mb-2">Illustrative: claims-pend document review</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• 6,000 input and 500 output tokens per document on the workhorse tier: about $0.017 per document.</li>
                      <li>• Same work on the small tier: under $0.001 per document.</li>
                      <li>• Human review of 15% of documents at 4 minutes each and a $40 loaded hourly cost: about $0.40 per document.</li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Lesson:</strong> the human-review rate, not the model price, drives the unit cost. Spend effort on the golden set and on confidence routing that safely lowers review volume. Illustrative inputs only; use the client's own volumes and rates.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="reuse" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-reuse">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">22.6</Badge>
                    <span>Reuse, Ownership and Model Risk After Handoff</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" /><span><strong>Reuse is the margin:</strong> an accelerator built for one plan is reconfigured, not rebuilt, for the next. Price the second deployment on value, not on the lower effort.</span></li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" /><span><strong>IP terms:</strong> the firm keeps the accelerator, prompts and code; the client keeps its data, configuration and outputs. No client PHI travels into the reusable asset.</span></li>
                    <li className="flex items-start gap-2"><ArrowRight className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" /><span><strong>Model risk after handoff:</strong> name who re-runs the golden set, who approves a model version change, and who answers when accuracy drops. If nobody is named, the consultant inherits the blame.</span></li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Choosing the Pricing Model
              </h4>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-3 rounded bg-background/50 border border-green-500/20">
                  <h5 className="font-medium text-green-400 mb-2">Fixed fee when:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• NFRs and the golden set are agreed</li>
                    <li>• The data has been seen, not described</li>
                    <li>• Acceptance criteria are in the SOW</li>
                  </ul>
                </div>
                <div className="p-3 rounded bg-background/50 border border-amber-500/20">
                  <h5 className="font-medium text-amber-400 mb-2">Shared savings when:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• A clean baseline exists</li>
                    <li>• Savings are measurable per claim</li>
                    <li>• The client controls adoption and agrees to it</li>
                  </ul>
                </div>
                <div className="p-3 rounded bg-background/50 border border-purple-500/20">
                  <h5 className="font-medium text-purple-400 mb-2">Managed service when:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Volume is steady and forecastable</li>
                    <li>• The client wants an outcome, not a team</li>
                    <li>• Model change control stays with us</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <RelatedContent 
          links={[
            { 
              text: "Explore real-world examples in the Agentic AI Industry Use Cases", 
              href: "/implementation/use-cases" 
            }
          ]} 
        />

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-purple-500/10 border border-green-500/20">
          <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Strategy & Scalability (Ch 21-23)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Start with 3-5 use cases:</strong> Don't boil the ocean; prioritize by business value × feasibility. Quick wins build momentum.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>90-day sprints:</strong> Break annual roadmaps into quarterly sprints; technology moves too fast for year-long plans.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Kill zombie projects:</strong> Review portfolio quarterly; sunset initiatives without clear path to value.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Test pricing early:</strong> Before building an accelerator, confirm a client will pay for the outcome; many AI features become table stakes quickly.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Labeled outcomes first:</strong> Models are interchangeable; golden sets and labeled outcomes from health plan work are not.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Size to measured peaks:</strong> Set capacity from measured peak load in the NFRs (for example open enrollment and month-end claim volumes), not from average load or a fixed multiplier.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Cache the stable prefix:</strong> Prompt cache reads cost 10% of base input on most Claude models, 5% on Opus 5.5 and Sonnet 5.5, and 2.5% on Fable 5.2. Put policy text and instructions first so they cache. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Eval gates before release:</strong> No model, prompt or retrieval change ships without passing the golden set.</span>
            </div>
          </div>
        </div>

        {/* Chapters 24-26: Vendor & Portfolio */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-amber-500/20" id="chapter-24" data-testid="chapter-24">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Handshake className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 24</Badge>
              </div>
              <CardTitle className="text-lg">Vendor Ecosystem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span><strong>Evaluation:</strong> Score on capability, security, pricing, support</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span><strong>Partnerships:</strong> Strategic vs transactional, co-development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span><strong>Multi-vendor:</strong> Avoid lock-in, maintain optionality</span>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Plan for more than one provider:</strong> route through a gateway so a model swap is a configuration change plus a golden-set re-run.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" id="chapter-25" data-testid="chapter-25">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <Badge variant="outline" className="border-cyan-500/30">Ch 25</Badge>
              </div>
              <CardTitle className="text-lg">Procurement & Contracts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span><strong>RFP:</strong> Include security, SLAs, AI-specific requirements</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span><strong>Negotiation:</strong> Volume discounts, exit clauses, price caps</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span><strong>IP rights:</strong> Model weights, training data, outputs</span>
              </div>
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Key clause:</strong> "Vendor shall not use Customer data to train models."</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-teal-500/20" id="chapter-26" data-testid="chapter-26">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-teal-400" />
                <Badge variant="outline" className="border-teal-500/30">Ch 26</Badge>
              </div>
              <CardTitle className="text-lg">Investment & Portfolio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span><strong>Frameworks:</strong> NPV, real options, strategic value</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span><strong>Balance:</strong> Use the 70/20/10 core, adjacent and exploratory split from Strategic AI Implementation above</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span><strong>Stage-gates:</strong> Concept, PoC, pilot, scale checkpoints</span>
              </div>
              <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Fund by class:</strong> production use cases on measured value and run cost; experiments time-boxed with a stop date.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-teal-500/10 border border-amber-500/20">
          <h4 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Executive Tips: Vendors & Portfolio (Ch 24-26)
          </h4>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Portability comes from evals, not libraries:</strong> Call models through a gateway (Amazon Bedrock, Microsoft Foundry model router), keep a golden set that re-qualifies a new model in days, pin model versions, and keep a deprecation calendar. Claude, GPT and Gemini versions retire on vendor schedules. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Negotiate data rights:</strong> Ensure contracts explicitly state your data won't be used to train vendor models.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Reference checks:</strong> Talk to 3+ existing customers, ask about support quality and hidden costs.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>PoC before commitment:</strong> Always run 2-4 week proof of concept with real data before signing annual contracts.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Exit clauses:</strong> Negotiate termination for convenience (90 days is a common rule of thumb, not a standard) plus data return; the AI market shifts quickly.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>What to negotiate:</strong> Model APIs commit to availability, not latency. Negotiate availability with service credits, throughput (provisioned capacity or quotas) and version-retirement notice. Set latency targets yourself as time to first token and p95 per step, measured on your own workload. <NewBadge className="ml-1" kind="updated" /></span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Portfolio balance:</strong> Most spend on proven patterns (extraction, classification, RAG with citations); a small, time-boxed share on agentic workflows and new models.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Fail fast budget:</strong> Fund the exploratory share from small, time-boxed experiments with a stop date and a golden-set test that decides go or no-go.</span>
            </div>
          </div>
        </div>

        {/* Chapters 27-30: Change & Value */}
        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-purple-500/50 text-purple-400">
            Chapters 27-30: Change & Value Realization
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/20" id="chapter-27" data-testid="chapter-27">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <RefreshCw className="w-5 h-5 text-purple-400" />
                  <Badge variant="outline" className="border-purple-500/30">Ch 27-28</Badge>
                </div>
                <CardTitle className="text-lg">Change Management & Adoption</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  AI changes how reviewers and consultants do their work. The business owns adoption; the AI team facilitates it.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision & Urgency:</span>
                    <span className="text-sm text-muted-foreground ml-2">Burning platform + inspiring future</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Coalition:</span>
                    <span className="text-sm text-muted-foreground ml-2">Respected early adopters in each team demo real work</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Role-based training: when to trust, check and override the tool</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">ADKAR Model:</span>
                    <span className="text-sm text-muted-foreground ml-2">Awareness, Desire, Knowledge, Ability, Reinforcement</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Owner:</strong> A dedicated adoption role, accountable from design through rollout, so adoption is not everybody's job and therefore nobody's.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20" id="chapter-29" data-testid="chapter-29">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="w-5 h-5 text-amber-400" />
                  <Badge variant="outline" className="border-amber-500/30">Ch 29-30</Badge>
                </div>
                <CardTitle className="text-lg">Impact Measurement & KPIs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Connect AI performance to business outcomes with clear metrics and executive dashboards.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Business:</span>
                    <span className="text-sm text-muted-foreground ml-2">Cost per claim or per case, pend rate, cycle time, appeal overturn rate, each against a measured pre-AI baseline <NewBadge kind="updated" /></span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Model:</span>
                    <span className="text-sm text-muted-foreground ml-2">Golden-set accuracy, groundedness, human-review rate, p95 latency, cost per outcome</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Adoption:</span>
                    <span className="text-sm text-muted-foreground ml-2">DAU/MAU, task completion, CSAT</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Risk:</span>
                    <span className="text-sm text-muted-foreground ml-2">Incidents, bias audits, compliance gaps</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Measure against a baseline taken before go-live:</strong> cycle time, cost per outcome, accuracy, appeal overturn rate.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-purple-500/10 to-amber-500/10 border border-purple-500/20">
            <h4 className="font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Executive Tips: Change & Value (Ch 27-30)
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Executive sponsors are mandatory:</strong> Each AI initiative needs a senior business owner who will defend it when the first errors appear.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Early wins matter:</strong> Celebrate and publicize quick wins within first 90 days; momentum creates more momentum.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Change champions:</strong> Name a champion in every team that uses the tool; peers persuade better than mandates.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Resistance mapping:</strong> Identify resisters early; often have valid concerns that improve the solution.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Tie KPIs to compensation:</strong> If AI adoption isn't in performance reviews, it won't be prioritized.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Executive dashboard weekly:</strong> One-page view: value delivered, risks, blockers, next milestones; no more than 5 minutes to read.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Leading vs lagging:</strong> Track leading indicators (training completion) to predict lagging (adoption rates).</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Value attribution:</strong> Establish baselines before AI deployment; can't prove value without "before" metrics.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 p-6 rounded-lg border border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 to-teal-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Next: Book 3 - Consulting & Architecture Excellence (Chapters 31-45)
              </p>
            </div>
            <a href="/executive/book3" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors" data-testid="link-book-3">
              Continue to Book 3
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
