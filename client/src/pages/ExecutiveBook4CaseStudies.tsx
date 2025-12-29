import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, TrendingUp, DollarSign, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "TechCorp's $50M AI Investment Business Case",
    situation: "TechCorp's CEO wanted to invest $50M in AI infrastructure over 3 years. The board was skeptical, having seen previous technology investments fail to deliver promised returns. The CFO demanded a rigorous business case with clear ROI metrics, while the audit committee wanted to understand the risks.",
    task: "As the Chief Strategy Officer, develop and present a compelling AI investment business case that secures board approval while establishing realistic expectations and accountability mechanisms.",
    action: "1) Conducted bottom-up analysis of 15 AI use cases with detailed ROI projections. 2) Developed NPV model with conservative, base, and optimistic scenarios. 3) Created an AI investment committee with stage-gate funding (only release next phase upon milestone achievement). 4) Benchmarked against industry AI investments and returns. 5) Established quarterly board reporting with leading indicators, not just lagging results. 6) Built risk matrix with mitigation strategies for each major risk.",
    result: "Board approved $50M investment with 3-year payback requirement. Year 1 achieved $18M in documented savings (ahead of $12M target). Audit committee praised the governance framework. The business case model was adopted as the standard for all major technology investments. CFO became an AI advocate, presenting the case at investor day.",
    lessons: ["Stage-gate funding reduces risk and builds confidence", "Leading indicators show progress before financial results materialize", "Scenarios demonstrate you've considered downside risks", "Benchmarking validates your projections against reality"]
  },
  {
    title: "InsureCo's Board-Level AI Risk Discussion",
    situation: "InsureCo deployed AI for claims processing, achieving significant efficiency gains. However, a board member raised concerns after reading about AI failures at other companies. The board requested a comprehensive AI risk assessment and wanted to understand their exposure.",
    task: "As the Chief Risk Officer, present a balanced view of AI risks and mitigations that satisfies board concerns without undermining support for AI initiatives.",
    action: "1) Developed an AI-specific risk taxonomy covering operational, reputational, regulatory, and strategic risks. 2) Quantified potential impact of each risk category (e.g., model failure could cost $20M in claims errors). 3) Mapped current controls to each risk and identified gaps. 4) Created an AI risk appetite statement for board approval. 5) Established an AI audit program with annual third-party assessments. 6) Implemented real-time AI monitoring dashboards for operational risks.",
    result: "Board approved a formal AI risk appetite statement—first in the insurance industry. Risk controls satisfied regulators during annual examination. The monitoring system caught a model drift issue before it caused customer impact. InsureCo's AI risk framework was published in industry journal. Board confidence in AI increased despite (or because of) transparent risk discussion.",
    lessons: ["Transparency about risks builds more trust than hiding them", "Quantifying risks helps boards understand materiality", "Risk appetite statements clarify acceptable trade-offs", "Proactive monitoring prevents reactive crises"]
  },
  {
    title: "RetailGlobal's AI-Driven Strategic Pivot",
    situation: "RetailGlobal, a traditional brick-and-mortar retailer, faced an existential threat from e-commerce. The board debated whether to invest heavily in AI and digital transformation or to double down on physical retail advantages. Opinions were split, with some directors advocating for sale of the company.",
    task: "As the CEO, present a strategic vision that uses AI as the foundation for competitive transformation, gaining board alignment on a bold but achievable path forward.",
    action: "1) Commissioned external analysis of AI-enabled retail leaders and their competitive advantages. 2) Identified 5 'AI-native' capabilities that physical retailers could uniquely leverage. 3) Developed a 5-year transformation roadmap with clear milestones. 4) Created a 'burning platform' presentation showing trajectory without transformation. 5) Proposed management incentive structure tied to transformation milestones. 6) Secured commitment from 2 'digital native' board members to join transformation committee.",
    result: "Board unanimously approved $200M transformation investment. Stock price increased 15% on announcement as investors recognized the strategic clarity. Year 2 saw digital revenue exceed physical for the first time. Three directors who initially favored sale became transformation champions. CEO named 'Retail Leader of the Year' by industry publication.",
    lessons: ["Show the 'do nothing' scenario to create urgency", "External validation adds credibility to internal recommendations", "Align incentives with transformation goals", "Engage skeptics rather than marginalizing them"]
  }
];

