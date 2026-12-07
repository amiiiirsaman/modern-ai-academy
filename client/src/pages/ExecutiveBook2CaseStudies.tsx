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
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "Illustrative: A Biased Resume Screening Tool",
    updated: true,
    situation: "A fictional large employer's HR team deployed an AI resume screening tool. An internal audit found women were advanced to interview at a far lower rate than their share of applicants. A whistleblower leaked the findings to the press. Employment uses are Annex III high-risk under the EU AI Act and draw scrutiny under US state AI and anti-discrimination law.",
    task: "As the CEO, lead the response, remediate affected candidates, and put in place the controls that should have caught it.",
    action: "1) Suspended the tool the day the audit landed. 2) Issued a factual public statement. 3) Commissioned an independent review of every system in the model inventory. 4) Re-reviewed every candidate the tool screened out since launch and offered interviews where warranted. 5) Made pre-release disparate impact testing on a golden set mandatory, with selection-rate monitoring by group in production.",
    result: "Illustrative outcome: hundreds of candidates re-reviewed at significant cost, legal claims settled, a regulator inquiry that required documented remediation, and a hiring slowdown while screening was manual. Root cause: the vendor tool was bought outside the inventory, never risk-tiered, and never tested on the employer's own applicant data.",
    lessons: ["Bought AI is still your AI: inventory and test vendor tools", "Re-reviewing affected people is part of the response, not optional", "Test for disparate impact before release, then monitor in production", "Expect cost and scrutiny, not applause"]
  },
  {
    title: "Illustrative: A Health Plan's Utilization Management Tool That Reviewers Ignored",
    updated: true,
    situation: "A fictional health plan deployed an AI tool that summarizes prior authorization requests and matches them to coverage criteria. Six months in, most nurse reviewers bypassed it: summaries missed key clinical facts, citations were hard to check, and reviewers feared being blamed for AI-influenced denials. CMS's WISeR model (2026 to 2031) and congressional pushback on AI denials (H.R. 6361) had raised the stakes.",
    task: "As the VP of Clinical Operations, make the tool trusted and used, without letting it drive adverse determinations.",
    action: "1) Made the rule explicit: the tool may recommend approval where criteria are clearly met; every potential denial is decided by a clinician, and the tool never generates denial language. 2) Built a golden set with senior nurses and medical directors, and published accuracy by service category. 3) Linked every summary statement to the page in the clinical record it came from. 4) Tested recommendation rates by member demographics to meet ACA Section 1557 obligations for decision support tools. 5) Named reviewer champions with protected time and a fast channel to report bad outputs.",
    result: "Illustrative outcome: reviewer use rose steadily once citations were reliable, turnaround for clean approvals improved, and appeal overturn rates did not rise. Two service categories were taken out of scope because the golden set showed the tool was not good enough there.",
    lessons: ["Clinicians own adverse determinations; say so in writing", "Checkable citations earn more trust than accuracy claims", "Fairness testing is a legal duty for decision support tools under Section 1557", "Narrowing scope is a valid fix"]
  },
  {
    title: "Illustrative: An Insurer's Pricing Model Under the EU AI Act",
    updated: true,
    situation: "A fictional insurer with life and health business in the EU uses AI for risk assessment and pricing of individual policies. That is Annex III point 5(c), a high-risk category under the EU AI Act. After the Digital Omnibus (Reg. (EU) 2026/1744), Annex III obligations apply from 2027-12-02. Legal estimated a multi-million euro compliance program.",
    task: "As the Chief Product Officer, reach compliance before 2027-12-02 without stalling pricing changes.",
    action: "1) Inventoried every AI system and classified each against Annex III; found one more in scope (underwriting support was; claims triage was not). 2) Stood up a risk management system for the in-scope models. 3) Documented data governance: training data sources, representativeness, bias checks. 4) Produced technical documentation and automatic logging of each pricing decision. 5) Designed human oversight: underwriters can see the main drivers of a price and override it, with overrides logged. 6) Scheduled the conformity assessment, registration in the EU database, and post-market monitoring.",
    result: "Illustrative outcome: documentation and logging took longer than the model work; the conformity assessment finished ahead of 2027-12-02; one legacy model was retired rather than documented. The same artifacts satisfied the insurer's US state regulators asking about AI in underwriting.",
    lessons: ["Know the Annex III category and the date: 5(c), 2027-12-02", "Logging and documentation are the long poles", "One inventory serves EU and US regulators", "Retiring a model can be cheaper than documenting it"]
  }
];

