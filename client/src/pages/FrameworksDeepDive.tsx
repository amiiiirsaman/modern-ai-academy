import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import { Network, MessageSquare, Users, Code, Zap, CheckCircle, Clock, DollarSign, Shield, GitBranch, Bot, Brain, Wrench, Target, Sparkles, Database, Search, FileCode, Layers, BookOpen, Settings, TrendingUp, AlertTriangle } from "lucide-react";

const frameworks = [
  {
    id: "langgraph",
    name: "LangGraph",
    tagline: "Graph-Based Agent Workflows",
    description: "A powerful library built on LangChain for creating complex, stateful, multi-step agentic workflows using graph-based approaches.",
    icon: Network,
    color: "cyan",
    strengths: [
      "Fine-grained control over workflow execution",
      "Excellent state management across steps",
      "Built-in streaming and real-time updates",
      "Production-ready with enterprise features"
    ],
    bestFor: ["Complex conditional workflows", "Stateful multi-step agents", "Production deployments requiring reliability"],
    coreComponents: [
      { name: "StateGraph", desc: "Main class holding state and node/edge definitions" },
      { name: "Nodes", desc: "Functions that transform state: LLM calls, tool usage, decisions" },
      { name: "Edges", desc: "Transitions between nodes: conditional or fixed routing" },
      { name: "State", desc: "Shared data structure passed between nodes" }
    ],
    metrics: {
      learningCurve: "Medium-High",
      performance: "Excellent",
      flexibility: "Very High",
      production: "Enterprise-ready"
    }
  },
  {
    id: "msaf",
    name: "Microsoft Agent Framework",
    tagline: "Successor to AutoGen and Semantic Kernel agents (both legacy)",
    description: "Microsoft's agent SDK, 1.0 GA about April 2026. It replaces both AutoGen (legacy, repo archived) and Semantic Kernel for agents (legacy, fixes only). Multi-agent work is expressed as workflows.",
    icon: MessageSquare,
    color: "purple",
    strengths: [
      "Single Microsoft path for agents after the AutoGen and Semantic Kernel (legacy) consolidation",
      "Workflow-based multi-agent orchestration",
      "Fits Microsoft Foundry, Foundry Agent Service and Entra Agent ID estates",
      "Migration target for existing AutoGen (legacy) code"
    ],
    bestFor: ["Microsoft-centric enterprises", "Migrating AutoGen (legacy) or Semantic Kernel (legacy) agents", "Workflow-based multi-agent systems"],
    coreComponents: [
      { name: "Agents", desc: "Model-backed agents with tools" },
      { name: "Workflows", desc: "Orchestration of multiple agents and steps" },
      { name: "Foundry Agent Service", desc: "Microsoft's GA managed runtime with identity and authorization" },
      { name: "Entra Agent ID", desc: "Agent identities as directory objects for governance" }
    ],
    metrics: {
      learningCurve: "Medium",
      performance: "Good",
      flexibility: "High",
      production: "GA (1.0)"
    }
  },
  {
    id: "crewai",
    name: "CrewAI",
    tagline: "Role-Based Multi-Agent Teams",
    description: "A modern, intuitive framework for orchestrating role-playing autonomous AI agents working together as a crew.",
    icon: Users,
    color: "green",
    strengths: [
      "Intuitive role-based agent design",
      "Built-in memory and learning capabilities",
      "Easy-to-understand crew metaphor",
      "Great for team-based workflows"
    ],
    bestFor: ["Role-based collaboration", "Content creation pipelines", "Business process automation"],
    coreComponents: [
      { name: "Agent", desc: "Worker with role, goal, backstory, and tools" },
      { name: "Task", desc: "Unit of work with description and expected output" },
      { name: "Crew", desc: "Team of agents working on tasks together" },
      { name: "Process", desc: "Sequential or hierarchical execution pattern" }
    ],
    metrics: {
      learningCurve: "Low",
      performance: "Good",
      flexibility: "Medium-High",
      production: "Good"
    }
  },
  {
    id: "agno",
    name: "Agno (Phidata)",
    tagline: "Python Agent Framework",
    description: "An open-source Python framework for agents with tools, knowledge and storage. Vendor performance claims are not independently verified here; benchmark on your own workload.",
    icon: Zap,
    color: "yellow",
    strengths: [
      "Native multi-modal support (text + images)",
      "Built-in reasoning tools",
      "Designed for low-latency applications"
    ],
    bestFor: ["Python teams wanting a lightweight framework", "Multi-modal agents"],
    coreComponents: [
      { name: "Agent", desc: "Core agent with multi-modal capabilities" },
      { name: "Tools", desc: "Built-in reasoning and custom tool support" },
      { name: "Knowledge", desc: "Document and knowledge base integration" },
      { name: "Storage", desc: "Persistent memory and state management" }
    ],
    metrics: {
      learningCurve: "Medium",
      performance: "Not benchmarked",
      flexibility: "High",
      production: "Verify per use"
    }
  },
  {
    id: "dspy",
    name: "DSPy",
    tagline: "Programmatic Prompt Optimization",
    description: "Stanford's framework for programming language models declaratively with automatic prompt optimization and self-improving pipelines.",
    icon: Sparkles,
    color: "orange",
    strengths: [
      "Automatic prompt optimization via compilers",
      "Declarative programming paradigm",
      "Self-improving through optimization",
      "Modular and composable pipelines"
    ],
    bestFor: ["Complex NLP pipelines", "Prompt optimization", "Research and experimentation"],
    coreComponents: [
      { name: "Signatures", desc: "Declarative input/output specifications for LLM tasks" },
      { name: "Modules", desc: "Composable building blocks like ChainOfThought, ReAct" },
      { name: "Optimizers", desc: "Compilers that tune prompts automatically" },
      { name: "Metrics", desc: "Evaluation functions for measuring pipeline quality" }
    ],
    metrics: {
      learningCurve: "Medium-High",
      performance: "Good",
      flexibility: "Very High",
      production: "Research-ready"
    }
  },
  {
    id: "letta",
    name: "Letta (MemGPT)",
    tagline: "Stateful Memory Agents",
    description: "Framework for stateful agents: Letta pages memory in and out of context so agents persist across sessions.",
    icon: Database,
    color: "pink",
    strengths: [
      "Memory hierarchy that pages context in and out of the window",
      "Persistent long-term memory",
      "Memory tools for self-editing context",
      "Stateful agent architecture"
    ],
    bestFor: ["Long-running assistants", "Persistent memory agents", "Context-heavy applications"],
    coreComponents: [
      { name: "Core Memory", desc: "Working memory for current conversation context" },
      { name: "Archival Memory", desc: "Long-term storage with semantic search" },
      { name: "Recall Memory", desc: "Conversation history with retrieval" },
      { name: "Memory Tools", desc: "Functions for agents to manage their own memory" }
    ],
    metrics: {
      learningCurve: "Medium",
      performance: "Good",
      flexibility: "High",
      production: "Good"
    }
  },
  {
    id: "llamaindex",
    name: "LlamaIndex",
    tagline: "Data-Augmented Agents",
    description: "A comprehensive data framework for LLM applications with powerful data agents that can query, transform, and reason over complex data sources.",
    icon: Search,
    color: "blue",
    strengths: [
      "Superior data indexing and retrieval",
      "Multi-document agents for complex queries",
      "Query engines with reasoning capabilities",
      "Rich connector ecosystem for data sources"
    ],
    bestFor: ["RAG applications", "Data-heavy agents", "Multi-document querying"],
    coreComponents: [
      { name: "Data Agents", desc: "Autonomous agents that operate over data" },
      { name: "Query Engines", desc: "Intelligent query processing over indexes" },
      { name: "Indexes", desc: "Optimized data structures for retrieval" },
      { name: "Tools", desc: "Data connectors and transformation utilities" }
    ],
    metrics: {
      learningCurve: "Low-Medium",
      performance: "Excellent",
      flexibility: "High",
      production: "Enterprise-ready"
    }
  },
  {
    id: "smolagents",
    name: "smolagents",
    tagline: "Code-First Lightweight Agents",
    description: "Hugging Face's minimalist framework where agents write and execute Python code directly, enabling simple yet powerful agent workflows.",
    icon: FileCode,
    color: "red",
    strengths: [
      "Agents express actions as Python code",
      "Minimal abstraction overhead",
      "Local executor restricts imports (not a security boundary)",
      "Easy integration with Hugging Face ecosystem"
    ],
    bestFor: ["Code-generation tasks", "Lightweight deployments", "Rapid prototyping"],
    coreComponents: [
      { name: "CodeAgent", desc: "Agent that writes Python code to accomplish tasks" },
      { name: "ToolCallingAgent", desc: "Traditional function-calling agent" },
      { name: "Tools", desc: "Python functions exposed as agent capabilities" },
      { name: "Executors", desc: "Local Python executor for trusted code; remote sandboxes (E2B, Docker, Modal) for untrusted code" }
    ],
    metrics: {
      learningCurve: "Low",
      performance: "Good",
      flexibility: "Medium-High",
      production: "Good with care"
    }
  }
];