const simulations = [
  {
    title: "Board Presentation: AI ROI Deep-Dive",
    scenario: "You're presenting AI program results to the board. You achieved operational targets but are behind on financial returns due to longer-than-expected implementation timelines. One director has been vocal about their skepticism.",
    decisionPoints: [
      { question: "How do you open the presentation?", options: ["Lead with operational wins and building momentum", "Acknowledge financial shortfall upfront", "Blame external factors for delays"] },
      { question: "The skeptical director asks: 'When will we actually see the money?'", options: ["Provide revised, realistic timeline with milestones", "Commit to aggressive timeline you're not confident in", "Defer to the CFO to answer"] },
      { question: "The audit chair asks: 'Should we pause additional investment?'", options: ["Recommend continuing with enhanced oversight", "Agree to pause until results improve", "Argue any pause would waste prior investment"] }
    ],
    bestPractice: "Lead with honest acknowledgment of shortfalls, provide realistic revised projections, and recommend continuation with specific governance enhancements that address concerns."
  },
  {
    title: "Investor Day AI Strategy Presentation",
    scenario: "You're presenting your company's AI strategy to investors and analysts. Your stock trades at a discount to AI-forward competitors. Analysts are skeptical of your 'late entrant' positioning.",
    decisionPoints: [
      { question: "An analyst asks: 'Aren't you years behind competitors on AI?'", options: ["Acknowledge gap but highlight unique catch-up advantages", "Dispute the premise of being behind", "Promise to catch up within 12 months"] },
      { question: "An investor asks: 'What's the financial impact of your AI investments?'", options: ["Provide specific metrics and timeline for value creation", "Say it's too early to quantify", "Give aspirational numbers without clear basis"] },
      { question: "A portfolio manager asks: 'Why should I believe you'll execute?'", options: ["Point to specific capabilities, talent, and governance", "Cite your track record on other initiatives", "Promise success without substantiation"] }
    ],
    bestPractice: "Be honest about competitive position while articulating a credible catch-up strategy. Provide specific, defensible metrics. Demonstrate execution capability through concrete evidence, not just promises."
  }
];

const templates = [
  { 
    name: "AI Business Case ROI Calculator", 
    description: "Comprehensive model for calculating AI project ROI including NPV, IRR, payback period, and sensitivity analysis.",
    items: [
      "Document all cost categories: infrastructure, talent, licensing, training",
      "Quantify benefits: cost savings, revenue increase, productivity gains",
      "Establish realistic timeline for benefit realization (typically 12-24 months)",
      "Calculate Net Present Value (NPV) using company's discount rate",
      "Compute Internal Rate of Return (IRR) for comparison",
      "Determine payback period in months",
      "Run sensitivity analysis: +/-20% on key assumptions",
      "Document all assumptions with supporting evidence",
      "Create executive summary with go/no-go recommendation"
    ]
  },
  { 
    name: "Board AI Presentation Template", 
    description: "Executive-ready presentation template for AI updates including strategy, progress, risks, and investment requests.",
    items: [
      "Create 1-page executive summary with traffic light status",
      "Present strategic context: why AI matters for the business",
      "Show progress against milestones with metrics",
      "Highlight 2-3 success stories with quantified impact",
      "Address top risks with mitigation status",
      "Present investment request with business case summary",
      "Include competitive benchmarking data",
      "Prepare 3 backup slides for anticipated questions",
      "Limit presentation to 10 slides maximum"
    ]
  },
  { 
    name: "AI Risk Appetite Statement", 
    description: "Template for defining organizational AI risk appetite across operational, reputational, regulatory, and strategic dimensions.",
    items: [
      "Define risk appetite framework: Conservative, Moderate, Aggressive",
      "Document operational risk tolerance (system failures, data errors)",
      "Establish reputational risk boundaries (bias, privacy)",
      "Clarify regulatory risk position (compliance first vs. innovation)",
      "Define strategic risk appetite (market disruption, competitive response)",
      "Create risk appetite matrix by AI use case type",
      "Identify absolute risk limits (never acceptable)",
      "Establish escalation triggers and approval authorities",
      "Schedule annual risk appetite review with board"
    ]
  },
  { 
    name: "AI Investment Stage-Gate Framework", 
    description: "Framework for phased AI investment with milestone-based funding release and governance checkpoints.",
    items: [
      "Define 4-5 investment stages: Discovery, POC, Pilot, Scale, Optimize",
      "Establish clear entry criteria for each stage",
      "Define deliverables required to pass each gate",
      "Set funding allocation by stage (typically 10-20-30-40 split)",
      "Identify gate reviewers and approval authority",
      "Create standard gate review presentation template",
      "Establish kill criteria: when to stop investment",
      "Document lessons learned capture process",
      "Schedule quarterly portfolio review across all AI investments"
    ]
  }
];

const rubric = [
  { competency: "Financial Acumen", novice: "Understands basic ROI", intermediate: "Builds business cases", advanced: "Sophisticated financial modeling", expert: "Shapes investment strategy" },
  { competency: "Board Communication", novice: "Presents when asked", intermediate: "Proactive updates", advanced: "Shapes board agenda", expert: "Trusted strategic advisor" },
  { competency: "Investor Relations", novice: "Avoids investor questions", intermediate: "Handles basic queries", advanced: "Compelling AI narrative", expert: "Influences stock valuation" },
  { competency: "Risk Articulation", novice: "Minimizes risk discussion", intermediate: "Lists known risks", advanced: "Quantifies and mitigates", expert: "Strategic risk leadership" },
  { competency: "Strategic Vision", novice: "Tactical focus", intermediate: "Understands AI potential", advanced: "Articulates transformation", expert: "Industry visionary" }
];

