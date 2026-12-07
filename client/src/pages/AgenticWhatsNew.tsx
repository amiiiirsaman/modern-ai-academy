import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";
import {
  GitBranch,
  Network,
  Boxes,
  Brain,
  Users,
  Activity,
  ShieldAlert,
  KeyRound,
  MousePointerClick,
  Cloud,
  Archive,
  HelpCircle,
  ListChecks,
  Timer,
} from "lucide-react";

/** Agentic AI: what changed by 2026-12-06. Facts come from docs/investigations/industry-update-2026-12.md and cloud-services-2026-12.md. */

const AS_OF = "2026-12-06";

const headlines = [
  "MCP spec 2026-07-28 made the protocol stateless. MCP is governed by the Linux Foundation's Agentic AI Foundation (AAIF).",
  "A2A reached 1.0 (March 2026) and joined AAIF in August 2026.",
  "Framework consolidation: Microsoft Agent Framework replaced AutoGen and Semantic Kernel agents (both now legacy); Google ADK 2.0 GA; the OpenAI Assistants API was retired 2026-08-26.",
  "Agents got identities and policy engines: Entra Agent ID, AgentCore Identity and Policy, Google Agent Identity, AWS IAM for agents (preview).",
  "Computer use passed the OSWorld human baseline early in 2026; Claude in Chrome went GA in August.",
  "Reasoning is a dial, not a model: an effort setting replaces separate reasoning models and manual thinking budgets.",
];

const workflowVsAgent = [
  {
    choose: "Workflow (fixed steps, model calls inside)",
    when: "The steps are known in advance; the same input should take the same path; auditors need a predictable trace.",
    examples: "Document extraction, classification, routing, summarization pipelines, scheduled reports.",
  },
  {
    choose: "Agent (model chooses the next step and tools)",
    when: "The path depends on what the model finds; the number of steps is not known up front; a human can review high-risk actions.",
    examples: "Research across many sources, coding tasks, open-ended investigation, multi-system troubleshooting.",
  },
  {
    choose: "Workflow with an agent step",
    when: "Most of the process is fixed but one step needs open-ended reasoning or tool use.",
    examples: "Fixed intake and validation, an agent step to gather missing evidence, fixed approval and write-back.",
  },
];

const protocols = [
  {
    name: "MCP (Model Context Protocol)",
    status: "Current spec 2026-07-28 (RC 2026-05-21)",
    detail:
      "Stateless: removes the initialize handshake and session header, adds mandatory server/discover, carries the protocol version per request in _meta. Formal deprecation policy (12 months minimum). Extensions: MCP Apps (UI), Enterprise-Managed Authorization, file transfer work.",
  },
  {
    name: "MCP governance",
    status: "AAIF (Linux Foundation) since 2025-12-09",
    detail:
      "Donated by Anthropic. Open SEP process, expanded maintainer team (April 2026), predictable release cycle announced 2026-11-11. MCP is no longer \"Anthropic's protocol\".",
  },
  {
    name: "A2A (Agent2Agent)",
    status: "1.0 (March 2026); 1.0.1 (May 2026); 1.1 in RC",
    detail:
      "Signed Agent Cards, multi-tenancy, multiple transports. Moved into AAIF in August 2026. Project reports 150+ supporting organizations.",
  },
  {
    name: "Agent identity building blocks",
    status: "No single standard",
    detail:
      "OAuth 2.1 with PKCE, resource indicators (RFC 8707), token exchange (RFC 8693), IETF on-behalf-of draft for agents (single source).",
  },
  {
    name: "Telemetry",
    status: "OpenTelemetry GenAI conventions: Development status",
    detail: "Agent spans such as invoke_agent and execute_tool are widely emitted but the conventions are not yet Stable.",
  },
];