const simulations = [
  {
    title: "Bias Discovery Simulation: Prior Authorization Auto-Approvals",
    updated: true,
    scenario: "Your analytics team finds that your prior authorization tool auto-approves requests for members in some racial and ethnic groups at materially lower rates than for others with similar clinical profiles. Those requests went to manual review and waited longer; some were denied. The tool has run for 8 months across 50,000 requests.",
    decisionPoints: [
      { question: "What's your first action?", options: ["Suspend auto-approval and route all requests to clinicians", "Investigate the root cause first", "Consult legal before any action"] },
      { question: "How do you handle affected members?", options: ["Re-review every affected request, prioritizing denials and pending cases", "Wait for members to appeal", "Review only cases where a complaint was filed"] },
      { question: "Which regulatory frame applies?", options: ["ACA Section 1557 decision support obligations, CMS rules, and state insurance AI rules (Colorado SB 26-189 gives the insurance commissioner rulemaking authority)", "None, because a human made the final call", "Only HIPAA"] }
    ],
    bestPractice: "Suspend auto-approval immediately so no more members are disadvantaged, re-review all affected decisions rather than putting the burden on members to appeal, document the root cause, and brief compliance and regulators proactively. Section 1557 obligations apply to decision support tools even when a clinician signs the final determination."
  },
  {
    title: "Board Ethics Committee Presentation",
    updated: false,
    scenario: "You've been asked to present your company's AI ethics framework to a newly formed Board Ethics Committee. One member is a consumer rights advocate, another is a former regulator, and a third represents institutional investors focused on ESG.",
    decisionPoints: [
      { question: "The consumer advocate asks: 'How do customers know when they're interacting with AI?'", options: ["Clear disclosure at every AI interaction", "Disclosure in terms of service", "No disclosure: AI is just a tool"] },
      { question: "The former regulator asks: 'How do you ensure ongoing compliance as regulations evolve?'", options: ["Dedicated regulatory affairs team monitoring all jurisdictions", "Rely on legal counsel for periodic reviews", "Address regulations as enforcement actions occur"] },
      { question: "The ESG investor asks: 'How do you measure and report on responsible AI metrics?'", options: ["Quarterly responsible AI report with specific KPIs", "Annual sustainability report mention", "No formal reporting mechanism"] }
    ],
    bestPractice: "Demonstrate proactive, transparent approaches across all dimensions. Chatbot disclosure is now a legal duty under EU AI Act Article 50 (applies from 2026-08-02), not only good practice. Board committees want forward-looking governance, specific metrics and regular reporting."
  }
];

