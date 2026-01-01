import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, Shield, Eye, Database, Key, Code, Globe, Cpu, Brain, Wrench, Activity, Zap, GitBranch, Settings, CheckCircle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function AgentCore() {
  const runtimeConfigCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp, RuntimeConfig

# Configure the serverless runtime
config = RuntimeConfig(
    memory_size_mb=1024,
    timeout_seconds=300,
    max_concurrency=100,
    vpc_config={
        "subnet_ids": ["subnet-abc123"],
        "security_group_ids": ["sg-def456"]
    }
)

app = BedrockAgentCoreApp(config=config)

@app.entrypoint
def agent_handler(payload):
    session_id = payload.get("session_id")
    user_input = payload.get("message")
    
    # Your agent logic (Strands/LangChain/etc.)
    response = process_with_agent(user_input, session_id)
    
    return {"response": response, "session_id": session_id}

# Deploy to AgentCore with model gateway config
app.deploy(
    gateway_config={
        "rate_limit": 1000,
        "fallback_models": ["anthropic.claude-3-haiku", "amazon.nova-lite"]
    }
)`;

  const memoryCode = `from bedrock_agentcore.memory import MemoryClient, MemoryDBBackend

# Initialize memory client
memory = MemoryClient(
    namespace="my-agent-namespace",
    memory_type="semantic"  # or "procedural"
)

# Store a memory with semantic extraction
memory.store(
    content="User prefers dark mode and Python examples",
    session_id="user-123",
    metadata={"type": "preference", "importance": "high"}
)

# Retrieve relevant memories for context
relevant_memories = memory.retrieve(
    query="What are the user's UI preferences?",
    session_id="user-123",
    top_k=5
)

# Use MemoryDB for vector storage
memory_db = MemoryDBBackend(
    cluster_endpoint="my-memorydb-cluster.amazonaws.com",
    vector_dimension=1536
)

memory.set_backend(memory_db)`;

  const toolsCode = `from bedrock_agentcore.tools import ToolRegistry, tool
from strands import Agent

# Register custom tools
registry = ToolRegistry()

@registry.register
@tool(name="query_database", description="Query product database")
def query_database(query: str, filters: dict = None) -> dict:
    """Execute SQL query against product database."""
    return {"results": [...], "count": 42}

@registry.register
@tool(name="send_notification", description="Send user notification")
def send_notification(user_id: str, message: str, channel: str = "email"):
    """Send notification via specified channel."""
    return {"status": "sent", "channel": channel}

# Use with a Strands agent hosted on AgentCore
agent = Agent(
    model="us.anthropic.claude-sonnet-4-20250514-v1:0",
    tools=registry.get_tools()
)`;

  const identityCode = `from bedrock_agentcore.identity import IdentityManager, SessionCredentials

identity = IdentityManager(
    provider="okta",  # or "entra", "cognito"
    client_id="your-client-id",
    issuer_url="https://your-domain.okta.com"
)

async def authenticate_user(auth_code: str):
    tokens = await identity.exchange_code(auth_code)
    
    session = SessionCredentials(
        user_id=tokens.user_id,
        permissions=["read:data", "write:reports"],
        ttl_seconds=3600
    )
    return session

@app.entrypoint
def secure_agent(payload, credentials: SessionCredentials):
    if credentials.has_permission("write:reports"):
        return generate_report(payload)
    else:
        return {"error": "Insufficient permissions"}`;

  const observabilityCode = `from bedrock_agentcore.observability import Tracer, MetricsCollector

tracer = Tracer(
    service_name="my-agent",
    export_to="cloudwatch"  # or "x-ray", "datadog"
)

@tracer.trace("agent_interaction")
def process_request(user_input: str):
    with tracer.span("llm_call") as span:
        span.set_attribute("model", "claude-sonnet")
        response = call_llm(user_input)
        span.set_attribute("tokens", response.usage.total)
    
    with tracer.span("tool_execution"):
        result = execute_tools(response.tool_calls)
    
    return result

metrics = MetricsCollector(namespace="AgentMetrics")
metrics.record("request_count", 1, {"agent": "support-bot"})
metrics.record("response_latency", 1.5, {"agent": "support-bot"})
metrics.record("token_usage", 1500, {"model": "claude-sonnet"})`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock AgentCore"
        subtitle="The fully managed, serverless runtime that every AI agent in this Academy runs on—from prototype to production."
        badge="Production Runtime"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/agentcore" },
          { label: "AgentCore", href: "/services/agentcore" },
        ]}
      >
        <TLDRBox points={[
          "AgentCore is the production runtime for deploying and operating AI agents",
          "Works with any framework (Strands, LangChain, AutoGen, CrewAI, etc.)",
          "Three core jobs: Deploy & Run Securely, Operate at Scale, Observe & Improve",
          "Provides built-in memory, tool registry, model gateway, identity, and policy"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">What Infrastructure Every Agent Runs On</h2>
          <p className="text-muted-foreground mb-6">
            In this Academy, agents are just code until they run on AgentCore. Every agent ultimately runs on the same foundation:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            {[
              { icon: Server, label: "Runtime", desc: "Serverless execution environment for agent code", color: "text-orange-400" },
              { icon: Globe, label: "Gateway", desc: "Unified API and model access layer", color: "text-purple-400" },
              { icon: Brain, label: "Memory", desc: "Short- and long-term storage of agent context", color: "text-cyan-400" },
              { icon: Wrench, label: "Tools", desc: "Managed registry and sandboxed execution of tools", color: "text-green-400" },
              { icon: Key, label: "Identity", desc: "Auth, permissions, and credential vending", color: "text-yellow-400" },
              { icon: Eye, label: "Observability & Policy", desc: "Tracing, metrics, evaluation, and behavioral guardrails", color: "text-blue-400" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                    <span className="font-semibold text-foreground">{item.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <p className="text-muted-foreground italic">
                Every agent you build here runs on the AgentCore runtime, behind the AgentCore gateway, with AgentCore memory, tools, identity, observability, and policies.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Agent Lifecycle on AgentCore</h2>
          <p className="text-muted-foreground mb-6">
            How a typical agent moves from idea to production runtime:
          </p>
          
          <div className="space-y-4">
            {[
              { step: "1", title: "Develop locally", desc: "Define your agent using Strands, LangChain, AutoGen, or other SDKs. Implement tools, prompts, and basic RAG/memory behavior." },
              { step: "2", title: "Wrap in a handler", desc: "Create a function (e.g., agent_handler(payload)) that takes a request and returns a JSON response." },
              { step: "3", title: "Register & configure", desc: "Connect your repo (Git/S3) to AgentCore. Configure runtime (memory size, timeout, concurrency, VPC). Attach identity (OAuth/IAM) and configure tools via the Gateway." },
              { step: "4", title: "Deploy & expose", desc: "Deploy to an AgentCore environment (dev → staging → prod). Gateway exposes a versioned HTTP endpoint for your agent." },
              { step: "5", title: "Observe & improve", desc: "Use logs, traces, metrics, and evaluators to tune prompts, tools, and models. Update agents and roll back safely with versioned deployments." }
            ].map((item) => (
              <Card key={item.step} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                      <span className="text-purple-400 font-bold text-sm">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Core Pillars</h2>
          
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  1. Deploy & Run Securely
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Serverless Agent Runtime</h4>
                    <FeatureList features={[
                      "Pay-per-use; no servers to manage",
                      "Auto-scales from 0 to thousands",
                      "VPC integration for private resources"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Security & Identity</h4>
                    <FeatureList features={[
                      "Deep IAM integration for fine-grained permissions",
                      "Multi-tenancy: isolated namespaces per team"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  2. Operate at Scale
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Auto-scaling Runtime</h4>
                    <FeatureList features={[
                      "MicroVM infrastructure for LLM workloads",
                      "Configurable concurrency & timeouts"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Deployment Workflow</h4>
                    <FeatureList features={[
                      "Git/S3 → AgentCore → Gateway endpoint",
                      "Fully managed & container options"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  3. Observe & Improve
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Monitoring & Tracing</h4>
                    <FeatureList features={[
                      "Distributed tracing across LLM calls",
                      "Dashboards for latency, errors, tokens"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Evaluation & Feedback</h4>
                    <FeatureList features={[
                      "LLM-as-judge quality evaluators",
                      "User feedback, cost tracking, alerts"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Core Services</h2>
          
          <Tabs defaultValue="runtime" className="mb-6">
            <TabsList className="mb-4 flex-wrap" data-testid="tabs-core-services">
              <TabsTrigger value="runtime" data-testid="tab-runtime">Runtime</TabsTrigger>
              <TabsTrigger value="gateway" data-testid="tab-gateway">Gateway</TabsTrigger>
              <TabsTrigger value="memory" data-testid="tab-memory">Memory</TabsTrigger>
              <TabsTrigger value="tools" data-testid="tab-tools">Tools</TabsTrigger>
              <TabsTrigger value="identity" data-testid="tab-identity">Identity</TabsTrigger>
              <TabsTrigger value="observability" data-testid="tab-observability">Observability</TabsTrigger>
            </TabsList>
            
            <TabsContent value="runtime">
              <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Server className="w-5 h-5 text-orange-400" />
                    Runtime – Where Agents Execute
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    A serverless execution environment similar to Lambda but tuned for agent workloads:
                  </p>
                  <FeatureList features={[
                    "Provisions microVMs on demand",
                    "Handles automatic scaling, retries, and fault tolerance",
                    "Supports both fully managed and container deployment options"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={runtimeConfigCode} language="python" title="Runtime Configuration & Deployment" />
            </TabsContent>
            
            <TabsContent value="gateway">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" />
                    Gateway – How Agents Are Reached
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    The Gateway is the unified entry point for all clients and tools:
                  </p>
                  <FeatureList features={[
                    "Authenticates and rate-limits incoming requests",
                    "Routes requests to the correct agent runtime and model",
                    "Can auto-generate tools from API specs and bind them to agents"
                  ]} />
                  <p className="text-muted-foreground mt-4 italic">
                    Every agent in this Academy is ultimately called via a Gateway endpoint, not directly against the raw runtime.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="memory">
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    Memory – What Agents Remember
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore provides built-in memory so agents can maintain context across sessions.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Semantic Memory</h4>
                      <FeatureList features={[
                        "Stores facts, preferences, entities from conversations",
                        "Uses vector embeddings for similarity search",
                        "Integrates with MemoryDB for high-performance retrieval"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm mb-2">Procedural Memory</h4>
                      <FeatureList features={[
                        "Stores workflows, episodes, and past actions",
                        "Helps agents learn from prior runs",
                        "Follows long-running processes"
                      ]} />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <CodeBlock code={memoryCode} language="python" title="Semantic Memory with MemoryDB" />
            </TabsContent>
            
            <TabsContent value="tools">
              <Card className="border-green-500/30 bg-green-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-green-400" />
                    Tools – How Agents Affect the World
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore provides 100+ pre-built tools and supports custom tools with a ToolRegistry.
                  </p>
                  <FeatureList features={[
                    "Built-in tools: browser, code interpreter, RAG connectors, data sources",
                    "Custom tools: defined via decorators with automatic schema generation",
                    "Supports protocols like MCP and A2A for standardized tool discovery"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={toolsCode} language="python" title="Custom Tools with Registry" />
            </TabsContent>
            
            <TabsContent value="identity">
              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Key className="w-5 h-5 text-yellow-400" />
                    Identity & Security – Who Agents Act As
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore integrates with enterprise identity providers and IAM so agents act within defined permission boundaries.
                  </p>
                  <FeatureList features={[
                    "OAuth 2.0 integration with Okta, Microsoft Entra, and Amazon Cognito",
                    "Session credentials that specify which operations an agent may perform",
                    "IAM roles and policies to protect backend resources"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={identityCode} language="python" title="Scoped Session Credentials" />
            </TabsContent>
            
            <TabsContent value="observability">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    Observability – What You See
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore integrates with CloudWatch, X-Ray, and other observability tools using OpenTelemetry.
                  </p>
                  <FeatureList features={[
                    "Tracing for every LLM call, tool invocation, and agent decision",
                    "Metrics for request counts, latency, token usage, and cost",
                    "Evaluators for accuracy, safety, and UX quality"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={observabilityCode} language="python" title="Tracing & Metrics" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-rose-400" />
            Policy & Agent Governance
          </h2>
          <p className="text-muted-foreground mb-6">
            Policy in AgentCore lets you define and enforce behavioral boundaries so agents act autonomously but stay within compliance.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Behavioral Boundaries</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Allowed tools and actions per agent",
                  "Data access boundaries and redaction rules",
                  "Model and parameter restrictions",
                  "Required output formats for downstream systems"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Compliance Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Industry-specific policy templates",
                  "Audit logging of policy decisions",
                  "Real-time enforcement with central dashboard"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">Example:</span> A support agent can read tickets and write responses but cannot access payroll systems or export full customer datasets.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-400" />
            AI-Ready Storage for RAG & Memory
          </h2>
          <p className="text-muted-foreground mb-6">
            For large-scale RAG and agent memory, AgentCore integrates with S3 Vectors and Knowledge Bases:
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">S3 Vectors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">2B</div>
                    <p className="text-xs text-muted-foreground">vectors per index</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">20T</div>
                    <p className="text-xs text-muted-foreground">vectors per bucket</p>
                  </div>
                </div>
                <FeatureList features={[
                  "Up to 90% lower cost than traditional vector DBs",
                  "Ideal for RAG, long-term agent memory",
                  "Semantic search and multimodal indexing"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Knowledge Bases (Amazon Bedrock)</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Managed ingestion, chunking, embeddings, and vector search",
                  "Built-in connectors and metadata filters",
                  "Enterprise knowledge integration"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started: From Notebook to AgentCore</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-8">
            {[
              { step: "1", text: "Build your agent locally with Strands, LangChain, or another SDK" },
              { step: "2", text: "Wrap it in an agent_handler(payload) function" },
              { step: "3", text: "Create a BedrockAgentCoreApp and configure runtime + Gateway" },
              { step: "4", text: "Deploy to AgentCore and get an HTTPS endpoint" },
              { step: "5", text: "Wire your front-end, workflows, or multi-agent orchestrators to that endpoint" }
            ].map((item) => (
              <Card key={item.step} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-purple-400 font-bold text-sm">{item.step}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="border-green-500/30 bg-green-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                When to Use AgentCore
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FeatureList features={[
                "You are moving agents from prototype to production",
                "You need enterprise security, governance, and observability"
              ]} />
            </CardContent>
          </Card>
        </section>

        {/* Establishing the Foundation - AI Layered Stack (Kept at the end) */}
        <section className="mb-12" data-testid="section-establishing-foundation">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Establishing the Foundation</h2>
          <p className="text-muted-foreground mb-6">
            A complete AI agent platform requires multiple interconnected layers. This reference architecture shows the key components spanning from client interfaces down to operational infrastructure, with Security and Observability as cross-cutting concerns.
          </p>
          
          <div className="relative mb-8">
            {/* Side Pillars - Security (Left) */}
            <div className="hidden lg:flex absolute left-0 top-0 bottom-0 w-8 flex-col items-center justify-center z-10">
              <div className="bg-gradient-to-b from-green-600 to-green-800 text-white text-xs font-bold py-4 px-1 rounded-l-lg h-full flex items-center justify-center" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
                SECURITY
              </div>
            </div>
            
            {/* Side Pillars - Observability (Right) */}
            <div className="hidden lg:flex absolute right-0 top-0 bottom-0 w-8 flex-col items-center justify-center z-10">
              <div className="bg-gradient-to-b from-blue-600 to-blue-800 text-white text-xs font-bold py-4 px-1 rounded-r-lg h-full flex items-center justify-center" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                OBSERVABILITY
              </div>
            </div>
            
            {/* Main Stack Container */}
            <div className="lg:mx-10 space-y-2">
              
              {/* Layer 1: Clients */}
              <div className="rounded-lg border-2 border-slate-400/50 bg-gradient-to-r from-slate-500/10 to-slate-600/10 p-4">
                <div className="text-center mb-3">
                  <Badge className="bg-slate-600 text-white font-bold">CLIENTS</Badge>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Enterprise Apps", "Playground", "IDEs", "Local Apps"].map((item) => (
                    <Badge key={item} variant="outline" className="bg-white/10 text-slate-200 border-slate-400/50 px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* Layer 2: Orchestration/Gateway */}
              <div className="rounded-lg border-2 border-purple-500/50 bg-gradient-to-r from-purple-500/10 to-purple-600/10 p-4">
                <div className="text-center mb-3">
                  <Badge className="bg-purple-600 text-white font-bold">ORCHESTRATION</Badge>
                </div>
                
                {/* Gateway Section */}
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30 mb-3">
                  <p className="text-xs text-purple-300 font-semibold text-center mb-3">GATEWAY</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="p-2 rounded bg-purple-500/20 border border-purple-400/40">
                      <p className="text-xs text-purple-300 font-medium mb-2">Model Registry</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">Embedding</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">Text Gen</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">Others</Badge>
                      </div>
                    </div>
                    <div className="p-2 rounded bg-purple-500/20 border border-purple-400/40">
                      <p className="text-xs text-purple-300 font-medium mb-2">Agent/Tool Registry</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">A2A</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">MCP</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">3rd Party</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Layer 3: Runtime */}
              <div className="rounded-lg border-2 border-orange-500/50 bg-gradient-to-r from-orange-500/10 to-orange-600/10 p-4">
                <div className="text-center mb-3">
                  <Badge className="bg-orange-600 text-white font-bold">RUNTIME - MODELS, AGENTS, TOOLS</Badge>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Fully Managed", "Serverless", "Containers"].map((item) => (
                    <Badge key={item} variant="outline" className="bg-white/10 text-orange-200 border-orange-400/50 px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* Layer 4: Data */}
              <div className="rounded-lg border-2 border-cyan-500/50 bg-gradient-to-r from-cyan-500/10 to-cyan-600/10 p-4">
                <div className="text-center mb-3">
                  <Badge className="bg-cyan-600 text-white font-bold">DATA</Badge>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Training Data Store", "Vector Stores", "Graph Stores", "Ingestion Pipelines", "Agent Memory"].map((item) => (
                    <Badge key={item} variant="outline" className="bg-white/10 text-cyan-200 border-cyan-400/50 px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* Layer 5: Operations */}
              <div className="rounded-lg border-2 border-blue-500/50 bg-gradient-to-r from-blue-500/10 to-blue-600/10 p-4">
                <div className="text-center mb-3">
                  <Badge className="bg-blue-600 text-white font-bold">OPERATIONS</Badge>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Automation", "Version Control", "Config Management", "Prompt Management"].map((item) => (
                    <Badge key={item} variant="outline" className="bg-white/10 text-blue-200 border-blue-400/50 px-3 py-1">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile-friendly side pillars */}
          <div className="lg:hidden mb-6 grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-400/30 text-center">
              <p className="text-xs text-green-300 font-semibold">SECURITY</p>
              <p className="text-xs text-muted-foreground mt-1">Identity, Access Control, Guardrails, Risk, Governance</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-400/30 text-center">
              <p className="text-xs text-blue-300 font-semibold">OBSERVABILITY</p>
              <p className="text-xs text-muted-foreground mt-1">Monitoring, Tracing, Feedback, Evaluation, Costs</p>
            </div>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
