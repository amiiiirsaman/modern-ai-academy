import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";
import { Shield, CheckCircle2, Lightbulb, AlertTriangle, Zap, FileText, Workflow, Scale, Timer, HeartPulse } from "lucide-react";

type Mark = "new" | "updated" | undefined;

const tips: { icon: typeof Lightbulb; title: string; desc: string; color: string; mark?: Mark }[] = [
  { icon: Lightbulb, title: "High stakes means a human decides", desc: "Payment, coverage, clinical, legal and production-infrastructure actions need human approval before they execute.", color: "text-amber-400" },
  { icon: AlertTriangle, title: "Calibrate, do not trust self-reported confidence", desc: "LLM confidence scores are poorly calibrated. Escalate on verifiable signals (failed rule checks, thin retrieval coverage, a second model disagreeing), and set any threshold against labeled outcomes.", color: "text-red-400", mark: "updated" },
  { icon: Zap, title: "Corrections feed evals first", desc: "Human corrections go into the eval golden set and drive prompt and policy fixes. Fine-tuning comes last, only for stable, narrow tasks.", color: "text-green-400", mark: "updated" },
  { icon: Shield, title: "Audit everything", desc: "Log every human decision and every agent action under its own identity, in write-once storage, from day one.", color: "text-blue-400" },
];

const hitlPatterns = [
  { pattern: "Review & Approve", trigger: "Before any agent action executes", human: "Explicit approval required", example: "Agent drafts an appeal decision letter; a clinician reviews and signs", risk: "High" },
  { pattern: "Exception Handling", trigger: "Failed rule check, missing evidence, model disagreement, or an unseen case type", human: "Handle escalated cases", example: "Provider billing dispute routed to a human analyst", risk: "Medium" },
  { pattern: "Active Learning", trigger: "All corrections collected", human: "Correct agent outputs", example: "Reviewer edits to claim summaries become golden-set cases", risk: "Low" },
  { pattern: "Spot Check", trigger: "Random sampling of outputs", human: "Audit random selections", example: "QA reviews a daily random sample, sized to detect the error rate you care about", risk: "Medium" },
  { pattern: "Threshold Gate", trigger: "Dollar amount, action type or severity", human: "Approve above threshold", example: "Recoveries above a set dollar amount, and every denial, go to a human", risk: "Medium" },
];

const useCases: { domain: string; useCase: string; risk: string; hitlType: string; automation: string; mark?: Mark }[] = [
  {
    domain: "Health plan UM",
    useCase: "Utilization management / prior authorization",
    risk: "Member harm, regulatory",
    hitlType: "Review & Approve",
    automation: "AI may approve or route; any denial, delay or modification for medical necessity is made by a licensed physician or qualified clinician (California SB 1120, effective 2025-01-01)",
    mark: "new",
  },
  {
    domain: "Payment integrity",
    useCase: "Recovery or claim denial",
    risk: "Provider abrasion, overpayment, appeals",
    hitlType: "Threshold Gate",
    automation: "Dollar-amount gate for human approval, plus a spot-check audit of auto-cleared items",
    mark: "new",
  },
  { domain: "Financial", useCase: "Wire transfer approval", risk: "Fraud, errors", hitlType: "Review & Approve", automation: "AI flags, human approves" },
  { domain: "Legal", useCase: "Contract clause drafting", risk: "Liability", hitlType: "Review & Approve", automation: "AI drafts, lawyer reviews" },
  { domain: "Infrastructure", useCase: "Code deployments", risk: "Outages", hitlType: "Review & Approve", automation: "AI generates, engineer approves" },
  { domain: "Member and provider service", useCase: "Complex complaint handling", risk: "Grievances, churn", hitlType: "Exception Handling", automation: "Agent escalates edge cases" },
];

const tools = [
  { category: "Tool-call policy (outside the agent)", tools: "Amazon Bedrock AgentCore Policy (Cedar, GA 2026-03-03); Claude Agent SDK permission modes and hooks", purpose: "Allow or deny specific tool calls the agent cannot override" },
  { category: "Durable approval waits", tools: "AWS Step Functions callbacks (task tokens), Temporal, LangGraph 1.2 checkpointers with strict resume", purpose: "Pause a run for hours or days and resume it exactly where it stopped" },
  { category: "Review queue UIs", tools: "Streamlit, Retool, Appsmith, or the client's existing work queue (case management or claims system)", purpose: "Show the proposed action, its evidence and approve/reject with a reason" },
  { category: "Labeling and golden sets", tools: "Labelbox, Scale AI, Prodigy, Snorkel", purpose: "Turn reviewer corrections into labeled eval cases" },
  { category: "Audit logging", tools: "AWS CloudTrail, S3 Object Lock (WORM), Datadog, Splunk", purpose: "Immutable record of who approved what, when and why" },
];

