import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  Layers, GitBranch, Scale, PieChart, BookOpen, ChevronRight
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

const chapters = [
  { num: 16, title: "Sustainable AI & Environmental Impact", icon: Leaf, color: "emerald" },
  { num: 17, title: "AI Risk Management & Enterprise Risk", icon: AlertTriangle, color: "red" },
  { num: 18, title: "AI Crisis Response & Communication", icon: Shield, color: "orange" },
  { num: 19, title: "Privacy & Data Protection", icon: Lock, color: "blue" },
  { num: 20, title: "Board & Executive Oversight", icon: Users, color: "purple" },
  { num: 21, title: "AI Strategy Implementation", icon: Target, color: "green" },
  { num: 22, title: "AI Business Models", icon: DollarSign, color: "blue" },
  { num: 23, title: "Scaling AI Initiatives", icon: TrendingUp, color: "purple" },
  { num: 24, title: "AI Vendor Management", icon: Handshake, color: "amber" },
  { num: 25, title: "AI Procurement & Contracts", icon: FileText, color: "cyan" },
  { num: 26, title: "AI Investment Portfolio", icon: PieChart, color: "teal" },
  { num: 27, title: "Organizational Change Management", icon: RefreshCw, color: "purple" },
  { num: 29, title: "AI Impact Measurement", icon: BarChart3, color: "amber" },
];

export default function ExecutiveBook2() {
  const [activeChapter, setActiveChapter] = useState<number | null>(null);

  const scrollToChapter = (chapterNum: number) => {
    setActiveChapter(chapterNum);
    const element = document.getElementById(`chapter-${chapterNum}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 of 5"
        title="Strategic Implementation & Risk"
        description="Chapters 16-30: Master AI strategy implementation, comprehensive risk management, vendor ecosystems, and organizational change leadership."
        gradientColors="from-emerald-500 to-teal-500"
      >
        {/* Diagrams Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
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

        {/* Chapter Navigation Sidebar */}
        <div className="flex gap-6 mt-8">
          <Card className="w-72 shrink-0 border-emerald-500/20 bg-emerald-500/5 h-fit sticky top-4 z-10" data-testid="chapter-nav">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Jump to Chapter
              </CardTitle>
              <p className="text-xs text-muted-foreground">Click to scroll to chapter</p>
            </CardHeader>
            <CardContent className="p-2">
              <ScrollArea className="h-[400px] pr-2">
                <div className="space-y-1">
                  {chapters.map((ch) => {
                    const ChIcon = ch.icon;
                    const isActive = ch.num === activeChapter;
                    return (
                      <div
                        key={ch.num}
                        role="button"
                        tabIndex={0}
                        className={`w-full cursor-pointer rounded-md py-2 px-3 transition-colors hover-elevate ${
                          isActive 
                            ? 'bg-emerald-500/20 border border-emerald-500/30' 
                            : 'bg-transparent border border-transparent hover:bg-muted/50'
                        }`}
                        onClick={() => scrollToChapter(ch.num)}
                        onKeyDown={(e) => e.key === 'Enter' && scrollToChapter(ch.num)}
                        data-testid={`btn-chapter-${ch.num}`}
                      >
                        <div className="flex items-center gap-2">
                          <ChIcon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-muted-foreground'}`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={`text-xs shrink-0 ${isActive ? 'border-emerald-500/50 text-emerald-400' : ''}`}>
                                {ch.num}
                              </Badge>
                              {isActive && <ChevronRight className="w-3 h-3 text-emerald-400 ml-auto" />}
                            </div>
                            <p className={`text-xs mt-1 line-clamp-1 ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {ch.title}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <div className="flex-1 min-w-0">
            {/* Part II Header */}
            <div className="mb-8">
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
            <div className="prose prose-invert max-w-none">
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
                        GPT-3 training: ~500 metric tons CO2 equivalent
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
                        <h4 className="font-semibold text-blue-400 mb-2">ESG Integration</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>GRI sustainability reporting</li>
                          <li>SASB industry-specific metrics</li>
                          <li>TCFD climate-related disclosures</li>
                          <li>Sustainability as competitive advantage</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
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
            <div className="prose prose-invert max-w-none">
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
                        <li>Adversarial attacks exploiting model vulnerabilities</li>
                        <li>Data quality issues affecting model accuracy</li>
                        <li>System failures and outages</li>
                        <li>Scalability limitations under load</li>
                      </ul>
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
            <div className="prose prose-invert max-w-none">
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
                      <span className="text-sm text-muted-foreground">Formal notifications, timely reporting, documentation</span>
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
                  <span className="text-sm text-muted-foreground ml-2">Collect only necessary data</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Differential Privacy:</span>
                  <span className="text-sm text-muted-foreground ml-2">Mathematical privacy guarantees</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Federated Learning:</span>
                  <span className="text-sm text-muted-foreground ml-2">Train without centralizing data</span>
                </div>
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
                  <span className="text-sm text-muted-foreground ml-2">Essential concepts for directors</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Risk Awareness:</span>
                  <span className="text-sm text-muted-foreground ml-2">AI-specific risks for board attention</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Fiduciary Duties:</span>
                  <span className="text-sm text-muted-foreground ml-2">Oversight responsibilities</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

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
                <span>Roadmap development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Portfolio prioritization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Resource allocation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Milestone tracking</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-22" data-testid="chapter-22">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Lightbulb className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 22</Badge>
              </div>
              <CardTitle className="text-lg">Business Model Innovation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>AI-enabled products</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>New revenue streams</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Platform strategies</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Ecosystem creation</span>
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
                <span>Infrastructure scaling</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>Model optimization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>MLOps maturity</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>Performance monitoring</span>
              </div>
            </CardContent>
          </Card>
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
                <span>Vendor evaluation & selection</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Partnership structures</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Relationship management</span>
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
                <span>RFP development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Contract negotiation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>IP and data rights</span>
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
                <span>Investment frameworks</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Portfolio balancing</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Stage-gate governance</span>
              </div>
            </CardContent>
          </Card>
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
                  Change management is critical for AI adoption and value realization. McKinsey research shows 
                  70% of transformations fail, often due to people and change issues.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision & Urgency:</span>
                    <span className="text-sm text-muted-foreground ml-2">Compelling case for change</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Coalition Building:</span>
                    <span className="text-sm text-muted-foreground ml-2">Champions and sponsors</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Training, tools, support</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Reinforcement:</span>
                    <span className="text-sm text-muted-foreground ml-2">Incentives and recognition</span>
                  </div>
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
                  Value measurement requires clear metrics, ongoing tracking, and executive dashboards 
                  that connect AI performance to business outcomes.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Business Metrics:</span>
                    <span className="text-sm text-muted-foreground ml-2">Revenue, cost, efficiency</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Model Metrics:</span>
                    <span className="text-sm text-muted-foreground ml-2">Accuracy, latency, drift</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Adoption Metrics:</span>
                    <span className="text-sm text-muted-foreground ml-2">Usage, satisfaction</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Risk Metrics:</span>
                    <span className="text-sm text-muted-foreground ml-2">Incidents, compliance</span>
                  </div>
                </div>
              </CardContent>
            </Card>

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
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
