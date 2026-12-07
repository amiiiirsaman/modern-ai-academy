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
import { BookOpen, Target, Users, FileText, CheckCircle2, ArrowLeft, Lightbulb, Star, Award, Rocket, Globe, ChevronDown, ChevronUp } from "lucide-react";

const caseStudies = [
  {
    title: "An AI-Native Competitor in Payment Integrity",
    situation: "A well-funded startup offers health plans agent-based claim review: agents gather the claim, contract and policy evidence and draft overpayment findings around the clock, priced per claim. Several of the incumbent firm's payment integrity clients have taken demos, and partners ask whether the firm's reviewer-led model is obsolete.",
    task: "As the AI leader, recommend a response that protects client relationships and positions the firm for the next three years.",
    action: "1) Red-teamed the competitor's product: where findings are well cited, where they fail (complex contracts, clinical judgment), and how clients would audit them. 2) Identified the incumbent's advantages: payer domain depth, client data access under existing BAAs, reviewer credibility in disputes and appeals. 3) Built an AI-enabled review workflow: agents gather evidence and draft findings with citations; experienced reviewers decide and defend. 4) Measured cost per completed finding and reviewer acceptance rate against a measured baseline. 5) Moved suitable clients from hourly work to per-claim or contingency pricing with an agreed baseline. 6) Kept a provider exit plan: version pinning and a step-level abstraction so no single model vendor holds the product.",
    result: "Illustrative outcome: clients stayed for the combination of AI throughput and defensible human findings. The firm's pricing moved toward per-claim and shared-savings models.",
    lessons: ["Understand the competitor's failure modes before responding", "Domain depth, data access and defensibility are advantages an agent does not copy quickly", "Hybrid human-AI review is a product, not a compromise", "AI speed breaks hourly pricing; change the commercial model deliberately"]
  },
  {
    title: "Board Response to an Agent Incident from Hidden Instructions",
    situation: "A health plan's claims correspondence agent read an inbound provider letter that contained hidden text instructing it to mark the claim for expedited payment and to email claim details to an outside address. The agent had write access to a work queue and an email tool. The attempt was caught by a reviewer, but the board wants to know how it happened and whether it can happen again.",
    task: "As the executive accountable for AI, brief the board on the incident, the root cause and the controls, within a week.",
    action: "1) Named the risk: OWASP Top 10 for Agentic Applications (2026), ASI01 Agent Goal Hijack (indirect prompt injection through documents) and ASI02 tool misuse. 2) Root cause: retrieved content was treated as trusted, and the agent held more tool permissions than its task needed. 3) Controls: treat all documents as untrusted input; least-privilege, read-only tools by default; human approval for any payment, external message or other irreversible action; policy enforced outside the model. 4) Gave each agent its own identity and logged every tool call, its inputs and outputs, the policy decision, the model version and the approver. 5) Ran a discovery sweep for shadow agents and added all agents to the model inventory. 6) Added the scenario to the pre-release evaluation suite.",
    result: "Illustrative outcome: the board accepted the remediation plan, asked for agent incidents to be a standing item in the quarterly AI report, and required pre-release red-team tests for any agent with write access.",
    lessons: ["Documents are untrusted input to any agent", "Prompt instructions are not a control; policy outside the model is", "Every agent needs its own identity and an audit trail of tool calls", "Report agent incidents to the board like any other operational risk"]
  },
  {
    title: "A Model Provider Retires the Pinned Model Mid-Engagement",
    situation: "Halfway through a multi-year engagement, the model version a client's appeals letter drafting tool was validated on receives a retirement date from the provider. The client's compliance team approved that specific version. On Amazon Bedrock, models in Legacy status can also move to higher 'public extended access' pricing before end of life.",
    task: "As the engagement's AI lead, move the client to a current model without breaking compliance approval, the budget or the timeline.",
    action: "1) Confirmed the retirement date and any Legacy pricing change in the provider's lifecycle documentation. 2) Shortlisted current models and ran each through the golden evaluation set used for the original approval. 3) Compared quality, cost per outcome and latency; checked that the new model is covered by the client's BAA and HIPAA eligible service list. 4) Brought compliance the side-by-side evaluation results and the change record, not a vendor claim. 5) Rolled out as a canary on one team before full cutover, with rollback to the old version available until retirement. 6) Added a re-validation clause and budget for future provider changes to the contract.",
    result: "Illustrative outcome: the client moved to a current model with compliance sign-off before the retirement date. The contract now prices re-validation per provider change.",
    lessons: ["Provider retirement is a scheduled event; plan for it at contract signature", "Approval binds to a model version; re-validate on the same golden set", "Staying on an old model can cost more, not less", "Write re-validation into the commercial terms"]
  }
];

