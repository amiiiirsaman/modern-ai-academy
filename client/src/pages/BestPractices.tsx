import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Eye, DollarSign, CheckCircle, Server, Cloud, HeartPulse } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";

type Practice = { title: string; description: string; isNew?: boolean };

const securityPractices: Practice[] = [
  {
    title: "Indirect Prompt Injection",
    description: "Documents, emails, tickets and tool results can carry instructions aimed at the agent. OWASP Top 10 for Agentic Applications (2026) ranks this first (ASI01 Agent Goal Hijack). Model hardening alone does not solve it: treat retrieved and tool content as data, and rely on the controls below.",
    isNew: true,
  },
  {
    title: "Least-Privilege Tools, Policy Outside the Model",
    description: "Give each agent only the tools and scopes its task needs, read-only by default. Enforce rules in a policy engine the model cannot talk its way past (AgentCore Policy in Cedar, GA 2026-03). MCP tool annotations are hints, not enforcement.",
    isNew: true,
  },
  {
    title: "Human Approval for Writes and High-Stakes Actions",
    description: "Any action that changes a record, sends a message, moves money or affects coverage waits for a named human approver. Use the framework's approval primitive (permission modes, per-call approvals, A2A input-required), not a prompt instruction.",
    isNew: true,
  },
  {
    title: "Agent Identity and Delegated Credentials",
    description: "Each agent gets its own identity and short-lived credentials scoped to the user it acts for (AgentCore Identity; AWS IAM for agents, preview 2026-12-01; OAuth token exchange). No shared long-lived keys.",
    isNew: true,
  },
  {
    title: "Sandboxed Code Execution",
    description: "Model-written code runs only in an isolated sandbox (for example AgentCore Code Interpreter) with no standing access to production data or networks.",
    isNew: true,
  },
  {
    title: "Network, Secrets and SQL",
    description: "VPC endpoints for AWS services; Secrets Manager with rotation for credentials; read-only database roles and validated, parameterized SQL for any generated query.",
  },
];

const performancePractices: Practice[] = [
  {
    title: "SLOs per Use Case",
    description: "Set latency targets per use case, not one number for all. A chat answer and a multi-step claims review have different budgets. Measure time to first token and task completion time.",
    isNew: true,
  },
  {
    title: "Stream and Set Effort per Step",
    description: "Stream responses to users. Thinking is built into current flagships and steered by an effort setting: use low effort for routing and extraction steps, higher effort only where reasoning quality pays.",
    isNew: true,
  },
  {
    title: "Durable Execution and Retries",
    description: "Long-running agents need checkpointed state, idempotent tools, retries with backoff for transient failures, and timeouts on every tool call.",
  },
  {
    title: "Schema and Result Caching",
    description: "Cache database schemas and stable reference data; invalidate on change. Cache tool results where freshness rules allow.",
  },
];

const costPractices: Practice[] = [
  {
    title: "Prompt Caching First",
    description: "Put the stable prefix first (system prompt, tool definitions, policy text) and cache it. Cache reads bill at 0.05x base input on Claude Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2 (Anthropic list terms; confirm Bedrock terms).",
    isNew: true,
  },
  {
    title: "Model Routing",
    description: "Route simple steps (classification, extraction, routing) to a small model such as Claude Haiku 5.5 (from $0.10 / $0.50 per million tokens, Anthropic list) and reserve Opus 5.5 or Fable 5.2 for hard reasoning. Bedrock prices can differ from list.",
    isNew: true,
  },
  {
    title: "Batch for Offline Work",
    description: "Run non-interactive jobs (retrospective claim reviews, document backlogs) through batch inference, which is priced below on-demand for supported models; confirm the rate per model.",
    isNew: true,
  },
  {
    title: "Cost per Completed Task",
    description: "Track cost per completed task, not cost per token. Agent loops multiply calls; a cheaper model that needs three retries can cost more. Set per-team spend limits and budget alarms.",
    isNew: true,
  },
];

const architecturePractices: Practice[] = [
  {
    title: "Workflow First",
    description: "If the steps are known, build a fixed workflow with model calls at specific steps. It is cheaper, faster and easier to test than an agent.",
    isNew: true,
  },
  {
    title: "Single Agent Before Multi-Agent",
    description: "One agent with well-designed tools covers most variable tasks. Split into multiple agents only when evaluation shows one cannot cope (distinct permissions, very different tool sets); each split adds latency, cost and failure points.",
    isNew: true,
  },
  {
    title: "Managed Agent Runtime",
    description: "Run long-running or stateful agents on a managed runtime (AgentCore Runtime on AWS; Foundry Agent Service or Google Agent Engine elsewhere) that provides session isolation, identity and observability, rather than hand-building on Kubernetes.",
    isNew: true,
  },
  {
    title: "Event-Driven Integration",
    description: "Trigger agents from events (new prior auth request, claim pended) via queues or streams, and write results back through governed APIs.",
  },
];

const deploymentPractices: Practice[] = [
  {
    title: "AgentCore Runtime (default on AWS)",
    description: "Deploy agents with the AgentCore CLI; Runtime handles scaling, session isolation and CloudWatch tracing, with Gateway, Identity, Policy and Evaluations alongside. Bedrock Agents Classic is in maintenance for new builds.",
    isNew: true,
  },
  {
    title: "Lambda for Short Tool Functions",
    description: "Use Lambda for the tools an agent calls (lookups, validations), not for the agent loop itself: 15-minute limit and cold starts.",
    isNew: true,
  },
  {
    title: "Containers When You Need Control",
    description: "ECS or EKS when the client mandates its own cluster or the agent needs custom runtimes. Budget for the operational overhead.",
  },
  {
    title: "Model Pinning and EOL Plan",
    description: "Pin model versions, read each model card's end-of-life date, and plan migrations at least 6 months ahead with the eval set as the gate. Bedrock retired Claude 3.x, Claude Sonnet 4 and several Nova models in 2026.",
    isNew: true,
  },
];

