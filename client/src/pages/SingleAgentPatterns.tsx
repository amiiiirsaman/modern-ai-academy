import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Bot, Brain, Wrench, Code, RefreshCw, Lightbulb, Target, Zap, Shield, GitBranch, MessageSquare, CheckCircle, ArrowRight } from "lucide-react";

const corePatterns = [
  {
    name: "ReAct Pattern",
    icon: Brain,
    description: "Reason and Act - verbalizes reasoning before actions for transparency and reliability",
    benefits: ["Transparent decision-making", "Easier debugging", "Builds trust", "Visible error logic"],
    implementation: "Structure prompts to require explicit thought output before action generation",
    useCase: "Complex tasks requiring auditable reasoning chains"
  },
  {
    name: "Reflection Pattern",
    icon: RefreshCw,
    description: "Agent reviews and critiques its own outputs to improve quality iteratively",
    benefits: ["Self-improvement", "Higher quality outputs", "Error detection", "Reduced hallucinations"],
    implementation: "Add reflection step where agent evaluates its response against criteria",
    useCase: "Content generation, code review, quality-critical applications"
  },
  {
    name: "Tool Use Pattern",
    icon: Wrench,
    description: "Agent leverages external tools to extend capabilities beyond text generation",
    benefits: ["Real-world actions", "API integration", "Data access", "Extended capabilities"],
    implementation: "Define clear tool interfaces with structured input/output schemas",
    useCase: "Tasks requiring external data, calculations, or system interactions"
  },
  {
    name: "Code Execution Pattern",
    icon: Code,
    description: "Agent writes and executes code to perform computations or automate tasks",
    benefits: ["Precise calculations", "Data manipulation", "Automation", "Reproducible results"],
    implementation: "Execute code in sandboxed environments with security controls",
    useCase: "Data analysis, mathematical computations, script automation"
  }
];

const agenticLoopPhases = [
  { phase: "Observe", description: "Receive user requests or observe environmental changes", icon: Target },
  { phase: "Think", description: "LLM reasons about observations, breaks down goals, decides actions", icon: Brain },
  { phase: "Act", description: "Execute chosen actions through tool use or response generation", icon: Zap },
  { phase: "Repeat", description: "Loop continues, building on previous observations and actions", icon: RefreshCw }
];

const architectureComponents = [
  {
    name: "LLM (Reasoning Engine)",
    description: "The Large Language Model serves as the reasoning engine driving all agent decision-making and planning",
    details: ["Processes natural language", "Makes decisions", "Plans actions", "Generates responses"]
  },
  {
    name: "Tools (Environment Interaction)",
    description: "Tools enable the agent to interact with the environment and take concrete actions beyond text generation",
    details: ["API connections", "Database access", "File operations", "External services"]
  },
  {
    name: "System Prompt (Behavior Guidance)",
    description: "The system prompt guides agent behavior by defining its role, capabilities, and constraints",
    details: ["Role definition", "Capability boundaries", "Output format", "Behavioral constraints"]
  }
];

const mcpDetails = {
  title: "Model Context Protocol (MCP)",
  description: "An emerging standard for structured and scalable tool use, ideal for flexible, context-aware applications",
  benefits: [
    "Single protocol for multiple tools and services",
    "Dynamic tool discovery without hard-coded knowledge",
    "Two-way real-time communication (like WebSockets)",
    "Standardized interfaces for easier integration"
  ],
  components: [
    { name: "MCP Hosts", desc: "Applications needing access to external data or tools (e.g., Claude Desktop, AI-driven IDEs)" },
    { name: "MCP Clients", desc: "Maintain dedicated, one-to-one connections with MCP servers" },
    { name: "MCP Servers", desc: "Lightweight servers exposing specific functionalities via MCP" }
  ]
};

const useCases = [
  {
    name: "Code Generation",
    pattern: "ReAct + Code Execution",
    description: "Agent reasons about requirements, writes code, executes tests, and iterates",
    metrics: "70-90% accuracy on first attempt with self-correction"
  },
  {
    name: "Data Analysis",
    pattern: "Tool Use + Reflection",
    description: "Agent accesses data sources, performs analysis, reflects on findings",
    metrics: "Reduces analysis time by 60-80%"
  },
  {
    name: "Document Writing",
    pattern: "Reflection + Tool Use",
    description: "Agent drafts content, critiques it, retrieves references, improves iteratively",
    metrics: "Quality scores improve 30-50% with reflection loops"
  },
  {
    name: "Task Automation",
    pattern: "Tool Use + Code Execution",
    description: "Agent orchestrates tools and scripts to automate complex workflows",
    metrics: "Handles 80-90% of routine tasks without intervention"
  }
];