const frameworks = [
  {
    name: "Claude Agent SDK (Python, TypeScript)",
    status: "Current",
    note: "Claude Code's agent loop as a library: built-in tools, hooks, subagents, MCP, permissions, sessions, skills, plugins.",
  },
  {
    name: "Claude Managed Agents",
    status: "Public beta 2026-04-08; self-hosted variant private beta 2026-11-12 (single source)",
    note: "Anthropic-hosted agent harness with cloud or self-hosted sandboxes. On AWS: Claude Managed Agents for Amazon Bedrock (preview, re:Invent 2026).",
  },
  {
    name: "OpenAI Responses API and Agents SDK",
    status: "Current",
    note: "Responses API is the recommended base. The April 2026 Agents SDK update added native sandboxing and a model harness. The legacy Assistants API was retired 2026-08-26.",
  },
  {
    name: "Microsoft Agent Framework",
    status: "1.0 GA about 2026-04-03",
    note: "Successor to both AutoGen and Semantic Kernel agents. AutoGen (legacy) repo archived 2026-11-20 (single source); Semantic Kernel (legacy for agents) gets fixes only.",
  },
  {
    name: "Google ADK",
    status: "2.0 GA: Python 2026-05-19, Go 2026-06-30, TypeScript 2026-08-21",
    note: "Graph-based Workflow Runtime; Java on 1.x. Deploys to the Gemini Enterprise Agent Platform.",
  },
  {
    name: "AWS Strands Agents",
    status: "Python v1.69.0 (2026-12-03); TypeScript v1.26.0 (2026-11-19)",
    note: "Active open-source SDK. Summit New York 2026 added Harness SDK, Strands Shell and Strands Evals.",
  },
  {
    name: "Amazon Bedrock AgentCore",
    status: "GA 2025-10-13",
    note: "Runtime, Memory, Gateway, Identity, Observability, Code Interpreter, Browser. Policy GA 2026-03-03, Evaluations GA 2026-03-31, harness GA 2026-06-17.",
  },
  {
    name: "Microsoft Foundry Agent Service",
    status: "GA (Ignite 2026)",
    note: "Managed agent runtime with identity and authorization. Microsoft Entra Agent ID gives each agent a directory identity; Microsoft Agent 365 adds agent governance and cost management (cost management in preview). Foundry on AKS (preview) runs agents on your own clusters.",
    isNew: true,
  },
  {
    name: "Google Gemini Enterprise Agent Platform: runtime and Memory Bank",
    status: "Current (naming conflict, see note)",
    note: "Deploy target for ADK agents, with Sessions, Memory Bank (managed long-term memory), Agent Gateway and agent identity. Google docs call the runtime Agent Engine; some secondary sources call it Agent Runtime. Use whichever name the client's console shows. Only GA products are covered for PHI under the Google Cloud BAA.",
    isNew: true,
  },
  {
    name: "Databricks Agent Bricks",
    status: "Announced 2026-06-16 (DAIS); GA status of most parts not stated",
    note: "Agent platform on the lakehouse with Unity Catalog governance, Unity AI Gateway, Lakebase agent memory and Omnigent (managed harness). For PHI, only the Agent Bricks AI Functions (ai_parse_document, ai_extract, ai_classify) are confirmed on the Databricks HIPAA feature list; the full agent platform is not confirmed.",
    isNew: true,
  },
  {
    name: "LangGraph / LangChain",
    status: "Still 1.x; LangGraph 1.2.24 (2026-11-20)",
    note: "LangGraph 1.2 (May 2026) added per-call approvals, built-in MCP, node timeouts. AgentExecutor is deprecated (legacy).",
  },
  {
    name: "CrewAI",
    status: "v1.15.x (single source)",
    note: "v1.15.38 (2026-11-08) made gpt-6-luna the default model.",
  },
  {
    name: "LlamaIndex",
    status: "Workflows 1.0 (single source)",
    note: "LlamaAgents (hosted document agents) in open preview; Extract v2.5 (2026-10-01).",
  },
];

const memory = [
  "Managed memory is a platform feature: AgentCore Memory with episodic memory and Cedar-governed, tenant-partitioned access (fine-grained access control 2026-08-28).",
  "Anthropic \"Dreaming\" memory consolidation for Managed Agents is a research preview (May 2026, single source).",
  "File-based project memory (for example .claude/ skills and memory files loaded by the Claude Agent SDK) is a common pattern for coding agents.",
  "Decide retention and access rules before choosing a memory product: who can read which memories, how long they persist, how they are deleted.",
];

