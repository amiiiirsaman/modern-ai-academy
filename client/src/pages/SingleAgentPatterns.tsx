import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import FeatureList from "@/components/FeatureList";
import { Link } from "wouter";
import { 
  Bot, Brain, Wrench, Code, RefreshCw, Lightbulb, Target, Zap, Shield, 
  GitBranch, MessageSquare, CheckCircle, ArrowRight, Users, AlertTriangle
} from "lucide-react";

const routingGuide = [
  { useCase: "Steps are known in advance (intake, extract, check, route)", recommended: "Deterministic workflow with model calls inside (Step Functions, LangGraph graph)" },
  { useCase: "Path must be chosen at run time, one domain", recommended: "Single-agent (tool-calling loop)" },
  { useCase: "Needs short-term context or conversation history", recommended: "Single-agent with memory" },
  { useCase: "Needs planning/sequencing, still one domain", recommended: "Single-agent with a written plan and native tool calls" },
  { useCase: "Needs self-correction or review", recommended: "Single-agent with reflection pattern" },
  { useCase: "Multiple domains, many tools, complex workflows", recommended: "Consider multi-agent (coordinator / workers)" }
];

const architectureComponents = [
  {
    name: "LLM (Reasoning Engine)",
    description: "The Large Language Model serves as the reasoning engine driving all agent decision-making and planning.",
    details: ["Processes natural language", "Makes decisions", "Plans actions", "Generates responses"]
  },
  {
    name: "Tools (Environment Interaction)",
    description: "Tools enable the agent to interact with the environment and take concrete actions beyond text generation.",
    details: ["API connections", "Database and analytics access", "File and document operations", "External services and SaaS APIs"]
  },
  {
    name: "System Prompt (Behavior Guidance)",
    description: "The system prompt guides agent behavior by defining its role, capabilities, and constraints.",
    details: ["Role definition", "Capability boundaries", "Output format", "Behavioral and safety constraints"]
  }
];

const corePatterns = [
  {
    name: "Tool-Calling Loop (ReAct, 2026 form)",
    subtitle: "Reason + Act with native tools",
    icon: Brain,
    description: "The model reasons natively, calls structured tools, reads results and repeats until done. Reasoning is built into current flagships and steered by an effort setting.",
    benefits: ["Structured, schema-checked tool calls", "Tool-call log is a reliable audit trail", "Effort can be set per task to trade cost for depth", "Easier debugging and incident review"],
    implementation: [
      "Use native tool calling; set effort per task",
      "Log every tool call, its arguments and its result, plus policy decisions, as the audit trail. Thinking summaries are not a faithful audit record.",
      "Use text-parsed ReAct (Thought/Action prompts) only for models without native tools"
    ],
    bestFor: "Tasks where the next step depends on what the last tool returned. Regulated workflows where you must show which data the agent read and what it did."
  },
  {
    name: "Reflection Pattern",
    subtitle: "Self-Critique",
    icon: RefreshCw,
    description: "The agent reviews and critiques its own outputs to iteratively improve quality.",
    benefits: ["Self-improvement loops", "Higher quality outputs over naive one-pass responses", "Error and hallucination detection", "More consistent style and format"],
    implementation: [
      "Add a reflection step where the agent evaluates its own response against explicit criteria (accuracy, tone, completeness)",
      "Optionally run a second \"checker\" pass using the same or a smaller model"
    ],
    bestFor: "Content generation, code review, and quality-critical applications. Legal/medical drafts (still requiring human review) where extra caution is valuable."
  },
  {
    name: "Tool Use Pattern",
    subtitle: "Environment-Aware Agent",
    icon: Wrench,
    description: "The agent leverages external tools to extend capabilities beyond text generation.",
    benefits: ["Real-world actions (tickets, emails, updates)", "API and system integration", "Access to live and historical data", "Extended capabilities beyond the model's training corpus"],
    implementation: [
      "Define clear tool interfaces with structured input/output schemas",
      "Use explicit tool-calling protocols (function calling, MCP, or framework-specific tools)",
      "Enforce validation and safety checks before calling side-effecting tools"
    ],
    bestFor: "Tasks requiring external data, calculations, or system interactions. Enterprise workflows where agents must read and write to core systems."
  },
  {
    name: "Code Execution Pattern",
    subtitle: "Coding Agent",
    icon: Code,
    description: "The agent writes and executes code to perform computations or automate tasks.",
    benefits: ["Precise calculations and simulations", "Data manipulation and analysis", "Script automation and batch operations", "Reproducible results via logged code snippets"],
    implementation: [
      "Execute code in sandboxed environments with strict resource and security controls",
      "Log all code and outputs for debugging and audit",
      "Enforce language and library constraints"
    ],
    bestFor: "Data analysis and mathematical computations. ETL-style workflows, scripting, and automations. Technical users comfortable with code review."
  }
];

