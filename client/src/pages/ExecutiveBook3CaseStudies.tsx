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
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, Briefcase, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "GenAI Strategy for a Health Plan's Claims and Payment Integrity Operations",
    situation: "A regional health plan wants a GenAI strategy for claims operations and payment integrity. The COO wants cycle-time gains, the CFO wants a defensible business case, the CIO worries about PHI leaving the plan's cloud, and the compliance officer has read about AI denial lawsuits and H.R. 6361, the 'Ban AI Denials in Medicare Act' (introduced 2025-12-02).",
    task: "As the engagement lead, deliver a prioritized use-case portfolio, a reference architecture and a 12-week pilot plan that compliance will sign.",
    action: "1) Mapped claims and payment integrity workflows and scored each step on value, data readiness and decision risk. 2) Made a workflow-vs-agent call per use case: fixed steps (claim attachment extraction, policy lookup) stay deterministic workflows; open-ended evidence gathering for a payment integrity finding is a bounded agent with read-only tools. 3) Set the rule that any adverse decision keeps a qualified human decision-maker; AI drafts and cites, a person decides. 4) Confirmed the BAA covers the cloud and model provider, defined the PHI boundary and minimum necessary fields, and kept inference inside the plan's cloud account. 5) Built a golden evaluation set from de-identified historical cases with reviewer labels, and agreed the evaluation gate with compliance. 6) Pinned each step to a model version and priced the pilot on cost per completed review, including human review time.",
    result: "Illustrative outcome: the steering committee approved two use cases for pilot and deferred one (auto-adjudication of denials) on regulatory risk. The business case was stated against a measured baseline, with no savings promised before the pilot ran.",
    lessons: ["Decide workflow vs agent per step, not per program", "The human decision-maker on adverse decisions is a design constraint, not a caveat", "BAA and PHI boundary come before the first prompt", "A golden set agreed with compliance turns 'is it safe?' into a pass or fail test"]
  },
  {
    title: "Agent Pilot for Prior Authorization Intake Ahead of CMS-0057-F",
    situation: "A Medicare Advantage and Medicaid plan must stand up FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs under CMS-0057-F by 2027-01-01. Prior auth intake is still fax-heavy, and leadership wants to know whether an agent can assemble requests and clinical evidence.",
    task: "Scope and run an agent pilot for intake that is ready to sit behind the FHIR Prior Authorization API, without the agent making coverage decisions.",
    action: "1) Split the work: the API build is deterministic integration work; the agent only assembles the request, matches it to the applicable medical policy and gathers the supporting clinical evidence. 2) Set the boundary: the agent never approves or denies; a qualified clinician makes every adverse determination. 3) Ran the agent with its own identity, read-only tools and policy enforced outside the model. 4) Treated faxes and attachments as untrusted input to defend against instructions hidden in documents. 5) Built a golden set of past requests labeled by nurse reviewers, and gated release on completeness and citation accuracy. 6) Tracked cost per completed intake with a step and spend cap per case.",
    result: "Illustrative outcome: the pilot passed its evaluation gate for completeness on common request types and was held back on complex cases until reviewer agreement improved. The API work stayed on the regulatory timeline independent of the agent.",
    lessons: ["Keep the regulatory deliverable (the API) independent of the AI pilot", "Agents assemble and cite; clinicians decide", "Documents are untrusted input to an agent", "Cap spend and steps per case from day one"]
  },
  {
    title: "AI Due Diligence on a GenAI-Enabled Healthcare Services Target",
    situation: "A private equity client is weighing an acquisition of a company that sells a GenAI-based chart review and coding product to health plans. The target says its AI is the moat. The client has no in-house AI expertise and a six-week timeline.",
    task: "Assess whether the AI claims hold, size the technical and regulatory risk, and give a go or no-go recommendation with valuation implications.",
    action: "1) Asked which foundation model and provider each step uses, and under what contract. 2) Measured exposure to model retirement and price changes: how many pinned versions, what re-validation costs, whether a cheaper model passes. 3) Required evaluation evidence on the target's own data, not vendor benchmarks, and reran a sample through the target's evaluation gate. 4) Reviewed rights to client data: BAAs, whether client PHI was used for tuning, and what contracts allow. 5) Tested where the moat sits: rarely the model, usually the proprietary workflow, labeled data and payer integrations. 6) Interviewed customers on reviewer override rates and cost per chart.",
    result: "Illustrative outcome: the recommendation was to proceed with a price adjustment and conditions: a data-rights cleanup, a re-validation budget for the next model upgrade, and an evaluation gate before any new client goes live.",
    lessons: ["The model is rarely the moat; the workflow and labeled data usually are", "Ask for evaluation evidence on the target's own data", "Model retirement and price changes are diligence items with a cost", "Data rights under client BAAs can sink a deal"]
  },
  {
    title: "AI Center of Excellence Operating Model for a Health Plan",
    situation: "A health plan has dozens of AI pilots spread across claims, care management, member services and IT, several shadow uses of public chat tools, and no inventory. The board asked management who is accountable for AI risk.",
    task: "Design an AI operating model that gives the board one accountable owner, keeps business units moving and gives compliance a defensible control set.",
    action: "1) Built a model and use-case inventory, including shadow AI and agents found through discovery. 2) Designed a hub-and-spoke model: a central platform and evaluation team, business owners accountable for value and adoption. 3) Mapped controls to NIST AI RMF and ISO/IEC 42001, and set risk tiers so clinical and adverse-decision use cases get the strictest review. 4) Set platform standards: per-agent identity, policy enforced outside the model, version pinning, golden sets and evaluation gates. 5) Created stage-gate funding tied to evaluation results and cost per outcome. 6) Set a BAA and PHI checklist that every use case passes before kickoff.",
    result: "Illustrative outcome: the board received one inventory and one risk owner; pilots without an evaluation set or business owner were paused until they had one.",
    lessons: ["You cannot govern what is not in the inventory", "Business owners own value; the hub owns the platform and evaluation", "Risk tiers keep low-risk work fast", "Fund stages on evaluation evidence, not demos"]
  }
];