const templates = [
  {
    name: "AI Bias Audit Checklist",
    updated: false,
    description: "Checklist for auditing AI systems for demographic bias, including data, model, and outcome fairness metrics.",
    items: [
      "Inventory all AI systems making decisions affecting individuals",
      "Document protected characteristics relevant to each system",
      "Calculate demographic parity metrics across all protected groups",
      "Test for disparate impact using 80% rule threshold",
      "Audit training data for historical bias patterns",
      "Review feature engineering for proxy discrimination",
      "Implement ongoing monitoring for model drift",
      "Document bias testing results and remediation actions",
      "Schedule quarterly bias audits with independent reviewers"
    ]
  },
  {
    name: "AI Incident Response Playbook",
    updated: true,
    description: "Step-by-step playbook for responding to AI incidents, including GenAI and agent incidents: escalation paths, rollback, evidence and communication.",
    items: [
      "Define AI incident severity levels (P1-P4) with response SLAs",
      "Establish 24/7 on-call rotation for AI system monitoring",
      "Create escalation matrix: who to call at each severity level",
      "Roll back to the last pinned model version and prompt version (target: under 15 minutes)",
      "Re-run the golden set to confirm the rollback restored quality before reopening",
      "Revoke or narrow agent tool credentials and permissions until the root cause is known",
      "Preserve traces (OpenTelemetry GenAI spans for model and tool calls) and logs for the post-incident review",
      "Check knowledge bases and inbound documents for injected instructions, and remove them",
      "Create affected customer identification queries from the traces",
      "Draft holding statement templates for media inquiries",
      "Establish regulatory notification triggers and timelines",
      "Plan post-incident review process with root cause template",
      "Schedule quarterly incident response drills"
    ]
  },
  {
    name: "Stakeholder Communication Templates",
    updated: false,
    description: "Ready-to-use templates for communicating AI incidents and initiatives to employees, customers, regulators, and media.",
    items: [
      "Create employee notification template (internal first policy)",
      "Draft customer apology letter with remediation offer",
      "Prepare regulatory disclosure document with timeline",
      "Develop media statement with key talking points",
      "Create FAQ document for customer service team",
      "Prepare board briefing template with impact assessment",
      "Draft social media response guidelines",
      "Develop ongoing communication cadence plan"
    ]
  },
  {
    name: "Responsible AI Metrics Dashboard",
    updated: false,
    description: "Framework for measuring and reporting on responsible AI KPIs including fairness, transparency, and accountability metrics.",
    items: [
      "Define 5-7 core responsible AI KPIs for your organization",
      "Establish baseline measurements for each KPI",
      "Set target thresholds and alert triggers",
      "Create automated data collection pipelines",
      "Design executive summary view for leadership",
      "Implement drill-down capability for analysts",
      "Schedule monthly dashboard review meetings",
      "Document KPI definitions and calculation methods"
    ]
  }
];

const rubric = [
  { competency: "Bias Detection", novice: "Unaware of AI bias types", intermediate: "Can identify obvious biases", advanced: "Proactively audits for bias", expert: "Designs bias prevention systems" },
  { competency: "Stakeholder Communication", novice: "Avoids difficult conversations", intermediate: "Communicates when required", advanced: "Proactive transparency", expert: "Shapes stakeholder expectations" },
  { competency: "Crisis Response", novice: "Panics under pressure", intermediate: "Follows playbooks", advanced: "Leads calm, decisive response", expert: "Turns crises into opportunities" },
  { competency: "Regulatory Awareness", novice: "Unaware of AI regulations", intermediate: "Knows major regulations", advanced: "Anticipates regulatory trends", expert: "Influences regulatory development" },
  { competency: "Ethical Leadership", novice: "Ethics as compliance", intermediate: "Follows ethics guidelines", advanced: "Champions ethical AI", expert: "Sets industry ethics standards" }
];

export default function ExecutiveBook2CaseStudies() {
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
        badge="Book 2"
        title="Case Studies & Exercises"
        description="Master AI governance and ethics through illustrative scenarios on bias incidents, stakeholder management, and regulatory compliance."
        gradientColors="from-emerald-500 to-teal-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book2">
              <Button variant="outline" size="sm" data-testid="button-back-book2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 2
              </Button>
            </Link>
          </div>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Illustrative Scenarios (STAR Method) <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Composite scenarios built from common governance failures, in Situation, Task, Action, Result form. Companies are fictional and outcomes are illustrative; regulatory dates are real.</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-emerald-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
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
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="font-semibold text-emerald-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Executive Simulations
              </CardTitle>
              <CardDescription>Practice ethical decision-making in high-pressure scenarios</CardDescription>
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
              <CardDescription>Track your progress implementing AI governance and ethics with these actionable checklists</CardDescription>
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
                Self-Assessment Rubric: AI Governance Leadership
              </CardTitle>
              <CardDescription>Rate your proficiency across governance competencies</CardDescription>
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
