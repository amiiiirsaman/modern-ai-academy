import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, TrendingUp, DollarSign, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "A Health Plan Board Decides on Agentic AI in Prior Authorization",
    situation: "Management at a Medicare Advantage and Medicaid plan asks the board to fund agents that assemble prior authorization requests and clinical evidence. The plan must also meet the CMS-0057-F FHIR Prior Authorization API deadline of 2027-01-01. Directors have read about AI denial lawsuits, H.R. 6361 (the 'Ban AI Denials in Medicare Act', introduced 2025-12-02) and CMS WISeR, the AI-assisted prior auth model running in Original Medicare since 2026-01-01.",
    task: "As the executive sponsor, bring the board a business case it can approve in stages, with the decision rights and risks stated plainly.",
    action: "1) Separated the regulatory API build (required, fixed date) from the agent investment (optional, staged). 2) Stated the boundary: agents assemble and cite evidence; a qualified clinician makes every adverse determination. 3) Built the business case on cost per completed intake against a measured baseline, including inference cost, human review cost, evaluation and re-validation on every model upgrade, and provider price and retirement risk. 4) Proposed stage-gate funding released only on evaluation-gate results. 5) Named the board artifacts: model inventory, risk tiering mapped to NIST AI RMF and ISO/IEC 42001, and an agent incident reporting path. 6) Set quarterly reporting on override rates, turnaround time and agent incidents.",
    result: "Illustrative outcome: the board funded the API work in full and the agent work for one stage only, with the next release tied to evaluation results and a clean incident record.",
    lessons: ["Keep the regulatory deliverable separate from the AI bet", "State who decides adverse determinations before anyone asks", "GenAI business cases need inference, review and re-validation cost lines", "Fund agents in stages tied to evaluation evidence"]
  },
  {
    title: "A Health Plan Board's AI Risk Discussion",
    situation: "A health plan uses AI in claims operations. A director asks what the plan's exposure is after reading about AI failures elsewhere. State regulators have also asked about the plan's AI governance program.",
    task: "As the Chief Risk Officer, give the board a balanced view of AI risks and controls that satisfies regulators without stalling useful work.",
    action: "1) Built an AI risk taxonomy: operational, reputational, regulatory and strategic. 2) Grounded the program in insurer AI governance expectations: the NAIC Model Bulletin on the Use of AI Systems by Insurers (adopted by the NAIC in December 2023 and since adopted by many states; state count to confirm) expects a written AI program, governance, risk controls and third-party oversight. 3) Mapped the regulatory picture as of Dec 2026: no federal statute preempts state AI laws; EO 14365 created a DOJ AI Litigation Task Force; Colorado's replacement AI law takes effect 2027-01-01; EU AI Act Annex III high-risk obligations moved to 2027-12-02. 4) Presented the board artifacts: model inventory, controls mapped to NIST AI RMF and ISO/IEC 42001, and an AI risk appetite statement. 5) Set an AI audit program and production monitoring for drift, override rates and agent incidents.",
    result: "Illustrative outcome: the board approved a risk appetite statement and asked for a quarterly inventory report. Monitoring flagged a drift issue before it reached members.",
    lessons: ["Transparency about risk builds more trust than hiding it", "Anchor insurer AI governance in the NAIC bulletin and state law, not only federal guidance", "The model inventory is the board's first artifact", "Monitoring must include human override rates, not only accuracy"]
  },
  {
    title: "A Consulting Firm's Investment Case for Reusable AI Assets",
    situation: "A payer-focused consulting firm debates whether to keep building AI solutions engagement by engagement or invest in reusable assets (for example, payment integrity and policy analysis tools on a shared platform such as Amplif.AI). Partners worry about distraction from billable work and about model providers changing under them.",
    task: "As the AI leader, present an investment case leadership can approve in stages.",
    action: "1) Listed candidate assets by reuse across clients and by how much each depends on the client's own data. 2) Costed each asset over its life: build, inference per transaction, human review, evaluation and re-validation on each model upgrade, and provider retirement and price risk. 3) Matched each asset to a pricing model: subscription, per transaction or contingency. 4) Set portability rules: a thin abstraction per step and version pinning so a model change does not mean a rewrite. 5) Required a BAA review per client deployment and a golden set per asset. 6) Proposed stage gates: first client live, second client reuse, then wider investment.",
    result: "Illustrative outcome: leadership funded two assets to the first gate and kept a third as engagement-specific work.",
    lessons: ["Reuse is the test: an asset must serve a second client", "Price in re-validation for the life of the contract", "Portability is a design choice made at the start", "Stage gates protect billable capacity"]
  }
];