const frameworkStatus2026 = [
  { name: "Claude Agent SDK (Python, TypeScript)", status: "Claude Code's agent loop as a library: built-in tools, hooks, subagents, MCP, permissions, sessions, skills, plugins. Formerly named Claude Code SDK (legacy name)." },
  { name: "Claude Managed Agents", status: "Anthropic-hosted agent harness with cloud or self-hosted sandboxes. Public beta April 8, 2026; self-hosted variant private beta November 12, 2026 (dates single source). On AWS: Claude Managed Agents for Amazon Bedrock, preview (re:Invent 2026)." },
  { name: "OpenAI Agents SDK + Responses API", status: "April 2026 update added native sandboxing and a model harness. The Responses API is the recommended base. The Assistants API (retired) shut down August 26, 2026." },
  { name: "Google ADK 2.0", status: "GA for Python (May 19, 2026), Go (June 30) and TypeScript (August 21, graph-based Workflow Runtime); Java remains on 1.x. Deploys to Agent Runtime on Gemini Enterprise Agent Platform (GCP docs still label it Agent Engine)." },
  { name: "AWS Strands Agents", status: "Active open-source SDK: Python v1.69.0 (December 3, 2026), TypeScript v1.26.0 (November 19, 2026)." },
  { name: "Amazon Bedrock AgentCore", status: "GA October 2025. Policy GA March 2026 (Cedar-based); Memory fine-grained access control August 2026; IAM for agents announced at re:Invent 2026 (preview). On the AWS HIPAA eligible list. Bedrock Agents Classic (the older Bedrock Agents) is in maintenance with no new customers after July 30, 2026 (secondary source): start new builds on AgentCore." },
  { name: "Microsoft Agent Framework", status: "1.0 GA about April 3, 2026. Successor to AutoGen (legacy; repo archived November 20, 2026, single source) and Semantic Kernel for agents (legacy, fixes only)." },
  { name: "LangGraph / LangChain", status: "Still 1.x. LangGraph 1.2 (May 2026) added per-call approvals, built-in MCP and node timeouts; latest 1.2.24 (November 20, 2026). AgentExecutor (legacy) is deprecated in favor of LangGraph." },
  { name: "CrewAI", status: "v1.15.x line; v1.15.38 (November 8, 2026) made gpt-6-luna the default model (single source)." },
  { name: "LlamaIndex", status: "Workflows 1.0; LlamaAgents (hosted document agents) in open preview; Extract v2.5 (October 1, 2026) (single source)." },
];