const primitives2026 = [
  { name: "LangGraph 1.2", detail: "Per-call approvals on tool calls and strict resume from a checkpoint after a human responds." },
  { name: "Claude Agent SDK", detail: "Permission modes per tool plus hooks that run before a tool call, so code (not the prompt) decides what needs approval." },
  { name: "Google ADK", detail: "Tool confirmation workflows that pause the agent until a person confirms." },
  { name: "A2A 1.0", detail: "Task states input-required and auth-required, so a remote agent can stop and ask a human or request credentials." },
];

const sections: { title: string; icon: typeof Shield; mark?: Mark; items: { title: string; desc: string }[] }[] = [
  {
    title: "Why HITL is essential for agents",
    icon: Shield,
    mark: "updated",
    items: [
      { title: "Full autonomy is risky", desc: "An agent that acts without oversight on payments, coverage or infrastructure can do damage at machine speed. Prompt injection (OWASP ASI01 Agent Goal Hijack) means a document or ticket can redirect the agent, so high-risk actions need a human gate even when the model is accurate." },
      { title: "Safety net and quality", desc: "Automation handles routine work; humans handle exceptions and decisions with legal or clinical weight. Measure the accuracy of both paths in your own pilot against labeled outcomes before widening autonomy." },
      { title: "Trust building", desc: "Start with Review & Approve, move to threshold gates and spot checks as measured error rates allow, and keep human approval for irreversible actions." },
      { title: "Regulatory requirements", desc: "GDPR Article 22: a right not to be subject to solely automated decisions with legal or similarly significant effects, with a right to human intervention. EU AI Act Article 14: high-risk systems must be designed for effective human oversight; Annex III obligations (including life and health insurance risk assessment and pricing) apply from 2027-12-02 under the Digital Omnibus. California SB 1120 (effective 2025-01-01): medical-necessity denials, delays or modifications must be made by a licensed physician or qualified clinician, including when a UM vendor uses AI." },
    ],
  },
  {
    title: "Implementing HITL on AWS",
    icon: Zap,
    mark: "updated",
    items: [
      { title: "Enforce allowed tool calls outside the agent", desc: "AgentCore Gateway is the tool gateway (it exposes APIs and Lambda functions as MCP tools). AgentCore Policy (Cedar, GA 2026-03-03) permits or denies each tool call at the gateway, outside the agent's code and prompt. Policy decides allow or deny; it does not run approval queues." },
      { title: "Build the approval wait as a durable workflow", desc: "Use a Step Functions callback with a task token, or Temporal, to park the run until a reviewer acts, with timeouts and escalation. Inside the agent, use a framework interrupt: LangGraph 1.2 per-call approvals, Claude Agent SDK permission modes and hooks, or the A2A input-required state." },
      { title: "Approval levels", desc: "Define who approves what: auto for low risk, line reviewer for medium, manager or licensed clinician for high. Give each level an SLA, a timeout and an escalation path, and change thresholds through configuration, not a release." },
      { title: "Escalation signals", desc: "Route to a human on verifiable signals: a failed business-rule check, retrieval that did not find supporting policy text, a second model disagreeing, or a case type absent from the golden set. If you use a score threshold, calibrate it against labeled outcomes." },
      { title: "Avoid legacy services", desc: "SageMaker AI Augmented AI (A2I) and Ground Truth are reported in maintenance with no new customers after 2026-07-30 (secondary source). Do not start new review pipelines on them." },
    ],
  },
  {
    title: "Feedback loop and audit",
    icon: FileText,
    mark: "updated",
    items: [
      { title: "Capture the delta", desc: "Store the agent's original output, the human correction and the reason code for every reviewed item." },
      { title: "Corrections improve evals first", desc: "Add corrected cases to the eval golden set, then fix prompts, retrieval and policies, and re-run the evals. Fine-tune only when a stable, narrow task still fails after that." },
      { title: "Immutable audit trail", desc: "Log timestamp, reviewer identity, agent identity, action, decision and reason to write-once storage (for example S3 Object Lock) and CloudTrail. Report approval rates, time to decision and override reasons." },
      { title: "End to end", desc: "Agent proposes an action, policy allows or blocks the tool call, the workflow parks it for review, the reviewer approves or rejects with a reason, the action executes or returns to the agent, and everything is logged." },
    ],
  },
];

