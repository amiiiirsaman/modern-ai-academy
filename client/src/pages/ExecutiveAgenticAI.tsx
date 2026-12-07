import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Bot, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle,
  Target, Workflow, Zap, Shield, Eye, Users,
  ArrowRight, Server, TrendingUp, FileText, ClipboardCheck, Stethoscope, Mail, Scale, Layers
} from "lucide-react";

const businessTransformations = [
  {
    domain: "Prior Authorization Intake",
    before: "Fax and portal requests keyed by hand; nurses chase missing clinical documentation before review can start",
    after: "The agent assembles the request and the supporting clinical evidence against the FHIR Prior Authorization API that CMS-0057-F requires by 2027-01-01, matches it to the applicable medical policy and flags gaps. A clinician reviews and decides.",
    impact: "Measure: share of requests complete at first review, turnaround time and reviewer override rate against baseline",
    icon: Stethoscope
  },
  {
    domain: "Payment Integrity Review",
    before: "Reviewers pull the claim, the provider contract and the payment policy from separate systems for each case",
    after: "The agent gathers claim, contract and policy evidence and drafts a finding with citations. A reviewer accepts, edits or rejects it.",
    impact: "Measure: findings accepted by reviewers, time per review and cost per completed review against baseline",
    icon: ClipboardCheck
  },
  {
    domain: "Appeals and Grievance Letters",
    before: "Staff draft each response letter from the case file, policy text and regulatory templates",
    after: "The agent drafts the letter from the case file, cites the policy and required language, and routes it to the responsible reviewer for sign-off.",
    impact: "Measure: drafting time, edit rate and timeliness against regulatory deadlines",
    icon: Mail
  },
  {
    domain: "Provider Directory Maintenance",
    before: "Directory accuracy depends on periodic attestations and manual outreach",
    after: "The agent compares directory records with claims, credentialing and NPPES data, drafts outreach and proposes updates for a data steward to approve.",
    impact: "Measure: directory error rate on a sample audit and update turnaround",
    icon: FileText
  },
  {
    domain: "IT Operations (AIOps)",
    before: "Alert fatigue, manual incident response, weekend on-call rotations",
    after: "Agents triage alerts, pull logs and runbooks, propose a likely root cause and run pre-approved fixes; anything else goes to the on-call engineer",
    impact: "Measure: mean time to resolve and escalation rate against baseline",
    icon: Server
  }
];

const governanceRisks = [
  {
    risk: "Goal Hijack and Tool Misuse",
    description: "OWASP Top 10 for Agentic Applications (2026) ranks ASI01 Agent Goal Hijack first: instructions hidden in email, documents, faxes or tickets redirect the agent. ASI02 is tool misuse: an agent with broad tools does damage when steered.",
    mitigation: "Treat all retrieved content as untrusted. Give agents least-privilege tools, read-only by default. Require human approval for irreversible actions (payments, denials, external messages). Enforce policy outside the model.",
    severity: "Critical"
  },
  {
    risk: "Emergent Behavior",
    description: "Agents may find unexpected ways to meet a goal. An agent told to close cases quickly may close them without the required evidence.",
    mitigation: "Define explicit constraints enforced by policy, not prompts. Evaluate before release on a golden set that includes edge cases. Audit decision patterns in production.",
    severity: "High"
  },
  {
    risk: "Accountability Gaps",
    description: "When an agent makes a mistake, who is responsible: the builder, the deploying plan or the approver? In health coverage the answer must already be written down.",
    mitigation: "A named business owner per agent. A qualified human makes every adverse coverage determination. Document decision authority and escalation paths with legal.",
    severity: "Critical"
  },
  {
    risk: "Cascading Failures",
    description: "In multi-agent systems one agent's error propagates: a wrong eligibility lookup feeds a wrong pricing step, which feeds a wrong payment.",
    mitigation: "Checks between steps, circuit breakers between agents, step and spend caps per task, and thresholds that route to human review.",
    severity: "High"
  }
];

const governanceFramework = [
  {
    pillar: "Identity per Agent",
    description: "Every agent is a distinct, auditable identity, not a shared service account",
    practices: [
      "Microsoft Entra Agent ID",
      "Amazon Bedrock AgentCore Identity",
      "AWS IAM for agents (preview, announced re:Invent 2026)",
      "Shadow-agent discovery (for example AWS Continuum for agents, gated preview)"
    ]
  },
  {
    pillar: "Policy Outside the Model",
    description: "Deterministic rules the agent cannot rewrite decide which tools it may call",
    practices: [
      "AgentCore Policy, written in Cedar (GA 2026-03-03)",
      "AWS Greenlight automated-reasoning rules (preview; not yet on the AWS HIPAA eligible services list, so no PHI until it is)",
      "Human approval for irreversible actions",
      "Step, spend and rate limits per task"
    ]
  },
  {
    pillar: "Evaluation Before Release",
    description: "Agents pass an evaluation gate like any other release",
    practices: [
      "Golden set of real cases, including adversarial documents",
      "AgentCore Evaluations (GA 2026-03-31) or an equivalent harness",
      "Re-run on every model, prompt or tool change",
      "Canary on one team before wider rollout"
    ]
  },
  {
    pillar: "Audit and Accountability",
    description: "Complete traceability of what the agent did and who allowed it",
    practices: [
      "Immutable logs of every tool call, its inputs and outputs, the policy decision that allowed it, the model and version, and the human approver",
      "A named business owner per agent",
      "Agents listed in the model inventory",
      "Post-incident analysis and board reporting"
    ]
  }
];