export default function ExecutiveBook4CaseStudies() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [expandedTemplates, setExpandedTemplates] = useState<Record<number, boolean>>({});

  const toggleCheck = (templateIdx: number, itemIdx: number) => {
    const key = `${templateIdx}-${itemIdx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExpanded = (idx: number) => {
    setExpandedTemplates(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const getCompletedCount = (templateIdx: number) => {
    return templates[templateIdx].items.filter((_, itemIdx) => 
      checkedItems[`${templateIdx}-${itemIdx}`]
    ).length;
  };

  return (
    <PageLayout>
      <ContentPage
        badge="Book 4"
        title="Case Studies & Exercises"
        description="Master board and investor communication through case studies on AI business cases, risk discussions, and strategic pivots."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book4">
              <Button variant="outline" size="sm" data-testid="button-back-book4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 4
              </Button>
            </Link>
          </div>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-amber-400" />
                Real-World Case Studies (STAR Method)
              </CardTitle>
              <CardDescription>Learn from board-level AI discussions using Situation, Task, Action, Result framework</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-amber-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <CardTitle className="text-lg">{study.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2"><Target className="w-4 h-4" /> Situation</h4>
                    <p className="text-sm text-muted-foreground">{study.situation}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-2"><Users className="w-4 h-4" /> Task</h4>
                    <p className="text-sm text-muted-foreground">{study.task}</p>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Action</h4>
                  <p className="text-sm text-muted-foreground">{study.action}</p>
                </div>
                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <h4 className="font-semibold text-orange-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
                  <p className="text-sm text-muted-foreground">{study.result}</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-400" /> Key Lessons</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {study.lessons.map((lesson, lessonIdx) => (
                      <li key={lessonIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Practice board and investor presentations with tough Q&A</CardDescription>
            </CardHeader>
          </Card>

          {simulations.map((sim, idx) => (
            <Card key={idx} className="border-amber-500/20" data-testid={`simulation-${idx}`}>
              <CardHeader>
                <CardTitle className="text-lg">{sim.title}</CardTitle>
                <CardDescription>{sim.scenario}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {sim.decisionPoints.map((point, pointIdx) => (
                  <div key={pointIdx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground mb-3">{point.question}</h4>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {point.options.map((option, optIdx) => (
                        <div key={optIdx} className="p-2 rounded bg-muted/50 text-sm text-muted-foreground border border-border">
                          {String.fromCharCode(65 + optIdx)}. {option}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-semibold text-green-400 mb-2">Best Practice Response</h4>
                  <p className="text-sm text-muted-foreground">{sim.bestPractice}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="border-blue-500/20" data-testid="card-templates">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Interactive Checklists & Frameworks
              </CardTitle>
              <CardDescription>Track your progress with board-ready AI investment checklists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template, idx) => (
                  <div key={idx} className="rounded-lg border border-border overflow-hidden" data-testid={`checklist-${idx}`}>
                    <button
                      onClick={() => toggleExpanded(idx)}
                      className="w-full p-4 flex items-center justify-between gap-4 bg-background/50 hover-elevate text-left"
                      data-testid={`button-expand-checklist-${idx}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-medium text-foreground">{template.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {getCompletedCount(idx)}/{template.items.length} complete
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </div>
                      {expandedTemplates[idx] ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                      )}
                    </button>
                    {expandedTemplates[idx] && (
                      <div className="p-4 border-t border-border space-y-3 bg-muted/20">
                        {template.items.map((item, itemIdx) => (
                          <div 
                            key={itemIdx} 
                            className="flex items-start gap-3 p-2 rounded hover-elevate"
                            data-testid={`checklist-item-${idx}-${itemIdx}`}
                          >
                            <Checkbox
                              id={`check-${idx}-${itemIdx}`}
                              checked={checkedItems[`${idx}-${itemIdx}`] || false}
                              onCheckedChange={() => toggleCheck(idx, itemIdx)}
                              className="mt-0.5"
                              data-testid={`checkbox-${idx}-${itemIdx}`}
                            />
                            <label 
                              htmlFor={`check-${idx}-${itemIdx}`}
                              className={`text-sm cursor-pointer flex-1 ${
                                checkedItems[`${idx}-${itemIdx}`] 
                                  ? 'text-muted-foreground line-through' 
                                  : 'text-foreground'
                              }`}
                            >
                              {item}
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20" data-testid="card-rubric">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-green-400" />
                Self-Assessment Rubric: Board & Investor Communication
              </CardTitle>
              <CardDescription>Rate your proficiency across board-level competencies</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Competency</TableHead>
                    <TableHead>Novice</TableHead>
                    <TableHead>Intermediate</TableHead>
                    <TableHead>Advanced</TableHead>
                    <TableHead>Expert</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rubric.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.competency}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.novice}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.intermediate}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.advanced}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.expert}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
