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
  Crown, Users, Brain, Target, Building2, Heart, 
  Bot, BarChart3, AlertTriangle, Globe, Handshake, 
  MessageSquare, Shield, Scale, Lightbulb, CheckCircle2, 
  Sparkles, BookOpen, Quote, ListOrdered, ArrowRight
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook1() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 1 of 5"
        title="Executive Foundation & Leadership Presence"
        description="Chapters 1-15: Building your leadership foundation for AI executive roles. Master executive presence, develop strategic business acumen, and lead with ethical AI principles."
        gradientColors="from-amber-500 to-orange-500"
      >
        {/* Diagrams Section */}
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Executive AI Leadership Journey"
            events={[
              { year: "Phase 1", title: "Foundation (Ch 1-3)", description: "Executive presence, business acumen, strategic thinking" },
              { year: "Phase 2", title: "Specialization (Ch 4-6)", description: "Industry expertise: Finance, Healthcare, Manufacturing" },
              { year: "Phase 3", title: "Integration (Ch 7-9)", description: "Human-AI collaboration, maturity assessment, crisis prep" },
              { year: "Phase 4", title: "Influence (Ch 10-12)", description: "Team leadership, stakeholder management, personal brand" },
              { year: "Phase 5", title: "Governance (Ch 13-15)", description: "AI governance, regulatory compliance, ethical AI" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 1"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-amber-400", "text-orange-400"]}
            items={[
              { label: "OPM Competencies", values: ["Ethics, Leadership, Communication", "Ch 1, 12, 15"] },
              { label: "CAIO Requirements", values: ["Strategic Vision, Change Mgmt", "Ch 2, 3, 7"] },
              { label: "McKinsey 70%", values: ["People & Change Focus", "Ch 10, 11, 12"] },
              { label: "UNESCO Ethics", values: ["Human-Centered AI", "Ch 15, 7"] },
              { label: "BCG Deploy-Reshape", values: ["Industry Applications", "Ch 4, 5, 6"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 1 Competency Stack"
          layers={[
            { title: "Governance & Ethics", subtitle: "Chapters 13-15", color: "from-red-500/20 to-red-600/20", items: ["AI Governance", "Regulatory Compliance", "Ethical AI"] },
            { title: "Leadership & Influence", subtitle: "Chapters 10-12", color: "from-purple-500/20 to-purple-600/20", items: ["Team Building", "Stakeholder Mgmt", "Personal Brand"] },
            { title: "Organizational Readiness", subtitle: "Chapters 7-9", color: "from-blue-500/20 to-blue-600/20", items: ["Human-AI Collab", "Maturity Assessment", "Crisis Prep"] },
            { title: "Industry Expertise", subtitle: "Chapters 4-6", color: "from-green-500/20 to-green-600/20", items: ["Financial Services", "Healthcare", "Manufacturing"] },
            { title: "Executive Foundation", subtitle: "Chapters 1-3", color: "from-amber-500/20 to-amber-600/20", items: ["Presence", "Business Acumen", "Strategic Thinking"] },
          ]}
        />

        {/* Part I Header */}
        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-amber-500/50 text-amber-400">
            Part I: Chapters 1-12
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Executive Foundation & Leadership Presence</h2>
          <p className="text-muted-foreground">
            Master the foundational competencies required for senior AI and data leadership roles.
          </p>
        </div>

        {/* Chapter 1 - Detailed with Accordion and Prose */}
        <Card className="mb-8 border-amber-500/20" id="chapter-1" data-testid="chapter-1">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                <Crown className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapter 1</Badge>
            </div>
            <CardTitle className="text-xl">Executive Presence & Leadership Fundamentals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Introduction Prose */}
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Executive presence is the foundation of leadership effectiveness. It encompasses the ability to project confidence, 
                inspire trust, and command respect in any situation. For AI executives, presence is particularly important given 
                the need to bridge technical complexity with business strategy while navigating organizational resistance to change.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-1-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-1-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">1.1</Badge>
                    <span>The Three Pillars of Executive Presence</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Research consistently identifies three core components of executive presence: gravitas, communication, 
                    and appearance. While the relative importance of each may vary by context and culture, all three 
                    contribute to how others perceive your leadership capability.
                  </p>
                  
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-amber-400 mb-2">Gravitas</h4>
                      <p className="text-sm text-muted-foreground">
                        The substance of your leadership—confidence, decisiveness, and emotional intelligence. 
                        Leaders with gravitas remain calm under pressure and make difficult decisions with clarity.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-amber-400 mb-2">Communication</h4>
                      <p className="text-sm text-muted-foreground">
                        Ability to articulate ideas clearly, listen actively, and adapt your message to different audiences. 
                        For AI executives, this means translating technical concepts for business stakeholders.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold text-amber-400 mb-2">Appearance</h4>
                      <p className="text-sm text-muted-foreground">
                        Professional presentation that reinforces your message. Encompasses dress, grooming, 
                        body language, and overall demeanor in various professional contexts.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-amber-400" />
                      Developing Gravitas: Key Practices
                    </h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      <li>Thorough preparation for high-stakes situations, anticipating questions and challenges</li>
                      <li>Deep expertise in your domain while remaining intellectually humble about what you do not know</li>
                      <li>Emotional regulation—managing reactions to stress, criticism, or unexpected developments</li>
                      <li>Consistency between words and actions, building trust through reliability</li>
                      <li>Thoughtful decision-making that balances speed with quality</li>
                      <li>Confidence without arrogance, acknowledging uncertainty while providing direction</li>
                    </ol>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-1-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-1-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">1.2</Badge>
                    <span>Emotional Intelligence for Executives</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Emotional intelligence (EQ) is the ability to recognize, understand, and manage your own emotions 
                    while also recognizing and influencing the emotions of others. Research shows that EQ becomes 
                    increasingly important at senior levels, often differentiating good executives from great ones.
                  </p>

                  <Tabs defaultValue="self-awareness" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 bg-background/50">
                      <TabsTrigger value="self-awareness" data-testid="tab-self-awareness">Self-Awareness</TabsTrigger>
                      <TabsTrigger value="self-management" data-testid="tab-self-management">Self-Management</TabsTrigger>
                      <TabsTrigger value="social-awareness" data-testid="tab-social-awareness">Social Awareness</TabsTrigger>
                      <TabsTrigger value="relationship" data-testid="tab-relationship">Relationships</TabsTrigger>
                    </TabsList>
                    <TabsContent value="self-awareness" className="mt-4 space-y-3">
                      <p className="text-muted-foreground text-sm">
                        Understanding your emotional triggers, strengths, limitations, and impact on others. 
                        AI executives with strong self-awareness:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Recognize when technical enthusiasm clouds business judgment</li>
                        <li>Acknowledge gaps in their knowledge and seek input</li>
                        <li>Understand how their leadership style affects team dynamics</li>
                        <li>Identify their emotional triggers and patterns</li>
                        <li>Seek feedback actively and respond constructively</li>
                      </ul>
                    </TabsContent>
                    <TabsContent value="self-management" className="mt-4 space-y-3">
                      <p className="text-muted-foreground text-sm">
                        Controlling your emotional reactions and adapting your behavior to different situations:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Managing stress during AI project failures or setbacks</li>
                        <li>Maintaining optimism when facing resistance to AI adoption</li>
                        <li>Controlling frustration when explaining technical concepts repeatedly</li>
                        <li>Demonstrating patience with organizational change processes</li>
                        <li>Channeling competitive drive productively</li>
                      </ul>
                    </TabsContent>
                    <TabsContent value="social-awareness" className="mt-4 space-y-3">
                      <p className="text-muted-foreground text-sm">
                        Understanding others' emotions, perspectives, and needs. For AI executives:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Recognizing stakeholder concerns about AI risks (job displacement, bias, privacy)</li>
                        <li>Understanding resistance to AI-driven changes</li>
                        <li>Sensing team morale and engagement levels</li>
                        <li>Reading room dynamics during presentations and negotiations</li>
                        <li>Understanding cultural differences in global contexts</li>
                      </ul>
                    </TabsContent>
                    <TabsContent value="relationship" className="mt-4 space-y-3">
                      <p className="text-muted-foreground text-sm">
                        Using emotional understanding to build productive relationships and influence outcomes:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-2">
                        <li>Inspiring teams around AI vision and possibilities</li>
                        <li>Resolving conflicts between technical and business stakeholders</li>
                        <li>Building coalitions for AI initiatives across the organization</li>
                        <li>Providing effective feedback and coaching to team members</li>
                        <li>Influencing without formal authority</li>
                      </ul>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-1-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-1-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">1.3</Badge>
                    <span>Managing Up, Down, and Across</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Effective executives manage relationships in all directions—with superiors, direct reports, 
                    and peers. Each requires different skills and approaches.
                  </p>

                  <div className="grid gap-4 md:grid-cols-3">
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                          <ArrowRight className="w-4 h-4 rotate-[-90deg]" />
                          Managing Up
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Understanding their priorities and pressures</li>
                          <li>Communicating proactively with updates</li>
                          <li>Bringing solutions, not just problems</li>
                          <li>Knowing when to escalate</li>
                          <li>Managing expectations about AI timelines</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                          <ArrowRight className="w-4 h-4 rotate-90" />
                          Managing Down
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Setting clear expectations and goals</li>
                          <li>Providing regular feedback and coaching</li>
                          <li>Removing obstacles for your team</li>
                          <li>Developing future leaders</li>
                          <li>Retaining top AI talent</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="border-purple-500/20 bg-purple-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
                          <ArrowRight className="w-4 h-4" />
                          Managing Across
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Understanding peer objectives</li>
                          <li>Finding win-win solutions</li>
                          <li>Building trust through reliability</li>
                          <li>Influencing without authority</li>
                          <li>Cross-functional AI collaboration</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-1-4" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-1-4">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">1.4</Badge>
                    <span>Building Trust and Credibility</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Trust is the foundation of leadership effectiveness. Without trust, even the most brilliant 
                    strategies and compelling visions fail to gain traction.
                  </p>

                  <div className="p-4 rounded-lg border border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-orange-500/5">
                    <div className="flex items-start gap-3">
                      <Quote className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                      <blockquote className="text-muted-foreground italic">
                        "Trust is built slowly through consistent demonstration of competence, character, and care—but 
                        can be destroyed quickly through a single breach. Protecting and nurturing trust should be a 
                        constant priority for AI executives."
                      </blockquote>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 mt-4">
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold mb-2">Consistency</h4>
                      <p className="text-sm text-muted-foreground">
                        Aligning words and actions over time. Following through on commitments, maintaining values 
                        across situations, and demonstrating predictable behavior.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold mb-2">Competence</h4>
                      <p className="text-sm text-muted-foreground">
                        Knowledge, skills, and judgment for your role. Sound decision-making, solving complex problems, 
                        continuous learning, and delivering results consistently.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <h4 className="font-semibold mb-2">Character</h4>
                      <p className="text-sm text-muted-foreground">
                        Integrity, values, and ethical standards. Honesty, concern for others' welfare, courage to do 
                        right, and humility to admit mistakes.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Chapter 2 - Financial Acumen with Tables and Lists */}
        <Card className="mb-8 border-amber-500/20" id="chapter-2" data-testid="chapter-2">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                <Target className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapter 2</Badge>
            </div>
            <CardTitle className="text-xl">Strategic Business Acumen & Quantifiable Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Technical expertise in AI is necessary but insufficient for executive leadership. Successful AI executives 
                must understand business fundamentals, think strategically about value creation, and quantify the impact 
                of AI investments in language that resonates with business stakeholders and boards.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-2-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-2-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">2.1</Badge>
                    <span>Understanding Financial Statements and Business Models</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Every executive must understand how businesses create and capture value. This requires literacy 
                    in financial statements and business model analysis.
                  </p>

                  <Tabs defaultValue="income" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-background/50">
                      <TabsTrigger value="income" data-testid="tab-income">Income Statement</TabsTrigger>
                      <TabsTrigger value="balance" data-testid="tab-balance">Balance Sheet</TabsTrigger>
                      <TabsTrigger value="cashflow" data-testid="tab-cashflow">Cash Flow</TabsTrigger>
                    </TabsList>
                    <TabsContent value="income" className="mt-4">
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          The Income Statement (P&L) shows revenue, expenses, and profitability over a period:
                        </p>
                        <div className="grid gap-2">
                          {[
                            { term: "Revenue (Top Line)", desc: "Total sales or income" },
                            { term: "COGS", desc: "Direct costs of producing goods/services" },
                            { term: "Gross Profit", desc: "Revenue minus COGS" },
                            { term: "Operating Expenses", desc: "Sales, marketing, R&D, G&A costs" },
                            { term: "Operating Income (EBIT)", desc: "Earnings before interest and taxes" },
                            { term: "Net Income (Bottom Line)", desc: "Profit after all expenses" },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-2 rounded bg-card/30">
                              <span className="font-medium text-amber-400 min-w-[160px]">{item.term}</span>
                              <span className="text-sm text-muted-foreground">{item.desc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="balance" className="mt-4">
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          The Balance Sheet shows assets, liabilities, and equity at a point in time:
                        </p>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                            <h5 className="font-semibold text-green-400 mb-2">Assets</h5>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              <li>Current (cash, receivables)</li>
                              <li>Fixed (property, equipment)</li>
                              <li>Intangible (patents, IP)</li>
                            </ul>
                          </div>
                          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                            <h5 className="font-semibold text-red-400 mb-2">Liabilities</h5>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              <li>Current (payables, short-term)</li>
                              <li>Long-term (bonds, debt)</li>
                            </ul>
                          </div>
                          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <h5 className="font-semibold text-blue-400 mb-2">Equity</h5>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              <li>Paid-in capital</li>
                              <li>Retained earnings</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="cashflow" className="mt-4">
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          The Cash Flow Statement tracks actual cash movement in three categories:
                        </p>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                            <h5 className="font-semibold mb-2">Operating Activities</h5>
                            <p className="text-sm text-muted-foreground">Cash from core business operations</p>
                          </div>
                          <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                            <h5 className="font-semibold mb-2">Investing Activities</h5>
                            <p className="text-sm text-muted-foreground">Capital expenditures and acquisitions</p>
                          </div>
                          <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                            <h5 className="font-semibold mb-2">Financing Activities</h5>
                            <p className="text-sm text-muted-foreground">Debt and equity transactions</p>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2-2" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-2-2">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">2.2</Badge>
                    <span>AI Value Creation Pathways</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    AI executives should understand how AI initiatives impact key financial line items across 
                    revenue, costs, and capital efficiency.
                  </p>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Card className="border-green-500/20 bg-green-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-green-400 mb-3">Revenue Growth Through AI</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>AI-enabled products and services</li>
                          <li>Improved customer targeting and conversion</li>
                          <li>Dynamic pricing optimization</li>
                          <li>Enhanced customer experience driving retention</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="border-blue-500/20 bg-blue-500/5">
                      <CardContent className="pt-4">
                        <h4 className="font-semibold text-blue-400 mb-3">Cost Reduction Through AI</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Process automation reducing labor costs</li>
                          <li>Predictive maintenance minimizing downtime</li>
                          <li>Supply chain optimization</li>
                          <li>Fraud detection preventing losses</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="section-2-3" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-2-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">2.3</Badge>
                    <span>Building Business Cases & ROI Analysis</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <p className="text-muted-foreground">
                    Compelling business cases are essential for securing AI investments. Components include problem 
                    definition, quantified benefits, comprehensive cost analysis, risk assessment, and implementation roadmap.
                  </p>

                  <div className="p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
                    <h4 className="font-semibold mb-3">ROI Calculation Formula</h4>
                    <div className="font-mono text-sm bg-background/50 p-3 rounded mb-3">
                      NPV = Σ(Benefits - Costs) / (1+r)^t
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li><strong>r</strong> = discount rate (typically WACC or hurdle rate)</li>
                      <li><strong>t</strong> = time period</li>
                      <li><strong>IRR</strong> = discount rate that makes NPV = 0</li>
                      <li><strong>Payback Period</strong> = time to recover initial investment</li>
                    </ul>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-semibold mb-3">AI Initiative Targets</h4>
                    <div className="grid gap-2">
                      <div className="flex items-center justify-between p-2 rounded bg-card/30">
                        <span className="text-muted-foreground">Payback Period</span>
                        <Badge variant="outline">2-3 years</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-card/30">
                        <span className="text-muted-foreground">IRR Target</span>
                        <Badge variant="outline">10-15%+</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-card/30">
                        <span className="text-muted-foreground">NPV</span>
                        <Badge variant="outline">Positive at standard discount</Badge>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Chapter 3 - Strategic Frameworks */}
        <Card className="mb-8 border-amber-500/20" id="chapter-3" data-testid="chapter-3">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                <Brain className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapter 3</Badge>
            </div>
            <CardTitle className="text-xl">Strategic Thinking & Decision-Making Frameworks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Strategic thinking enables executives to see beyond immediate challenges to long-term opportunities. 
                Master key frameworks for analyzing competitive dynamics, making decisions under uncertainty, 
                and positioning AI investments for maximum strategic impact.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-blue-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-blue-400">Strategic Analysis Frameworks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Porter's Five Forces</h5>
                    <p className="text-sm text-muted-foreground">
                      Supplier power, buyer power, competitive rivalry, substitution threats, new entry barriers
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">SWOT Analysis</h5>
                    <p className="text-sm text-muted-foreground">
                      Strengths, Weaknesses, Opportunities, Threats for strategic position assessment
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Value Chain Analysis</h5>
                    <p className="text-sm text-muted-foreground">
                      Identify where AI creates competitive advantage across activities
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Blue Ocean Strategy</h5>
                    <p className="text-sm text-muted-foreground">
                      Create uncontested market space with AI innovation
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-purple-400">Decision-Making Under Uncertainty</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Expected Value Analysis</h5>
                    <p className="text-sm text-muted-foreground">
                      Probability-weighted outcomes for AI project portfolio management
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Real Options Thinking</h5>
                    <p className="text-sm text-muted-foreground">
                      Value flexibility in AI investments with stage-gate approaches
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Scenario Planning</h5>
                    <p className="text-sm text-muted-foreground">
                      Multiple futures to stress-test strategies and build resilience
                    </p>
                  </div>
                  <div className="p-3 rounded bg-card/50">
                    <h5 className="font-medium mb-1">Decision Trees</h5>
                    <p className="text-sm text-muted-foreground">
                      Structured sequential decisions with uncertain outcomes
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Chapters 4-6: Industry Specialization */}
        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-green-500/50 text-green-400">
            Chapters 4-6: Industry Specialization
          </Badge>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/20" id="chapter-4" data-testid="chapter-4">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="w-5 h-5 text-blue-400" />
                  <Badge variant="outline" className="border-blue-500/30">Ch 4</Badge>
                </div>
                <CardTitle className="text-lg">Financial Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  AI applications in banking, insurance, and wealth management with regulatory mastery.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Fraud Detection & AML</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Credit Risk Modeling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">SR 11-7 Compliance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Fair Lending Requirements</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-500/20" id="chapter-5" data-testid="chapter-5">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Heart className="w-5 h-5 text-red-400" />
                  <Badge variant="outline" className="border-red-500/30">Ch 5</Badge>
                </div>
                <CardTitle className="text-lg">Healthcare & Life Sciences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Clinical AI, drug discovery, and precision medicine with FDA and HIPAA navigation.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Diagnostic AI & Imaging</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Drug Discovery Acceleration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">FDA SaMD Requirements</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">HIPAA Compliance</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/20" id="chapter-6" data-testid="chapter-6">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="w-5 h-5 text-orange-400" />
                  <Badge variant="outline" className="border-orange-500/30">Ch 6</Badge>
                </div>
                <CardTitle className="text-lg">Manufacturing & Retail</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Predictive maintenance, quality control, and personalization at scale.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Predictive Maintenance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Computer Vision QC</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Supply Chain Optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Dynamic Pricing</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Chapters 7-9: Integration & Readiness */}
        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-blue-500/50 text-blue-400">
            Chapters 7-9: Integration & Organizational Readiness
          </Badge>
          
          <Card className="mb-4 border-blue-500/20" id="chapter-7" data-testid="chapter-7">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Bot className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Chapter 7</Badge>
              </div>
              <CardTitle className="text-lg">Human-AI Collaboration Design & Workflow Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-400">Collaboration Patterns</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li><strong>AI as Copilot:</strong> Human-in-the-loop augmentation</li>
                    <li><strong>Automation Levels:</strong> Full human to full automation spectrum</li>
                    <li><strong>Trust Calibration:</strong> Appropriate user trust in AI</li>
                    <li><strong>Handoff Design:</strong> Seamless human-AI transitions</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-400">Workflow Integration</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li><strong>Process Analysis:</strong> Value stream mapping for AI</li>
                    <li><strong>Change Management:</strong> Training and adoption</li>
                    <li><strong>Performance Monitoring:</strong> Human-AI team metrics</li>
                    <li><strong>Feedback Loops:</strong> Human corrections improve AI</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/20" id="chapter-8" data-testid="chapter-8">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  <Badge variant="outline" className="border-purple-500/30">Ch 8</Badge>
                </div>
                <CardTitle className="text-lg">AI Maturity Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Assess organizational readiness across data, technical, and organizational dimensions.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Data Maturity:</span>
                    <span className="text-sm text-muted-foreground ml-2">Quality, accessibility, governance</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Technical Maturity:</span>
                    <span className="text-sm text-muted-foreground ml-2">MLOps, infrastructure, tooling</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Org Maturity:</span>
                    <span className="text-sm text-muted-foreground ml-2">Skills, culture, governance</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-500/20" id="chapter-9" data-testid="chapter-9">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <Badge variant="outline" className="border-red-500/30">Ch 9</Badge>
                </div>
                <CardTitle className="text-lg">Crisis Preparedness</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Rapid response protocols, stakeholder communication, and recovery planning.
                </p>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Incident Response:</span>
                    <span className="text-sm text-muted-foreground ml-2">AI failures, bias, security</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Communication:</span>
                    <span className="text-sm text-muted-foreground ml-2">Board, customers, regulators</span>
                  </div>
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Playbooks:</span>
                    <span className="text-sm text-muted-foreground ml-2">Documented response procedures</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Chapters 10-12: Leadership & Influence */}
        <div className="mb-8">
          <Badge variant="outline" className="mb-4 border-purple-500/50 text-purple-400">
            Chapters 10-12: Leadership & Influence
          </Badge>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-purple-500/20" id="chapter-10" data-testid="chapter-10">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-purple-400" />
                  <Badge variant="outline" className="border-purple-500/30">Ch 10</Badge>
                </div>
                <CardTitle className="text-lg">Team Leadership & Talent</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Building diverse AI teams</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Hiring excellence strategies</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Global distributed leadership</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Retention and development</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-500/20" id="chapter-11" data-testid="chapter-11">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Handshake className="w-5 h-5 text-green-400" />
                  <Badge variant="outline" className="border-green-500/30">Ch 11</Badge>
                </div>
                <CardTitle className="text-lg">Stakeholder Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-green-400" />
                  <span>Stakeholder mapping & analysis</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-green-400" />
                  <span>Coalition building</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-green-400" />
                  <span>Board communication</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-green-400" />
                  <span>External stakeholder relations</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20" id="chapter-12" data-testid="chapter-12">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                  <Badge variant="outline" className="border-amber-500/30">Ch 12</Badge>
                </div>
                <CardTitle className="text-lg">Communication & Brand</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Executive communications</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Thought leadership</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Digital presence building</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Media relations</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Part II Header: Governance */}
        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-red-500/50 text-red-400">
            Part II: Chapters 13-15
          </Badge>
          <h2 className="text-2xl font-bold mb-2">AI Governance Foundations</h2>
          <p className="text-muted-foreground">
            Establish robust governance frameworks, navigate regulatory landscapes, and lead with ethical AI principles.
          </p>
        </div>

        {/* Chapters 13-15: Governance */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-red-500/20" id="chapter-13" data-testid="chapter-13">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-5 h-5 text-red-400" />
                <Badge variant="outline" className="border-red-500/30">Ch 13</Badge>
              </div>
              <CardTitle className="text-lg">AI Governance Frameworks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Establish cross-functional governance bodies, develop comprehensive policies, and implement audit programs.
              </p>
              <div className="space-y-2">
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Governance Committee:</strong> Clear mandates and authority
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Policy Framework:</strong> Development to monitoring
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Model Risk Mgmt:</strong> Lifecycle governance
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-14" data-testid="chapter-14">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Scale className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 14</Badge>
              </div>
              <CardTitle className="text-lg">Regulatory Mastery</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Navigate EU AI Act, US regulations, and global compliance requirements with confidence.
              </p>
              <div className="space-y-2">
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>EU AI Act:</strong> Risk-based framework
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>US Approach:</strong> Sector-specific rules
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Global:</strong> China, Canada, industry
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20" id="chapter-15" data-testid="chapter-15">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Lightbulb className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 15</Badge>
              </div>
              <CardTitle className="text-lg">Ethical AI & Responsible Innovation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Embed fairness, transparency, privacy, and accountability into AI development.
              </p>
              <div className="space-y-2">
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Ethics by Design:</strong> Throughout lifecycle
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Stakeholder Engagement:</strong> Inclusive design
                </div>
                <div className="p-2 rounded bg-card/50 text-sm">
                  <strong>Impact Assessment:</strong> Harm evaluation
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation to Next Book */}
        <div className="mt-12 p-6 rounded-lg border border-amber-500/20 bg-gradient-to-r from-amber-500/5 to-orange-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Next: Book 2 - Strategic Implementation & Risk (Chapters 16-30)
              </p>
            </div>
            <a href="/executive/book2" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors" data-testid="link-book-2">
              Continue to Book 2
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
