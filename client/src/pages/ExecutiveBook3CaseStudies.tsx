import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, Briefcase, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "McKinsey-Style AI Transformation Engagement",
    situation: "A Fortune 500 retail company engaged your consulting firm to develop an AI strategy. The client's CEO was enthusiastic but the CTO was skeptical of external consultants, the CFO demanded hard ROI numbers, and the CHRO worried about workforce impact. Internal politics between divisions made data sharing contentious.",
    task: "As the engagement partner, lead a team of 8 consultants to deliver a comprehensive AI strategy with buy-in from all stakeholders and a clear implementation roadmap within 12 weeks.",
    action: "1) Conducted stakeholder mapping and one-on-one executive interviews in week 1. 2) Used MECE framework to segment AI opportunities by business unit and use case type. 3) Built rapid prototypes of 2 high-impact use cases to demonstrate quick wins. 4) Created tailored executive presentations for each C-suite stakeholder addressing their specific concerns. 5) Developed a 3-horizon implementation roadmap (quick wins, foundation building, transformation). 6) Established a joint steering committee to maintain alignment through implementation.",
    result: "Delivered strategy on time with unanimous C-suite approval. Quick wins generated $8M in Year 1 savings. The CTO became the strategy's biggest champion after seeing prototype results. The engagement expanded to a 3-year implementation partnership worth $25M. Client NPS score of 9.5/10.",
    lessons: ["Stakeholder management is as important as technical analysis", "Prototypes convert skeptics better than PowerPoints", "Tailor your message to each executive's priorities", "Quick wins build credibility for bigger initiatives"]
  },
  {
    title: "Bain-Style AI Due Diligence for Private Equity",
    situation: "A PE firm was considering a $500M acquisition of an AI/ML platform company. The target claimed their AI technology was a significant competitive moat, but the PE firm had no in-house AI expertise to validate these claims. Deal timeline was 6 weeks.",
    task: "As the lead partner on the technology due diligence, assess the target's AI capabilities, identify technical risks, and provide a go/no-go recommendation with valuation implications.",
    action: "1) Assembled a tiger team of AI experts and business analysts. 2) Conducted technical deep-dive with the target's engineering team (code review, architecture analysis). 3) Interviewed 15 customers to validate AI differentiation claims. 4) Benchmarked AI capabilities against 5 competitors. 5) Identified $30M in synergy opportunities through AI integration with portfolio companies. 6) Quantified technical debt and required AI platform investments.",
    result: "Recommended proceeding with the deal but at a 15% lower valuation reflecting identified technical debt. PE firm successfully negotiated price reduction. Post-acquisition, the synergy roadmap exceeded targets, generating $45M in value creation. The engagement model became the firm's standard for AI-focused deals.",
    lessons: ["Technical due diligence requires domain experts, not just financial analysts", "Customer validation is more reliable than vendor claims", "Synergy identification creates value beyond deal valuation", "Rigorous frameworks enable fast, high-quality analysis"]
  },
  {
    title: "BCG-Style AI Operating Model Design",
    situation: "A global pharmaceutical company had invested $100M in AI over 3 years but saw limited results. AI projects were scattered across 40+ business units with no coordination. Data was siloed, talent was scarce, and there was no clear accountability for AI outcomes.",
    task: "Design and implement an AI operating model that centralizes capabilities where appropriate, enables business unit innovation, and establishes clear governance and accountability.",
    action: "1) Diagnosed current state through interviews with 50+ stakeholders and AI project inventory. 2) Benchmarked against best-in-class AI organizations (tech companies, pharma leaders). 3) Designed a 'hub and spoke' operating model with central AI platform team and business unit AI leads. 4) Created an AI investment framework with stage-gate funding. 5) Established an AI Council with C-suite representation for portfolio management. 6) Developed a talent strategy including build, buy, borrow, and bot approaches.",
    result: "Consolidated 40+ fragmented projects into 12 strategic AI programs. Reduced redundant AI infrastructure spend by $15M annually. Time-to-deploy for AI models decreased from 9 months to 6 weeks. AI talent retention improved 40% through clearer career paths. Two AI programs achieved breakthrough drug discovery results.",
    lessons: ["Coordination and governance matter more than technology investment", "Hub-and-spoke balances scale with business relevance", "Clear accountability drives outcomes", "Operating model enables strategy, not vice versa"]
  }
];

const simulations = [
  {
    title: "Client Steering Committee Presentation",
    scenario: "You're presenting AI strategy recommendations to a client steering committee. The CEO wants bold transformation, the CFO demands conservative ROI, and the CTO questions your technical understanding. You have 30 minutes.",
    decisionPoints: [
      { question: "The CEO asks: 'Is this bold enough to truly transform our business?'", options: ["Present 3-horizon roadmap with transformational vision in horizon 3", "Acknowledge this is a phased approach that builds to transformation", "Promise bigger results than your analysis supports"] },
      { question: "The CFO challenges: 'Your ROI assumptions seem optimistic. What's your confidence level?'", options: ["Present sensitivity analysis with conservative, base, and optimistic scenarios", "Defend your assumptions as industry standard", "Defer to the CFO's preferred assumptions"] },
      { question: "The CTO asks: 'Have you actually built AI systems at this scale?'", options: ["Highlight team credentials and reference similar engagements", "Admit limitations and propose expert partnership", "Claim extensive experience regardless of reality"] }
    ],
    bestPractice: "Balance ambition with realism, provide scenario analysis for financial projections, and be honest about experience while demonstrating relevant expertise."
  },
  {
    title: "Competitive AI Assessment Presentation",
    scenario: "Your client suspects a competitor is years ahead in AI. They've asked you to assess the competitive AI landscape and recommend how to respond. The competitor just announced an AI-powered product that the client's CEO called 'terrifying'.",
    decisionPoints: [
      { question: "Your analysis shows the competitor is 18 months ahead. How do you present this?", options: ["Direct, honest assessment with catch-up roadmap", "Downplay the gap to avoid panic", "Exaggerate the gap to justify larger engagement"] },
      { question: "The client asks: 'Should we acquire an AI company to catch up?'", options: ["Evaluate build vs. buy vs. partner options objectively", "Recommend acquisition since it means more work for you", "Dismiss acquisition as too risky without analysis"] },
      { question: "A board member asks: 'Can we ever catch up?'", options: ["Identify specific areas where catch-up is possible and others for differentiation", "Promise you can definitely catch up with enough investment", "Suggest they consider exiting the market"] }
    ],
    bestPractice: "Provide honest, nuanced competitive assessment. Identify both catch-up opportunities and areas for differentiation. Recommend objective evaluation of strategic options."
  }
];