const multiAgent = [
  {
    title: "Orchestrator plus specialized subagents",
    desc: "The dominant pattern: Claude Agent SDK subagents, ADK 2.0 graph workflows, LangGraph graphs, Microsoft Agent Framework workflows.",
  },
  {
    title: "Multi-agent models",
    desc: "Some vendors ship multi-agent behavior inside the model itself (xAI grok-4.20-multi-agent).",
  },
  {
    title: "Human-in-the-loop is a framework primitive",
    desc: "Permission modes and hooks (Claude Agent SDK), per-call approvals and strict resume (LangGraph 1.2), confirmation workflows (ADK Java 1.0), A2A input-required and auth-required task states.",
  },
];

const observability = [
  "Traces follow OpenTelemetry GenAI conventions (Development status). Claude Code, Codex and GitHub Copilot emit them (single source for the tool list).",
  "Managed evaluation: AgentCore Evaluations (GA 2026-03-31) and AgentCore A/B testing (GA 2026-06-17).",
  "Agent benchmarks in vendor launches: Agents' Last Exam, AutomationBench, OSWorld, Terminal-Bench.",
  "Stanford reports agent success on real-world tasks rose from 20% (2025) to 77.3% (single source). Treat it as direction, not a target for your use case.",
  "AWS added agent observability at re:Invent 2026: CloudWatch Observations (preview), CloudWatch Omni agent experiments and cost, AgentCore fleet cost visibility.",
];

const security = [
  {
    title: "Goal hijack is threat number one",
    desc: "OWASP Top 10 for Agentic Applications (2026) ranks ASI01 Agent Goal Hijack first: indirect prompt injection through email, documents and tickets. ASI02 is tool misuse; ASI10 is rogue agents.",
  },
  {
    title: "Model hardening alone does not solve prompt injection",
    desc: "The standard recommendation is defense in depth: least-privilege tools, policy enforced outside the model, human approval for high-risk actions.",
  },
  {
    title: "Tool permissioning",
    desc: "Policy engines outside agent code (AgentCore Policy, Cedar; AWS Greenlight in preview), permission modes per tool (Claude Agent SDK). MCP tool annotations are hints, not enforcement.",
  },
];

const identity = [
  {
    platform: "Microsoft",
    offering: "Entra Agent ID: agent identities as directory objects (GA reported April to May 2026); governance features need an Agent 365 license.",
  },
  {
    platform: "AWS",
    offering: "AgentCore Identity (GA October 2025). IAM for agents (preview, 2026-12-01): each agent or workload gets its own verifiable identity, usable in IAM policies and visible in CloudTrail; works with EKS, AgentCore Runtime and AgentCore Gateway. IAM Credential Broker (preview).",
  },
  {
    platform: "Google",
    offering: "Agent Identity, Agent Registry and Agent Gateway on the Gemini Enterprise Agent Platform (announced 2026-04-22).",
  },
];

const computerUse = [
  "The OSWorld human baseline (about 72%) was passed early in 2026.",
  "Claude Opus 5.5 reports 81.8% on OSWorld 2.1 (partial). Vendor-reported.",
  "Claude in Chrome went GA in August 2026. OpenAI positions GPT-6.1 Terra for fast visual reasoning and computer use.",
  "On AWS: AgentCore Browser (managed browser tool, GA with AgentCore). Nova Act is retained and HIPAA eligible.",
  "Governance: run browser agents in isolated sessions, restrict the sites they can reach, and require approval before submitting forms or payments.",
];

