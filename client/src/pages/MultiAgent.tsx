import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Link } from "wouter";
import { 
  Bot, Brain, Wrench, Database, FileText, Users, ArrowRight, Network, Code, 
  Zap, MessageSquare, Target, CheckCircle, AlertTriangle, Shield, BarChart3,
  GitBranch, Lightbulb, Route, Scale
} from "lucide-react";

const routingGuide = [
  { situation: "Single domain, few tools, simple flows", recommended: "Single agent (tool-using, maybe reflection)" },
  { situation: "One domain but complex reasoning", recommended: "Single agent with ReAct / planning" },
  { situation: "Multiple distinct domains (e.g., medical policy, clinical criteria, member letters)", recommended: "Multi-agent with coordinator + specialists" },
  { situation: "Need clear separation of duties (maker/checker, risk)", recommended: "Multi-agent with evaluator / overseer" },
  { situation: "Many tools, different owners, complex workflows", recommended: "Multi-agent with orchestrator and router" },
  { situation: "Need per-role governance and independent releases", recommended: "Multi-agent with separately deployed agents" }
];

const corePatterns = [
  {
    name: "Orchestrator / Supervisor",
    icon: Network,
    description: "One agent plans and delegates to specialists.",
    bestFor: "Complex workflows decomposable into steps. Problems that need distinct specialists with different tools and permissions (e.g., policy retrieval, clinical criteria, letter drafting).",
    antiPattern: "Very simple flows that could be solved by a single tool-using agent."
  },
  {
    name: "Router",
    icon: Route,
    description: "An agent routes each request to the best specialist.",
    bestFor: "Many independent specialists exist and you want a single entry point.",
    antiPattern: "Requests that need multiple specialists to collaborate."
  },
  {
    name: "Maker-Checker / Evaluator",
    icon: Scale,
    description: "One agent produces, another validates.",
    bestFor: "Legal, compliance, finance, and safety-critical domains.",
    antiPattern: "Low-stakes content where validation overhead isn't justified."
  },
  {
    name: "Message Bus",
    icon: MessageSquare,
    description: "Agents communicate via structured messages on a central bus.",
    bestFor: "Decoupled agents running in different services or clouds. Strong observability and replay needs.",
    antiPattern: "Simple, tightly-coupled agent pairs."
  }
];

const failureModes = [
  {
    mode: "Ping-pong loops between agents",
    mitigation: "Max hop counts, explicit termination rules, correlation checks."
  },
  {
    mode: "Conflicting outputs from agents",
    mitigation: "Evaluator/judge agent with tie-breaking rules; clear source precedence."
  },
  {
    mode: "Orchestrator becomes a new \"god agent\"",
    mitigation: "Keep orchestrator focused on coordination, push domain logic into specialists."
  },
  {
    mode: "Unbounded fan-out / cost explosions",
    mitigation: "Limits on parallel calls per request, cost budgets per task, caching."
  }
];

const bestPracticesChecklist = [
  "2-3 specialized agents, each with one responsibility",
  "One orchestrator with a well-specified system prompt for planning and delegation",
  "Clear, structured message formats (including correlation IDs)",
  "Parallel execution for independent tasks; sequential for dependent ones",
  "One trace ID per task across every agent, with per-agent spans and metrics",
  "Role-based access to tools (who can read vs write; who can approve)",
  "Explicit criteria for when to fall back (e.g., escalate to human, retry, or change strategy)"
];

const useCaseArchitecture = [
  { name: "Intake and Classification", desc: "Reads the appeal or prior-auth request, extracts member, codes and dates; read-only tools", icon: FileText },
  { name: "Medical Policy Retrieval", desc: "Finds the plan's applicable medical policy and version, with citations; read-only", icon: Database },
  { name: "Clinical Criteria Check", desc: "Compares submitted clinical facts to each policy criterion; no write tools", icon: Brain },
  { name: "Letter Drafter", desc: "Drafts the determination letter from approved findings; can create drafts only", icon: FileText },
  { name: "Maker-Checker Reviewer", desc: "Independent agent that checks citations, criteria mapping and letter against policy", icon: Scale },
  { name: "Human Approver (mandatory)", desc: "Clinician reviews and signs any adverse determination; the system cannot issue one alone", icon: Users },
];