const templates = [
  { 
    name: "MECE AI Opportunity Framework", 
    description: "Mutually exclusive, collectively exhaustive framework for categorizing and prioritizing AI opportunities across the enterprise.",
    items: [
      "List all business functions and processes across the organization",
      "Categorize AI opportunities: automation vs. augmentation vs. innovation",
      "Ensure categories are mutually exclusive (no overlapping use cases)",
      "Verify collectively exhaustive (no gaps in coverage)",
      "Score each opportunity on business impact (1-5 scale)",
      "Score each opportunity on technical feasibility (1-5 scale)",
      "Score each opportunity on data readiness (1-5 scale)",
      "Create 2x2 prioritization matrix (impact vs. feasibility)",
      "Identify quick wins, strategic bets, and long-term investments"
    ]
  },
  { 
    name: "AI Engagement Scoping Template", 
    description: "Template for scoping AI consulting engagements including objectives, deliverables, timeline, team structure, and pricing.",
    items: [
      "Document client's current AI maturity and capabilities",
      "Define 3-5 specific engagement objectives with success metrics",
      "List all deliverables with clear acceptance criteria",
      "Create detailed timeline with milestones and dependencies",
      "Define team structure: roles, seniority mix, hours allocation",
      "Identify client resources and access requirements",
      "Document assumptions and constraints",
      "Define change request process and pricing adjustments",
      "Establish governance: steering committee, status cadence"
    ]
  },
  { 
    name: "Stakeholder Mapping Canvas", 
    description: "Visual tool for mapping stakeholder influence, interest, and concerns to develop tailored engagement strategies.",
    items: [
      "List all stakeholders affected by the AI initiative",
      "Rate each stakeholder's influence level (High/Medium/Low)",
      "Rate each stakeholder's interest level (High/Medium/Low)",
      "Identify each stakeholder's primary concerns or objections",
      "Document each stakeholder's potential benefits from AI",
      "Categorize: Champions, Supporters, Neutrals, Skeptics, Blockers",
      "Develop tailored engagement strategy for each category",
      "Assign relationship owners for key stakeholders",
      "Schedule touchpoints based on influence and interest"
    ]
  },
  { 
    name: "AI Strategy Presentation Template", 
    description: "Executive-ready presentation template for AI strategy recommendations with Pyramid Principle structure.",
    items: [
      "Draft executive summary slide with key recommendation",
      "Structure using Pyramid Principle: conclusion first, then support",
      "Create situation-complication-resolution storyline",
      "Develop 3-5 supporting arguments for main recommendation",
      "Include quantified business case with ROI projections",
      "Add risk section with mitigation strategies",
      "Create implementation roadmap with clear phases",
      "Prepare appendix with detailed analysis backup",
      "Design visuals: one message per slide, minimal text"
    ]
  }
];

const rubric = [
  { competency: "Strategic Analysis", novice: "Follows templates rigidly", intermediate: "Adapts frameworks to context", advanced: "Creates custom frameworks", expert: "Develops new methodologies" },
  { competency: "Client Management", novice: "Reactive to client requests", intermediate: "Manages expectations", advanced: "Shapes client thinking", expert: "Becomes trusted advisor" },
  { competency: "Stakeholder Navigation", novice: "Focuses on primary sponsor", intermediate: "Maps key stakeholders", advanced: "Manages complex politics", expert: "Aligns opposing factions" },
  { competency: "Executive Communication", novice: "Verbose, unfocused", intermediate: "Clear and structured", advanced: "Compelling and persuasive", expert: "Shapes industry narrative" },
  { competency: "Delivery Excellence", novice: "Meets basic requirements", intermediate: "Exceeds expectations", advanced: "Delivers exceptional value", expert: "Redefines what's possible" }
];

export default function ExecutiveBook3CaseStudies() {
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
        badge="Book 3"
        title="Case Studies & Exercises"
        description="Develop consulting excellence through MBB-style case studies on AI strategy, due diligence, and operating model design."
        gradientColors="from-blue-500 to-cyan-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book3">
              <Button variant="outline" size="sm" data-testid="button-back-book3">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 3
              </Button>
            </Link>
          </div>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                Real-World Case Studies (STAR Method)
              </CardTitle>
              <CardDescription>Learn from elite consulting engagements using Situation, Task, Action, Result framework</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-blue-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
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
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <h4 className="font-semibold text-cyan-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
                <Target className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Practice high-stakes consulting presentations and client management</CardDescription>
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
              <CardDescription>Track your progress with consulting-grade AI strategy checklists</CardDescription>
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
                Self-Assessment Rubric: Consulting Excellence
              </CardTitle>
              <CardDescription>Rate your proficiency across consulting competencies</CardDescription>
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
