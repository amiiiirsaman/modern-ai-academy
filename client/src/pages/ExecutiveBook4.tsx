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
  AlertTriangle, Briefcase, MessageSquare, Handshake, Brain,
  Users, Heart, BarChart3, FileText, TrendingUp, DollarSign,
  Rocket, Globe, Building2, CheckCircle2, Sparkles, ArrowRight,
  Quote, ListOrdered, Scale, PieChart, Target
} from "lucide-react";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook4() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 4 of 5"
        title="Financial & Organizational Leadership"
        description="Chapters 46-60: Master financial acumen, executive decision-making, negotiation, M&A, and organizational design for AI leaders."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Financial & Org Leadership Journey"
            events={[
              { year: "Phase 1", title: "Executive Skills (Ch 46-52)", description: "Crisis, communication, negotiation, resilience" },
              { year: "Phase 2", title: "Financial (Ch 53-55)", description: "Statements, business cases, M&A" },
              { year: "Phase 3", title: "Investment (Ch 56-57)", description: "Fundraising, P&L, budgets" },
              { year: "Phase 4", title: "Operations (Ch 58)", description: "Process optimization, operational excellence" },
              { year: "Phase 5", title: "Organization (Ch 59-60)", description: "Team building, org design" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 4"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-rose-400", "text-pink-400"]}
            items={[
              { label: "CFO Competencies", values: ["Financial Statements, M&A", "Ch 53, 55"] },
              { label: "McKinsey Influence", values: ["Negotiation, Politics", "Ch 49, 51"] },
              { label: "Harvard Negotiation", values: ["Getting to Yes", "Ch 49"] },
              { label: "Lean Operations", values: ["Process Excellence", "Ch 58"] },
              { label: "Org Design", values: ["Structure, Teams", "Ch 59, 60"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 4 Leadership Stack"
          layers={[
            { title: "Organizational Design", subtitle: "Chapters 59-60", color: "from-purple-500/20 to-purple-600/20", items: ["Team Building", "Org Structure", "Global Leadership"] },
            { title: "Operations & Budget", subtitle: "Chapters 57-58", color: "from-blue-500/20 to-blue-600/20", items: ["P&L Management", "Process Optimization", "Operational Excellence"] },
            { title: "Investment & Growth", subtitle: "Chapters 55-56", color: "from-green-500/20 to-green-600/20", items: ["M&A Strategy", "Fundraising", "Investor Relations"] },
            { title: "Financial Acumen", subtitle: "Chapters 53-54", color: "from-amber-500/20 to-amber-600/20", items: ["Financial Statements", "Business Cases", "ROI Analysis"] },
            { title: "Executive Competencies", subtitle: "Chapters 46-52", color: "from-rose-500/20 to-rose-600/20", items: ["Crisis", "Communication", "Negotiation", "Resilience"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-rose-500/50 text-rose-400">
            Part V: Chapters 46-52
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Advanced Executive Competencies</h2>
          <p className="text-muted-foreground">
            Master crisis leadership, executive communication, negotiation, and personal resilience.
          </p>
        </div>

        <Card className="mb-8 border-rose-500/20" id="chapter-46" data-testid="chapter-46">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-rose-500/20 to-red-500/20">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              </div>
              <Badge variant="outline" className="border-rose-500/30">Chapter 46</Badge>
            </div>
            <CardTitle className="text-xl">Advanced Crisis Management & AI Incident Leadership</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Crisis leadership requires rapid assessment, decisive action, and effective stakeholder communication 
              while managing AI-specific incidents like model failures, bias discovery, and security breaches.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-red-500/20 bg-red-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-red-400 mb-2">Crisis Leadership Skills</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Rapid situation assessment</li>
                    <li>Decision-making under pressure</li>
                    <li>Team mobilization and direction</li>
                    <li>Stakeholder communication</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-orange-500/20 bg-orange-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-semibold text-orange-400 mb-2">AI-Specific Incidents</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Model performance failures</li>
                    <li>Bias discovery and remediation</li>
                    <li>Security breaches</li>
                    <li>Regulatory violations</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-blue-500/20" id="chapter-47" data-testid="chapter-47">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 47</Badge>
              </div>
              <CardTitle className="text-lg">Consulting Interview Mastery</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>MBB case interviews</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Behavioral excellence</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Partner interviews</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Network building</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-48" data-testid="chapter-48">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 48</Badge>
              </div>
              <CardTitle className="text-lg">Executive Communication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Board presentations</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Storytelling for impact</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Media training</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Visual design mastery</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20" id="chapter-49" data-testid="chapter-49">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Handshake className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 49</Badge>
              </div>
              <CardTitle className="text-lg">Negotiation Excellence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Principled negotiation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>BATNA development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Vendor negotiations</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Compensation negotiation</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-amber-500/20" id="chapter-50" data-testid="chapter-50">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Brain className="w-5 h-5 text-amber-400" />
                <Badge variant="outline" className="border-amber-500/30">Ch 50</Badge>
              </div>
              <CardTitle className="text-lg">Decision-Making Under Uncertainty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Decision frameworks</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Probabilistic thinking</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Cognitive bias management</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20" id="chapter-51" data-testid="chapter-51">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-indigo-400" />
                <Badge variant="outline" className="border-indigo-500/30">Ch 51</Badge>
              </div>
              <CardTitle className="text-lg">Political Savvy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Org politics navigation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Coalition building</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Ethical influence</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" id="chapter-52" data-testid="chapter-52">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-5 h-5 text-pink-400" />
                <Badge variant="outline" className="border-pink-500/30">Ch 52</Badge>
              </div>
              <CardTitle className="text-lg">Executive Resilience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Stress management</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Work-life integration</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Energy management</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-amber-500/50 text-amber-400">
            Part VI: Chapters 53-60
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Financial Acumen & Business Operations</h2>
          <p className="text-muted-foreground">
            Master financial statements, business case development, M&A, and organizational leadership.
          </p>
        </div>

        <Card className="mb-8 border-amber-500/20" id="chapter-53" data-testid="chapter-53">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20">
                <BarChart3 className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapter 53</Badge>
            </div>
            <CardTitle className="text-xl">Financial Statements & Business Metrics for AI Leaders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              AI executives must be fluent in financial statements to make informed decisions, 
              communicate with CFOs and boards, and demonstrate business impact.
            </p>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="section-53-1" className="border-border/50">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-53-1">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">53.1</Badge>
                    <span>Understanding Financial Statements</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <Tabs defaultValue="income" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-background/50">
                      <TabsTrigger value="income" data-testid="tab-income">Income (P&L)</TabsTrigger>
                      <TabsTrigger value="balance" data-testid="tab-balance">Balance Sheet</TabsTrigger>
                      <TabsTrigger value="cash" data-testid="tab-cash">Cash Flow</TabsTrigger>
                    </TabsList>
                    <TabsContent value="income" className="mt-4">
                      <div className="grid gap-2">
                        {[
                          { term: "Revenue", desc: "Top line - total sales" },
                          { term: "COGS", desc: "Cost of goods sold" },
                          { term: "Gross Profit", desc: "Revenue minus COGS" },
                          { term: "Operating Expenses", desc: "Sales, marketing, R&D, G&A" },
                          { term: "Net Income", desc: "Bottom line profit" },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-3 p-2 rounded bg-card/30">
                            <span className="font-medium text-amber-400 min-w-[140px]">{item.term}</span>
                            <span className="text-sm text-muted-foreground">{item.desc}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="balance" className="mt-4">
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                          <h5 className="font-semibold text-green-400 mb-2">Assets</h5>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>Current (cash, receivables)</li>
                            <li>Fixed (equipment, tech)</li>
                            <li>Intangible (IP, models)</li>
                          </ul>
                        </div>
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                          <h5 className="font-semibold text-red-400 mb-2">Liabilities</h5>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>Current (payables)</li>
                            <li>Long-term (debt)</li>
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
                    </TabsContent>
                    <TabsContent value="cash" className="mt-4">
                      <div className="grid gap-3">
                        <div className="p-3 rounded bg-card/50">
                          <span className="font-medium">Operating:</span>
                          <span className="text-sm text-muted-foreground ml-2">Cash from core business</span>
                        </div>
                        <div className="p-3 rounded bg-card/50">
                          <span className="font-medium">Investing:</span>
                          <span className="text-sm text-muted-foreground ml-2">CapEx, acquisitions</span>
                        </div>
                        <div className="p-3 rounded bg-card/50">
                          <span className="font-medium">Financing:</span>
                          <span className="text-sm text-muted-foreground ml-2">Debt, equity transactions</span>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-green-500/20" id="chapter-54" data-testid="chapter-54">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-green-400" />
                <Badge variant="outline" className="border-green-500/30">Ch 54</Badge>
              </div>
              <CardTitle className="text-lg">AI Business Case Development</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Build compelling business cases with quantified benefits, costs, and risk-adjusted ROI.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Problem Definition:</span>
                  <span className="text-sm text-muted-foreground ml-2">Clear opportunity sizing</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Benefit Quantification:</span>
                  <span className="text-sm text-muted-foreground ml-2">Revenue, cost, efficiency</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">ROI Calculation:</span>
                  <span className="text-sm text-muted-foreground ml-2">NPV, IRR, payback</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" id="chapter-55" data-testid="chapter-55">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 55</Badge>
              </div>
              <CardTitle className="text-lg">M&A Strategy & Due Diligence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Lead AI acquisitions with strategic rationale, thorough due diligence, and integration planning.
              </p>
              <div className="grid gap-2">
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Target Identification:</span>
                  <span className="text-sm text-muted-foreground ml-2">Strategic fit assessment</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Technical DD:</span>
                  <span className="text-sm text-muted-foreground ml-2">AI capabilities, tech stack</span>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <span className="text-sm font-medium">Integration:</span>
                  <span className="text-sm text-muted-foreground ml-2">Talent, technology, culture</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-purple-500/20" id="chapter-56" data-testid="chapter-56">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 56</Badge>
              </div>
              <CardTitle className="text-lg">Fundraising & IR</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Investor pitch development</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Valuation understanding</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Investor relations</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-teal-500/20" id="chapter-57" data-testid="chapter-57">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <PieChart className="w-5 h-5 text-teal-400" />
                <Badge variant="outline" className="border-teal-500/30">Ch 57</Badge>
              </div>
              <CardTitle className="text-lg">P&L Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Budget ownership</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Cost optimization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Revenue accountability</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-500/20" id="chapter-58" data-testid="chapter-58">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Rocket className="w-5 h-5 text-orange-400" />
                <Badge variant="outline" className="border-orange-500/30">Ch 58</Badge>
              </div>
              <CardTitle className="text-lg">Operational Excellence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span>Process optimization</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span>Lean methodologies</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span>Continuous improvement</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-indigo-500/20" id="chapter-59" data-testid="chapter-59">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Globe className="w-5 h-5 text-indigo-400" />
                <Badge variant="outline" className="border-indigo-500/30">Ch 59</Badge>
              </div>
              <CardTitle className="text-lg">Global Team Building & Leadership</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Build and lead distributed AI teams across time zones, cultures, and geographies.
              </p>
              <div className="grid gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Cultural intelligence</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Remote collaboration</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Knowledge sharing</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" id="chapter-60" data-testid="chapter-60">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-5 h-5 text-pink-400" />
                <Badge variant="outline" className="border-pink-500/30">Ch 60</Badge>
              </div>
              <CardTitle className="text-lg">Organizational Design for AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Design organizational structures that enable AI innovation and execution.
              </p>
              <div className="grid gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-pink-400" />
                  <span>Centralized vs. federated</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-pink-400" />
                  <span>Center of excellence</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-pink-400" />
                  <span>Agile at scale</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-6 rounded-lg border border-rose-500/20 bg-gradient-to-r from-rose-500/5 to-pink-500/5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-semibold text-lg">Continue Your Journey</h3>
              <p className="text-muted-foreground">
                Next: Book 5 - Future Leadership & Integration (Chapters 61-75)
              </p>
            </div>
            <a href="/executive/book5" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-colors" data-testid="link-book-5">
              Continue to Book 5
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