// AutoGen (legacy, archived) left the comparison; the vendor SDKs replaced it as the main alternative to LangGraph.
const comparisonTable = [
  { aspect: "Primary Focus", langgraph: "Stateful workflows", vendor: "Agent loop with built-in tools, tied to one vendor or cloud", crewai: "Role-based teams", agno: "General-purpose Python agents" },
  { aspect: "Learning Curve", langgraph: "Medium-High", vendor: "Low-Medium", crewai: "Low", agno: "Medium" },
  { aspect: "Multi-Agent", langgraph: "Via subgraphs", vendor: "Subagents (Claude Agent SDK); graph workflows (ADK 2.0)", crewai: "Native", agno: "Native" },
  { aspect: "State Management", langgraph: "Excellent", vendor: "Sessions; managed runtime state", crewai: "Good", agno: "Good" },
  { aspect: "Code Execution", langgraph: "Custom nodes", vendor: "Native sandboxing (OpenAI Agents SDK, Apr 2026); Managed Agents sandboxes", crewai: "Via tools", agno: "Via tools" },
  { aspect: "Human-in-Loop", langgraph: "Interrupts, per-call approvals (1.2)", vendor: "Permission modes and hooks; ADK confirmation workflows", crewai: "Manual tasks", agno: "Callbacks" },
  { aspect: "Managed Runtime", langgraph: "Self-host or Databricks Apps", vendor: "AgentCore (Strands), Agent Runtime (ADK), Foundry Agent Service, Claude Managed Agents", crewai: "Self-host or Databricks Apps", agno: "Self-host" },
  { aspect: "Best For", langgraph: "Complex workflows", vendor: "One vendor or cloud is already your standard", crewai: "Team tasks", agno: "Lightweight Python builds" }
];

const vendorSdkGuide = [
  { name: "Claude Agent SDK", when: "Claude-first teams; you want Claude Code's loop (tools, hooks, subagents, MCP, permissions, skills) in your own app. Hosted option: Claude Managed Agents (beta; Bedrock preview)." },
  { name: "OpenAI Agents SDK", when: "OpenAI-first teams; build on the Responses API. Native sandboxing since April 2026. The Assistants API (retired) is gone." },
  { name: "Google ADK 2.0", when: "Google Cloud estates; graph-based workflows; deploy to Agent Runtime on Gemini Enterprise Agent Platform (GCP docs still label it Agent Engine)." },
  { name: "AWS Strands Agents", when: "AWS-first teams deploying to AgentCore (Runtime, Gateway, Identity, Policy, Evaluations)." },
  { name: "Microsoft Agent Framework", when: "Microsoft estates; deploy to Foundry Agent Service with Entra Agent ID." },
];

