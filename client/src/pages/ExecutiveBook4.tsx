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
  AlertTriangle, Briefcase, MessageSquare, Handshake, Brain,
  Users, Heart, BarChart3, FileText, TrendingUp, DollarSign,
  Rocket, Globe, Building2, CheckCircle2, Sparkles, ArrowRight,
  Quote, ListOrdered, Scale, PieChart, Target
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ComparisonDiagram, TimelineDiagram, LayeredDiagram } from "@/components/FlowDiagram";

export default function ExecutiveBook4() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 4 of 5"
        title="Financial & Organizational Leadership"
        description="Chapters 46-60: AI incident leadership, AI vendor terms, practice economics, business cases, M&A and operating model for an AI leader serving health plans."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="mb-10">
          <Link href="/executive/book4/cases">
            <Button 
              size="lg" 
              className="h-auto w-full whitespace-normal py-4 text-base leading-snug sm:py-6 sm:text-lg bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white gap-3" 
              data-testid="link-case-studies"
            >
              <Target className="w-6 h-6" />
              Start with Practical Application: Case Studies & Exercises
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          <TimelineDiagram
            title="Financial & Org Leadership Journey"
            events={[
              { year: "Phase 1", title: "Executive Skills (Ch 46-52)", description: "AI incidents, communication, AI vendor negotiation, politics" },
              { year: "Phase 2", title: "Financial (Ch 53-55)", description: "AI practice P&L, business cases, M&A" },
              { year: "Phase 3", title: "Run Cost (Ch 56)", description: "AI run cost and FinOps" },
              { year: "Phase 4", title: "Operations (Ch 58)", description: "Process improvement in claims operations" },
              { year: "Phase 5", title: "Organization (Ch 59-60)", description: "Team building, org design" },
            ]}
          />
          <ComparisonDiagram
            title="Framework Alignment: Book 4"
            headers={["Industry Framework", "Our Coverage"]}
            headerColors={["text-rose-400", "text-pink-400"]}
            items={[
              { label: "Practice Economics", values: ["AI Practice P&L, M&A", "Ch 53, 55"] },
              { label: "Influence", values: ["Negotiation, Stakeholders", "Ch 49, 51"] },
              { label: "Harvard Negotiation", values: ["Getting to Yes", "Ch 49"] },
              { label: "Lean Operations", values: ["Claims Process Improvement", "Ch 58"] },
              { label: "Org Design", values: ["Structure, Teams", "Ch 59, 60"] },
            ]}
          />
        </div>

        <LayeredDiagram
          title="Book 4 Leadership Stack"
          layers={[
            { title: "Organizational Design", subtitle: "Chapters 59-60", color: "from-purple-500/20 to-purple-600/20", items: ["Team Building", "Org Structure", "Global Leadership"] },
            { title: "Operations & Budget", subtitle: "Chapters 57-58", color: "from-blue-500/20 to-blue-600/20", items: ["AI Practice P&L", "Claims Process Improvement"] },
            { title: "Investment & Growth", subtitle: "Chapters 55-56", color: "from-green-500/20 to-green-600/20", items: ["M&A Strategy", "AI run cost and FinOps"] },
            { title: "Financial Acumen", subtitle: "Chapters 53-54", color: "from-amber-500/20 to-amber-600/20", items: ["AI Practice P&L", "Business Cases", "ROI Analysis"] },
            { title: "Executive Competencies", subtitle: "Chapters 46-52", color: "from-rose-500/20 to-rose-600/20", items: ["AI Incidents", "Communication", "Negotiation", "Stakeholders"] },
          ]}
        />

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-rose-500/50 text-rose-400">
            Part V: Chapters 46-52
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Advanced Executive Competencies</h2>
          <p className="text-muted-foreground">
            AI incident leadership, communication, AI vendor negotiation, decisions and stakeholders.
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
            <div className="p-4 rounded-lg border border-rose-500/20 bg-rose-500/5">
              <h4 className="font-semibold text-rose-400 mb-2">GenAI incident playbook <NewBadge /></h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                <li>Contain: switch the step to human review or roll back to the last pinned model and prompt version.</li>
                <li>Revoke or scope down agent credentials and tool permissions if an agent acted outside policy.</li>
                <li>Pull traces (OTel GenAI spans, gateway logs) for the affected cases; size the blast radius.</li>
                <li>Re-run the golden set; add the failing cases to it before restoring automation.</li>
                <li>Notify: client, privacy officer (HIPAA breach assessment if PHI left the boundary), regulators where required.</li>
              </ol>
              <p className="text-xs text-muted-foreground mt-2">Worked cases: Book 1 and Book 2 case playbooks.</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-blue-500/20" id="chapter-47" data-testid="chapter-47">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                <Badge variant="outline" className="border-blue-500/30">Ch 47</Badge>
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">Hiring and Assessing AI Talent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">What an AI leader tests for when building a delivery team for health plan work.</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span><strong>Evaluation thinking:</strong> Ask how they would prove an extraction pipeline works. Strong answers start with a golden set and a baseline, not a model choice.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span><strong>Cost reasoning:</strong> Can they estimate cost per outcome, and do they see that human review usually dominates it?</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span><strong>PHI judgment:</strong> Do they know what a BAA covers, what minimum necessary means, and when not to send data to a model?</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span><strong>Work sample over trivia:</strong> A two-hour exercise on a de-identified document set tells you more than a whiteboard round.</span>
                </div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-muted-foreground"><strong>Mix:</strong> domain experts (claims, coding, clinical review) are as scarce as engineers; hire or borrow them on purpose.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20" id="chapter-48" data-testid="chapter-48">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 48</Badge>
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">Executive Communication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Lead with the ask:</strong> the first page states the decision you need, the cost and the risk; detail goes in the appendix.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Speak in the health plan's numbers:</strong> pend rate, turnaround time, cost per claim, appeal overturn rate, Star Ratings measures. Not model accuracy alone.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>State limits plainly:</strong> what the system does not do, where a human decides, and how errors are caught. Regulators and medical directors ask first.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Exhibits:</strong> the title states the finding; do not rely on color alone (red and green fail for color-blind readers), so label status in text.</span>
                </div>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Master principled negotiation from Harvard's "Getting to Yes" methodology.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>BATNA:</strong> Know your walk-away point before entering any negotiation</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• BATNA = Best Alternative To Negotiated Agreement</p>
                    <p>• Improve your BATNA before negotiating; more options = more power</p>
                    <p>• Never reveal your BATNA unless it strengthens your position</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>Interests:</strong> Focus on interests, not positions; expand the pie</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Ask "why" to uncover underlying interests behind stated positions</p>
                    <p>• Find trades: give on things you value less, get things you value more</p>
                    <p>• "What would need to be true for you to say yes?"</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>Vendors:</strong> Never single-source, always have 2-3 alternatives</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Run competitive RFPs even for renewals; a credible alternative is your best price lever</p>
                    <p>• Negotiate exit clauses, price caps, and SLAs with teeth</p>
                                      </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>AI vendor terms:</strong> The clauses an AI leader signs off <NewBadge className="ml-1" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• No training on inputs or outputs, in the contract, not only the policy page</p>
                    <p>• BAA scope by named service: check each model, tool and log store is HIPAA eligible</p>
                    <p>• Model retirement notice period and access to a pinned version during re-qualification</p>
                    <p>• Price protection on token rates and committed-use discounts</p>
                    <p>• Exit and data return: prompts, logs, fine-tunes and embeddings, with deletion certified</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-green-500/10 border border-green-500/20">
                <p className="text-xs text-muted-foreground"><strong>Key insight:</strong> The side with more options has more power. Always create alternatives.</p>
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
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">Decision-Making Under Uncertainty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span><strong>Reversibility first:</strong> a prompt change or a pilot on one line of business is a two-way door; a platform commitment or a model touching member-facing decisions is a one-way door. Match the rigor to the door.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span><strong>Pre-mortem before go-live:</strong> "It is a year from now and this failed. Why?" Typical answers in payer work: no baseline, review rate never fell, a denial was overturned on appeal, the model was retired.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span><strong>Decide on evidence you can rerun:</strong> a golden-set result beats a vendor demo; anchor on your own measurement before reading anyone else's.</span>
                </div>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                <p className="text-xs text-muted-foreground"><strong>Bezos (2016 shareholder letter):</strong> most decisions should be made with about 70% of the information you wish you had; waiting for 90% is usually too slow.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20" id="chapter-51" data-testid="chapter-51">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-indigo-400" />
                <Badge variant="outline" className="border-indigo-500/30">Ch 51</Badge>
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">Stakeholders and Influence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <span><strong>Map who can stop it:</strong> at a health plan, the compliance officer, privacy officer, CMO or medical director and the CISO can each block an AI use case. Bring them in at design, not at sign-off.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <span><strong>Inside the firm:</strong> practice leads own the client and the margin. Show how AI raises their revenue per FTE before asking them to change delivery.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <span><strong>Credit and blame:</strong> give credit to the delivery team in public; own misses yourself.</span>
                </div>
              </div>
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-xs text-muted-foreground"><strong>Rule:</strong> never surprise your boss, the client sponsor or the client's compliance officer.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pink-500/20" id="chapter-52" data-testid="chapter-52">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-5 h-5 text-pink-400" />
                <Badge variant="outline" className="border-pink-500/30">Ch 52</Badge>
              </div>
              <CardTitle className="text-lg">Executive Resilience <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Protect recovery time (sleep, real time off, no "quick check-ins") and model it for the team; your behavior sets the culture.</p>
              <p className="text-sm text-muted-foreground">Use a coach or peer group as a sounding board for the decisions you cannot discuss inside the firm.</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 mb-8">
          <Badge variant="outline" className="mb-4 border-amber-500/50 text-amber-400">
            Part VI: Chapters 53-60
          </Badge>
          <h2 className="text-2xl font-bold mb-2">Financial Acumen & Business Operations</h2>
          <p className="text-muted-foreground">
            AI practice economics, business cases, run cost, claims process improvement and organization design.
          </p>
        </div>

        <Card className="mb-8 border-amber-500/20" id="chapter-53" data-testid="chapter-53">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20">
                <BarChart3 className="w-5 h-5 text-amber-400" />
              </div>
              <Badge variant="outline" className="border-amber-500/30">Chapters 53 and 57</Badge>
              <NewBadge />
            </div>
            <CardTitle className="text-xl"><span id="chapter-57" />The AI Practice P&L</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              An AI leader in a consulting firm is judged on practice economics, not on financial statement literacy.
              AI changes those economics: it moves delivery cost from labor to tokens, platform and human review,
              and it breaks the link between hours worked and fees earned.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
                <h4 className="font-semibold text-amber-400 mb-2">The four numbers you are measured on</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><strong>Utilization:</strong> billable hours over available hours for delivery staff. If AI cuts hours on hourly work, utilization and revenue fall together.</li>
                  <li><strong>Realization:</strong> fees billed or collected against standard rate value. Fixed-fee and per-unit pricing protect it when AI shortens the work.</li>
                  <li><strong>Contribution margin per engagement:</strong> fees minus delivery labor, model and platform cost, human review and pass-through costs.</li>
                  <li><strong>Revenue per delivery FTE:</strong> the metric AI should move. If it does not rise, the tools are adding cost, not leverage.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-orange-500/20 bg-orange-500/5">
                <h4 className="font-semibold text-orange-400 mb-2">Where the cost goes when AI does the work</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Labor shrinks; token, OCR and hosting cost appears and scales with volume.</li>
                  <li>Human review becomes a line item and usually the largest variable cost (see Ch 54).</li>
                  <li>New fixed costs: evaluation sets, monitoring, and re-qualification each time a pinned model is retired.</li>
                  <li>Run cost needs its own owner and budget once use cases reach production (see Ch 56).</li>
                </ul>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg border border-blue-500/20 bg-blue-500/5">
                <h4 className="font-semibold text-blue-400 mb-2">Pricing model costs into managed services</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><strong>Pass-through:</strong> model and cloud cost billed at cost or with a stated markup. Simple, but the client sees every price change.</li>
                  <li><strong>Banded per-unit price:</strong> a price per claim, document or case within volume bands. The firm carries model cost risk and keeps the efficiency gains.</li>
                  <li>Either way, write a re-price trigger for model retirement, a forced model change or a large volume shift, and state who pays for re-qualification.</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-green-500/20 bg-green-500/5">
                <h4 className="font-semibold text-green-400 mb-2">Why reuse drives margin</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>The first deployment of an accelerator carries the build cost; later deployments are mostly configuration, data mapping and validation.</li>
                  <li>Track reuse explicitly: deployments per accelerator, and delivery hours on the second client against the first.</li>
                  <li>Price on value to the health plan, not on the lower delivery hours of a reused asset.</li>
                </ul>
              </div>
            </div>

            <div className="p-3 rounded bg-card/50 border border-border/50 text-sm text-muted-foreground">
              <strong>Forecast and variance:</strong> reforecast on a rolling basis, separate labor from run cost, and explain each variance as timing, volume, review rate or model price. Variance thresholds and pipeline coverage are the firm's own targets; set them with finance rather than borrowing generic rules of thumb.
            </div>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Problem:</span>
                    <span className="text-sm text-muted-foreground ml-2">Quantify current pain ($M lost, hours wasted)</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Interview stakeholders: "How much time do you spend on X?"</p>
                    <p>• Calculate: hours × fully-loaded cost × annual occurrences</p>
                    <p>• Include opportunity cost: revenue not captured, customers lost</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Benefits:</span>
                    <span className="text-sm text-muted-foreground ml-2">P70 and P50 scenarios, from the measured baseline <NewBadge kind="updated" /></span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• P70 (a case you expect to meet or beat 70% of the time): use for the primary business case</p>
                    <p>• P50 (the median outcome): show as upside, with the assumptions that drive it</p>
                    <p>• Hard benefits (cost savings) + soft benefits (employee satisfaction)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">ROI:</span>
                    <span className="text-sm text-muted-foreground ml-2">NPV at the client's or firm's hurdle rate or WACC, over the contract horizon</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• ROI = (Gain - Cost) / Cost × 100, judged against the client's own investment threshold</p>
                    <p>• Payback period: time to recover investment, set against the client's own hurdle</p>
                    <p>• Include ongoing costs: maintenance, retraining, infrastructure</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Risks:</span>
                    <span className="text-sm text-muted-foreground ml-2">Technical, adoption, regulatory risk factors</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Risk-adjusted benefits = Expected value × (1 - failure probability)</p>
                    <p>• Include mitigation plans for top 3 risks</p>
                    <p>• Show go/no-go decision points to limit downside exposure</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-sm font-medium">AI cost model <NewBadge /></span>
                    <span className="text-sm text-muted-foreground ml-2">What a CFO will test</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• <strong>Cost per outcome</strong> = tokens + OCR and parsing + human review + platform and hosting + support, per completed claim, document or case.</p>
                    <p>• <strong>Token prices (Dec 2026 list, per 1M input / output):</strong> small $0.10 / $0.50; workhorse $2 / $10; frontier $4 to $8 / $20 to $40. Prompt caching cuts repeated input cost sharply.</p>
                    <p>• <strong>Human-review rate is the main lever.</strong> Review time usually costs more than the model; model the rate at go-live and the target rate separately.</p>
                    <p>• <strong>Model deprecation:</strong> vendors retire model versions on their own schedules. Budget a golden-set re-qualification each time a pinned version is retired.</p>
                    <p>• <strong>Baseline before go-live:</strong> cycle time, cost and accuracy of today's process, measured, not estimated. Without it, no benefit can be proven.</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-green-500/10 border border-green-500/20">
                <p className="text-xs text-muted-foreground"><strong>CFO tip:</strong> Show sensitivity to the human-review rate and to volume; those two move the case more than model price.</p>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Strategy:</span>
                    <span className="text-sm text-muted-foreground ml-2">Buy vs build vs partner decision matrix</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Buy: capability gap, time-to-market critical, talent scarce</p>
                    <p>• Build: core competency, long-term differentiation, talent available</p>
                    <p>• Partner: non-core, rapidly evolving tech, test before committing</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Tech DD:</span>
                    <span className="text-sm text-muted-foreground ml-2">Code quality, model performance, tech debt</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Code and architecture review by your own senior engineers, sized to the deal</p>
                    <p>• Model benchmarks on your data; don't trust their metrics</p>
                    <p>• Test against your measured peak volume and non-functional requirements, including PHI controls and BAA coverage</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Talent:</span>
                    <span className="text-sm text-muted-foreground ml-2">Key person risk, retention, culture fit</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Name the few people the value depends on, and structure retention with HR and counsel</p>
                    <p>• Culture fit interviews: will they thrive in your environment?</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Integration:</span>
                    <span className="text-sm text-muted-foreground ml-2">100-day plan, synergy tracking, communication</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Day 1: welcome, org structure, reporting clear</p>
                    <p>• Day 30: systems integration begun, quick wins delivered</p>
                    <p>• Day 100: full integration, synergy tracking in place</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-muted-foreground"><strong>M&A reality:</strong> Christensen and coauthors (Harvard Business Review, 2011) put the share of acquisitions that fail to deliver expected value at 70 to 90%. Integration is where value is won or lost.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card className="border-purple-500/20" id="chapter-56" data-testid="chapter-56">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-purple-400" />
                <Badge variant="outline" className="border-purple-500/30">Ch 56</Badge>
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">AI Run Cost and FinOps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Keep AI run cost visible and controlled once use cases reach production.</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Track cost per outcome,</strong> not total cloud spend, per use case and per client.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Spend limits per team and agent:</strong> Amazon Bedrock Gateway (gated preview) and Microsoft Agent 365 cost management (preview) add per-team or per-agent budgets; agents loop, so cap steps and spend per task.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Cheap levers first:</strong> route easy cases to small models, cache stable prompt prefixes, use batch processing for work that is not time-critical.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <span><strong>Provisioned capacity</strong> only when load is steady and measured; otherwise stay on-demand.</span>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>Watch:</strong> legacy model versions can move to higher extended-access pricing before end of life (Amazon Bedrock lifecycle policy).</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-500/20" id="chapter-58" data-testid="chapter-58">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Rocket className="w-5 h-5 text-orange-400" />
                <Badge variant="outline" className="border-orange-500/30">Ch 58</Badge>
                <NewBadge kind="updated" />
              </div>
              <CardTitle className="text-lg">Process Improvement in Claims Operations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Lean and DMAIC still apply; in a health plan the defects are pends, rework and avoidable appeals. Fix the process before automating it.</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span><strong>Define the defect:</strong> a pended claim, a manual touch, a reprocessed claim, an overturned denial. Count each by root cause.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span><strong>Measure before you build:</strong> pend rate, auto-adjudication rate, touches per claim, turnaround time and first-pass accuracy on today's process. The target comes from that baseline, not a generic benchmark.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span><strong>Remove waste first:</strong> many pends trace to configuration, provider data or edit logic. A rule fix beats an AI model that learns to work around a bad rule.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span><strong>Then automate the residue:</strong> AI goes on the work that stays manual after the fix (attachments, correspondence, complex pends), with human review sized from the golden set.</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span><strong>Control:</strong> keep the defect dashboard running after go-live; a rising pend or overturn rate is the earliest sign of model or rule drift.</span>
                </div>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span><strong>Time zones:</strong> A protected overlap window, async-first culture</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• US/Europe overlap: 8am-12pm ET (2pm-6pm CET)</p>
                    <p>• US/India overlap: 7:30am-9:30am ET is 6pm-8pm IST in US winter, 5pm-7pm IST during US daylight saving (IST is UTC+5:30)</p>
                    <p>• Async-first: decisions documented, not made in meetings</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span><strong>Working norms:</strong> make challenge and decisions explicit <NewBadge className="ml-1" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Invite challenge by name: "What would make this fail?" Do not assume silence means agreement</p>
                    <p>• Record every decision in writing, with owner and date, so every location works from the same record</p>
                    <p>• Rotate who presents to the client, so offshore and onshore staff both build client trust</p>
                  </div>
                </div>
                <div className="space-y-1 p-2 rounded bg-red-500/5 border border-red-500/20">
                  <div className="flex items-center gap-2 text-sm">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span><strong>Offshore PHI access:</strong> the constraint that binds health plan staffing <NewBadge className="ml-1" /></span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Client BAAs and contracts, and some state Medicaid contracts, restrict or forbid PHI access from outside the US</p>
                    <p>• CMS has asked Medicare Advantage and Part D sponsors to report offshore subcontractors that handle beneficiary PHI, with an attestation, since a 2008 HPMS memo (to confirm the current CMS requirement and form)</p>
                    <p>• Rule: before staffing, decide which roles may touch PHI from which countries, and design offshore work on de-identified or synthetic data where the contract requires it</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span><strong>Communication:</strong> Document everything, video for relationship building</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Written specs, decision logs, and meeting notes = single source of truth</p>
                    <p>• Video calls for relationship-building, async for decisions</p>
                    <p>• Loom/video messages for complex explanations</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span><strong>Inclusion:</strong> Rotate meeting times, celebrate diverse holidays</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Rotate who takes early/late meetings; share the burden</p>
                    <p>• Acknowledge Diwali, Lunar New Year, Eid alongside Western holidays</p>
                    <p>• Annual in-person gathering: budget it explicitly per person (travel is the main cost)</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-xs text-muted-foreground"><strong>Remote rule:</strong> If one person is remote, everyone is remote. Hybrid meetings disadvantage remote participants.</p>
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
              <div className="grid gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                    <span><strong>Centralized:</strong> Shared services, economies of scale, consistency</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Single AI team serves all business units</p>
                    <p>• Pro: consistent standards, efficient resource use, clear ownership</p>
                    <p>• Con: slower response, may not understand domain nuances</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                    <span><strong>Federated:</strong> Embedded in BUs, faster execution, domain expertise</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• AI talent embedded in each business unit</p>
                    <p>• Pro: deep domain knowledge, fast execution, BU accountability</p>
                    <p>• Con: duplication, inconsistent standards, talent competition</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                    <span><strong>CoE:</strong> Center of Excellence for standards, training, governance</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Small central team sets standards, federated teams execute</p>
                    <p>• CoE owns: architecture, security, ethics, training, best practices</p>
                    <p>• Balance: central control + distributed execution</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                    <span><strong>Product team:</strong> business and AI team in one room, iterating every sprint</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Replaces the internal-vendor model ("build this, now build it again")</p>
                    <p>• Copy principles, not org charts: the "Spotify model" was a 2012 snapshot; Spotify's own coaches later said it was never fully implemented and the company moved on from it</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20">
                <p className="text-xs text-muted-foreground"><strong>Best practice:</strong> Start centralized for consistency, then federate as capabilities mature.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 border-pink-500/30" id="chapter-60-operating-model" data-testid="chapter-60-operating-model">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-pink-400" />
              <Badge variant="outline" className="border-pink-500/30">Ch 60 Extended</Badge>
              <NewBadge />
            </div>
            <CardTitle className="text-lg">The AI Operating Model: Five Elements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 rounded bg-card/50 border border-border/50 text-sm">
                <strong>1. Portfolio classification.</strong> <span className="text-muted-foreground">Sort every idea before building: margin improvement in delivery (highest resistance, most communication), accelerators (reuse and discoverability), internal operations (fastest adoption, build credibility first), client advisory (codify each engagement), partner rather than build.</span>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50 text-sm">
                <strong>2. One accountable owner per phase.</strong> <span className="text-muted-foreground">A responsibility matrix across discovery, design, build, adoption and run, so there is never a question of who makes the call.</span>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50 text-sm">
                <strong>3. The business owns adoption.</strong> <span className="text-muted-foreground">The AI team facilitates. A dedicated adoption role is accountable across the lifecycle; otherwise adoption is everybody's job and nobody's.</span>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50 text-sm">
                <strong>4. Intake and sign-off gates.</strong> <span className="text-muted-foreground">Named owners for intake and prioritization, who signs output quality, sprint cadence and demos, and how work enters the rate card.</span>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50 text-sm md:col-span-2">
                <strong>5. Reuse.</strong> <span className="text-muted-foreground">An engine built for one client is reconfigured for the next. The second deployment costs a fraction of the first: that is the difference between a products business and a projects business.</span>
              </div>
            </div>
            <Link href="/executive/tech/operations">
              <Button variant="outline" className="gap-2" data-testid="link-tech-operations">
                Full operating model: Executive Tech, Operations
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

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