const regulatedPractices: Practice[] = [
  {
    title: "BAA and HIPAA-Eligible Services Only",
    description: "PHI flows only through services named on the AWS HIPAA eligible list under a signed BAA (Bedrock and AgentCore are listed). Preview features are generally out of scope for PHI.",
  },
  {
    title: "Minimum Necessary in Prompts and Logs",
    description: "Send the model only the PHI the step needs. Redact before logging: logging every prompt and output in full creates a new PHI store with its own access, retention and breach obligations.",
  },
  {
    title: "Audit Trail for AI-Assisted Decisions",
    description: "For any coverage, payment or appeal decision the AI touched, record inputs used, sources cited, model and prompt version, the recommendation, and the human who decided.",
  },
  {
    title: "Validated Evaluation",
    description: "Release gates use expert-labeled sets. LLM judges count only after their agreement with human labels is measured (chance-corrected, such as Cohen's kappa).",
  },
];

// Full class strings so Tailwind keeps them in the build.
const TONES = {
  red: { card: "border-red-500/20 bg-red-500/5", icon: "text-red-400" },
  green: { card: "border-green-500/20 bg-green-500/5", icon: "text-green-400" },
  blue: { card: "border-blue-500/20 bg-blue-500/5", icon: "text-blue-400" },
  cyan: { card: "border-cyan-500/20 bg-cyan-500/5", icon: "text-cyan-400" },
  orange: { card: "border-orange-500/20 bg-orange-500/5", icon: "text-orange-400" },
  rose: { card: "border-rose-500/20 bg-rose-500/5", icon: "text-rose-400" },
} as const;

function PracticeGrid({ items, tone, testPrefix }: { items: Practice[]; tone: keyof typeof TONES; testPrefix?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((practice) => (
        <Card
          key={practice.title}
          className={TONES[tone].card}
          data-testid={testPrefix ? `card-${testPrefix}-${practice.title.toLowerCase().replace(/\s+/g, '-')}` : undefined}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle className={`w-4 h-4 shrink-0 ${TONES[tone].icon}`} />
              <span className="min-w-0">
                {practice.title}
                {practice.isNew && <> <NewBadge /></>}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{practice.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function BestPractices() {
  return (
    <PageLayout>
      <ContentPage
        title="Best Practices"
        subtitle="Production patterns for agent security, cost, performance and regulated data."
        badge="Enterprise Guide"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/best-practices" },
          { label: "Best Practices", href: "/implementation/best-practices" },
        ]}
      >
        <TLDRBox points={[
          "Agent security is different: assume indirect prompt injection, scope tools tightly, enforce policy outside the model, require human approval for writes",
          "First-order cost levers in 2026: prompt caching, model routing, effort per step, batch for offline work; measure cost per completed task",
          "Workflow first, single agent second, multi-agent last; run agents on a managed runtime such as AgentCore Runtime",
          "Set SLOs per use case and measure time to first token and task completion, not one latency number for everything",
          "For PHI: BAA, eligible services, minimum necessary in prompts and logs, and an audit trail for every AI-assisted decision"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-400" />
            Agent Security <NewBadge kind="updated" />
          </h2>
          <PracticeGrid items={securityPractices} tone="red" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-400" />
            Cost Optimization <NewBadge kind="updated" />
          </h2>
          <PracticeGrid items={costPractices} tone="green" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-blue-400" />
            Performance and Reliability <NewBadge kind="updated" />
          </h2>
          <PracticeGrid items={performancePractices} tone="blue" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Server className="w-6 h-6 text-cyan-400" />
            Architecture Patterns <NewBadge kind="updated" />
          </h2>
          <PracticeGrid items={architecturePractices} tone="cyan" testPrefix="architecture" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Cloud className="w-6 h-6 text-orange-400" />
            Deployment Patterns <NewBadge kind="updated" />
          </h2>
          <PracticeGrid items={deploymentPractices} tone="orange" testPrefix="deployment" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-rose-400" />
            Regulated Data (Health Plans) <NewBadge />
          </h2>
          <PracticeGrid items={regulatedPractices} tone="rose" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-purple-400" />
            Observability Checklist <NewBadge kind="updated" />
          </h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Metrics</Badge>
                  <p className="text-muted-foreground text-sm">Latency (time to first token, task completion), tokens and cache hit rate, tool error rates, cost per completed task</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Tracing</Badge>
                  <p className="text-muted-foreground text-sm">Emit OpenTelemetry GenAI semantic conventions (invoke_agent and execute_tool spans; still Development status, so pin the version) to AgentCore Observability and CloudWatch</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Logging</Badge>
                  <p className="text-muted-foreground text-sm">Log tool calls, model and prompt versions, and decisions; redact PHI before it reaches logs and set retention</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Evaluation</Badge>
                  <p className="text-muted-foreground text-sm">AgentCore Evaluations (GA 2026-03) for trajectory and tool-call checks as a release gate and in production; validate any LLM judge against human labels first</p>
                </div>
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="shrink-0 mt-0.5">Alerts</Badge>
                  <p className="text-muted-foreground text-sm">CloudWatch alarms for error spikes, SLO breaches, spend limits and unusual tool use (possible injection)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