const langGraphDetails = {
  patterns: [
    { name: "Sequential", desc: "Nodes execute in fixed order for predictable pipelines" },
    { name: "Conditional", desc: "Edges route based on state values for dynamic flows" },
    { name: "Subgraphs", desc: "Nested graphs for modular, reusable components" },
    { name: "Parallel", desc: "Fan-out to multiple nodes, aggregate results" }
  ],
  bestPractices: [
    "Design clear state schemas before building nodes",
    "Use typed state for better error detection",
    "Implement comprehensive error handling in each node",
    "Add observability hooks for production monitoring",
    "Test graphs with unit and integration tests"
  ]
};

// Legacy AutoGen concepts, kept as a migration map to Microsoft Agent Framework.
const autoGenDetails = {
  agentTypes: [
    { name: "AssistantAgent", desc: "AI-powered agent for tasks and questions", useCase: "General AI assistance" },
    { name: "UserProxyAgent", desc: "Executes code or proxies human input", useCase: "Code execution, human feedback" },
    { name: "GroupChatManager", desc: "Orchestrates multi-agent conversations", useCase: "Multi-agent collaboration" }
  ],
  terminationStrategies: [
    "Set maximum conversation rounds",
    "Define explicit termination keywords",
    "Implement goal-based completion checks",
    "Use timeout mechanisms for safety"
  ]
};

const crewAIDetails = {
  roleDesign: [
    "Use descriptive role names: 'Research Analyst', 'Technical Writer'",
    "Define clear, measurable goals for each agent",
    "Provide backstory context to guide behavior",
    "Assign appropriate tools matching agent capabilities"
  ],
  processes: [
    { name: "Sequential", desc: "Tasks execute in order, output feeds next task" },
    { name: "Hierarchical", desc: "Manager agent delegates to worker agents dynamically" }
  ]
};

const dspyDetails = {
  signatures: [
    { name: "Basic Signature", desc: "Simple input -> output specification like 'question -> answer'" },
    { name: "Typed Signature", desc: "Class-based signatures with docstrings and field descriptions" },
    { name: "Multi-field", desc: "Complex signatures with multiple inputs and outputs" }
  ],
  modules: [
    { name: "Predict", desc: "Basic module that applies signature to generate output", useCase: "Simple question answering" },
    { name: "ChainOfThought", desc: "Adds reasoning steps before final answer", useCase: "Complex reasoning tasks" },
    { name: "ReAct", desc: "Reasoning + Acting pattern with tool use", useCase: "Agentic workflows" },
    { name: "ProgramOfThought", desc: "Generates and executes code for answers", useCase: "Math and code problems" }
  ],
  optimizers: [
    { name: "BootstrapFewShot", desc: "Creates few-shot examples from training data" },
    { name: "MIPRO", desc: "Multi-prompt instruction optimization with Bayesian search" },
    { name: "BootstrapFinetune", desc: "Generates data for fine-tuning smaller models" }
  ],
  bestPractices: [
    "Start with clear, typed signatures before building modules",
    "Use assertions to validate intermediate outputs",
    "Collect evaluation datasets for optimizer training",
    "Compile pipelines on representative examples",
    "Iterate on metrics to capture task quality"
  ],
  limitations: [
    "Requires training data for optimization",
    "Compilation can be time-consuming",
    "Learning curve for declarative paradigm",
    "Best suited for structured NLP tasks"
  ]
};

const lettaDetails = {
  memoryHierarchy: [
    { name: "System Prompt", desc: "Fixed instructions defining agent personality and behavior", persistence: "Static" },
    { name: "Core Memory", desc: "Key facts about user and context, editable by agent", persistence: "Session" },
    { name: "Recall Memory", desc: "Searchable conversation history", persistence: "Long-term" },
    { name: "Archival Memory", desc: "External knowledge store with embedding search", persistence: "Permanent" }
  ],
  memoryTools: [
    { name: "core_memory_append", desc: "Add information to core memory" },
    { name: "core_memory_replace", desc: "Update existing core memory entries" },
    { name: "archival_memory_insert", desc: "Store data in long-term archival" },
    { name: "archival_memory_search", desc: "Query archival memory with embeddings" },
    { name: "conversation_search", desc: "Search through recall memory" }
  ],
  useCases: [
    "Personal assistants that remember user preferences over months",
    "Customer service agents with full interaction history",
    "Research assistants maintaining project context",
    "Tutoring systems adapting to student progress"
  ],
  bestPractices: [
    "Design clear memory schemas for core memory structure",
    "Use archival memory for facts that may be needed later",
    "Implement memory cleanup strategies to avoid bloat",
    "Test memory retrieval quality with representative queries"
  ]
};