export default function HITLWorkflows() {
  return (
    <PageLayout>
      <ContentPage
        badge="Production & Ops"
        title="Human-in-the-Loop (HITL) Workflows"
        description="Design and implement human oversight patterns for AI agents: when to require approval, how to enforce it outside the model, and how corrections improve the system."
        gradientColors="from-blue-500 to-indigo-500"
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-blue-500/20 bg-blue-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                        <Icon className={`w-4 h-4 ${tip.color}`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-foreground">{tip.title}</h4>
                        {tip.mark ? <NewBadge kind={tip.mark} className="mt-1" /> : null}
                        <p className="text-xs text-muted-foreground mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-blue-500/20" data-testid="table-patterns">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Workflow className="w-5 h-5 text-blue-400" />
                HITL Design Patterns
                <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pattern</TableHead>
                    <TableHead>Trigger</TableHead>
                    <TableHead>Human Role</TableHead>
                    <TableHead>Example</TableHead>
                    <TableHead>Risk Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hitlPatterns.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-pattern-${idx}`}>
                      <TableCell className="font-medium">{row.pattern}</TableCell>
                      <TableCell>{row.trigger}</TableCell>
                      <TableCell>{row.human}</TableCell>
                      <TableCell className="text-muted-foreground">{row.example}</TableCell>
                      <TableCell>
                        <Badge className={row.risk === "High" ? "bg-red-500/20 text-red-300" : row.risk === "Medium" ? "bg-yellow-500/20 text-yellow-300" : "bg-green-500/20 text-green-300"}>
                          {row.risk}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-use-cases">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Scale className="w-5 h-5 text-blue-400" />
                HITL Use Cases by Domain
                <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Domain</TableHead>
                    <TableHead>Use Case</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead>HITL Type</TableHead>
                    <TableHead>Automation Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {useCases.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-usecase-${idx}`}>
                      <TableCell className="font-medium">
                        {row.domain} {row.mark ? <NewBadge kind={row.mark} className="ml-1" /> : null}
                      </TableCell>
                      <TableCell>{row.useCase}</TableCell>
                      <TableCell className="text-muted-foreground">{row.risk}</TableCell>
                      <TableCell><Badge variant="outline">{row.hitlType}</Badge></TableCell>
                      <TableCell>{row.automation}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-xs text-muted-foreground mt-3 flex items-start gap-2">
                <HeartPulse className="w-4 h-4 text-blue-400 shrink-0" />
                SB 1120 source: California Senate District 13 press release (sd13.senate.ca.gov). It binds health care service plans, disability insurers and the UM vendors they contract with.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-hitl-primitives-2026">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Timer className="w-5 h-5 text-blue-400" />
                HITL is now a framework primitive (2026)
                <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 md:grid-cols-2">
                {primitives2026.map((p) => (
                  <div key={p.name} className="rounded-lg border border-border/50 p-3">
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-sm text-muted-foreground">{p.detail}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Ask any agent vendor: where is the approval enforced (prompt, code or policy engine), and does a pending approval survive a restart?
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="table-tools">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <FileText className="w-5 h-5 text-blue-400" />
                Tools & Platforms for HITL
                <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Tools</TableHead>
                    <TableHead>Purpose</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tools.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-tool-${idx}`}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell>{row.tools}</TableCell>
                      <TableCell className="text-muted-foreground">{row.purpose}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {sections.map((section, sectionIdx) => {
            const Icon = section.icon;
            return (
              <Card key={sectionIdx} className="border-blue-500/20 bg-blue-500/5" data-testid={`card-section-${sectionIdx}`}>
                <CardHeader>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-xl leading-tight">{section.title}</CardTitle>
                    {section.mark ? <NewBadge kind={section.mark} /> : null}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-lg bg-background/50">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                        <div>
                          <span className="font-medium text-foreground">{item.title}:</span>{" "}
                          <span className="text-muted-foreground">{item.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
