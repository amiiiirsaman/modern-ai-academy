import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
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
      { name: "Nodes", desc: "Functions that transform state - LLM calls, tool usage, decisions" },
      { name: "Edges", desc: "Transitions between nodes - conditional or fixed routing" },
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
    id: "autogen",
    name: "Microsoft AutoGen",
    tagline: "Multi-Agent Conversations",
    description: "A powerful open-source framework for building multi-agent applications with simplified development of complex agentic workflows through agent conversations.",
    icon: MessageSquare,
    color: "purple",
    strengths: [
      "Natural conversational agent interactions",
      "Simple API for complex multi-agent systems",
      "Docker-based secure code execution",
      "Flexible human-in-the-loop integration"
    ],
    bestFor: ["Conversational multi-agent systems", "Code generation and execution", "Collaborative problem-solving"],
    coreComponents: [
      { name: "ConversableAgent", desc: "Base agent that can send and receive messages" },
      { name: "AssistantAgent", desc: "AI assistant for answering and performing tasks" },
      { name: "UserProxyAgent", desc: "Proxy for human input or code execution" },
      { name: "GroupChat", desc: "Orchestrates multi-agent conversations" }
    ],
    metrics: {
      learningCurve: "Low-Medium",
      performance: "Good",
      flexibility: "High",
      production: "Good with customization"
    }
  },
  {
    id: "crewai",
    name: "CrewAI",
    tagline: "Role-Based Multi-Agent Teams",
    description: "A modern, intuitive framework for orchestrating role-playing autonomous AI agents working together seamlessly as a crew.",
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
    tagline: "High-Performance Agents",
    description: "A full-stack framework designed for performance, scale, and composability with the fastest agent instantiation time among frameworks.",
    icon: Zap,
    color: "yellow",
    strengths: [
      "Fastest agent instantiation time",
      "Native multi-modal support (text + images)",
      "Built-in reasoning tools",
      "Designed for low-latency applications"
    ],
    bestFor: ["Performance-critical applications", "Multi-modal agents", "Real-time systems"],
    coreComponents: [
      { name: "Agent", desc: "Core agent with multi-modal capabilities" },
      { name: "Tools", desc: "Built-in reasoning and custom tool support" },
      { name: "Knowledge", desc: "Document and knowledge base integration" },
      { name: "Storage", desc: "Persistent memory and state management" }
    ],
    metrics: {
      learningCurve: "Medium",
      performance: "Excellent",
      flexibility: "High",
      production: "Enterprise-ready"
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
    description: "Framework for building agents with persistent, hierarchical memory systems that maintain context across unlimited conversations.",
    icon: Database,
    color: "pink",
    strengths: [
      "Unlimited conversation context via memory hierarchy",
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
      "Built-in safety features for code execution",
      "Easy integration with Hugging Face ecosystem"
    ],
    bestFor: ["Code-generation tasks", "Lightweight deployments", "Rapid prototyping"],
    coreComponents: [
      { name: "CodeAgent", desc: "Agent that writes Python code to accomplish tasks" },
      { name: "ToolCallingAgent", desc: "Traditional function-calling agent" },
      { name: "Tools", desc: "Python functions exposed as agent capabilities" },
      { name: "Sandbox", desc: "Secure code execution environment" }
    ],
    metrics: {
      learningCurve: "Low",
      performance: "Good",
      flexibility: "Medium-High",
      production: "Good with care"
    }
  }
];

