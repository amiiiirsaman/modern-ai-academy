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
        description="Chapters 46-60: Master financial acumen, executive decision-making, negotiation, M&A, and organizational design for AI leaders."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="mb-10">
          <Link href="/executive/book4/cases">
            <Button 
              size="lg" 
              className="w-full py-6 text-lg bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white gap-3" 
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Excel in MBB-style interviews for consulting roles and AI leadership positions.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span><strong>Case prep:</strong> 50+ practice cases, use Victor Cheng's LOMS framework</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• LOMS = Locate, Organize, Measure, Summarize—structured problem-solving</p>
                    <p>• Practice market sizing, profitability, M&A, and operations cases</p>
                    <p>• Record yourself to identify verbal tics and improve delivery</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span><strong>Behavioral:</strong> STAR format with 10-12 polished stories</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Cover leadership, teamwork, failure, conflict, and influence themes</p>
                    <p>• Quantify results: "increased efficiency by 35%", "saved $2M annually"</p>
                    <p>• Practice 2-minute versions for rapid-fire rounds</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span><strong>Partner fit:</strong> Show leadership presence and coachability</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Demonstrate curiosity—ask thoughtful questions about the firm</p>
                    <p>• Accept feedback gracefully during case; show you can learn</p>
                    <p>• Be personable—partners hire people they want to travel with</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span><strong>Networking:</strong> 3-5 informational calls before each interview</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Target alumni, LinkedIn connections, and conference contacts</p>
                    <p>• Ask about culture, case style, and what makes candidates stand out</p>
                    <p>• Send thank-you notes within 24 hours</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-muted-foreground"><strong>Success rate:</strong> Top candidates do 100+ practice cases. Quality over quantity after first 30.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Communicate with boards, media, and stakeholders with clarity and impact.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span><strong>Boards:</strong> 10-slide max, lead with recommendations, backup in appendix</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Pre-read sent 48 hours in advance with executive summary</p>
                    <p>• First slide: "Here's what we're asking for and why"</p>
                    <p>• Anticipate 3 tough questions and prepare answers</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span><strong>Storytelling:</strong> Context → Conflict → Resolution → Call to action</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Open with a compelling hook or provocative question</p>
                    <p>• Use concrete examples and data to build credibility</p>
                    <p>• End with a clear, specific ask or next step</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span><strong>Media:</strong> 3 key messages, bridge technique, never say "no comment"</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Bridge phrases: "What's really important here is...", "Let me put that in context..."</p>
                    <p>• Prepare for hostile questions—stay calm, don't get defensive</p>
                    <p>• If you don't know, say "I'll get back to you" and follow through</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span><strong>Visuals:</strong> One idea per slide, 30pt minimum font, minimal text</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Use the "billboard test"—readable in 3 seconds from 10 feet</p>
                    <p>• Charts: title should state the insight, not describe the chart</p>
                    <p>• Consistent colors: green = good, red = bad, blue = neutral</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>McKinsey rule:</strong> If the headline doesn't tell the story, the slide fails.</p>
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
                    <p>• Improve your BATNA before negotiating—more options = more power</p>
                    <p>• Never reveal your BATNA unless it strengthens your position</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>Interests:</strong> Focus on interests, not positions—expand the pie</span>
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
                    <p>• Run competitive RFPs even for renewals—15-30% savings typical</p>
                    <p>• Negotiate exit clauses, price caps, and SLAs with teeth</p>
                    <p>• End of quarter = vendor desperation = better terms</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span><strong>Comp:</strong> Research market rates, negotiate total package not just base</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Use Levels.fyi, Glassdoor, and network intel for benchmarks</p>
                    <p>• Negotiate equity, signing bonus, title, scope, and start date</p>
                    <p>• Get offers in writing before giving notice</p>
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
              </div>
              <CardTitle className="text-lg">Decision-Making Under Uncertainty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Make high-stakes decisions with incomplete information using proven frameworks.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span><strong>Expected value:</strong> Probability × Outcome for each option</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Assign probabilities to success/failure scenarios (30%, 50%, 20%)</p>
                    <p>• Calculate weighted outcomes: (0.3 × $5M) + (0.5 × $1M) + (0.2 × -$2M)</p>
                    <p>• Compare expected values across options, not just best-case</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span><strong>Pre-mortem:</strong> Imagine failure, then work backward to prevent it</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• "It's 12 months from now and this failed—why did it fail?"</p>
                    <p>• Surfaces risks that optimism bias hides</p>
                    <p>• Create mitigations for top 3 failure modes</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span><strong>Bias checks:</strong> Confirmation, anchoring, sunk cost, availability</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Confirmation: seek disconfirming evidence, appoint devil's advocate</p>
                    <p>• Sunk cost: ignore past investments, only consider future value</p>
                    <p>• Anchoring: generate your estimate before seeing others'</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span><strong>Reversibility:</strong> Two-way doors move fast, one-way doors go slow</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Two-way door: can undo easily (pricing test, A/B experiment)</p>
                    <p>• One-way door: hard to reverse (M&A, major platform choice)</p>
                    <p>• Match decision speed to reversibility—don't over-analyze two-way doors</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                <p className="text-xs text-muted-foreground"><strong>Bezos rule:</strong> Most decisions should be made with 70% of info. Waiting for 90% is too slow.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Navigate organizational dynamics ethically while building influence and coalitions.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Stakeholder map:</strong> Power vs. interest grid for every initiative</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• High power + high interest: manage closely, involve in decisions</p>
                    <p>• High power + low interest: keep satisfied, don't overload</p>
                    <p>• Low power + high interest: keep informed, leverage as advocates</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Coalitions:</strong> Build alliances before you need them</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Coffee chats, lunch meetings, hallway conversations—relationship equity</p>
                    <p>• Find common interests: "How can my work help your goals?"</p>
                    <p>• Support others' initiatives first—reciprocity creates allies</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Timing:</strong> Right idea, wrong time = failure. Patience matters</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Read organizational mood—post-layoff ≠ time for new initiatives</p>
                    <p>• Budget cycles, board meetings, reorgs create windows of opportunity</p>
                    <p>• Plant seeds early, let ideas "marinate" before formal proposals</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span><strong>Credit sharing:</strong> Give credit publicly, take blame privately</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• "The team delivered this"—builds loyalty and trust</p>
                    <p>• "I should have caught that"—protects your people</p>
                    <p>• Strong leaders are remembered for who they elevated</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-xs text-muted-foreground"><strong>Golden rule:</strong> Never surprise your boss. Never surprise your boss's boss.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Sustain peak performance through stress management and energy optimization.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400" />
                    <span><strong>Sleep:</strong> 7-8 hours non-negotiable—cognitive decline at 6 hours</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• 6 hours for 2 weeks = legally drunk cognitive performance</p>
                    <p>• Consistent wake time matters more than consistent bedtime</p>
                    <p>• No screens 1 hour before bed; room temp 65-68°F optimal</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400" />
                    <span><strong>Recovery:</strong> Full disconnect for 1 day/week minimum</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• True recovery = no email, no Slack, no "quick check-ins"</p>
                    <p>• Vacation deprivation compounds—take at least 2 weeks/year</p>
                    <p>• Model recovery for your team—your behavior sets culture</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400" />
                    <span><strong>Energy:</strong> Match task difficulty to energy levels throughout day</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Strategic work in peak hours (usually 9-11am for most people)</p>
                    <p>• Meetings in moderate energy periods (afternoon)</p>
                    <p>• Admin/email in low energy periods (end of day)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-pink-400" />
                    <span><strong>Support:</strong> Executive coach, peer group, mentors—not optional</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Executive coach: $500-2,000/month, 2x monthly sessions typical</p>
                    <p>• Peer group: 5-8 executives, monthly dinners, confidential sharing</p>
                    <p>• Therapist: normalize mental health support at senior levels</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20">
                <p className="text-xs text-muted-foreground"><strong>Research:</strong> Burned-out executives make 40% more errors. Sustainability beats sprints.</p>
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
                    <span className="text-sm text-muted-foreground ml-2">Conservative, expected, optimistic scenarios</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Conservative (70% likely): use for primary business case</p>
                    <p>• Expected (50%): show upside potential with caveats</p>
                    <p>• Hard benefits (cost savings) + soft benefits (employee satisfaction)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">ROI:</span>
                    <span className="text-sm text-muted-foreground ml-2">NPV with 10-15% discount rate, 3-5 year horizon</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• ROI = (Gain - Cost) / Cost × 100. Aim for 200%+ for AI projects</p>
                    <p>• Payback period: time to recover investment. Target &lt;18 months</p>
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
              </div>
              <div className="p-2 rounded bg-green-500/10 border border-green-500/20">
                <p className="text-xs text-muted-foreground"><strong>CFO tip:</strong> Show payback period under 18 months for easier approval. Include sensitivity analysis.</p>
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
                    <p>• Code review by your senior engineers (2-4 week deep dive)</p>
                    <p>• Model benchmarks on your data—don't trust their metrics</p>
                    <p>• Architecture scalability: can it handle 10x your volume?</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="p-2 rounded bg-card/50">
                    <span className="text-sm font-medium">Talent:</span>
                    <span className="text-sm text-muted-foreground ml-2">Key person risk, retention packages, culture fit</span>
                  </div>
                  <div className="ml-4 text-xs text-muted-foreground space-y-0.5">
                    <p>• Identify critical 5-10 people—entire value may depend on them</p>
                    <p>• Retention packages: 2-4 year vesting, 25-100% of base as retention</p>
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
                <p className="text-xs text-muted-foreground"><strong>M&A reality:</strong> 70-90% of tech acquisitions fail to deliver expected value. Integration is everything.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Raise capital and manage investor relationships effectively.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Pitch:</strong> Problem → Solution → Market → Traction → Team → Ask</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• 10-15 slides max, each slide one key message</p>
                    <p>• Demo if possible—show, don't tell</p>
                    <p>• Clear ask: "$20M Series B at $100M pre"</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Valuation:</strong> Revenue multiples, comps, DCF for later stages</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• AI companies: 10-30x ARR typical (2024), higher for growth</p>
                    <p>• Find 5+ comparable recent rounds for benchmarks</p>
                    <p>• Pre-money = Post-money - Investment raised</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>IR:</strong> Quarterly updates, proactive communication</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Monthly investor update: metrics, wins, challenges, asks</p>
                    <p>• Bad news early—never surprise investors negatively</p>
                    <p>• Build relationships before you need the next round</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span><strong>Terms:</strong> Understand liquidation preferences, anti-dilution</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• 1x non-participating preferred = standard, fair</p>
                    <p>• 2x+ participating = investor-friendly, watch out</p>
                    <p>• Broad-based weighted average anti-dilution = standard</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground"><strong>VC tip:</strong> Target 100 meetings to get 10 term sheets to close 1-2 deals.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Own your budget and drive profitable growth.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span><strong>Revenue:</strong> Pipeline coverage 3-4x of target, track conversion</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Stage-weighted pipeline: 10% early, 50% late stage</p>
                    <p>• Track win rates by segment, deal size, rep</p>
                    <p>• Identify leading indicators: meetings → proposals → closed</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span><strong>Costs:</strong> Fixed vs variable, unit economics at scale</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Fixed: salaries, office, subscriptions (hard to cut quickly)</p>
                    <p>• Variable: cloud, contractors, marketing (scales with activity)</p>
                    <p>• Know your fully-loaded cost per employee (~1.3-1.5x salary)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span><strong>Forecasting:</strong> Rolling 12-month, reforecast quarterly</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Bottom-up: build from detailed assumptions</p>
                    <p>• Top-down: validate against market benchmarks</p>
                    <p>• Scenario planning: best case, base case, worst case</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span><strong>Variance:</strong> Explain ±5% deviations, action plans for gaps</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Monthly variance reports: actual vs budget vs forecast</p>
                    <p>• Root cause for misses: was it timing, execution, or assumption?</p>
                    <p>• Action plans: what are you doing to close the gap?</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20">
                <p className="text-xs text-muted-foreground"><strong>CFO expectation:</strong> Know your numbers cold. Surprises destroy credibility.</p>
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
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Drive continuous improvement and operational efficiency.</p>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span><strong>Lean:</strong> Eliminate waste—waiting, defects, overprocessing</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• 8 wastes: Defects, Overproduction, Waiting, Non-utilized talent, Transportation, Inventory, Motion, Extra-processing</p>
                    <p>• Value stream mapping: visualize end-to-end process</p>
                    <p>• Pull systems: produce only what's needed, when needed</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span><strong>Six Sigma:</strong> DMAIC for process improvement</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Define: problem statement, scope, goals</p>
                    <p>• Measure: current performance baseline</p>
                    <p>• Analyze → Improve → Control: find root cause, implement, sustain</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span><strong>KPIs:</strong> Lead time, throughput, quality rate, utilization</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Lead time: time from request to delivery (lower = better)</p>
                    <p>• Throughput: units/tasks completed per time period</p>
                    <p>• Quality rate: % first-time-right (target 95%+)</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span><strong>Kaizen:</strong> Small daily improvements compound to big gains</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Everyone's job: frontline workers identify improvement ideas</p>
                    <p>• Rapid implementation: test in days, not months</p>
                    <p>• Celebrate small wins—builds continuous improvement culture</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-orange-500/10 border border-orange-500/20">
                <p className="text-xs text-muted-foreground"><strong>Toyota principle:</strong> 1% improvement daily = 37x improvement per year.</p>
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
                    <span><strong>Time zones:</strong> Overlap hours (4+ hours shared), async-first culture</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• US/Europe overlap: 8am-12pm ET (2pm-6pm CET)</p>
                    <p>• US/Asia overlap: 7pm-11pm PT (11am-3pm IST)</p>
                    <p>• Async-first: decisions documented, not made in meetings</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span><strong>Culture:</strong> Hofstede dimensions—power distance, individualism, uncertainty</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• High power distance (Asia): may not challenge leaders directly</p>
                    <p>• Low context (US/Germany): explicit, direct communication preferred</p>
                    <p>• High context (Japan/India): read between the lines, indirect</p>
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
                    <p>• Rotate who takes early/late meetings—share the burden</p>
                    <p>• Acknowledge Diwali, Lunar New Year, Eid alongside Western holidays</p>
                    <p>• Annual in-person gathering: budget ~$3-5K per person</p>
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
                    <p>• Small central team (5-15) sets standards, federated teams execute</p>
                    <p>• CoE owns: architecture, security, ethics, training, best practices</p>
                    <p>• Balance: central control + distributed execution</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                    <span><strong>Agile:</strong> Squads, tribes, chapters, guilds (Spotify model)</span>
                  </div>
                  <div className="ml-6 text-xs text-muted-foreground space-y-0.5">
                    <p>• Squads: 6-10 people, cross-functional, own a product area</p>
                    <p>• Tribes: collection of squads in related area (max 150 people)</p>
                    <p>• Chapters/Guilds: cross-squad communities for skill development</p>
                  </div>
                </div>
              </div>
              <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20">
                <p className="text-xs text-muted-foreground"><strong>Best practice:</strong> Start centralized for consistency, then federate as capabilities mature.</p>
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