const simulations = [
  {
    title: "World Economic Forum AI Panel",
    scenario: "You've been invited to speak on a WEF panel about 'AI and the Future of Work.' The panel includes an AI researcher predicting mass unemployment, a labor union leader, and a venture capitalist bullish on AI. You represent corporate leadership.",
    decisionPoints: [
      { question: "The researcher says: 'AI will eliminate most claims processing jobs within a decade.' How do you respond?", options: ["Ask for the evidence while acknowledging real task-level change", "Agree and emphasize need for preparation", "Dismiss as alarmist based on past technology transitions"] },
      { question: "The union leader asks: 'What is corporate commitment to workers displaced by AI?'", options: ["Describe reskilling investments and transition support", "Defer to government responsibility for safety net", "Argue that new jobs will be created"] },
      { question: "The VC says: 'Companies that don't go all-in on AI will be extinct.' Your view?", options: ["Agree on AI importance but emphasize responsible deployment", "Fully agree and commit to aggressive AI adoption", "Argue that human touch will remain valuable"] }
    ],
    bestPractice: "Take a balanced, responsible position that acknowledges disruption while emphasizing corporate responsibility for workforce transition. Avoid both denial and doom."
  },
  {
    title: "Congressional Testimony on AI Regulation",
    scenario: "You have been called to testify on AI in health coverage decisions. As of Dec 2026, no federal statute preempts state AI laws; Executive Order 14365 created a DOJ AI Litigation Task Force; a federal preemption bill has stalled since June 2026; Colorado replaced its AI Act with a new law effective 2027-01-01; California SB 53 is in force. H.R. 6361, the 'Ban AI Denials in Medicare Act', was introduced 2025-12-02. You represent a firm that builds AI for health plans.",
    decisionPoints: [
      { question: "A Senator asks: 'Should AI be allowed to deny Medicare coverage?'", options: ["Support a rule that a qualified human makes every adverse coverage determination, with AI limited to assembling evidence", "Argue AI denials are more consistent than human ones", "Decline to take a position"] },
      { question: "Another asks: 'Should federal law preempt state AI laws?'", options: ["Support a clear federal floor and explain the cost of 50 different state rules, without asking to remove protections", "Support preemption with no federal standard", "Say states should regulate everything"] },
      { question: "A Representative asks: 'Should we copy the EU AI Act?'", options: ["Explain the EU approach as amended by the Digital Omnibus: GPAI and Article 50 transparency obligations live since 2026-08-02, Annex III high-risk obligations moved to 2027-12-02, and what transfers to US health coverage", "Dismiss the EU approach entirely", "Endorse adopting it wholesale"] }
    ],
    bestPractice: "Take a specific, defensible position: a human decision-maker on adverse coverage determinations, transparency to members, and risk-based rules. Know the current federal, state and EU picture precisely; vague answers undermine credibility."
  }
];