const workflowSteps = [
  { step: "Intake", desc: "A provider appeal arrives (fax or portal). The intake agent extracts member, procedure codes, dates and attached clinical notes, and classifies the case type." },
  { step: "Policy retrieval", desc: "The policy agent retrieves the plan's medical policy in force on the date of service and returns the exact criteria with citations." },
  { step: "Criteria check", desc: "The clinical criteria agent maps each criterion to evidence in the notes: met, not met, or missing, with page references." },
  { step: "Draft", desc: "If every criterion is met, the letter drafter prepares an approval. Otherwise it drafts a request for information or a proposed denial, as a draft only." },
  { step: "Check", desc: "The reviewer agent independently verifies citations and criteria mapping and flags disagreements." },
  { step: "Human decision", desc: "A clinician approves, edits or overturns. No adverse determination leaves the system without a named human approver, and the full trace is kept for audit." },
];

export default function MultiAgent() {
  return (
    <PageLayout>
      <ContentPage
        title="Multi-Agent Systems"
        subtitle="Building collaborative agent architectures where specialized agents work together to solve complex problems."
        badge="Core Agent Concepts"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/multi-agent" },
          { label: "Multi-Agent Systems", href: "/architecture/multi-agent" },
        ]}
      >
        <p className="text-muted-foreground mb-8">
          Multi-agent systems are architectures where multiple specialized agents collaborate under coordination to solve problems that are too complex, risky, or cross-domain for a single agent.
        </p>

        <TLDRBox points={[
          "Multi-agent systems use specialized agents that collaborate on complex problems",
          "Start with 2-3 agents with clear, single responsibilities before adding complexity",
          "The orchestrator's system prompt is critical; invest time crafting coordination instructions",
          "Use parallel workflows for independent tasks, sequential for dependent tasks or approvals",
          "Multi-agent runs multiply tokens: set a per-task budget and hop limit, and give each agent its own identity",
          "Use A2A 1.0 only across team or vendor boundaries; inside one codebase use subagents"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-400" />
            When to Choose Multi-Agent vs Single-Agent
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this table to decide whether to stay with a single agent or move to a multi-agent design.
          </p>

          <Card className="border-border/50 mb-6">
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-routing-guide">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Situation / Requirement</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Recommended Pattern</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routingGuide.map((row, idx) => (
                      <tr key={idx} className="border-b border-border/30 last:border-0">
                        <td className="py-3 px-4 text-muted-foreground">{row.situation}</td>
                        <td className="py-3 px-4">
                          <Badge variant={row.recommended.includes("Multi-agent") ? "default" : "secondary"} className="text-xs">
                            {row.recommended}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-purple-400 mt-1" />
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Principle:</strong> Start with a single agent; move to multi-agent when complexity, specialization, or governance requirements justify the additional overhead.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-blue-400" />
            Core Multi-Agent Patterns
          </h2>
          <p className="text-muted-foreground mb-6">
            These patterns reflect how real-world multi-agent systems are commonly structured.
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-8">
            {corePatterns.map((pattern) => (
              <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${pattern.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                      <pattern.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    {pattern.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{pattern.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground"><strong className="text-foreground">Best for:</strong> {pattern.bestFor}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-3 h-3 text-orange-400 mt-1 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground"><strong className="text-foreground">Anti-pattern:</strong> {pattern.antiPattern}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Tabs defaultValue="usecase" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 mb-6" data-testid="multi-agent-tabs">
            <TabsTrigger value="usecase" data-testid="tab-usecase">Use Case Example</TabsTrigger>
            <TabsTrigger value="implementation" data-testid="tab-implementation">Implementation</TabsTrigger>
            <TabsTrigger value="messagebus" data-testid="tab-messagebus">Message Bus</TabsTrigger>
            <TabsTrigger value="other" data-testid="tab-other">Other Patterns</TabsTrigger>
          </TabsList>

          <TabsContent value="usecase">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground flex flex-wrap items-center gap-2">Use Case: Health Plan Appeal Review <NewBadge kind="updated" /></h3>
              <p className="text-muted-foreground mb-6">
                A multi-agent design for provider appeals (the same shape fits prior authorization review). Each specialist has its own tools and permissions; only the human approver can issue an adverse determination.
              </p>

              <h4 className="font-medium mb-4">Architecture Components</h4>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {useCaseArchitecture.map((comp) => (
                  <Card key={comp.name} className="border-border/50">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <comp.icon className="w-4 h-4 text-purple-400" />
                        <span className="font-medium text-sm">{comp.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{comp.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h4 className="font-medium mb-4">Workflow: Collaborative Process</h4>
              <div className="space-y-3">
                {workflowSteps.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-lg border border-border/50 bg-muted/30">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{item.step}</h5>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="implementation">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Specialist Agents (Implementation) <NewBadge kind="updated" /></h3>
              <p className="text-muted-foreground mb-6">
                Each specialist gets only the tools its role needs. That separation, not "more intelligence", is the reason to use multiple agents.
              </p>

              <Card className="border-border/50 mb-6">
                <CardContent className="pt-6">
                  <pre className="text-xs overflow-x-auto bg-muted/50 p-4 rounded-lg">
{`from strands import Agent, tool
from strands.models import BedrockModel

MODEL = BedrockModel(model_id="<your-claude-sonnet-5-5-bedrock-model-id>")  # placeholder

# Policy agent: read-only access to the plan's medical policy library
@tool
def retrieve_medical_policy(procedure_code: str, plan_id: str, date_of_service: str) -> dict:
    """Return the medical policy in force on the date of service, with criteria and citation."""
    return policy_library.lookup(procedure_code, plan_id, date_of_service)

policy_agent = Agent(
    model=MODEL,
    system_prompt="""Find the medical policy that applies to this request.
    Return each coverage criterion verbatim with its policy ID, version and section.""",
    tools=[retrieve_medical_policy],
)

# Clinical criteria agent: compares evidence to criteria; it has NO write tools
@tool
def read_clinical_notes(case_id: str) -> list:
    """Return OCR text of the clinical notes attached to the case, with page numbers."""
    return case_store.notes(case_id)

criteria_agent = Agent(
    model=MODEL,
    system_prompt="""For each criterion, answer met, not met, or missing,
    and cite the page of the clinical notes that supports your answer.""",
    tools=[read_clinical_notes],
)`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-8">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Implementation tip:</strong> Start with 2-3 specialized agents before adding more; each should have a clear, single responsibility and its own permissions.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mb-4 text-foreground">Coordinator: Workflow First <NewBadge kind="updated" /></h3>
              <p className="text-muted-foreground mb-6">
                The appeal steps are fixed, so the recommended default is a workflow in code that calls each agent in order and stops for a human. Use a model-driven orchestrator (specialists wrapped as tools) only when the path truly varies per case.
              </p>

              <Card className="border-border/50 mb-6">
                <CardContent className="pt-6">
                  <pre className="text-xs overflow-x-auto bg-muted/50 p-4 rounded-lg">
{`drafter = Agent(
    model=MODEL,
    system_prompt="Draft a determination letter from the approved findings. Cite the policy section for every reason.",
    tools=[create_letter_draft],  # writes a DRAFT only; it cannot send
)
reviewer = Agent(
    model=MODEL,
    system_prompt="Check every citation and criterion mapping against the policy text. List each disagreement.",
)

def review_appeal(case_id: str, trace_id: str) -> dict:
    # Fixed sequence = a workflow. Code, not the model, decides the order.
    # intake_agent is defined like policy_agent above, with read-only tools.
    case = intake_agent(f"Extract and classify case {case_id}")
    policy = policy_agent(f"Find the policy for: {case}")
    findings = criteria_agent(f"Case {case_id}. Criteria: {policy}")
    draft = drafter(f"Findings: {findings}")
    check = reviewer(f"Policy: {policy} | Findings: {findings} | Draft: {draft}")

    # Mandatory human step: nothing adverse is issued without a clinician.
    return human_review_queue.submit(
        case_id=case_id,
        trace_id=trace_id,  # one trace across every agent for audit
        draft=str(draft),
        reviewer_notes=str(check),
        requires_clinician=True,
    )`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/30 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Implementation tip:</strong> Keep the coordinator boring: code for the order, agents for the judgment inside each step.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        If you do let a model orchestrate, wrap each specialist as a tool that returns str(result), cap hops and spend per task, and keep the human approval step in code.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="messagebus">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Message Bus & Agent Messaging Pattern</h3>
              <p className="text-muted-foreground mb-6">
                For larger systems, agents often communicate via a message bus using structured messages.
              </p>

              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Best For</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                        <span>Decoupled agents running in different services or clouds</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                        <span>Strong observability and replay needs (compliance, debugging)</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Key Concepts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentMessage</strong>: Structured requests between agents</li>
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentResponse</strong>: Standardized responses</li>
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentMessageBus</strong>: Central coordinator for messages and responses</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    The message bus pattern illustrates registration of agent handlers, sending messages with correlation_id, and retrieving the full conversation for a given correlation_id. This can later be backed by Kafka, EventBridge, or other event systems for production.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="other">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Other Multi-Agent Patterns</h3>
              <p className="text-muted-foreground mb-6">
                Router and maker-checker are covered in Core Patterns above.
              </p>

              <div className="space-y-4">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-400" />
                      Debate / Judge Pattern <NewBadge kind="updated" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Several agents propose answers; a judge agent selects or synthesizes the final result. Useful for ambiguous reasoning where diverse proposals help. It multiplies cost, so reserve it for high-value decisions.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-blue-400" />
                      Swarm (Handoffs) <NewBadge />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A different idea from debate: in Strands and other SDKs, a Swarm is a set of agents that hand control to each other, with the model choosing who goes next. See <Link href="/services/strands" className="text-purple-400 underline">Strands Agents</Link>.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-400" />
            Common Failure Modes & Mitigations
          </h2>
          <p className="text-muted-foreground mb-6">
            Multi-agent systems introduce new ways to fail; call them out explicitly.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {failureModes.map((item, idx) => (
              <Card key={idx} className="border-orange-500/20 bg-orange-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    {item.mode}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Mitigation:</strong> {item.mitigation}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12" data-testid="section-cost-control">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-cyan-400" />
            Cost and Control <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                <h4 className="font-medium text-foreground mb-2">Tokens multiply</h4>
                Each agent re-reads its own context, so multi-agent runs multiply tokens. Set a per-task budget and a hop limit, and report cost per successful task.
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                <h4 className="font-medium text-foreground mb-2">Subagents vs A2A</h4>
                Use A2A 1.0 only across team or vendor boundaries. Inside one codebase use subagents: Claude Agent SDK, ADK 2.0 graphs, LangGraph, Microsoft Agent Framework workflows.
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                <h4 className="font-medium text-foreground mb-2">Identity and approval</h4>
                Give each agent its own identity and require human approval for writes. HITL is now a framework primitive: permission modes and hooks (Claude Agent SDK), per-call approvals (LangGraph 1.2), A2A input-required and auth-required task states.
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" data-testid="section-evaluate-multi-agent">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            How to Evaluate a Multi-Agent System <NewBadge />
          </h2>
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6 space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Why use multiple agents at all:</strong> context isolation (each agent sees only what its step needs) and per-role permissions. Not "more intelligence". If neither benefit applies, one agent or a workflow is cheaper and easier to audit.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Errors compound across hops.</strong> A small error rate per agent becomes a large one end to end, so measure the whole system, not each agent alone:
              </p>
              <ul className="space-y-2">
                {[
                  "End-to-end task success on a labeled golden set (for appeals: correct determination and correct citations)",
                  "Trajectory and handoff correctness: right agent, right order, right information passed",
                  "Tool-call accuracy: right tool, valid arguments, no forbidden calls",
                  "Cost and latency per successful task, not per call",
                  "Human override rate at the approval step, tracked over time",
                ].map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Tracing:</strong> record each agent as an OpenTelemetry GenAI invoke_agent span and each tool call as execute_tool, all under one trace ID per case. The GenAI conventions are still Development status, not Stable, so pin the version you emit.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Best Practices Checklist
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this as a design checklist when building multi-agent systems.
          </p>

          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="grid gap-3 md:grid-cols-2">
                {bestPracticesChecklist.map((practice, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{practice}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRight className="w-6 h-6 text-purple-400" />
            Where to Go Next
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/architecture/single-agent">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Single-Agent Design</h4>
                  <p className="text-sm text-muted-foreground">
                    If your use case is simpler or early-stage, review single-agent patterns and start there.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/architecture/gateways">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Gateway Patterns</h4>
                  <p className="text-sm text-muted-foreground">
                    For integration and front-door concerns, explore gateway patterns.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/implementation/security">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Security & Guardrails</h4>
                  <p className="text-sm text-muted-foreground">
                    For safety and reliability, move into security and testing.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