const simulations = [
  {
    title: "Client Steering Committee Presentation",
    scenario: "You're presenting AI strategy recommendations to a client steering committee. The CEO wants bold transformation, the CFO demands conservative ROI, and the CTO questions your technical understanding. You have 30 minutes.",
    decisionPoints: [
      { question: "The CEO asks: 'Is this bold enough to truly transform our business?'", options: ["Present 3-horizon roadmap with transformational vision in horizon 3", "Acknowledge this is a phased approach that builds to transformation", "Promise bigger results than your analysis supports"] },
      { question: "The CFO challenges: 'Your ROI assumptions seem optimistic. What's your confidence level?'", options: ["Present sensitivity analysis with conservative, base, and optimistic scenarios", "Defend your assumptions as industry standard", "Defer to the CFO's preferred assumptions"] },
      { question: "The CIO asks: 'What happens when the model provider retires the version we validated?'", options: ["Explain version pinning, the re-validation run on the golden set and the budget for it", "Say the provider will keep it running", "Promise the new version will be better without testing"] }
    ],
    bestPractice: "Balance ambition with realism, show scenario ranges against a measured baseline, and answer AI risk questions with concrete controls: version pinning, golden sets, evaluation gates and a human decision-maker on adverse decisions."
  },
  {
    title: "Competitive AI Assessment Presentation",
    scenario: "Your client suspects a competitor is years ahead in AI. They've asked you to assess the competitive AI landscape and recommend how to respond. The competitor just announced an AI-powered product that the client's CEO called 'terrifying'.",
    decisionPoints: [
      { question: "Your analysis shows the competitor is 18 months ahead. How do you present this?", options: ["Direct, honest assessment with catch-up roadmap", "Downplay the gap to avoid panic", "Exaggerate the gap to justify larger engagement"] },
      { question: "The client asks: 'Should we buy an agent product or build our own?'", options: ["Compare managed harness, frameworks and vendor agents against the workflow, data rights and evaluation evidence", "Recommend a build since it means more work for you", "Buy the vendor with the best demo"] },
      { question: "A board member asks: 'Can we ever catch up?'", options: ["Identify specific areas where catch-up is possible and others for differentiation", "Promise you can definitely catch up with enough investment", "Suggest they consider exiting the market"] }
    ],
    bestPractice: "Give an honest assessment. In 2026 a competitor's lead is usually in workflow integration and labeled data, not the model, since frontier models are available to everyone. Recommend an objective build, buy or partner evaluation."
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
      "Confirm data access and a signed BAA before kickoff; define the PHI boundary",
      "Agree the golden evaluation set and the acceptance thresholds for the evaluation gate",
      "Choose the pricing model (fixed fee, T&M, contingency, per transaction) and its baseline",
      "Record the model and provider choice and the assumptions behind it (version, cost per outcome)",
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
      "Include a business case stated against a measured baseline, with scenario ranges",
      "Add risk section with mitigation strategies",
      "Create implementation roadmap with clear phases",
      "Prepare appendix with detailed analysis backup",
      "Design visuals: one message per slide, minimal text"
    ]
  }
];

const rubric = [
  { competency: "AI Solution Judgment", novice: "Recommends agents by default", intermediate: "Separates workflow steps from agent steps", advanced: "Sets evaluation gates and cost per outcome", expert: "Designs the human decision point and provider exit plan" },
  { competency: "Client Management", novice: "Reactive to client requests", intermediate: "Manages expectations", advanced: "Shapes client thinking", expert: "Becomes trusted advisor" },
  { competency: "Stakeholder Navigation", novice: "Focuses on primary sponsor", intermediate: "Maps key stakeholders", advanced: "Manages complex politics", expert: "Aligns opposing factions" },
  { competency: "Executive Communication", novice: "Verbose, unfocused", intermediate: "Clear and structured", advanced: "Compelling and persuasive", expert: "Client leaders repeat the recommendation in their own words" },
  { competency: "Delivery Excellence", novice: "Meets basic requirements", intermediate: "Exceeds expectations", advanced: "Delivers exceptional value", expert: "Delivers measured value the client verifies independently" }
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
        description="Practice AI consulting judgment on health plan scenarios: GenAI strategy, a prior authorization agent pilot, AI due diligence and an AI operating model."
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
                Illustrative Scenarios (STAR Method) <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Composite health plan engagements, not real client cases. Outcomes are illustrative and carry no figures.</CardDescription>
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
                Executive Simulations <NewBadge kind="updated" />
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
                Interactive Checklists & Frameworks <NewBadge kind="updated" />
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
