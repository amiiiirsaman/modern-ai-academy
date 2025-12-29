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
              className="w-full py-6 text-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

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

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Sustainable AI
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Track carbon footprint:</strong> Include AI carbon metrics in quarterly ESG reports—investors increasingly demand this transparency.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Right-size models:</strong> Start with smaller models (7B-13B params) before scaling—often 90% of value at 10% of compute cost.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Choose green regions:</strong> AWS Oregon, GCP Iowa, Azure Sweden run on 90%+ renewable energy—no performance penalty.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Leverage sustainability as differentiator:</strong> 73% of consumers prefer sustainable brands—market your green AI initiatives.</span>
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

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20">
              <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Risk Management
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Quantify risks in dollars:</strong> Present AI risks as potential financial impact ($1-5M data breach, $500K/day downtime) to get board attention.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Monthly model audits:</strong> Schedule automated drift detection—models degrade 15-30% within 6 months without monitoring.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Map to existing ERM:</strong> Don't create parallel risk frameworks—integrate AI risks into existing enterprise risk register.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Insurance gap analysis:</strong> Review cyber insurance policies for AI exclusions—many don't cover algorithmic discrimination claims.</span>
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

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
              <h4 className="font-semibold text-orange-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Executive Tips: Crisis Response
              </h4>
              <div className="grid gap-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>First 60 minutes are critical:</strong> Have pre-drafted statements and a 24/7 on-call rotation—delays erode trust exponentially.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Run tabletop exercises quarterly:</strong> Simulate AI failures with cross-functional teams—stress-test your playbooks before real crises.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Build "kill switch" capabilities:</strong> Every production AI needs ability to gracefully degrade or disable within minutes.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground"><strong>Document everything in real-time:</strong> Crisis logs become legal evidence—assign someone to chronicle decisions and rationale.</span>
                </div>
              </div>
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
                  <span className="text-sm text-muted-foreground ml-2">Collect only what's needed—reduces breach risk by 60%</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Differential Privacy:</span>
                  <span className="text-sm text-muted-foreground ml-2">Add noise for mathematical guarantees (epsilon 1-10)</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Federated Learning:</span>
                  <span className="text-sm text-muted-foreground ml-2">Train on-device, share only gradients—used by Apple/Google</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Anonymization:</span>
                  <span className="text-sm text-muted-foreground ml-2">k-anonymity, l-diversity, t-closeness techniques</span>
                </div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-muted-foreground"><strong>GDPR fines 2024:</strong> Meta fined $1.3B, TikTok $368M. Privacy is existential risk—not just compliance.</p>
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
                  <span className="text-sm text-muted-foreground ml-2">Duty of care requires AI competence in 2024+</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Reporting:</span>
                  <span className="text-sm text-muted-foreground ml-2">Quarterly AI dashboards, annual deep dives</span>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>Board trend:</strong> 78% of Fortune 500 boards now have AI on agenda. Consider adding AI-savvy director.</p>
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
              <span className="text-muted-foreground"><strong>Privacy by design:</strong> Build consent management and data minimization into architecture from day one—retrofitting costs 10x more.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Data retention policy:</strong> Delete training data after model training—reduces breach exposure and storage costs.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Right to explanation:</strong> GDPR Article 22 requires explainability—document model decisions for audit.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Board AI committee:</strong> Establish dedicated AI oversight subcommittee—don't burden full board with technical details.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Quarterly AI briefings:</strong> 15-min executive summaries covering risks, value delivered, and strategic initiatives—avoid technical jargon.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>GDPR/CCPA audits:</strong> Annual third-party privacy audits—regulators are increasing AI-specific enforcement actions.</span>
            </div>
          </div>
        </div>

        {/* Chapter 20.5 - Data Strategy & Governance as a Strategic Asset */}
        <Card className="mb-8 border-teal-500/20" id="chapter-20-5" data-testid="chapter-20-5">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-teal-500/20 to-emerald-500/20">
                <Database className="w-5 h-5 text-teal-400" />
              </div>
              <Badge variant="outline" className="border-teal-500/30">Chapter 20.5</Badge>
            </div>
            <CardTitle className="text-xl">Data Strategy & Governance as a Strategic Asset</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              In the AI era, data is not just an operational byproduct—it's the source of sustainable competitive advantage. Companies with superior data strategies don't just build better AI; they build moats that competitors cannot cross.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-1" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Shield className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 1: Data as a Defensible Moat</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Proprietary data is the new intellectual property. While models commoditize, unique datasets create lasting differentiation.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Why Data Moats Matter</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Model commoditization:</strong> GPT-4, Claude, Gemini all approach similar capabilities. The differentiator is what you train/fine-tune on.</p>
                        <p>• <strong>Data network effects:</strong> More users → more data → better model → more users. Winner-take-most dynamics.</p>
                        <p>• <strong>Replication difficulty:</strong> Competitors can copy your model architecture but cannot replicate 10 years of customer interactions.</p>
                        <p>• <strong>Valuation impact:</strong> Companies with proprietary data assets valued 2-5x higher than those dependent on public data.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Types of Defensible Data</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Behavioral data:</strong> User clicks, purchases, navigation patterns—reveals preferences models can't infer from text alone.</p>
                        <p>• <strong>Transactional data:</strong> Pricing, supply chain, inventory—enables real-time optimization competitors can't match.</p>
                        <p>• <strong>Domain expertise data:</strong> Expert annotations, proprietary taxonomies, institutional knowledge codified into structured data.</p>
                        <p>• <strong>Sensor/IoT data:</strong> Physical world data from devices, manufacturing, logistics—impossible to recreate historically.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Building Your Moat</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Audit data assets:</strong> Catalog all data sources. Rate each on uniqueness (1-5), volume (1-5), refresh rate (1-5). Focus on high scorers.</p>
                        <p>• <strong>Instrument everything:</strong> Every user interaction, every process step, every decision point. Data you don't capture is advantage you don't have.</p>
                        <p>• <strong>Legal protection:</strong> Terms of service, data licensing, trade secret protections. Don't let partners walk away with your data.</p>
                        <p>• <strong>Time advantage:</strong> Start collecting now. The company with 5 years of data beats the one starting today.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <RefreshCcw className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 2: The Data Flywheel</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    The most powerful business model in AI: product usage generates data that improves the product, which drives more usage. Compounding advantage.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>How Flywheels Work</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Step 1 - Usage:</strong> Users interact with your product (searches, clicks, purchases, corrections)</p>
                        <p>• <strong>Step 2 - Data capture:</strong> Every interaction becomes training signal (implicit or explicit feedback)</p>
                        <p>• <strong>Step 3 - Model improvement:</strong> Retrain/fine-tune models on new data (weekly, daily, or real-time)</p>
                        <p>• <strong>Step 4 - Better product:</strong> Improved model → better recommendations, predictions, automations</p>
                        <p>• <strong>Step 5 - More usage:</strong> Better product attracts more users, generates more data. Repeat.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Case Studies: Flywheel Masters</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Tesla:</strong> 5B+ miles of driving data. Every Tesla improves Autopilot for every other Tesla. Competitors would need years to match.</p>
                        <p>• <strong>Waze:</strong> User reports → traffic accuracy → more users → more reports. Acquired by Google for $1.1B largely for data moat.</p>
                        <p>• <strong>Spotify:</strong> 500M users generate 100B+ plays/year. Recommendation engine improves with every listen. Churn drops 15% with personalization.</p>
                        <p>• <strong>Netflix:</strong> Every pause, rewind, rating feeds algorithm. $1B/year on AI that's trained on data competitors can't access.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Designing Your Flywheel</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Identify the loop:</strong> What user action generates valuable signal? What model improves from that signal? How does improvement drive usage?</p>
                        <p>• <strong>Minimize latency:</strong> Tesla updates weekly, Waze updates in minutes. Faster loop = faster compounding.</p>
                        <p>• <strong>Maximize signal density:</strong> Not all data is equal. Explicit feedback (thumbs up) beats implicit (dwell time) beats passive (page views).</p>
                        <p>• <strong>Close the loop visibly:</strong> Show users how their input improves the product. Increases engagement and data quality.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-3" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 3: Strategic Data Acquisition</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Build vs. Buy vs. Partner. The right data acquisition strategy depends on urgency, budget, and strategic importance.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Build: Generate Data Organically</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Pros:</strong> Highest quality, exclusive ownership, aligned with use case, no licensing restrictions.</p>
                        <p>• <strong>Cons:</strong> Slow (months to years), requires user base, cold start problem for new products.</p>
                        <p>• <strong>Best for:</strong> Core differentiators, long-term moats, behavioral data specific to your product.</p>
                        <p>• <strong>Tactics:</strong> Freemium models, gamification for labeling, user-generated content platforms.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Buy: Acquire or License Data</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Data brokers:</strong> Acxiom, Oracle Data Cloud, Nielsen—consumer/business data at scale. $0.01-$0.50 per record.</p>
                        <p>• <strong>Acquisition for data:</strong> Acquiring companies primarily for their data assets (e.g., Microsoft/LinkedIn, Salesforce/Tableau).</p>
                        <p>• <strong>Pros:</strong> Immediate availability, scale, historical depth.</p>
                        <p>• <strong>Cons:</strong> Non-exclusive, compliance risks, quality varies, ongoing licensing costs.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Partner: Data Exchanges and Collaborations</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Data consortiums:</strong> Industry groups pooling anonymized data (e.g., healthcare, financial services).</p>
                        <p>• <strong>Clean rooms:</strong> Snowflake, AWS Clean Rooms—analyze combined data without sharing raw records. Privacy-preserving collaboration.</p>
                        <p>• <strong>Strategic partnerships:</strong> Exclusive data sharing with complementary businesses. Lower cost than acquisition, but requires ongoing relationship management.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Synthetic Data: The New Option</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>What it is:</strong> AI-generated data that mimics real data patterns without containing actual records.</p>
                        <p>• <strong>Use cases:</strong> Privacy compliance, rare event simulation, data augmentation, testing/development.</p>
                        <p>• <strong>Economics:</strong> Synthetic data generation costs $0.10-$1.00 per 1K records vs. $10-$100 for real data collection.</p>
                        <p>• <strong>Limitations:</strong> Can't capture unknown patterns, quality depends on source data, validation critical.</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-4" className="border-teal-500/20">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3">
                    <Scale className="w-4 h-4 text-teal-400" />
                    <span className="font-semibold">Section 4: Modern Data Governance for AI</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Data governance is no longer just about compliance. For AI, it's about ensuring data is high-quality, traceable, and accessible to the right models at the right time.
                  </p>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Beyond Compliance: The AI Governance Stack</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Data quality:</strong> Accuracy, completeness, consistency, timeliness. Bad data in = bad AI out. 80% of ML time is data cleaning.</p>
                        <p>• <strong>Data lineage:</strong> Where did this data come from? How was it transformed? Can we reproduce this training set? Essential for audit and debugging.</p>
                        <p>• <strong>Data accessibility:</strong> Can teams find and access the data they need? Data catalogs, self-service access, democratization without chaos.</p>
                        <p>• <strong>Data security:</strong> Role-based access, encryption, anonymization. Balance accessibility with protection.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Key Governance Capabilities for AI</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Data catalogs:</strong> Alation, Collibra, Atlan—searchable inventory of all data assets with metadata, quality scores, ownership.</p>
                        <p>• <strong>Feature stores:</strong> Feast, Tecton, Databricks—reusable ML features with versioning, serving, and monitoring.</p>
                        <p>• <strong>Data observability:</strong> Monte Carlo, Bigeye—automated quality monitoring, anomaly detection, impact analysis.</p>
                        <p>• <strong>MLOps integration:</strong> Connect governance to model training pipelines. Know which data trained which model version.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>CDO vs. CAIO: Roles and Responsibilities</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Chief Data Officer (CDO):</strong> Data strategy, governance, quality, compliance. Owns the data infrastructure and policies. Reports to CEO or COO.</p>
                        <p>• <strong>Chief AI Officer (CAIO):</strong> AI strategy, model development, AI ethics, use case prioritization. Owns AI applications and outcomes. Reports to CEO or CTO.</p>
                        <p>• <strong>Collaboration:</strong> CDO provides the data foundation; CAIO builds the AI capabilities on top. Misalignment here = AI failure.</p>
                        <p>• <strong>Emerging pattern:</strong> Some companies combining into Chief Data & AI Officer (CDAIO). Reduces coordination overhead but requires rare skillset.</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Sparkles className="w-4 h-4 text-teal-400" />
                        <span>Governance Maturity Levels</span>
                      </div>
                      <div className="ml-6 text-sm text-muted-foreground space-y-1">
                        <p>• <strong>Level 1 (Ad hoc):</strong> No formal governance. Data silos, inconsistent quality, tribal knowledge. 60% of companies.</p>
                        <p>• <strong>Level 2 (Reactive):</strong> Basic policies exist but enforced inconsistently. Compliance-driven. 25% of companies.</p>
                        <p>• <strong>Level 3 (Managed):</strong> Centralized governance, data catalog, quality monitoring, clear ownership. 12% of companies.</p>
                        <p>• <strong>Level 4 (Optimized):</strong> Self-service access, automated quality, AI-ready data pipelines, continuous improvement. 3% of companies.</p>
                      </div>
                    </div>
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
                      <span><strong>Data asset audit:</strong> Inventory all data sources in 30 days. Score each on uniqueness, volume, and strategic value.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Identify your flywheel:</strong> Map how user interactions can improve your AI, which improves the product, which drives usage.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Appoint a CDO:</strong> If you don't have one, hire or promote. Data governance without ownership fails 90% of the time.</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                      <span><strong>Implement a data catalog:</strong> Start with top 50 data sources. Self-service discovery reduces time-to-insight by 40%.</span>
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
                <span><strong>Resources:</strong> 70% core, 20% adjacent, 10% exploratory</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span><strong>Governance:</strong> Stage-gates at PoC, pilot, production</span>
              </div>
              <div className="p-2 rounded bg-green-500/10 border border-green-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>McKinsey:</strong> Companies with clear AI roadmaps see 2x higher success rates.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-22" data-testid="chapter-22">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 22</Badge>
              </div>
              <CardTitle className="text-lg">Business Model Innovation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>AI products:</strong> SaaS, API-as-a-service, embedded AI</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Revenue:</strong> Usage-based, outcome-based, subscription</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Platforms:</strong> Network effects, data moats, ecosystems</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span><strong>Defensibility:</strong> Data flywheel, switching costs</span>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Gartner:</strong> By 2027, 30% of new apps will use AI to drive personalized UI.</p>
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
                <span><strong>Monitoring:</strong> Latency p99, throughput, model drift</span>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Target:</strong> p99 latency &lt;100ms for real-time AI, &lt;500ms for interactive.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chapter 22 Expanded: Case Studies in AI-Native Business Models */}
        <Card className="mb-8 border-blue-500/20" id="chapter-22-cases" data-testid="chapter-22-cases">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <Badge variant="outline" className="border-blue-500/30">Chapter 22 Extended</Badge>
            </div>
            <CardTitle className="text-xl">Case Studies in AI-Native Business Models</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Understanding how successful AI companies have built their business models provides actionable insights 
              for executives designing AI monetization strategies. These three case studies represent fundamentally 
              different approaches: platform/API-first, community-driven freemium, and vertical SaaS.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="case-openai" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-case-openai">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Case 1</Badge>
                    <span>OpenAI — Platform Strategy & Usage-Based Pricing</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-green-400 mb-2">Business Model Overview</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        OpenAI operates a dual-track model: consumer products (ChatGPT) and developer platform (API). 
                        The API-first approach creates an ecosystem where thousands of applications are built on OpenAI 
                        infrastructure, generating usage-based revenue at scale.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          <span><strong>Revenue model:</strong> Usage-based pricing per token (input/output)</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          <span><strong>Consumer:</strong> ChatGPT Plus at $20/month subscription</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          <span><strong>Enterprise:</strong> ChatGPT Enterprise with SSO, compliance, custom pricing</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Platform Strategy</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <span><strong>API-first:</strong> RESTful APIs with clear documentation, enabling any developer to integrate</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <span><strong>Model variety:</strong> GPT-4, GPT-3.5-turbo, embeddings, DALL-E, Whisper—one platform, many capabilities</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <span><strong>Ecosystem lock-in:</strong> Fine-tuning, custom GPTs, plugin marketplace create switching costs</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                          <span><strong>Tiered pricing:</strong> Lower prices for smaller/older models encourage experimentation</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Pricing Deep Dive
                    </h4>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">GPT-4 Turbo</p>
                        <p className="text-sm text-muted-foreground">$10/1M input tokens</p>
                        <p className="text-sm text-muted-foreground">$30/1M output tokens</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">GPT-3.5 Turbo</p>
                        <p className="text-sm text-muted-foreground">$0.50/1M input tokens</p>
                        <p className="text-sm text-muted-foreground">$1.50/1M output tokens</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Embeddings</p>
                        <p className="text-sm text-muted-foreground">$0.13/1M tokens</p>
                        <p className="text-sm text-muted-foreground">(text-embedding-3-large)</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Key Lessons for Executives
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• <strong>API-first creates distribution:</strong> 2M+ developers using OpenAI APIs, each a potential sales channel</li>
                      <li>• <strong>Usage-based aligns value:</strong> Customers pay proportionally to value received</li>
                      <li>• <strong>Model diversity = stickiness:</strong> Multiple models on one platform reduces switching</li>
                      <li>• <strong>Consumer drives awareness, API drives revenue:</strong> ChatGPT is marketing for the platform</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="case-midjourney" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-case-midjourney">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Case 2</Badge>
                    <span>Midjourney — Community-Driven Freemium Model</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-purple-400 mb-2">Business Model Overview</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Midjourney built a massively successful AI image generation business with only ~40 employees and 
                        no external funding. Their secret: a community-first approach using Discord as the primary interface, 
                        creating viral growth through shared creations.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400" />
                          <span><strong>Revenue model:</strong> Subscription tiers with generation limits</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400" />
                          <span><strong>Platform:</strong> Discord-native (initially), now web app</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-purple-400" />
                          <span><strong>Growth:</strong> Viral through shared galleries and community</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Community Strategy</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <span><strong>Discord-first:</strong> 16M+ users on Discord server, built-in community and support</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <span><strong>Public galleries:</strong> All generations visible by default, creating discovery and inspiration</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <span><strong>Prompt sharing:</strong> Community shares and iterates on prompts, improving output quality</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                          <span><strong>Creator economy:</strong> Artists share workflows, driving adoption</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <h4 className="font-semibold text-purple-400 mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Subscription Tiers
                    </h4>
                    <div className="grid gap-3 md:grid-cols-4">
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Basic</p>
                        <p className="text-lg text-purple-400">$10/mo</p>
                        <p className="text-xs text-muted-foreground">~200 generations</p>
                        <p className="text-xs text-muted-foreground">Limited concurrent jobs</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Standard</p>
                        <p className="text-lg text-purple-400">$30/mo</p>
                        <p className="text-xs text-muted-foreground">15 GPU-hours</p>
                        <p className="text-xs text-muted-foreground">Unlimited relaxed mode</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Pro</p>
                        <p className="text-lg text-purple-400">$60/mo</p>
                        <p className="text-xs text-muted-foreground">30 GPU-hours</p>
                        <p className="text-xs text-muted-foreground">Stealth mode (private)</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Mega</p>
                        <p className="text-lg text-purple-400">$120/mo</p>
                        <p className="text-xs text-muted-foreground">60 GPU-hours</p>
                        <p className="text-xs text-muted-foreground">12 concurrent fast jobs</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Key Lessons for Executives
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• <strong>Community as moat:</strong> 16M Discord users create network effects competitors can't replicate</li>
                      <li>• <strong>Low overhead = profitability:</strong> ~$200M ARR with 40 employees = ~$5M revenue per employee</li>
                      <li>• <strong>Privacy as premium feature:</strong> "Stealth mode" at higher tiers drives upgrades</li>
                      <li>• <strong>Platform arbitrage:</strong> Discord eliminated need for custom infrastructure initially</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="case-harvey" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-case-harvey">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Case 3</Badge>
                    <span>Harvey AI — Vertical SaaS & Professional Services</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-cyan-400 mb-2">Business Model Overview</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Harvey AI represents the vertical SaaS approach: building deep, specialized AI for a specific 
                        industry (legal) rather than horizontal capabilities. This enables premium pricing, defensible 
                        expertise, and high switching costs.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span><strong>Revenue model:</strong> Seat-based licensing + professional services</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span><strong>Target:</strong> AmLaw 200 firms, corporate legal departments</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span><strong>Valuation:</strong> $1.5B (as of 2024), backed by Sequoia</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-blue-400 mb-2">Vertical Strategy</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <Scale className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                          <span><strong>Domain expertise:</strong> Fine-tuned on legal documents, case law, contracts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Scale className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                          <span><strong>Compliance:</strong> Built for attorney-client privilege, SOC 2, legal ethics rules</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Scale className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                          <span><strong>Workflow integration:</strong> Connects to legal practice management, document systems</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Scale className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                          <span><strong>White-glove service:</strong> Implementation, training, ongoing customer success</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <h4 className="font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Pricing Structure (Estimated)
                    </h4>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Per Seat</p>
                        <p className="text-lg text-cyan-400">$100-500/user/mo</p>
                        <p className="text-xs text-muted-foreground">Varies by firm size</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Enterprise</p>
                        <p className="text-lg text-cyan-400">$1M+/year</p>
                        <p className="text-xs text-muted-foreground">Large firm deployments</p>
                      </div>
                      <div className="p-3 rounded bg-background/50">
                        <p className="font-medium text-foreground">Services</p>
                        <p className="text-lg text-cyan-400">20-30% of ACV</p>
                        <p className="text-xs text-muted-foreground">Implementation, customization</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Key Lessons for Executives
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• <strong>Vertical = premium pricing:</strong> Legal-specific AI commands 10x higher prices than generic tools</li>
                      <li>• <strong>Compliance as moat:</strong> Legal ethics, security requirements exclude general-purpose AI</li>
                      <li>• <strong>Services drive stickiness:</strong> Implementation investment creates switching costs</li>
                      <li>• <strong>Enterprise sales motion:</strong> Long sales cycles (6-12 mo) but large contracts ($500K-$5M)</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Choosing Your Business Model
              </h4>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-3 rounded bg-background/50 border border-green-500/20">
                  <h5 className="font-medium text-green-400 mb-2">Choose Platform/API-First When:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Building foundational AI capabilities</li>
                    <li>• Developer ecosystem is key to strategy</li>
                    <li>• Usage scales with customer value</li>
                    <li>• You can achieve model leadership</li>
                  </ul>
                </div>
                <div className="p-3 rounded bg-background/50 border border-purple-500/20">
                  <h5 className="font-medium text-purple-400 mb-2">Choose Community/Freemium When:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Product benefits from viral sharing</li>
                    <li>• Community can drive product improvement</li>
                    <li>• Low marginal cost per user</li>
                    <li>• Clear upgrade triggers exist</li>
                  </ul>
                </div>
                <div className="p-3 rounded bg-background/50 border border-cyan-500/20">
                  <h5 className="font-medium text-cyan-400 mb-2">Choose Vertical SaaS When:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Industry has specific requirements</li>
                    <li>• Compliance is a barrier to entry</li>
                    <li>• Customers value domain expertise</li>
                    <li>• Enterprise sales motion fits your team</li>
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
              <span className="text-muted-foreground"><strong>Start with 3-5 use cases:</strong> Don't boil the ocean—prioritize by business value × feasibility. Quick wins build momentum.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>90-day sprints:</strong> Break annual roadmaps into quarterly sprints—technology moves too fast for year-long plans.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Kill zombie projects:</strong> Review portfolio quarterly—sunset initiatives without clear path to value.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Test pricing early:</strong> Before building AI products, validate customers will pay—many AI features become table stakes quickly.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Data moat first:</strong> Build unique data assets before building AI—models commoditize, data doesn't.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Design for 10x scale:</strong> Build infrastructure that can handle 10x current load—AI usage often spikes unpredictably.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Cache aggressively:</strong> 80% of AI queries are repeats—semantic caching cuts costs by 60-80%.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>MLOps maturity:</strong> Level 0 (manual) to Level 2 (automated)—most orgs stuck at Level 0-1.</span>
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
                <p className="text-xs text-muted-foreground"><strong>Gartner:</strong> 60% of orgs use 3+ AI vendors. Plan for orchestration.</p>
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
                <span><strong>Balance:</strong> 70% core, 20% adjacent, 10% transformational</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span><strong>Stage-gates:</strong> Concept, PoC, pilot, scale checkpoints</span>
              </div>
              <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20 mt-2">
                <p className="text-xs text-muted-foreground"><strong>Benchmark:</strong> Top performers invest 5-10% of IT budget in AI.</p>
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
              <span className="text-muted-foreground"><strong>Avoid single-vendor lock-in:</strong> Use abstraction layers (LangChain, LiteLLM)—AI providers change pricing and capabilities constantly.</span>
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
              <span className="text-muted-foreground"><strong>Exit clauses:</strong> Negotiate 90-day termination for convenience—AI market shifts rapidly.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>SLA penalties:</strong> Include uptime (99.9%), latency (p99 &lt;500ms), and availability guarantees with teeth.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Portfolio balance:</strong> Allocate 70% to proven tech, 20% to emerging, 10% to experimental—matches BCG 10-20-70 rule.</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
              <span className="text-muted-foreground"><strong>Fail fast budget:</strong> Reserve 10-15% for experiments that can fail quickly—learning has value.</span>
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
                  Change management is critical for AI adoption. McKinsey: 70% of transformations fail due to people issues.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Vision & Urgency:</span>
                    <span className="text-sm text-muted-foreground ml-2">Burning platform + inspiring future</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Coalition:</span>
                    <span className="text-sm text-muted-foreground ml-2">15-20% early adopters drive rest</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Enablement:</span>
                    <span className="text-sm text-muted-foreground ml-2">40+ hours training per employee</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">ADKAR Model:</span>
                    <span className="text-sm text-muted-foreground ml-2">Awareness, Desire, Knowledge, Ability, Reinforcement</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground"><strong>Prosci:</strong> Projects with excellent change management are 6x more likely to meet objectives.</p>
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
                    <span className="text-sm text-muted-foreground ml-2">Revenue +X%, cost -Y%, NPS +Z</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Model:</span>
                    <span className="text-sm text-muted-foreground ml-2">Accuracy, F1, latency p99, drift %</span>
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
                  <p className="text-xs text-muted-foreground"><strong>Deloitte:</strong> Only 22% of orgs measure AI ROI effectively. Be in that 22%.</p>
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
                <span className="text-muted-foreground"><strong>Executive sponsors are mandatory:</strong> Each AI initiative needs a C-level champion—70% of transformations fail without visible leadership.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Early wins matter:</strong> Celebrate and publicize quick wins within first 90 days—momentum creates more momentum.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Change champions:</strong> Identify 1 champion per 25 employees—peer influence outperforms top-down mandates.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Resistance mapping:</strong> Identify resisters early—often have valid concerns that improve the solution.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Tie KPIs to compensation:</strong> If AI adoption isn't in performance reviews, it won't be prioritized.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Executive dashboard weekly:</strong> One-page view: value delivered, risks, blockers, next milestones—no more than 5 minutes to read.</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Leading vs lagging:</strong> Track leading indicators (training completion) to predict lagging (adoption rates).</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground"><strong>Value attribution:</strong> Establish baselines before AI deployment—can't prove value without "before" metrics.</span>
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