const comparisonTable = [
  { aspect: "Primary Focus", langgraph: "Stateful workflows", autogen: "Agent conversations", crewai: "Role-based teams", agno: "Performance" },
  { aspect: "Learning Curve", langgraph: "Medium-High", autogen: "Low-Medium", crewai: "Low", agno: "Medium" },
  { aspect: "Multi-Agent", langgraph: "Via subgraphs", autogen: "Native", crewai: "Native", agno: "Native" },
  { aspect: "State Management", langgraph: "Excellent", autogen: "Good", crewai: "Good", agno: "Good" },
  { aspect: "Code Execution", langgraph: "Custom nodes", autogen: "Docker native", crewai: "Via tools", agno: "Via tools" },
  { aspect: "Human-in-Loop", langgraph: "Interrupt nodes", autogen: "UserProxyAgent", crewai: "Manual tasks", agno: "Callbacks" },
  { aspect: "Streaming", langgraph: "Native", autogen: "Basic", crewai: "Limited", agno: "Native" },
  { aspect: "Best For", langgraph: "Complex workflows", autogen: "Conversations", crewai: "Team tasks", agno: "Speed-critical" }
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
    { name: "Archival Memory", desc: "Unlimited external knowledge store with embedding search", persistence: "Permanent" }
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
    { name: "OpenAIAgent", desc: "Function-calling agent using OpenAI models", useCase: "General-purpose data tasks" },
    { name: "ReActAgent", desc: "Reasoning-and-acting pattern for complex queries", useCase: "Multi-step reasoning" },
    { name: "StructuredPlannerAgent", desc: "Plans and executes complex data workflows", useCase: "Multi-document analysis" }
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
    { name: "ManagedAgent", desc: "Orchestrated by a manager agent" },
    { name: "MultiStepAgent", desc: "Executes complex plans over multiple steps" }
  ],
  safetyFeatures: [
    "Sandboxed code execution environment",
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
        subtitle="Master the leading frameworks for building AI agents - from orchestration to memory to data agents."
        badge="Chapters 4-7: Framework Comparison"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Core Services", href: "/services/frameworks" },
          { label: "Frameworks", href: "/services/frameworks" },
        ]}
      >
        <TLDRBox points={[
          "LangGraph: Best for complex, stateful workflows requiring fine-grained control",
          "AutoGen: Multi-agent conversations and collaborative problem-solving",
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
              <TabsTrigger value="autogen" data-testid="tab-autogen">AutoGen</TabsTrigger>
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

          <TabsContent value="autogen">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Microsoft AutoGen Deep Dive</h2>
              <p className="text-muted-foreground mb-6">
                AutoGen simplifies building multi-agent systems through natural conversational interactions between agents.
              </p>

              <div className="grid gap-6 mb-8">
                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-purple-400" />
                      Agent Types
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
                      <CardTitle className="text-lg">Termination Strategies</CardTitle>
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
                      <CardTitle className="text-lg">Key Features</CardTitle>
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
                DSPy revolutionizes LLM programming by replacing manual prompting with a declarative, programmatic approach. You define what you want, and DSPy compiles optimized prompts automatically.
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
                Letta enables agents with persistent, hierarchical memory systems that overcome context window limitations. Agents can maintain relationships and remember details across unlimited conversations.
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
                      Safety Features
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
              <h2 className="text-2xl font-bold mb-4 text-foreground">Framework Comparison</h2>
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
                          <th className="text-left py-3 px-4 font-semibold text-purple-400">AutoGen</th>
                          <th className="text-left py-3 px-4 font-semibold text-green-400">CrewAI</th>
                          <th className="text-left py-3 px-4 font-semibold text-yellow-400">Agno</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonTable.map((row, idx) => (
                          <tr key={idx} className="border-b border-border/50">
                            <td className="py-3 px-4 font-medium">{row.aspect}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.langgraph}</td>
                            <td className="py-3 px-4 text-muted-foreground">{row.autogen}</td>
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
                      <p><strong className="text-foreground">Choose AutoGen</strong> when building conversational multi-agent systems or need secure code execution.</p>
                      <p><strong className="text-foreground">Choose CrewAI</strong> when you want intuitive role-based design and rapid prototyping of team workflows.</p>
                      <p><strong className="text-foreground">Choose Agno</strong> when performance and low latency are critical requirements.</p>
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
                          <span>AutoGen for conversations + Agno for performance-critical components</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>AWS Strands as the unifying layer across all frameworks</span>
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