const mcpDetails = {
  title: "Model Context Protocol (MCP) for Tool Use",
  description: "MCP is the de facto standard for connecting agents to tools and data. Anthropic donated it to the Linux Foundation's Agentic AI Foundation (AAIF) on 2025-12-09; the current spec is 2026-07-28.",
  benefits: [
    "One protocol for many tools and services",
    "Discovery through the mandatory server/discover call, so agents need no hard-coded tool knowledge",
    "Stateless requests (no initialize handshake or session header; protocol version sent per request in _meta), so servers scale behind ordinary load balancers",
    "Standard interfaces that move between frameworks, clouds and clients"
  ],
  components: [
    { name: "MCP Hosts", desc: "Applications needing access to external data or tools (e.g., AI desktops, IDEs, custom UIs)" },
    { name: "MCP Clients", desc: "Components inside the host that send requests to one MCP server each" },
    { name: "MCP Servers", desc: "Lightweight servers exposing specific functionalities (tools, data sources) via MCP" }
  ],
  comparison: {
    traditional: [
      "One integration per tool",
      "Hard-coded tool knowledge in the agent or app",
      "Simple request-response pattern"
    ],
    mcp: [
      "Single protocol, many tools behind it",
      "Discovery via server/discover",
      "Stateless requests that scale horizontally"
    ]
  }
};

const useCases = [
  {
    name: "Code Generation",
    pattern: "ReAct + Code Execution",
    description: "Agent reasons about requirements, writes code, executes tests, and iterates.",
    metrics: "Measure against a pre-pilot baseline on a golden set (tests passed, reviewer rework)."
  },
  {
    name: "Data Analysis",
    pattern: "Tool Use + Reflection",
    description: "Agent accesses data sources, performs analysis, and reflects on findings.",
    metrics: "Measure against a pre-pilot baseline on a golden set (analyst hours, error rate)."
  },
  {
    name: "Document Writing",
    pattern: "Reflection + Tool Use",
    description: "Agent drafts content, critiques it, retrieves references, and improves iteratively.",
    metrics: "Quality scores (fluency, structure, factual alignment) typically improve when reflection loops are added."
  },
  {
    name: "Task Automation",
    pattern: "Tool Use + Code Execution",
    description: "Agent orchestrates tools and scripts to automate complex workflows.",
    metrics: "Can handle a large share of routine tasks, with humans focusing on exceptions and approvals."
  }
];

const bestPractices = [
  {
    category: "System Prompt Design",
    icon: MessageSquare,
    practices: [
      "Define a clear role and personality for the agent",
      "Specify explicit constraints and boundaries (what it must not do)",
      "Include examples of expected behavior and edge cases",
      "Structure output format requirements (JSON, markdown, schemas)"
    ]
  },
  {
    category: "Loop Management",
    icon: RefreshCw,
    practices: [
      "Implement clear termination conditions (goal reached, max steps, a required check passes or fails)",
      "Set maximum iteration limits to prevent infinite loops",
      "Monitor for stuck states and repetitive behavior",
      "Add timeouts and fallbacks for safety"
    ]
  },
  {
    category: "Tool Integration",
    icon: Wrench,
    practices: [
      "Design clear tool interfaces with input/output schemas",
      "Validate inputs before tool execution and sanitize responses",
      "Handle tool failures gracefully with retries and backoff",
      "Write gate: read-only tools run freely; every write needs a policy check outside the model and, for consequential writes, human approval"
    ]
  },
  {
    category: "Context, Budget and Identity",
    icon: Zap,
    practices: [
      "Context engineering: give the agent only the instructions, documents and tools the task needs",
      "Compact or summarize history on long tasks, and checkpoint state so a run can resume",
      "Set a budget per task (tokens, tool calls, hop limit) and track cost per successful task",
      "Give each agent its own identity and least-privilege credentials (AgentCore Identity, Entra Agent ID), never a shared service account"
    ]
  },
  {
    category: "Security",
    icon: Shield,
    practices: [
      "Execute code in sandboxed environments with strict resource limits",
      "Validate and sanitize all user and tool inputs",
      "Apply least-privilege access to all connected systems",
      "Implement proper error handling and observability for security incidents"
    ]
  }
];

const whenToEvolve = [
  "You need multiple domain-specialist agents (e.g., finance, legal, ops)",
  "You want clearer separation of duties (maker vs checker, executor vs governor)",
  "You have many tools and systems with different ownership and governance",
  "Latency, cost, or complexity of a \"do-everything\" agent become bottlenecks"
];