const bestPractices = [
  {
    category: "System Prompt Design",
    practices: [
      "Define clear role and personality for the agent",
      "Specify explicit constraints and boundaries",
      "Include examples of expected behavior",
      "Structure output format requirements"
    ]
  },
  {
    category: "Loop Management",
    practices: [
      "Implement clear termination conditions",
      "Set maximum iteration limits",
      "Monitor for stuck states and infinite loops",
      "Add timeout mechanisms for safety"
    ]
  },
  {
    category: "Tool Integration",
    practices: [
      "Design clear tool interfaces with schemas",
      "Validate inputs before tool execution",
      "Handle tool failures gracefully",
      "Implement retry logic with backoff"
    ]
  },
  {
    category: "Security",
    practices: [
      "Execute code in sandboxed environments",
      "Set resource limits on execution",
      "Validate and sanitize all inputs",
      "Implement proper error handling"
    ]
  }
];

export default function SingleAgentPatterns() {
  return (
    <PageLayout>
      <ContentPage
        title="Single-Agent Patterns"
        subtitle="Master the foundational building blocks of agentic AI systems - powerful patterns for autonomous task completion."
        badge="Chapter 2: Single-Agent Design Patterns"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/single-agent" },
          { label: "Single-Agent Patterns", href: "/architecture/single-agent" },
        ]}
      >
        <TLDRBox points={[
          "Single-agent patterns are foundational building blocks - master these before multi-agent systems",
          "Three core components: LLM (reasoning), Tools (actions), System Prompt (guidance)",
          "The Agentic Loop: Observe → Think → Act → Repeat until goal achieved",
          "Key patterns: ReAct (transparent reasoning), Reflection (self-improvement), Tool Use, Code Execution",
          "Model Context Protocol (MCP) is the emerging standard for scalable tool integration"
        ]} />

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

              <h3 className="text-xl font-semibold mb-4 text-foreground">The Agentic Loop</h3>
              <p className="text-muted-foreground mb-6">
                The agentic loop is a continuous cycle that drives agent behavior, iterating until the goal is achieved or termination conditions are met.
              </p>

              <div className="grid gap-4 md:grid-cols-4 mb-8">
                {agenticLoopPhases.map((phase, index) => (
                  <Card key={phase.phase} className="border-purple-500/30 bg-purple-500/5" data-testid={`card-phase-${phase.phase.toLowerCase()}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                          <phase.icon className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{index + 1}</Badge>
                          <h4 className="font-semibold">{phase.phase}</h4>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{phase.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-yellow-500/30 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Loop Termination Best Practices</h4>
                      <p className="text-sm text-muted-foreground">
                        Always implement clear termination conditions to prevent infinite loops. Set maximum iterations, 
                        monitor for stuck states, and add timeout mechanisms. The loop should exit when the goal is 
                        achieved, an error occurs, or safety limits are reached.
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

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                {corePatterns.map((pattern) => (
                  <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${pattern.name.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                          <pattern.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        {pattern.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{pattern.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Benefits</h5>
                          <div className="flex flex-wrap gap-1">
                            {pattern.benefits.map((benefit, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">{benefit}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Implementation</h5>
                          <p className="text-sm text-muted-foreground">{pattern.implementation}</p>
                        </div>
                        
                        <div className="pt-2 border-t border-border/50">
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-blue-400" />
                            <span className="text-xs text-muted-foreground">{pattern.useCase}</span>
                          </div>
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
                  <h4 className="font-semibold mb-3">MCP vs Traditional Tool Integration</h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h5 className="text-sm font-medium mb-2 text-muted-foreground">Traditional (Function Calling)</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3" /> One integration per tool</li>
                        <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Hard-coded tool knowledge</li>
                        <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Request-response pattern</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-2 text-cyan-400">MCP Protocol</h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-cyan-400" /> Single protocol, multiple tools</li>
                        <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-cyan-400" /> Dynamic tool discovery</li>
                        <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-cyan-400" /> Persistent two-way communication</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="usecases">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Single-Agent Use Cases</h2>
              <p className="text-muted-foreground mb-6">
                See how different patterns combine to solve real-world problems with single-agent architectures.
              </p>

              <div className="grid gap-4 md:grid-cols-2 mb-8">
                {useCases.map((useCase) => (
                  <Card key={useCase.name} className="border-border/50" data-testid={`card-usecase-${useCase.name.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-lg">{useCase.name}</CardTitle>
                        <Badge variant="outline" className="text-xs">{useCase.pattern}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Zap className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">{useCase.metrics}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="practices">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Single-Agent Best Practices</h2>
              <p className="text-muted-foreground mb-6">
                Follow these guidelines to build reliable, efficient, and secure single-agent systems.
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                {bestPractices.map((category) => (
                  <Card key={category.category} className="border-border/50" data-testid={`card-practice-${category.category.toLowerCase().replace(/\s+/g, '')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {category.practices.map((practice, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{practice}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