const templates = [
  { 
    name: "AI Futures Scenario Planning Framework", 
    description: "Template for developing and analyzing multiple AI future scenarios, including agent capability, model pricing and regulatory futures.",
    items: [
      "Identify 3-4 key uncertainties that will shape your AI plans (for example agent reliability, model pricing, state and federal regulation)",
      "Develop 4 distinct scenarios using 2x2 matrix of uncertainties",
      "Name each scenario with memorable, descriptive title",
      "Write detailed narrative for each scenario (2-3 pages)",
      "Identify early warning indicators for each scenario",
      "Assess impact on your organization under each scenario",
      "Identify 'no-regret' moves that pay off across all scenarios",
      "Develop contingent strategies for scenario-specific responses",
      "Schedule semi-annual scenario review and refresh"
    ]
  },
  { 
    name: "Emerging Technology Investment Framework", 
    description: "Real options-based framework for making measured investments in emerging AI technologies with clear scaling triggers.",
    items: [
      "Create emerging technology radar with maturity assessment",
      "Categorize technologies: Watch, Explore, Pilot, Scale",
      "Define investment levels for each category from your own budget",
      "Establish clear criteria for moving between categories",
      "Identify trigger events that would accelerate investment",
      "Calculate option value of early investment",
      "Create research partnership strategy for 'Explore' technologies",
      "Establish quarterly emerging technology review cadence",
      "Document lessons learned from previous technology bets"
    ]
  },
  { 
    name: "Competitive Disruption Response Playbook", 
    description: "Step-by-step playbook for responding to AI-native competitor disruption including assessment, strategy, and communication.",
    items: [
      "Establish competitive intelligence monitoring for AI-native entrants",
      "Create competitor assessment template (capabilities, funding, growth)",
      "Identify your sustainable competitive advantages vs. AI-native players",
      "Develop response options: compete, partner, acquire, pivot",
      "Create communication plan for employees, customers, investors",
      "Identify talent at risk of being recruited by disruptors",
      "Establish war room process for rapid response coordination",
      "Define success metrics for competitive response",
      "Schedule quarterly competitive landscape reviews"
    ]
  },
  {
    name: "Agent Incident Response Playbook",
    description: "Steps for detecting, containing and reporting an agent incident such as goal hijack through a document or tool misuse.",
    items: [
      "Keep an inventory of every agent, its identity, tools and owner (include shadow agents found by discovery)",
      "Log every tool call with inputs, outputs, policy decision, model version and approver",
      "Define a kill switch per agent and test it",
      "Classify incidents using the OWASP Top 10 for Agentic Applications (2026)",
      "Contain: revoke the agent's credentials, pause its queue, preserve logs",
      "Assess PHI exposure and breach notification duties with privacy counsel",
      "Fix the control, not just the prompt: permissions, policy outside the model, approval steps",
      "Add the scenario to the pre-release evaluation suite",
      "Report to the board in the quarterly AI risk update"
    ]
  }
];

const rubric = [
  { competency: "Future Visioning", novice: "Focuses on current state", intermediate: "Considers near-term trends", advanced: "Develops multiple scenarios", expert: "Plans hold up when the scenario changes" },
  { competency: "Technology Intuition", novice: "Relies on others' expertise", intermediate: "Understands key technologies", advanced: "Anticipates convergences", expert: "Influences technology direction" },
  { competency: "Thought Leadership", novice: "Internal focus only", intermediate: "Occasional external presence", advanced: "Recognized industry voice", expert: "Buyers seek out your view on payer AI" },
  { competency: "Adaptive Strategy", novice: "Rigid long-term plans", intermediate: "Periodic plan updates", advanced: "Continuous strategy refresh", expert: "Shapes competitive dynamics" },
  { competency: "Global Perspective", novice: "Domestic focus", intermediate: "Aware of global dynamics", advanced: "Integrates global factors", expert: "Translates EU, federal and state rules into client action" }
];

export default function ExecutiveBook5CaseStudies() {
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
        badge="Book 5"
        title="Case Studies & Exercises"
        description="Practice future-ready leadership on 2026 scenarios: an AI-native competitor, an agent incident and a model retirement mid-engagement."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book5">
              <Button variant="outline" size="sm" data-testid="button-back-book5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 5
              </Button>
            </Link>
          </div>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-rose-400" />
                Illustrative Scenarios (STAR Method) <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Composite 2026 scenarios an AI leader at a payer consultancy will face. Not real companies; outcomes are illustrative and carry no figures.</CardDescription>
            </CardHeader>
          </Card>

          {caseStudies.map((study, idx) => (
            <Card key={idx} className="border-rose-500/20" data-testid={`case-study-${idx}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold">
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
                <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <h4 className="font-semibold text-rose-400 mb-2 flex items-center gap-2"><Star className="w-4 h-4" /> Result</h4>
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
                <Globe className="w-5 h-5 text-amber-400" />
                Executive Simulations <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Practice high-stakes public leadership and policy engagement</CardDescription>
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
              <CardDescription>Track your progress with future-ready planning checklists. For thought leadership and networks, see <Link href="/executive/book4/network" className="text-rose-400 underline">Building Your Executive Network</Link>.</CardDescription>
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
                Self-Assessment Rubric: Future-Ready Leadership
              </CardTitle>
              <CardDescription>Rate your proficiency across visionary leadership competencies</CardDescription>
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