const llamaIndexDetails = {
  dataAgents: [
    { name: "FunctionAgent", desc: "Function-calling agent for any model with tool calling (replaces the legacy OpenAIAgent class)", useCase: "General-purpose data tasks" },
    { name: "ReActAgent", desc: "Reasoning-and-acting pattern for models without native tool calling", useCase: "Multi-step reasoning" },
    { name: "AgentWorkflow", desc: "Multi-agent handoffs built on LlamaIndex Workflows 1.0", useCase: "Multi-document analysis" }
  ],
  queryEngines: [
    { name: "RetrieverQueryEngine", desc: "Basic RAG pattern with retrieval + synthesis" },
    { name: "SubQuestionQueryEngine", desc: "Breaks complex questions into sub-queries" },
    { name: "RouterQueryEngine", desc: "Routes queries to appropriate sub-engines" },
    { name: "SQLJoinQueryEngine", desc: "Combines SQL queries with text retrieval" }
  ],
  indexTypes: [
    { name: "VectorStoreIndex", desc: "Embedding-based similarity search" },
    { name: "SummaryIndex", desc: "Sequential document processing" },
    { name: "TreeIndex", desc: "Hierarchical summarization" },
    { name: "KnowledgeGraphIndex", desc: "Entity-relationship extraction" }
  ],
  multiDocument: [
    "Use SubQuestionQueryEngine for cross-document synthesis",
    "Implement document agents for domain-specific reasoning",
    "Combine multiple index types for hybrid retrieval",
    "Use metadata filtering for targeted searches"
  ]
};

const smolagentsDetails = {
  codeThinking: [
    "Agents write Python code as their 'thoughts' rather than JSON actions",
    "Code is more expressive than structured action formats",
    "Native support for complex logic, loops, and conditionals",
    "Easier debugging through readable code traces"
  ],
  architecture: [
    { name: "CodeAgent", desc: "Writes and executes Python code to accomplish goals" },
    { name: "ToolCallingAgent", desc: "Traditional function-calling approach" },
    { name: "MultiStepAgent", desc: "Base class for CodeAgent and ToolCallingAgent: the step loop" },
    { name: "managed_agents=[...]", desc: "Pass sub-agents (each with a name and description) to a manager agent" }
  ],
  safetyFeatures: [
    "Local Python executor restricts imports, but it is not a security boundary",
    "Use a remote sandbox (E2B, Docker, Modal) for untrusted or model-written code",
    "Import restrictions for dangerous modules",
    "Timeout limits on code execution",
    "Configurable allowed operations"
  ],
  bestPractices: [
    "Keep tools simple and well-documented",
    "Use type hints for better code generation",
    "Test with diverse prompts before deployment",
    "Monitor and log all code execution"
  ],
  limitations: [
    "Code execution introduces security considerations",
    "Less structured than pure function-calling",
    "May generate incorrect or inefficient code",
    "Requires careful sandboxing for production"
  ]
};