const simulations = [
  {
    title: "Board Presentation: AI ROI Deep-Dive",
    scenario: "You're presenting AI program results to the board. You achieved operational targets but are behind on financial returns due to longer-than-expected implementation timelines. One director has been vocal about their skepticism.",
    decisionPoints: [
      { question: "How do you open the presentation?", options: ["Lead with operational wins and building momentum", "Acknowledge financial shortfall upfront", "Blame external factors for delays"] },
      { question: "The skeptical director asks: 'When will we actually see the money?'", options: ["Provide revised, realistic timeline with milestones", "Commit to aggressive timeline you're not confident in", "Defer to the CFO to answer"] },
      { question: "The audit chair asks: 'Should we pause additional investment?'", options: ["Recommend continuing with enhanced oversight", "Agree to pause until results improve", "Argue any pause would waste prior investment"] },
      { question: "A director asks: 'How many agents are running that IT does not know about?'", options: ["Report the inventory, the shadow AI and shadow agent discovery process, and open findings", "Say there are none", "Promise to look into it next year"] }
    ],
    bestPractice: "Lead with honest acknowledgment of shortfalls, provide realistic revised projections, and recommend continuation with specific governance enhancements that address concerns."
  },
  {
    title: "Investor Day AI Strategy Presentation",
    scenario: "You're presenting your company's AI strategy to investors and analysts. Your stock trades at a discount to AI-forward competitors. Analysts are skeptical of your 'late entrant' positioning.",
    decisionPoints: [
      { question: "An analyst asks: 'Aren't you years behind competitors on AI?'", options: ["Acknowledge gap but highlight unique catch-up advantages", "Dispute the premise of being behind", "Promise to catch up within 12 months"] },
      { question: "An investor asks: 'What's the financial impact of your AI investments?'", options: ["Provide measured results against baseline and a timeline for the rest", "Say it's too early to quantify", "Give aspirational numbers without clear basis"] },
      { question: "An analyst asks: 'How exposed are you to a single model provider?'", options: ["Explain provider concentration, version pinning, the abstraction layer and the cost of switching", "Say the provider is too big to fail", "Claim you could switch overnight"] },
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
      "Add GenAI cost lines: inference cost per outcome, human review cost, evaluation and re-validation on each model upgrade",
      "Add provider risk: price changes, model retirement dates and Legacy pricing",
      "Quantify benefits: cost savings, revenue increase, productivity gains",
      "Set the benefit timeline from a measured baseline and pilot results, not a rule of thumb",
      "Calculate Net Present Value (NPV) using company's discount rate",
      "Compute Internal Rate of Return (IRR) for comparison",
      "Determine payback period in months",
      "Run sensitivity analysis on the assumptions that move the answer most (illustrative range)",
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
      "Cover 2026 board topics: agent incidents, shadow AI and shadow agents, concentration on one model provider",
      "Show the model inventory and the NIST AI RMF and ISO/IEC 42001 mapping",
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
      "Set funding by stage from each stage's actual cost (any split is illustrative)",
      "Make the evaluation gate on a golden set a required exit criterion for Pilot and Scale",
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
  { competency: "Investor Relations", novice: "Avoids investor questions", intermediate: "Handles basic queries", advanced: "Compelling AI narrative", expert: "Investors cite your AI disclosures as credible" },
  { competency: "Risk Articulation", novice: "Minimizes risk discussion", intermediate: "Lists known risks", advanced: "Quantifies and mitigates", expert: "Strategic risk leadership" },
  { competency: "Strategic Vision", novice: "Tactical focus", intermediate: "Understands AI potential", advanced: "Articulates transformation", expert: "Sets a multi-year AI roadmap the board funds in stages" }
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
        description="Practice board and investor communication on health plan AI scenarios: agentic AI in prior authorization, AI risk governance and reusable AI assets."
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
                Illustrative Scenarios (STAR Method) <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Composite board-level scenarios, not real companies. Outcomes are illustrative and carry no figures.</CardDescription>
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
                Executive Simulations <NewBadge kind="updated" />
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
                Interactive Checklists & Frameworks <NewBadge kind="updated" />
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