export default function SingleAgentPatterns() {
  return (
    <PageLayout>
      <ContentPage
        title="Single-Agent Design"
        subtitle="Master single-agent architecture - the best starting point for most agentic AI use cases before adding multi-agent complexity."
        badge="Core Agent Concepts"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/single-agent" },
          { label: "Single-Agent Design", href: "/architecture/single-agent" },
        ]}
      >
        <TLDRBox points={[
          "A single agent is usually the best starting point: one LLM-driven reasoning engine + system prompt + tools",
          "Single-agent is ideal when one agent can handle understanding, planning, acting, and reflecting without overwhelming complexity",
          "Decide first: if the steps are known, build a workflow with model calls inside it. Use an agent only when the path must be chosen at run time",
          "Key patterns: native tool-calling loop, Reflection, Tool Use, Code Execution",
          "MCP is the de facto tool-integration standard (Linux Foundation AAIF; spec 2026-07-28, stateless)",
          "Read-only tools run freely; writes need policy checks outside the model and human approval",
          "Switch to multi-agent only when you need specialized roles, strict separation of duties, or large-scale orchestration"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-400" />
            When Single-Agent Is Ideal (vs Multi-Agent)
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this as a quick routing guide before going deep into the architecture.
          </p>

          <Card className="border-border/50 mb-6">
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-routing-guide">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Use Case Characteristic</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Recommended Pattern</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routingGuide.map((row, idx) => (
                      <tr key={idx} className="border-b border-border/30 last:border-0">
                        <td className="py-3 px-4 text-muted-foreground">{row.useCase}</td>
                        <td className="py-3 px-4">
                          <Badge variant={row.recommended.includes("multi-agent") ? "outline" : "secondary"} className="text-xs">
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
              <p className="text-muted-foreground">
                <strong className="text-foreground">Single-agent is ideal</strong> when one agent can realistically handle understanding, planning, acting, and reflecting without overwhelming complexity or governance requirements. Switch to multi-agent when you need specialized roles, strict separation of duties, or large-scale orchestration.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <GitBranch className="w-6 h-6 text-purple-400" />
            First Decision: Workflow or Agent? <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2"><CardTitle className="text-lg">Workflow (default)</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                The steps are known: intake, extract, check against rules, route. Build a deterministic workflow
                (Step Functions, a LangGraph graph) and put model calls inside individual steps. Cheaper, testable and
                easier to audit. Most production value in 2026 still comes from workflows.
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2"><CardTitle className="text-lg">Agent</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                The path must be chosen at run time: which records to pull, which policy applies, what to ask next.
                Use a single agent with a bounded tool set, a budget and a write gate. Move to multi-agent only when
                one agent cannot hold the tools or the separation of duties.
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-emerald-400" />
            The Write Gate, with a Payer Example <NewBadge />
          </h2>
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardContent className="pt-6 space-y-3 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Rule:</strong> read-only tools (policy lookup, claims history, document search) run freely.
                Any write (claim adjustment, letter to a member or provider, case update) passes a policy check outside the model
                (for example AgentCore Policy in Cedar) and then human approval.
              </p>
              <p>
                <strong className="text-foreground">Example:</strong> a single agent assembles a prior-auth or appeal packet. It reads the
                medical policy, the claims history and the clinical notes, maps evidence to each policy criterion, and drafts a summary
                with citations. A nurse reviewer approves or edits it; the agent cannot issue a determination. The tool-call log shows
                exactly which records it read.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link href="/implementation/security">
                  <Badge className="cursor-pointer bg-purple-500/20 text-purple-300 flex items-center gap-1" data-testid="link-security">Security and Safety <ArrowRight className="w-3 h-3" /></Badge>
                </Link>
                <Link href="/operations/hitl">
                  <Badge className="cursor-pointer bg-purple-500/20 text-purple-300 flex items-center gap-1" data-testid="link-hitl">Human-in-the-Loop <ArrowRight className="w-3 h-3" /></Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        <Tabs defaultValue="architecture" className="mb-12">
          <TabsList className="grid w-full grid-cols-5 mb-6" data-testid="single-agent-tabs">
            <TabsTrigger value="architecture" data-testid="tab-architecture">Architecture</TabsTrigger>
            <TabsTrigger value="patterns" data-testid="tab-patterns">Core Patterns</TabsTrigger>
            <TabsTrigger value="mcp" data-testid="tab-mcp">MCP Protocol</TabsTrigger>
            <TabsTrigger value="usecases" data-testid="tab-usecases">Use Cases</TabsTrigger>
            <TabsTrigger value="practices" data-testid="tab-practices">Best Practices</TabsTrigger>
          </TabsList>

          <TabsContent value="architecture">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Basic Single-Agent Architecture</h2>
              <p className="text-muted-foreground mb-6">
                The fundamental single-agent architecture consists of three core components working together to enable autonomous task completion.
              </p>

              <div className="grid gap-6 md:grid-cols-3 mb-8">
                {architectureComponents.map((component) => (
                  <Card key={component.name} className="border-border/50" data-testid={`card-component-${component.name.toLowerCase().replace(/[^a-z]/g, '')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{component.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{component.description}</p>
                      <div className="space-y-1">
                        {component.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-3 h-3 text-green-400" />
                            <span className="text-muted-foreground">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-yellow-500/30 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">A Robust Single-Agent Design</h4>
                      <p className="text-sm text-muted-foreground">
                        A robust single-agent design simply combines: <strong className="text-foreground">LLM + system prompt + tools (+ optional memory)</strong> in a tight loop. This combination handles the vast majority of production use cases before you need multi-agent complexity.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="patterns">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Core Single-Agent Patterns <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                These foundational patterns can be combined to create sophisticated agent behaviors. Each pattern addresses specific challenges in autonomous task completion.
              </p>

              <div className="space-y-6 mb-8">
                {corePatterns.map((pattern) => (
                  <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${pattern.name.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                          <pattern.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <div>{pattern.name}</div>
                          <div className="text-sm font-normal text-muted-foreground">{pattern.subtitle}</div>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{pattern.description}</p>
                      
                      <div className="grid gap-4 md:grid-cols-3">
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Benefits</h5>
                          <ul className="space-y-1">
                            {pattern.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Implementation</h5>
                          <ul className="space-y-1">
                            {pattern.implementation.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <ArrowRight className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Best For</h5>
                          <p className="text-sm text-muted-foreground">{pattern.bestFor}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="mcp">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">{mcpDetails.title} <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">{mcpDetails.description}</p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-cyan-400" />
                      Key Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mcpDetails.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-purple-400" />
                      MCP Components
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mcpDetails.components.map((comp, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{comp.name}</h5>
                          <p className="text-sm text-muted-foreground">{comp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-blue-500/30 bg-blue-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-semibold mb-4">MCP vs Traditional Tool Integration</h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h5 className="text-sm font-medium mb-2 text-muted-foreground">Traditional (Function Calling)</h5>
                      <ul className="space-y-1">
                        {mcpDetails.comparison.traditional.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-orange-400">-</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-2 text-cyan-400">MCP Protocol</h5>
                      <ul className="space-y-1">
                        {mcpDetails.comparison.mcp.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-3 h-3 text-cyan-400 mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border/50">
                    For single-agent systems expected to scale to many tools and data sources, MCP simplifies operations and evolution.
                    Security caveat: MCP tool annotations (such as read-only or destructive) are hints from the server, not enforcement.
                    Enforce permissions in your own gateway or policy layer, and allow only vetted, pinned MCP servers.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="usecases">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Single-Agent Use Cases (Pattern Combinations)</h2>
              <p className="text-muted-foreground mb-6">
                See how different patterns combine to solve real-world problems with single-agent architectures.
              </p>

              <div className="grid gap-4 md:grid-cols-2 mb-8">
                {useCases.map((useCase, idx) => (
                  <Card key={idx} className="border-border/50" data-testid={`card-usecase-${useCase.name.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg">{useCase.name}</CardTitle>
                        <Badge className="bg-purple-500/20 text-purple-300 text-xs">{useCase.pattern}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
                      <div className="text-xs text-muted-foreground bg-muted/30 rounded p-2">
                        {useCase.metrics}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-yellow-500/30 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <p className="text-sm text-muted-foreground">
                      Each of these can start as a single agent and later be split into multiple agents (e.g., writer + reviewer) once complexity grows.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="practices">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Single-Agent Best Practices <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                Follow these guidelines to build reliable, efficient, and secure single-agent systems.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                {bestPractices.map((category) => (
                  <Card key={category.category} className="border-border/50" data-testid={`card-practice-${category.category.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <category.icon className="w-5 h-5 text-purple-400" />
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {category.practices.map((practice, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                            <span>{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Users className="w-6 h-6 text-orange-400" />
            When to Move Beyond Single-Agent
          </h2>
          <p className="text-muted-foreground mb-6">
            Despite its power, single-agent architecture is not always enough. Consider evolving to multi-agent systems when:
          </p>

          <div className="grid gap-3 mb-6">
            {whenToEvolve.map((reason, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-orange-500/20 bg-orange-500/5">
                <AlertTriangle className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{reason}</span>
              </div>
            ))}
          </div>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="text-muted-foreground">
                  At that point, move to the <strong className="text-foreground">Multi-Agent Systems</strong> page for coordinator, supervisor, and evaluator patterns that extend these single-agent foundations.
                </p>
                <Link href="/architecture/multi-agent">
                  <Badge className="cursor-pointer hover:bg-purple-500/30 flex items-center gap-1 bg-purple-500/20 text-purple-300" data-testid="link-multi-agent">
                    Multi-Agent Systems <ArrowRight className="w-3 h-3" />
                  </Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