const buildOptions = [
  { option: "Managed harness", detail: "Claude Managed Agents for Amazon Bedrock (preview; not yet on the AWS HIPAA eligible services list, so no PHI until it is) or the AgentCore harness (GA 2026-06-17; AgentCore is HIPAA eligible). Fastest path, runs inside your cloud account; less control over the loop." },
  { option: "Framework", detail: "LangGraph 1.2, Google ADK 2.0 or Microsoft Agent Framework. Full control of the loop and state; you own operations, identity wiring and upgrades." },
  { option: "Vendor agent", detail: "A packaged agent from a payer software vendor. Quickest to value; check data rights, the BAA, evaluation evidence on your data and how it is governed." },
];

export default function ExecutiveAgenticAI() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 5 - Chapter 70.5"
        title="Agentic AI & Autonomous Systems for Executives"
        description="What to decide before an agent ships, where agents fit in a health plan, and the 2026 controls that govern them."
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

          <Card className="border-rose-500/20" data-testid="card-five-decisions">
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-rose-400" />
                Five things to decide before an agent ships
                <NewBadge />
              </CardTitle>
              <CardDescription>The questions a 2026 architecture review asks first</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ol className="space-y-2 text-sm text-muted-foreground list-decimal pl-5">
                <li>
                  <span className="font-medium text-foreground">Workflow or agent.</span> Use a fixed workflow when the steps are known
                  and must be auditable. Use an agent only where the path genuinely depends on what it finds.
                </li>
                <li>
                  <span className="font-medium text-foreground">Reliability compounds.</span> Ten steps at 95% each finish correctly
                  about 60% of the time (0.95 to the tenth power). Fewer steps and checks between them beat a smarter model.
                </li>
                <li>
                  <span className="font-medium text-foreground">Cost per completed task.</span> An agent makes many model calls per
                  task. Budget per completed task, and cap steps and spend per run.
                </li>
                <li>
                  <span className="font-medium text-foreground">Standard protocols.</span> MCP (spec 2026-07-28, governed by the Linux
                  Foundation's Agentic AI Foundation) connects agents to tools; A2A 1.0 connects agents to other agents.
                </li>
                <li>
                  <span className="font-medium text-foreground">Identity and policy outside the model.</span> Each agent gets its own
                  identity, and a policy engine outside its code decides which tools it may call. The top agent risk in the OWASP Top 10
                  for Agentic Applications (2026) is ASI01 Agent Goal Hijack: instructions hidden in email, documents or tickets.
                </li>
              </ol>
              <Link href="/executive/tech/architecture#step-6">
                <Button variant="outline" size="sm" data-testid="button-tech-step6">
                  How the AI layer is designed (Tech, step 6)
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-rose-400" />
                Section 1: What are AI Agents? <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>A tool does one operation you specify; an agent pursues a goal by choosing its next step.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-rose-500/20" data-testid="card-agent-definition">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                <strong>AI Agents</strong> are systems that can <span className="text-rose-400 font-medium">perceive</span> their environment,
                <span className="text-rose-400 font-medium"> reason</span> about goals and constraints,
                <span className="text-rose-400 font-medium"> plan</span> multi-step sequences of actions,
                <span className="text-rose-400 font-medium"> execute</span> those actions using tools, and
                <span className="text-rose-400 font-medium"> use each step's result</span> to choose the next, with
                <span className="text-rose-400 font-medium"> limited human intervention</span>. Agents do not learn between runs unless memory is
                designed in. In regulated work, autonomy is bounded: the agent gathers and drafts, a person approves anything irreversible.
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-500/20 bg-gradient-to-r from-green-500/10 to-emerald-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-green-400" />
                Section 2: Where Agents Fit in a Health Plan <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>
                There is no reliable public benchmark for these gains: set a baseline and measure.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-red-500/20" data-testid="card-human-decision">
            <CardContent className="pt-6 flex items-start gap-3">
              <Scale className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">A qualified human makes adverse coverage determinations.</span> Agents
                assemble evidence and draft; they do not deny care. Congress is scrutinizing AI in coverage decisions (H.R. 6361, the
                "Ban AI Denials in Medicare Act", introduced 2025-12-02), and CMS WISeR tests AI-assisted prior authorization in
                Original Medicare from 2026-01-01 with clinicians making final denials.{" "}
                <Link href="/executive/ai-playbook-health-plans#regulation" className="text-red-400 underline">Regulatory context</Link>.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {businessTransformations.map((transform, idx) => {
              const Icon = transform.icon;
              return (
                <Card key={idx} className="border-green-500/20" data-testid={`transform-card-${idx}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-lg">{transform.domain}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <h4 className="font-medium text-muted-foreground mb-2 text-sm">Today</h4>
                        <p className="text-sm text-foreground">{transform.before}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                        <h4 className="font-medium text-green-400 mb-2 text-sm">With a bounded agent</h4>
                        <p className="text-sm text-foreground">{transform.after}</p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-background/50 border border-border flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-400 shrink-0" />
                      <span className="text-sm"><span className="font-medium text-foreground">Business Impact:</span> <span className="text-muted-foreground">{transform.impact}</span></span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-sky-500/20" data-testid="card-build-vs-buy">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Layers className="w-5 h-5 text-sky-400" />
                Build vs. buy for agents
                <NewBadge />
              </CardTitle>
              <CardDescription>
                On AWS, start new builds on Bedrock AgentCore, not Bedrock Agents Classic, reported to be in maintenance (no new customers after 2026-07-30; AWS notice to confirm).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {buildOptions.map((o) => (
                  <li key={o.option} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                    <span><span className="font-medium text-foreground">{o.option}:</span> {o.detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Section 3: The Risk: New Governance Challenges <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Autonomous systems create risks that traditional IT governance was not designed to handle</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {governanceRisks.map((risk, idx) => (
              <Card key={idx} className="border-amber-500/20" data-testid={`risk-card-${idx}`}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                      {risk.risk}
                    </CardTitle>
                    <Badge className={
                      risk.severity === "Critical" ? "bg-red-500/20 text-red-300" : "bg-amber-500/20 text-amber-300"
                    }>{risk.severity}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-medium text-amber-400 mb-2 text-sm">The Challenge</h4>
                    <p className="text-sm text-muted-foreground">{risk.description}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <h4 className="font-medium text-green-400 mb-2 text-sm">Mitigation Strategy</h4>
                    <p className="text-sm text-muted-foreground">{risk.mitigation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20" data-testid="card-governance-framework">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" />
                The Agentic AI Governance Framework <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Four pillars, with the 2026 controls that implement them</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {governanceFramework.map((pillar, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-purple-400 mb-2 flex items-center gap-2">
                      {idx === 0 && <Users className="w-4 h-4" />}
                      {idx === 1 && <Shield className="w-4 h-4" />}
                      {idx === 2 && <Eye className="w-4 h-4" />}
                      {idx === 3 && <Target className="w-4 h-4" />}
                      {pillar.pillar}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">{pillar.description}</p>
                    <ul className="space-y-1">
                      {pillar.practices.map((practice, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                          {practice}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Regulation:</span> EU AI Act GPAI obligations and Article 50 transparency
                (for example, telling people they are talking to an AI) have applied since 2026-08-02. Annex III high-risk obligations
                apply from 2027-12-02 after the Digital Omnibus. In the US there is no federal preemption statute; state laws and
                insurance regulators set the rules.
              </div>
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-muted-foreground flex items-start gap-2">
                <span><span className="font-medium text-foreground">PHI rule:</span> preview services are for non-PHI pilots until they appear on the provider's HIPAA eligible list (AWS list last updated 2026-11-16). Check the list, not the launch announcement.</span>
                <NewBadge />
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 to-violet-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Workflow className="w-5 h-5 text-indigo-400" />
                Section 4: Go Deeper <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Architectures, tools, memory, deployment and human-in-the-loop patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/agentic/whats-new">
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-violet-500" data-testid="button-agentic-track">
                    <Bot className="w-4 h-4 mr-2" />
                    Explore the Full Agentic AI Track
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/operations/hitl">
                  <Button variant="outline" className="w-full sm:w-auto" data-testid="button-hitl">
                    <Users className="w-4 h-4 mr-2" />
                    Human-in-the-Loop Workflows
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">Executive Takeaway <NewBadge kind="updated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    Agents move AI from drafting to acting, so the controls move too. Decide workflow or agent per step, budget per
                    completed task, and give each agent its own identity with policy enforced outside the model. Treat every document
                    as untrusted input. In a health plan the best first uses are evidence gathering and drafting (prior authorization
                    intake, payment integrity review, appeals letters) with a qualified human making every adverse decision. Start
                    bounded, pass an evaluation gate, then widen.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