const reInvent = [
  { item: "Claude Managed Agents for Amazon Bedrock", status: "Preview", what: "AWS-operated Anthropic agent harness in your AWS account; IAM access control; data not shared with Anthropic." },
  { item: "AWS IAM for agents", status: "Preview", what: "Per-agent and per-workload identities in IAM policies and CloudTrail. EKS support in preview." },
  { item: "AWS Greenlight", status: "Preview", what: "Natural-language rules converted to deterministic rules, enforced outside the agent. Relationship to AgentCore Policy and Guardrails: unverified." },
  { item: "Amazon Bedrock Gateway and smart routing", status: "Gated preview", what: "Dollar spend limits per user, group or IAM role across Bedrock models; routing to the best-fit model in a family." },
  { item: "AgentCore connections", status: "Preview", what: "Simpler connection of agents to external tools." },
  { item: "AgentCore fleet cost visibility; AI Cost Governance", status: "Status not stated", what: "Cost per agent fleet and cost controls for AI usage." },
  { item: "CloudWatch Observations", status: "Preview", what: "Observability for agents inside CloudWatch." },
  { item: "AWS Continuum for agents", status: "Gated preview", what: "Discovers and secures AI agents in an AWS environment (shadow-agent discovery)." },
  { item: "AWS Ops Agent", status: "Renamed 2026-12-02", what: "Formerly AWS DevOps Agent (legacy name). Adds networking (preview), FinOps, AI workload ops, incident response." },
  { item: "Shared Kiro Crew", status: "Status not stated", what: "Team-shared agent workspace in Kiro with shared memory, skills and schedules." },
  { item: "AWS Context", status: "GA", what: "Context graph giving agents shared business definitions and traceable sources." },
  { item: "Amazon Ergo", status: "Available on Bedrock; open weights", what: "Amazon's first open-weight model, aimed at software engineering and agents; Bedrock price $1 / $3 per million input / output tokens." },
  { item: "Bedrock Managed Agents for OpenAI", status: "Public preview (single source)", what: "Managed agents for OpenAI models on Bedrock." },
];

const retired = [
  { name: "OpenAI Assistants API", status: "Retired 2026-08-26", replacement: "Responses API + Conversations API" },
  { name: "AutoGen", status: "Legacy; repo archived 2026-11-20 (single source)", replacement: "Microsoft Agent Framework" },
  { name: "Semantic Kernel (for agents)", status: "Legacy; fixes only", replacement: "Microsoft Agent Framework" },
  { name: "LangChain AgentExecutor", status: "Deprecated", replacement: "LangGraph" },
  { name: "Claude Code SDK", status: "Renamed (legacy name)", replacement: "Claude Agent SDK" },
  { name: "Google ADK 1.x (Python, Go, TypeScript)", status: "Superseded", replacement: "ADK 2.x" },
  { name: "MCP spec 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25", status: "Superseded", replacement: "MCP 2026-07-28 (stateless, server/discover)" },
  { name: "A2A v0.2 / v0.3", status: "Superseded", replacement: "A2A 1.0 (AAIF)" },
  { name: "Amazon Bedrock Agents", status: "Renamed Bedrock Agents Classic; reported in maintenance, no new customers after 2026-07-30 (secondary source; AWS notice not located)", replacement: "Amazon Bedrock AgentCore" },
  { name: "AWS DevOps Agent", status: "Renamed 2026-12-02", replacement: "AWS Ops Agent" },
  { name: "AWS Security Agent", status: "Absorbed 2026-06-17", replacement: "AWS Continuum" },
  { name: "Vertex AI (platform name)", status: "Renamed 2026-04-22", replacement: "Gemini Enterprise Agent Platform" },
  { name: "Gemini 2.5 Computer Use (preview)", status: "Shut down", replacement: "Gemini 4 models" },
  { name: "Extended thinking with budget_tokens (legacy)", status: "Not accepted on models after the 4.6 generation", replacement: "Adaptive thinking + effort" },
  { name: "temperature / top_p / top_k on Claude", status: "Removed in API version 2026-10-21", replacement: "Prompting and effort" },
  { name: "Claude 3.x and Claude Sonnet 4 model IDs in code samples", status: "Retired (Anthropic API and Bedrock)", replacement: "Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5" },
];

