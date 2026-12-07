import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import { NewBadge } from "@/components/NewBadge";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "Illustrative: A Manufacturer's AI Transformation",
    updated: false,
    situation: "A fictional $5B manufacturer faced declining margins and competitors using AI in quality and maintenance. The executive team had uneven AI literacy, and some members actively resisted change.",
    task: "As the newly appointed Chief AI Officer, develop and execute an AI strategy that gains executive buy-in, closes skill gaps, and delivers measurable value within 18 months.",
    action: "1) Assessed AI maturity across business units and took a baseline for each candidate use case. 2) Created role-based AI education for each executive. 3) Chose 3 pilots with measurable outcomes and a golden set for each. 4) Set up a small AI center of excellence with a model inventory and release gates. 5) Reported progress to the board monthly against the baseline.",
    result: "Illustrative figures: within 12 months, fewer quality defects from AI-assisted inspection and lower maintenance cost from predictive maintenance, each measured against the pre-pilot baseline. One pilot was stopped at its gate because it could not beat the existing process, which built credibility for the other two.",
    lessons: ["Start with education before implementation", "Choose pilots with a baseline and a golden set", "Stopping a weak pilot builds trust", "Address resistance through involvement, not exclusion"]
  },
  {
    title: "Illustrative: A Bank's Biased Lending Model",
    updated: true,
    situation: "A fictional bank deployed an AI-assisted loan approval model that approved minority applicants at materially lower rates than comparable applicants. A journalist exposed it before internal monitoring did, and the regulator opened an investigation.",
    task: "As the Chief Risk Officer, lead the response, remediate harm to applicants, and put in place the controls that should have caught it.",
    action: "1) Suspended the model and reverted to human underwriting. 2) Re-reviewed every decision the model influenced since launch and re-offered credit where the applicant qualified. 3) Commissioned an independent review of all AI systems in the model inventory. 4) Made pre-release fairness testing on a golden set mandatory, with approval-rate monitoring by group in production. 5) Briefed the regulator early and often.",
    result: "Illustrative outcome: remediation and re-review cost far more than the controls would have; the investigation ended in a consent order with an independent monitor and a multi-year compliance program; trust recovered slowly. Root cause: the model was never in an inventory, never tiered as high risk, and never tested for disparate impact before release.",
    lessons: ["Pre-release fairness testing on a golden set is cheaper than remediation", "Every model belongs in an inventory with a risk tier", "Re-reviewing affected decisions is part of the cost", "Expect consent orders, not a clean exit"]
  },
  {
    title: "Illustrative: A Health Plan's AI-Assisted Prior Authorization",
    updated: true,
    situation: "A fictional regional health plan (Medicare Advantage and Medicaid) receives prior authorization requests by fax and portal. Nurse reviewers are backlogged. CMS-0057-F requires 72-hour expedited and 7-day standard decisions from 2026 and a FHIR Prior Authorization API by 2027-01-01. Congress is scrutinizing AI denials (H.R. 6361, the Ban AI Denials in Medicare Act, introduced 2025-12-02).",
    task: "As the AI lead, cut turnaround with AI-assisted intake and triage without creating denial risk or bias.",
    action: "1) Measured a baseline: turnaround, auto-approval rate, appeal overturn rate. 2) Built a golden set of historical cases labeled independently by two nurse reviewers, with disagreements adjudicated. 3) Scoped the AI to extract clinical facts and match coverage criteria with citations; auto-approval only where criteria are clearly met; no auto-denial, every potential adverse determination goes to a clinician. 4) Pinned the model version, gated releases on the golden set, and monitored auto-approval rates by member demographics (ACA Section 1557). 5) Built intake on the FHIR Prior Authorization API path. 6) Briefed compliance and medical directors before launch.",
    result: "Illustrative outcome: turnaround for complete standard requests fell well inside the 7-day requirement, appeal overturn rates did not rise, and reviewers spent their time on complex cases. A model version update was held for two weeks because it failed the golden set on oncology cases.",
    lessons: ["Never auto-deny: a clinician owns every adverse determination", "The golden set is what lets you say yes or no to a model change", "Monitor approval rates by group, not just accuracy", "Build on the CMS-mandated API path, not around it"]
  }
];