export default function FrameworksDeepDive() {
  return (
    <PageLayout>
      <ContentPage
        title="Agentic Frameworks Deep Dive"
        subtitle="Master the leading frameworks for building AI agents, from orchestration to memory to data agents."
        badge="Chapters 4-7: Framework Comparison"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Core Services", href: "/services/frameworks" },
          { label: "Frameworks", href: "/services/frameworks" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Framework status refreshed to December 6, 2026.</span>
        </div>
        <TLDRBox points={[
          "Vendor SDKs now lead: Claude Agent SDK, OpenAI Agents SDK (on the Responses API), Google ADK 2.0, AWS Strands, Microsoft Agent Framework",
          "LangGraph (1.2, still 1.x): complex, stateful workflows with per-call approvals and built-in MCP",
          "Microsoft Agent Framework replaced AutoGen (legacy, archived) and Semantic Kernel agents (legacy)",
          "CrewAI: Role-based teams with intuitive agent design",
          "DSPy: Declarative prompting with automatic optimization",
          "Letta: Persistent memory agents that overcome context limits",
          "LlamaIndex: Data-augmented agents with powerful retrieval",
          "smolagents: Lightweight code-first agents from Hugging Face"
        ]} />

        <Tabs defaultValue="overview" className="mb-12">
          <div className="space-y-2 mb-6">
            <TabsList className="grid w-full grid-cols-5" data-testid="frameworks-tabs">
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="langgraph" data-testid="tab-langgraph">LangGraph</TabsTrigger>
              <TabsTrigger value="msaf" data-testid="tab-msaf">MS Agent Framework</TabsTrigger>
              <TabsTrigger value="crewai" data-testid="tab-crewai">CrewAI</TabsTrigger>
              <TabsTrigger value="comparison" data-testid="tab-comparison">Comparison</TabsTrigger>
            </TabsList>
            <TabsList className="grid w-full grid-cols-4" data-testid="frameworks-tabs-advanced">
              <TabsTrigger value="dspy" data-testid="tab-dspy">DSPy</TabsTrigger>
              <TabsTrigger value="letta" data-testid="tab-letta">Letta</TabsTrigger>
              <TabsTrigger value="llamaindex" data-testid="tab-llamaindex">LlamaIndex</TabsTrigger>
              <TabsTrigger value="smolagents" data-testid="tab-smolagents">smolagents</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Framework Landscape, December 2026 <NewBadge /></h2>
              <p className="text-muted-foreground mb-4">
                The 2026 story is consolidation: model vendors and clouds now ship their own agent SDKs and managed runtimes, and the independent frameworks either settled (LangGraph 1.x) or were replaced (AutoGen, now legacy).
              </p>
              <Card className="border-emerald-500/30 mb-8">
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 font-semibold">Framework or SDK</th>
                          <th className="text-left py-2 px-3 font-semibold">Status (Dec 2026)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {frameworkStatus2026.map((row) => (
                          <tr key={row.name} className="border-b border-border/50 align-top">
                            <td className="py-2 px-3 font-medium">{row.name}</td>
                            <td className="py-2 px-3 text-muted-foreground">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">"Single source" marks facts confirmed by one source only. Source: Academy industry update, December 2026, section 4.2.</p>
                </CardContent>
              </Card>
            </section>

            <section className="mb-12" data-testid="section-vendor-sdks">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Vendor SDKs and Managed Runtimes <NewBadge /></h2>
              <p className="text-muted-foreground mb-4">
                Two decisions, made separately: the SDK that runs the agent loop, and the runtime that hosts it (identity, policy, memory, observability). A fixed sequence of steps does not need either; use a workflow engine such as Step Functions.
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {vendorSdkGuide.map((v) => (
                  <Card key={v.name} className="border-border/50">
                    <CardContent className="pt-4 text-sm">
                      <p className="font-medium mb-1">{v.name}</p>
                      <p className="text-muted-foreground">{v.when}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-12" data-testid="section-payer-decision">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Decision Card: Payer and Consulting Work <NewBadge /></h2>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-emerald-500/30 bg-emerald-500/5">
                  <CardContent className="pt-4 text-sm text-muted-foreground space-y-2">
                    <p><strong className="text-foreground">Follow the client&apos;s cloud estate.</strong> AgentCore + Strands on AWS; Microsoft Foundry + Microsoft Agent Framework on Azure; ADK + Agent Runtime on GCP. Do not ask a health plan to adopt a new cloud for one agent.</p>
                    <p><strong className="text-foreground">Keep it portable.</strong> MCP for tools and A2A 1.0 for agent-to-agent calls, so connectors and agents move between clients and clouds.</p>
                  </CardContent>
                </Card>
                <Card className="border-emerald-500/30 bg-emerald-500/5">
                  <CardContent className="pt-4 text-sm text-muted-foreground space-y-2">
                    <p><strong className="text-foreground">PHI only on HIPAA-eligible runtimes.</strong> AgentCore is on the AWS HIPAA list; Claude Managed Agents for Amazon Bedrock (preview) is not. Previews stay out of PHI work until listed.</p>
                    <p><strong className="text-foreground">Plan for long-running work.</strong> Appeals and prior-auth reviews can pause for days waiting on a human. Use durable execution and checkpoints (LangGraph checkpointers, Step Functions, Temporal) so a run resumes after approval or failure instead of starting over.</p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Framework Overview</h2>
              <p className="text-muted-foreground mb-6">
                Each framework has unique strengths suited for different use cases. Understanding their core philosophies helps you choose the right tool for your project.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                {frameworks.map((fw) => (
                  <Card key={fw.id} className={`border-${fw.color}-500/30 bg-${fw.color}-500/5`} data-testid={`card-framework-${fw.id}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-${fw.color}-500/20 flex items-center justify-center`}>
                          <fw.icon className={`w-5 h-5 text-${fw.color}-400`} />
                        </div>
                        <div>
                          <span>{fw.name}</span>
                          <p className="text-xs font-normal text-muted-foreground">{fw.tagline}</p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{fw.description}</p>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Key Strengths</h5>
                          <div className="space-y-1">
                            {fw.strengths.slice(0, 3).map((strength, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-3 h-3 text-green-400" />
                                <span className="text-muted-foreground">{strength}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" /> {fw.metrics.learningCurve}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Zap className="w-3 h-3 mr-1" /> {fw.metrics.performance}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="langgraph">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">LangGraph Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                LangGraph excels at building complex, stateful workflows where you need fine-grained control over execution flow and state management.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Network className="w-5 h-5 text-cyan-400" />
                      Core Components
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {frameworks[0].coreComponents.map((comp, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{comp.name}</h5>
                          <p className="text-sm text-muted-foreground">{comp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-purple-400" />
                      Workflow Patterns
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {langGraphDetails.patterns.map((pattern, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{pattern.name}</h5>
                          <p className="text-sm text-muted-foreground">{pattern.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    LangGraph Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 md:grid-cols-2">
                    {langGraphDetails.bestPractices.map((practice, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{practice}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="msaf">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Microsoft Agent Framework <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-4">
                Microsoft Agent Framework reached 1.0 GA about April 3, 2026. It is the successor to both AutoGen and Semantic Kernel for agents (both now legacy).
                The AutoGen repository was reported archived on November 20, 2026 (single source), and Semantic Kernel now receives fixes only.
                New Microsoft-stack agent work should start here; treat AutoGen and Semantic Kernel agent code as legacy to migrate.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                The cards below describe <strong className="text-foreground">legacy AutoGen</strong> concepts so teams can map existing code during migration.
              </p>

              <div className="grid gap-6 mb-8">
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-purple-400" />
                      Legacy AutoGen Agent Types (migration map)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      {autoGenDetails.agentTypes.map((agent, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-background/50">
                          <h5 className="font-medium text-sm mb-2">{agent.name}</h5>
                          <p className="text-sm text-muted-foreground mb-2">{agent.desc}</p>
                          <Badge variant="outline" className="text-xs">{agent.useCase}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Termination Strategies (still apply)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {autoGenDetails.terminationStrategies.map((strategy, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-muted-foreground">{strategy}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Microsoft Agent Framework: Why Move</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {frameworks[1].strengths.map((strength, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-purple-400" />
                            <span className="text-sm text-muted-foreground">{strength}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="crewai">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">CrewAI Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                CrewAI uses an intuitive role-based approach where agents work together as a crew with defined roles, goals, and backstories.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-400" />
                      Role Design Guidelines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {crewAIDetails.roleDesign.map((guideline, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{guideline}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-400" />
                      Process Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {crewAIDetails.processes.map((process, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{process.name}</h5>
                          <p className="text-sm text-muted-foreground">{process.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Core Components</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-4">
                    {frameworks[2].coreComponents.map((comp, idx) => (
                      <div key={idx} className="text-center p-4 rounded-lg bg-green-500/5">
                        <h5 className="font-medium text-sm mb-2">{comp.name}</h5>
                        <p className="text-xs text-muted-foreground">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="dspy">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">DSPy Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                DSPy compiles prompts from signatures and a metric. You declare inputs, outputs and what good looks like; an optimizer searches for the prompts and examples that score best.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-orange-400" />
                      Signatures
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Signatures define the input/output behavior of LLM tasks declaratively, without specifying how to prompt.
                    </p>
                    <div className="space-y-3">
                      {dspyDetails.signatures.map((sig, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{sig.name}</h5>
                          <p className="text-sm text-muted-foreground">{sig.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-purple-400" />
                      Modules
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {dspyDetails.modules.map((mod, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-background/50">
                          <h5 className="font-medium text-sm mb-1">{mod.name}</h5>
                          <p className="text-sm text-muted-foreground mb-1">{mod.desc}</p>
                          <Badge variant="outline" className="text-xs">{mod.useCase}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      Optimizers (Compilers)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Optimizers automatically tune prompts, demonstrations, and instructions based on your training data and metrics.
                    </p>
                    <div className="space-y-3">
                      {dspyDetails.optimizers.map((opt, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{opt.name}</h5>
                          <p className="text-sm text-muted-foreground">{opt.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="w-5 h-5 text-blue-400" />
                      Best Practices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {dspyDetails.bestPractices.map((practice, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{practice}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    Limitations to Consider
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 md:grid-cols-2">
                    {dspyDetails.limitations.map((limit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{limit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="letta">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Letta (MemGPT) Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                Letta pages memory in and out of context so agents persist across sessions. Agents edit their own memory blocks and retrieve older history on demand.
              </p>

              <Card className="border-pink-500/30 bg-pink-500/5 mb-8">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Database className="w-5 h-5 text-pink-400" />
                    Memory Hierarchy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {lettaDetails.memoryHierarchy.map((mem, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-background/50">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm">{mem.name}</h5>
                          <Badge variant="outline" className="text-xs">{mem.persistence}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{mem.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-blue-400" />
                      Memory Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Agents can call these tools to manage their own memory, making memory management a first-class capability.
                    </p>
                    <div className="space-y-2">
                      {lettaDetails.memoryTools.map((tool, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Code className="w-4 h-4 text-pink-400 mt-0.5" />
                          <div>
                            <span className="font-mono text-xs text-foreground">{tool.name}</span>
                            <p className="text-xs text-muted-foreground">{tool.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="w-5 h-5 text-green-400" />
                      Use Cases
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {lettaDetails.useCases.map((useCase, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{useCase}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 md:grid-cols-2">
                    {lettaDetails.bestPractices.map((practice, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{practice}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="llamaindex">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">LlamaIndex Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                LlamaIndex excels at building data-augmented agents that can intelligently query, transform, and reason over complex data sources. Its data agents combine retrieval with reasoning capabilities.
              </p>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-blue-400" />
                      Data Agents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {llamaIndexDetails.dataAgents.map((agent, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-background/50">
                          <h5 className="font-medium text-sm mb-1">{agent.name}</h5>
                          <p className="text-sm text-muted-foreground mb-1">{agent.desc}</p>
                          <Badge variant="outline" className="text-xs">{agent.useCase}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Search className="w-5 h-5 text-purple-400" />
                      Query Engines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {llamaIndexDetails.queryEngines.map((engine, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{engine.name}</h5>
                          <p className="text-sm text-muted-foreground">{engine.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-green-400" />
                      Index Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3 grid-cols-2">
                      {llamaIndexDetails.indexTypes.map((idx_type, idx) => (
                        <div key={idx} className="text-center p-3 rounded-lg bg-blue-500/5">
                          <h5 className="font-medium text-sm mb-1">{idx_type.name}</h5>
                          <p className="text-xs text-muted-foreground">{idx_type.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Network className="w-5 h-5 text-cyan-400" />
                      Multi-Document Strategies
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {llamaIndexDetails.multiDocument.map((strategy, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{strategy}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="smolagents">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">smolagents Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                Hugging Face's smolagents takes a unique code-first approach where agents express their reasoning as Python code rather than structured JSON actions, enabling more expressive and debuggable workflows.
              </p>

              <Card className="border-red-500/30 bg-red-500/5 mb-8">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="w-5 h-5 text-red-400" />
                    Code-Thinking Philosophy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 md:grid-cols-2">
                    {smolagentsDetails.codeThinking.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <FileCode className="w-4 h-4 text-red-400 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-purple-400" />
                      Agent Architecture
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {smolagentsDetails.architecture.map((arch, idx) => (
                        <div key={idx}>
                          <h5 className="font-medium text-sm mb-1">{arch.name}</h5>
                          <p className="text-sm text-muted-foreground">{arch.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      Safety Features <NewBadge kind="updated" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {smolagentsDetails.safetyFeatures.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Settings className="w-5 h-5 text-blue-400" />
                      Best Practices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {smolagentsDetails.bestPractices.map((practice, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{practice}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-400" />
                      Limitations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {smolagentsDetails.limitations.map((limit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{limit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="comparison">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Framework Comparison <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                Compare frameworks across key dimensions to choose the right one for your project.
              </p>

              <Card className="border-border/50 mb-8">
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold">Aspect</th>
                          <th className="text-left py-3 px-4 font-semibold text-cyan-400">LangGraph</th>
                          <th className="text-left py-3 px-4 font-semibold text-purple-400">Vendor SDKs (Claude Agent SDK, OpenAI Agents SDK, ADK 2.0, Strands)</th>
                          <th className="text-left py-3 px-4 font-semibold text-green-400">CrewAI</th>
                          <th className="text-left py-3 px-4 font-semibold text-yellow-400">Agno</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonTable.map((row, idx) => (
                          <tr key={idx} className="border-b border-border/50">
                            <td className="py-3 px-4 font-medium">{row.aspect}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.langgraph}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.vendor}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.crewai}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.agno}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Selection Criteria</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p><strong className="text-foreground">Choose LangGraph</strong> when you need fine-grained control over complex, stateful workflows with enterprise reliability.</p>
                      <p><strong className="text-foreground">Choose Microsoft Agent Framework</strong> on a Microsoft Foundry and Entra estate, or when migrating AutoGen (legacy) or Semantic Kernel (legacy) agents.</p>
                      <p><strong className="text-foreground">Choose a vendor SDK</strong> (Claude Agent SDK, OpenAI Agents SDK, Google ADK, AWS Strands) when one model vendor or cloud is already your standard.</p>
                      <p><strong className="text-foreground">Choose CrewAI</strong> when you want intuitive role-based design and rapid prototyping of team workflows.</p>
                      <p><strong className="text-foreground">Choose a managed runtime</strong> (AgentCore, Foundry Agent Service, Agent Runtime, Claude Managed Agents) when you need identity, policy and observability operated for you.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Framework Combinations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>Many production systems combine frameworks:</p>
                      <div className="space-y-1 mt-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>LangGraph for orchestration + CrewAI for specialized tasks</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>Microsoft Agent Framework on Foundry + MCP servers shared with other stacks</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>MCP for tools and A2A 1.0 for agent-to-agent calls across frameworks</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