const vendorQuestions = [
  "Is this a workflow or an agent? Show me where the model decides the next step and where the steps are fixed.",
  "Which model and exact version does it call, how is the version pinned, and what happens when that model reaches end of life?",
  "Which MCP spec version and A2A version do you support? Do you support MCP 2026-07-28?",
  "What identity does the agent act under? Its own identity, the user's (on-behalf-of), or a shared service account?",
  "Where is tool permissioning enforced: in the prompt, in your code, or in a policy engine outside the model?",
  "Which actions require human approval, and can we change those thresholds without a release?",
  "How do you defend against indirect prompt injection from documents, email and tickets (OWASP ASI01)?",
  "Do you emit OpenTelemetry GenAI traces we can send to our own observability stack?",
  "How do you evaluate the agent: task success, tool-call accuracy, cost per task? Can we run your eval suite on our golden set?",
  "What does a task cost at our volume, and what spend limits and stop conditions exist?",
  "Which components are GA, which are preview, and which are on our cloud's HIPAA eligible list? Preview features are generally out of scope for PHI.",
  "Where does memory live, who can read it, how long is it kept, and how is it deleted?",
];

function SectionTitle({ icon: Icon, title, kind = "new" }: { icon: React.ElementType; title: string; kind?: "new" | "updated" }) {
  return (
    <CardTitle className="flex items-center gap-2 flex-wrap text-lg">
      <span className="flex items-center gap-2 min-w-0">
        <Icon className="w-5 h-5 text-primary shrink-0" />
        <span className="min-w-0 break-words">{title}</span>
      </span>
      <NewBadge kind={kind} />
    </CardTitle>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function AgenticWhatsNew() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic AI: What's New"
        subtitle={`The state of agents, protocols, frameworks and platforms as of ${AS_OF}`}
        badge="New · Dec 2026"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agentic AI", href: "/agentic/whats-new" },
          { label: "What's New", href: "/agentic/whats-new" },
        ]}
      >
        <div className="space-y-6" data-testid="agentic-whats-new">
          <div className="flex items-center gap-2 flex-wrap">
            <NewBadge />
            <span className="text-sm text-muted-foreground">
              Written for an AI leader. Items marked "single source" or "vendor-reported" are claims, not measurements.
            </span>
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <SectionTitle icon={ListChecks} title="What changed in 2026" />
            </CardHeader>
            <CardContent>
              <BulletList items={headlines} />
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-workflow-vs-agent">
            <CardHeader>
              <SectionTitle icon={GitBranch} title="Decision rule: workflow or agent" />
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Default to a workflow. Most production value comes from fixed workflows with model calls inside them.
                Choose an agent only when the path cannot be known in advance, and accept that agents cost more per task,
                are harder to test, and need tighter permissions.
              </p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Choose</TableHead>
                    <TableHead>When</TableHead>
                    <TableHead>Examples</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workflowVsAgent.map((r) => (
                    <TableRow key={r.choose}>
                      <TableCell className="font-medium">{r.choose}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{r.when}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{r.examples}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-cost-per-task">
            <CardHeader>
              <SectionTitle icon={Activity} title="Cost per task: the math to show a CFO" />
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Reliability compounds.</strong> Ten steps at 95% each finish correctly about 60% of the time (0.95 to the 10th power). Fewer steps, or a check at each step, beats a smarter model.
              </p>
              <p>
                <strong className="text-foreground">Worked example (illustrative volumes, list prices).</strong> An agent on Claude Sonnet 5.5 ($2 in / $10 out per 1M tokens) runs 10 steps, each reading 20K tokens and writing 1K. Input: 200K tokens = $0.40. Output: 10K tokens = $0.10. That is $0.50 per attempt; at a 60% success rate, about $0.83 per successful task.
              </p>
              <p>
                <strong className="text-foreground">Levers.</strong> Prompt caching (cache reads 0.05x input on Sonnet 5.5) cuts the repeated prefix; a hop limit and per-task spend cap bound the worst case; report cost per successful task, not cost per call.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-long-running">
            <CardHeader>
              <SectionTitle icon={Timer} title="Long-running work" />
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Agents that run for hours, or wait a day for a human approval, need checkpoints and resume. A run that
                lives only in process memory is lost on a crash, a deploy or a timeout.
              </p>
              <p>
                <strong className="text-foreground">Examples.</strong> LangGraph 1.2 strict resume; Google ADK 2.0
                Workflow Runtime; A2A input-required and auth-required task states; Claude Managed Agents (long-running
                tasks with memory stores); Temporal or AWS Step Functions callbacks (task tokens) for approval waits.
              </p>
              <p>
                <strong className="text-foreground">Ask the vendor:</strong> how does a run survive a crash or a
                day-long approval wait, and is that saved state stored in a service covered by our BAA?
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-protocols">
            <CardHeader>
              <SectionTitle icon={Network} title="Protocols" />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Status (Dec 2026)</TableHead>
                    <TableHead>What to know</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {protocols.map((p) => (
                    <TableRow key={p.name}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell className="text-sm">{p.status}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.detail}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-frameworks">
            <CardHeader>
              <SectionTitle icon={Boxes} title="Frameworks, SDKs and managed agent platforms (December 2026)" kind="updated" />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Framework</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {frameworks.map((f) => (
                    <TableRow key={f.name}>
                      <TableCell className="font-medium">
                        {f.name} {"isNew" in f && f.isNew ? <NewBadge className="ml-1" /> : null}
                      </TableCell>
                      <TableCell className="text-sm">{f.status}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{f.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border/50" data-testid="section-memory">
              <CardHeader>
                <SectionTitle icon={Brain} title="Memory" />
              </CardHeader>
              <CardContent>
                <BulletList items={memory} />
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="section-multi-agent">
              <CardHeader>
                <SectionTitle icon={Users} title="Multi-agent and human-in-the-loop" />
              </CardHeader>
              <CardContent className="space-y-3">
                {multiAgent.map((m) => (
                  <div key={m.title}>
                    <p className="text-sm font-medium">{m.title}</p>
                    <p className="text-sm text-muted-foreground">{m.desc}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50" data-testid="section-observability">
            <CardHeader>
              <SectionTitle icon={Activity} title="Agent observability and evaluation" />
            </CardHeader>
            <CardContent>
              <BulletList items={observability} />
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-security">
            <CardHeader>
              <SectionTitle icon={ShieldAlert} title="Agent security: prompt injection and tool permissioning" />
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {security.map((s) => (
                <div key={s.title} className="rounded-md border border-border/50 p-3">
                  <p className="text-sm font-medium mb-1">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-identity">
            <CardHeader>
              <SectionTitle icon={KeyRound} title="Agent identity" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Platform</TableHead>
                    <TableHead>Agent identity offering</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {identity.map((i) => (
                    <TableRow key={i.platform}>
                      <TableCell className="font-medium">{i.platform}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{i.offering}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground">
                Cross-cloud agent identity federation remains the main gap (single source). Ask of every agent: which
                identity did this action run under, and can we revoke it without breaking other agents?
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-computer-use">
            <CardHeader>
              <SectionTitle icon={MousePointerClick} title="Computer-use and browser agents" />
            </CardHeader>
            <CardContent>
              <BulletList items={computerUse} />
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-reinvent">
            <CardHeader>
              <SectionTitle icon={Cloud} title="AWS re:Invent 2026 agent announcements" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Announcement</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>What it is</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reInvent.map((r) => (
                    <TableRow key={r.item}>
                      <TableCell className="font-medium">{r.item}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs whitespace-nowrap">
                          {r.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{r.what}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground">
                Healthcare note: AWS Context, AWS Greenlight, Bedrock Gateway and Claude Managed Agents are not on the AWS
                HIPAA eligible services list (updated 2026-11-16). Do not use them with PHI until they are listed. Bedrock
                and AgentCore are on the list.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-retired">
            <CardHeader>
              <SectionTitle icon={Archive} title="Retired and renamed: update anything that still says these" />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Legacy name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Use instead</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {retired.map((r) => (
                    <TableRow key={r.name}>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{r.status}</TableCell>
                      <TableCell className="text-sm">{r.replacement}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-border/50" data-testid="section-vendor-questions">
            <CardHeader>
              <SectionTitle icon={HelpCircle} title="Questions to ask an agent vendor" />
            </CardHeader>
            <CardContent>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                {vendorQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <p className="text-xs text-muted-foreground">
            Sources: AI Industry Update December 2026 and Cloud AI Services Guide (both as of {AS_OF}). Items marked
            single source or secondary rest on one non-primary source; items the research could not confirm at all are omitted.
          </p>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