const simulations = [
  {
    title: "Board Presentation: Justifying AI Investment",
    updated: false,
    scenario: "You're presenting a $15M AI initiative to a skeptical board. The CFO questions ROI, the COO worries about implementation risk, and one board member is concerned about AI ethics.",
    decisionPoints: [
      { question: "The CFO asks: 'What's the payback period?'", options: ["18 months, from cost per outcome against a measured baseline", "We'll measure success qualitatively", "ROI is uncertain but strategic necessity"] },
      { question: "The COO asks: 'What if it fails?'", options: ["Phased approach with gates limits exposure to $3M", "Our vendor guarantees success", "Failure is not an option"] },
      { question: "A board member asks: 'How do we ensure ethical AI?'", options: ["Model inventory, risk tiering, fairness testing and an oversight board with external members", "Our team is trustworthy", "Ethics slows innovation"] }
    ],
    bestPractice: "Lead with quantified business impact against a baseline, acknowledge risks with mitigation and stage gates, and show governance through concrete artifacts: the model inventory, golden sets and release gates."
  },
  {
    title: "Crisis Simulation: GenAI Assistant Gives Wrong Answers",
    updated: true,
    scenario: "Your member services assistant has been giving incorrect benefit information for 48 hours before anyone noticed. About 5,000 members received wrong answers. The cause: the application called an unpinned model alias, the provider moved it to a new model version, and answer quality on your benefit questions dropped. A reporter is asking for comment.",
    decisionPoints: [
      { question: "Immediate technical response?", options: ["Roll back to the last pinned model and prompt version, then re-run the golden set", "Retrain the model on the bad answers", "Leave it running while the vendor investigates"] },
      { question: "Member response?", options: ["Identify affected members from traces and send corrections", "Wait until the root cause report is final", "Post a general notice on the website only"] },
      { question: "What do you tell the reporter?", options: ["'We found an error, corrected it, and are contacting affected members'", "'No comment at this time'", "'Our AI is 99.9% accurate'"] },
      { question: "Long-term remediation?", options: ["Pin versions, gate every change on the golden set, monitor answer quality daily", "Remove AI from member services", "Blame the vendor and switch providers"] }
    ],
    bestPractice: "Roll back to the pinned version and confirm with the golden set before anything else, preserve the traces, use them to identify and correct affected members, be factual with media, then close the gap: pinned model versions, an eval gate on every change, and production quality monitoring. Prompt injection through a knowledge base document produces the same symptoms and gets the same playbook, plus removal of the poisoned content."
  }
];

