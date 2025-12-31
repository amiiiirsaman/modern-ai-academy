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
  { useCase: "Simple, linear task or MVP", recommended: "Single-agent (basic or tool-using)" },
  { useCase: "Needs short-term context or conversation history", recommended: "Single-agent with memory" },
  { useCase: "Needs planning/sequencing, still one domain", recommended: "Single-agent with ReAct / planning pattern" },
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
    name: "ReAct Pattern",
    subtitle: "Reason + Act",
    icon: Brain,
    description: "The agent verbalizes its reasoning before actions for transparency and reliability.",
    benefits: ["Transparent decision-making", "Easier debugging and incident review", "Builds trust through visible reasoning", "Makes error logic visible for ops teams"],
    implementation: [
      "Structure prompts to require explicit thought output before action generation (e.g., \"Thought: ..., Action: ...\")",
      "Log reasoning steps as part of observability and audits"
    ],
    bestFor: "Complex tasks requiring auditable reasoning chains. Workflows where regulators or stakeholders want to see why an action was taken."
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
  description: "MCP is an emerging standard for structured and scalable tool use, ideal for flexible, context-aware applications.",
  benefits: [
    "Single protocol for multiple tools and services",
    "Dynamic tool discovery without hard-coded tool knowledge",
    "Two-way real-time communication (e.g., WebSocket-like flows)",
    "Standardized interfaces for easier integration and reuse"
  ],
  components: [
    { name: "MCP Hosts", desc: "Applications needing access to external data or tools (e.g., AI desktops, IDEs, custom UIs)" },
    { name: "MCP Clients", desc: "Components maintaining dedicated, one-to-one connections with MCP servers" },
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
      "Dynamic tool discovery and registration",
      "Persistent, two-way communication channels for richer interactions"
    ]
  }
};

const useCases = [
  {
    name: "Code Generation",
    pattern: "ReAct + Code Execution",
    description: "Agent reasons about requirements, writes code, executes tests, and iterates.",
    metrics: "Often reaches 70-90% accuracy on first attempt when combined with self-correction, depending on domain and evaluation method."
  },
  {
    name: "Data Analysis",
    pattern: "Tool Use + Reflection",
    description: "Agent accesses data sources, performs analysis, and reflects on findings.",
    metrics: "Can reduce manual analysis time significantly (e.g., 60-80%) in structured reporting scenarios."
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
      "Implement clear termination conditions (goal reached, max steps, confidence threshold)",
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
      "Differentiate read-only vs write-capable tools for safety"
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
          "Key patterns: ReAct (transparent reasoning), Reflection (self-improvement), Tool Use, Code Execution",
          "Model Context Protocol (MCP) is the emerging standard for scalable tool integration",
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">Core Single-Agent Patterns</h2>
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">{mcpDetails.title}</h2>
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
                    For single-agent systems expected to scale to many tools and data sources, MCP-style integration simplifies operations and evolution.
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">Single-Agent Best Practices</h2>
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