const templates = [
  {
    name: "AI Governance Charter Checklist",
    updated: true,
    description: "Framework for establishing AI governance: roles, inventory, regulatory mapping, release controls and oversight.",
    items: [
      "Define AI governance scope and objectives",
      "Identify and document AI governance roles (Executive Sponsor, AI Risk Lead, Data Steward, business owner per system)",
      "Stand up a model inventory: every AI system, owner, purpose, PHI status, model and pinned version, vendor",
      "Classify each system against EU AI Act tiers (Annex III high-risk obligations apply from 2027-12-02) and Colorado SB 26-189 (effective 2027-01-01)",
      "Map controls once to NIST AI RMF 1.0 (with the GenAI Profile, NIST AI 600-1) and ISO/IEC 42001:2023",
      "Require a golden set and an eval gate before any model, prompt or retrieval change ships",
      "Keep a deprecation calendar of vendor model retirement dates and re-qualify before each one",
      "Define agent tool permissions, agent identities and which actions need human approval",
      "Establish an AI oversight board with at least 2 external members",
      "Create AI project approval workflow with 3 stages: proposal, review, approval",
      "Create incident response and escalation procedures, including rollback to pinned versions",
      "Schedule annual governance charter review and update"
    ]
  },
  {
    name: "Executive AI Literacy Assessment",
    updated: false,
    description: "Self-assessment tool for executives to evaluate their AI knowledge across technical, strategic, and ethical dimensions.",
    items: [
      "Rate understanding of ML vs. deep learning vs. generative AI vs. agents (1-5 scale)",
      "Assess ability to evaluate AI vendor claims on your own golden set",
      "Review knowledge of AI regulatory landscape (EU AI Act dates, US state laws, CMS and Section 1557 rules for payers)",
      "Evaluate comfort level presenting AI strategy to board",
      "Assess understanding of AI bias types and mitigation strategies",
      "Rate ability to translate business problems into AI opportunities with a cost per outcome",
      "Review knowledge of AI implementation best practices",
      "Evaluate understanding of responsible AI principles"
    ]
  },
  {
    name: "AI Strategy Communication Toolkit",
    updated: false,
    description: "Templates for communicating AI strategy to different stakeholders: board, employees, customers, and regulators.",
    items: [
      "Prepare board-level AI strategy summary (2-page executive brief)",
      "Create employee FAQ addressing job security and upskilling",
      "Draft customer-facing AI transparency statement",
      "Develop regulator-ready AI documentation package",
      "Create AI benefits messaging for each stakeholder group",
      "Prepare risk acknowledgment and mitigation talking points",
      "Design visual AI roadmap for presentations",
      "Create AI success stories and case study templates"
    ]
  },
  {
    name: "AI Risk Register Checklist",
    updated: false,
    description: "Structured format for identifying, assessing, and mitigating AI-related risks across the organization.",
    items: [
      "Identify all AI systems in production and development",
      "Categorize risks: operational, reputational, regulatory, strategic",
      "Assign risk severity (1-5) and likelihood (1-5) for each system",
      "Document existing controls and their effectiveness",
      "Identify risk owners and accountability",
      "Define risk mitigation actions with deadlines",
      "Establish risk monitoring frequency and triggers",
      "Create risk escalation thresholds and procedures",
      "Schedule quarterly risk register review meetings"
    ]
  }
];

const rubric = [
  { competency: "AI Strategic Vision", novice: "Limited AI awareness", intermediate: "Understands AI potential", advanced: "Develops AI strategies", expert: "Leads industry AI transformation" },
  { competency: "Executive Presence", novice: "Uncertain in AI discussions", intermediate: "Can discuss AI basics", advanced: "Commands AI conversations", expert: "Sought-after AI thought leader" },
  { competency: "Stakeholder Management", novice: "Struggles with AI skeptics", intermediate: "Manages routine concerns", advanced: "Converts skeptics to advocates", expert: "Builds coalitions for AI initiatives" },
  { competency: "Communication Clarity", novice: "Uses jargon inappropriately", intermediate: "Explains AI to peers", advanced: "Inspires diverse audiences", expert: "Shapes industry AI narrative" },
  { competency: "Ethical Leadership", novice: "Unaware of AI ethics", intermediate: "Follows ethics guidelines", advanced: "Champions responsible AI", expert: "Sets industry ethics standards" }
];

export default function ExecutiveBook1CaseStudies() {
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
        badge="Book 1"
        title="Case Studies & Exercises"
        description="Apply Executive Leadership Foundations through illustrative scenarios, interactive simulations, and self-assessment tools."
        gradientColors="from-purple-500 to-indigo-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book1">
              <Button variant="outline" size="sm" data-testid="button-back-book1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 1
              </Button>
            </Link>
          </div>

          <Card className="border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                Illustrative Scenarios (STAR Method) <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Composite scenarios built from common patterns, in Situation, Task, Action, Result form. Companies are fictional and all figures are illustrative.</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-purple-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <CardTitle className="text-lg">{study.title} {study.updated && <NewBadge kind="updated" />}</CardTitle>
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
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
              <CardDescription>Interactive decision-making scenarios to practice executive judgment</CardDescription>
            </CardHeader>
          </Card>

          {simulations.map((sim, idx) => (
            <Card key={idx} className="border-amber-500/20" data-testid={`simulation-${idx}`}>
              <CardHeader>
                <CardTitle className="text-lg">{sim.title} {sim.updated && <NewBadge kind="updated" />}</CardTitle>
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
              <CardDescription>Track your progress implementing AI governance with these actionable checklists</CardDescription>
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
                          {template.updated && <NewBadge kind="updated" />}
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
                Self-Assessment Rubric: Executive Presence
              </CardTitle>
              <CardDescription>Rate your proficiency across key competencies</CardDescription>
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
