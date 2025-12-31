import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, Shield, Eye, Database, Key, Code, Globe, Cpu, Brain, Wrench, Activity } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function AgentCore() {
  const deployCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp

app = BedrockAgentCoreApp()

@app.entrypoint
def my_agent_handler(payload):
    # Your agent logic here
    ...

if __name__ == "__main__":
    app.run()  # For local testing
    # app.deploy()  # To deploy to AgentCore`;

  const memoryCode = `from bedrock_agentcore.memory import MemoryClient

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

# Use with MemoryDB for vector storage
from bedrock_agentcore.memory import MemoryDBBackend

memory_db = MemoryDBBackend(
    cluster_endpoint="my-memorydb-cluster.amazonaws.com",
    vector_dimension=1536
)

memory.set_backend(memory_db)`;

  const proceduralMemoryCode = `from bedrock_agentcore.memory import ProceduralMemory

# Procedural memory stores learned skills and workflows
procedural = ProceduralMemory(namespace="agent-skills")

# Store a learned procedure
procedural.store_procedure(
    name="code_review_workflow",
    steps=[
        {"action": "fetch_code", "params": {"repo": "context"}},
        {"action": "analyze_patterns", "model": "claude-sonnet"},
        {"action": "generate_suggestions", "format": "markdown"},
        {"action": "create_pr_comment", "api": "github"}
    ],
    success_rate=0.95,
    context_triggers=["review", "PR", "pull request"]
)

# Auto-retrieve procedures based on context
matching_procedures = procedural.match(
    context="User wants to review their pull request",
    threshold=0.8
)`;

  const runtimeCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp, RuntimeConfig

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
    # Access runtime context
    session_id = payload.get("session_id")
    user_input = payload.get("message")
    
    # Your agent logic with automatic scaling
    response = process_with_agent(user_input, session_id)
    
    return {"response": response, "session_id": session_id}

# Deploy to AgentCore with model gateway
app.deploy(
    gateway_config={
        "rate_limit": 1000,
        "fallback_models": ["anthropic.claude-3-haiku", "amazon.nova-lite"]
    }
)`;

  const modelGatewayCode = `from bedrock_agentcore.gateway import ModelGateway

# Initialize unified model gateway
gateway = ModelGateway()

# Automatic routing and fallback
response = gateway.invoke(
    model="anthropic.claude-sonnet-4-20250514",
    messages=[{"role": "user", "content": "Analyze this data"}],
    fallback_models=[
        "anthropic.claude-3-haiku-20240307",
        "amazon.nova-lite-v1:0"
    ],
    routing_strategy="cost_optimized"  # or "latency_optimized"
)

# Gateway handles rate limiting, retries, and cost tracking
print(f"Tokens used: {response.usage.total_tokens}")
print(f"Estimated cost: $" + str(response.usage.estimated_cost))`;

  const toolsCode = `from bedrock_agentcore.tools import ToolRegistry, tool
from strands import Agent

# Register custom tools
registry = ToolRegistry()

@registry.register
@tool(name="query_database", description="Query product database")
def query_database(query: str, filters: dict = None) -> dict:
    """Execute SQL query against product database."""
    # Implementation here
    return {"results": [...], "count": 42}

@registry.register  
@tool(name="send_notification", description="Send user notification")
def send_notification(user_id: str, message: str, channel: str = "email"):
    """Send notification via specified channel."""
    # Implementation here
    return {"status": "sent", "channel": channel}

# Use with Strands agent
agent = Agent(
    model="us.anthropic.claude-sonnet-4-20250514-v1:0",
    tools=registry.get_tools()
)`;

  const builtInToolsCode = `from bedrock_agentcore.tools import (
    CodeInterpreter,
    ManagedBrowser,
    FileManager,
    APIConnector
)

# Code Interpreter - Safe Python execution
code_interpreter = CodeInterpreter(
    sandbox="secure",
    packages=["pandas", "numpy", "matplotlib"]
)

result = code_interpreter.execute('''
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("sales_data.csv")
summary = df.groupby("region").sum()
plt.bar(summary.index, summary["revenue"])
plt.savefig("chart.png")
''')

# Managed Browser - Web automation
browser = ManagedBrowser(headless=True)
page_content = browser.navigate_and_extract(
    url="https://example.com/pricing",
    selector=".pricing-table",
    wait_for="networkidle"
)

# MCP Tool Discovery
from bedrock_agentcore.tools.mcp import MCPClient

mcp = MCPClient()
available_tools = mcp.discover(servers=["slack", "github", "jira"])`;

  const identityCode = `from bedrock_agentcore.identity import IdentityManager, SessionCredentials

# Initialize identity manager
identity = IdentityManager(
    provider="okta",  # or "entra", "cognito"
    client_id="your-client-id",
    issuer_url="https://your-domain.okta.com"
)

# Authenticate user and get session credentials
async def authenticate_user(auth_code: str):
    # Exchange auth code for tokens
    tokens = await identity.exchange_code(auth_code)
    
    # Create scoped session credentials
    session = SessionCredentials(
        user_id=tokens.user_id,
        permissions=["read:data", "write:reports"],
        ttl_seconds=3600
    )
    
    return session

# Use with agent for scoped access
@app.entrypoint
def secure_agent(payload, credentials: SessionCredentials):
    # Agent automatically operates with user's permissions
    if credentials.has_permission("write:reports"):
        return generate_report(payload)
    else:
        return {"error": "Insufficient permissions"}`;

  const iamIntegrationCode = `from bedrock_agentcore.identity import IAMRoleProvider

# Configure IAM-based identity
iam_provider = IAMRoleProvider(
    execution_role="arn:aws:iam::123456789:role/AgentExecutionRole",
    assume_role_policy={
        "resources": ["arn:aws:s3:::my-bucket/*"],
        "actions": ["s3:GetObject", "s3:PutObject"]
    }
)

# Dynamic credential vending
def get_scoped_credentials(user_context: dict):
    """Generate temporary credentials scoped to user's access."""
    return iam_provider.assume_role(
        session_name=f"agent-{user_context['user_id']}",
        policy={
            "Statement": [{
                "Effect": "Allow",
                "Action": ["s3:GetObject"],
                "Resource": f"arn:aws:s3:::bucket/{user_context['tenant_id']}/*"
            }]
        },
        duration_seconds=900
    )`;

  const observabilityCode = `from bedrock_agentcore.observability import (
    Tracer, 
    MetricsCollector,
    AgentEvaluator
)

# Distributed tracing with OpenTelemetry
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

# Metrics collection
metrics = MetricsCollector(namespace="AgentMetrics")

metrics.record("request_count", 1, {"agent": "support-bot"})
metrics.record("response_latency", 1.5, {"agent": "support-bot"})
metrics.record("token_usage", 1500, {"model": "claude-sonnet"})`;

  const evaluatorCode = `from bedrock_agentcore.observability import AgentEvaluator

# Initialize evaluator with pre-built checks
evaluator = AgentEvaluator(
    evaluators=[
        "factual_accuracy",     # Check response accuracy
        "hallucination_check",  # Detect fabricated info
        "toxicity_filter",      # Content safety
        "pii_detection",        # Privacy protection
        "instruction_following", # Task completion
        "coherence_score",      # Response quality
        "cost_efficiency"       # Token optimization
    ]
)

# Define the conversation context
user_query = "What does AWS Lambda cost?"
agent_response = "AWS Lambda costs $0.20 per million requests..."

# Evaluate agent responses
evaluation_result = evaluator.evaluate(
    input_context=user_query,
    agent_response=agent_response,
    expected_behavior="Provide accurate pricing information"
)

print(f"Accuracy: {evaluation_result.scores['factual_accuracy']}")
print(f"Safety: {evaluation_result.scores['toxicity_filter']}")
print(f"Issues: {evaluation_result.issues}")

# LLM-as-a-judge for complex evaluations
from bedrock_agentcore.observability import LLMJudge

judge = LLMJudge(model="anthropic.claude-sonnet-4-20250514")
quality_score = judge.evaluate(
    criteria="helpfulness and completeness",
    response=agent_response,
    context=user_query
)`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock AgentCore"
        subtitle="The fully managed, serverless platform for running, operating, and governing AI agents in production."
        badge="Production Runtime"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/agentcore" },
          { label: "AgentCore", href: "/services/agentcore" },
        ]}
      >
        <TLDRBox points={[
          "AgentCore is the fully managed runtime for deploying agents to production",
          "Works with any framework including Strands, LangChain, AutoGen, CrewAI",
          "Three pillars: Deploy & Run Securely, Operate at Scale, Observe & Improve",
          "Built-in memory systems, tool registry, model gateway, and identity management"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Overview</h2>
          <p className="text-muted-foreground mb-6">
            Amazon Bedrock AgentCore is the architectural foundation that turns agent code (built with any framework, including Strands) into a scalable, secure, and observable service. It directly addresses the operational challenges of moving agents from POC to production.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {[
              { label: "Serverless", value: "Pay per use" },
              { label: "Scaling", value: "0 to thousands" },
              { label: "Security", value: "Enterprise-grade" },
              { label: "Frameworks", value: "Any supported" }
            ].map((stat) => (
              <Card key={stat.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-purple-400">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Establishing the Foundation - AI Layered Stack */}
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
          
          {/* Layer Details */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Security Pillar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Identity & Auth: SSO, OAuth, API keys, service accounts",
                  "Access Control: RBAC, ABAC, resource policies",
                  "Guardrails: Content filtering, PII protection, safety rules",
                  "Risk Management: Threat detection, anomaly monitoring",
                  "Governance: Audit logs, compliance reporting, policies"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" />
                  Observability Pillar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Monitoring: Real-time dashboards, health checks, SLOs",
                  "Tracing: Distributed traces, latency analysis, spans",
                  "User Feedback: Thumbs up/down, ratings, corrections",
                  "Evaluation: LLM-as-judge, accuracy metrics, quality scores",
                  "Cost Tracking: Token usage, API costs, budget alerts"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Foundational Services to Run Agents at Scale */}
        <section className="mb-12" data-testid="section-foundational-services">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Foundational Services to Run Agents at Scale</h2>
          <p className="text-muted-foreground mb-6">
            AWS provides purpose-built services for running production AI agents. Amazon Bedrock provides model access and customization, while AgentCore handles the operational infrastructure for secure, scalable deployment.
          </p>
          
          {/* AWS Services Stack Diagram */}
          <div className="relative mb-8">
            {/* Colorful border frame */}
            <div className="rounded-lg p-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500">
              <div className="rounded-lg bg-background p-6">
                
                {/* Top Row: Bedrock + Customization + Knowledge Bases */}
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {/* Amazon Bedrock */}
                  <div className="rounded-lg border-2 border-purple-500/50 bg-gradient-to-b from-purple-500/10 to-purple-600/10 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <span className="font-semibold text-purple-300">Amazon Bedrock</span>
                    </div>
                    <div className="space-y-2">
                      <Badge variant="outline" className="w-full justify-start bg-white/5 text-purple-200 border-purple-400/30 py-1">
                        <Cpu className="w-3 h-3 mr-2" />
                        Model Access
                      </Badge>
                      <Badge variant="outline" className="w-full justify-start bg-white/5 text-purple-200 border-purple-400/30 py-1">
                        <Activity className="w-3 h-3 mr-2" />
                        Cost & Performance Optimization
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Customization & Guardrails */}
                  <div className="rounded-lg border-2 border-fuchsia-500/50 bg-gradient-to-b from-fuchsia-500/10 to-fuchsia-600/10 p-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="w-full justify-start bg-white/5 text-fuchsia-200 border-fuchsia-400/30 py-1">
                        <Wrench className="w-3 h-3 mr-2" />
                        Customization
                      </Badge>
                      <Badge variant="outline" className="w-full justify-start bg-white/5 text-fuchsia-200 border-fuchsia-400/30 py-1">
                        <Shield className="w-3 h-3 mr-2" />
                        Guardrails
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Knowledge Bases */}
                  <div className="rounded-lg border-2 border-cyan-500/50 bg-gradient-to-b from-cyan-500/10 to-cyan-600/10 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Database className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold text-cyan-300">Knowledge Bases</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Managed RAG with automatic chunking, embeddings, and vector search</p>
                  </div>
                </div>
                
                {/* Middle Row: AgentCore Details */}
                <div className="rounded-lg border-2 border-yellow-500/50 bg-gradient-to-r from-yellow-500/5 to-orange-500/5 p-4 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Server className="w-5 h-5 text-yellow-400" />
                    <span className="font-bold text-yellow-300">Amazon Bedrock AgentCore</span>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    {/* Enhance with Tools & Memory */}
                    <div className="rounded-lg border border-yellow-400/30 bg-yellow-500/10 p-3">
                      <p className="text-xs text-yellow-300 font-semibold mb-2">Enhance with Tools & Memory</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs bg-white/5 text-yellow-200 border-yellow-400/30">Memory</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-yellow-200 border-yellow-400/30">Browser Tool</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-yellow-200 border-yellow-400/30">Gateway</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-yellow-200 border-yellow-400/30">Code Interpreter</Badge>
                      </div>
                    </div>
                    
                    {/* Deploy Securely at Scale */}
                    <div className="rounded-lg border border-green-400/30 bg-green-500/10 p-3">
                      <p className="text-xs text-green-300 font-semibold mb-2">Deploy Securely at Scale</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs bg-white/5 text-green-200 border-green-400/30">Runtime</Badge>
                        <Badge variant="outline" className="text-xs bg-white/5 text-green-200 border-green-400/30">Identity</Badge>
                      </div>
                    </div>
                    
                    {/* Gain Operational Insights */}
                    <div className="rounded-lg border border-blue-400/30 bg-blue-500/10 p-3">
                      <p className="text-xs text-blue-300 font-semibold mb-2">Gain Operational Insights</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs bg-white/5 text-blue-200 border-blue-400/30">Observability</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Row: Open Source & Frameworks */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Open Source Protocols */}
                  <div className="rounded-lg border border-orange-400/30 bg-orange-500/10 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="w-4 h-4 text-orange-400" />
                      <span className="text-sm font-semibold text-orange-300">Open Source</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">Protocols:</p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">MCP</Badge>
                      <Badge variant="outline" className="text-xs bg-white/5 text-orange-200 border-orange-400/30">A2A</Badge>
                    </div>
                  </div>
                  
                  {/* Frameworks */}
                  <div className="rounded-lg border border-purple-400/30 bg-purple-500/10 p-3">
                    <p className="text-xs text-purple-300 font-semibold mb-2">Frameworks:</p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">Google ADK</Badge>
                      <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">LangGraph</Badge>
                      <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">LlamaIndex</Badge>
                      <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">OpenAI Agents SDK</Badge>
                      <Badge variant="outline" className="text-xs bg-white/5 text-purple-200 border-purple-400/30">Strands Agents</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Detailed Service Breakdown */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Amazon Bedrock
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Foundation model access and customization platform.</p>
                <FeatureList features={[
                  "30+ foundation models (Claude, Llama, Nova)",
                  "Fine-tuning and continued pre-training",
                  "Automatic cost optimization with caching",
                  "Content safety with Guardrails"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="w-5 h-5 text-yellow-400" />
                  AgentCore
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Serverless runtime for production agents.</p>
                <FeatureList features={[
                  "Memory: Semantic + procedural storage",
                  "Gateway: Unified model routing + fallback",
                  "Tools: Browser, code interpreter, MCP",
                  "Identity: Enterprise SSO integration"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-cyan-400" />
                  Knowledge Bases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Managed RAG infrastructure.</p>
                <FeatureList features={[
                  "Automatic document chunking",
                  "Built-in embedding models",
                  "Vector search with OpenSearch",
                  "Multi-source data connectors"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Core Pillars</h2>
          
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Server className="w-5 h-5 text-purple-400" />
                  Deploy & Run Securely
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Serverless Agent Runtime: Pay-per-use with no infrastructure management",
                  "Integration with AWS IAM for fine-grained permissions",
                  "Multi-Tenancy Support: Isolated execution environments",
                  "Container and Fully Managed Options"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-400" />
                  Enhance with Tools & Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Built-in short-term and long-term memory",
                  "Gateway Integration for unified access",
                  "Browser Tool for web interaction",
                  "Code Interpreter for data analysis",
                  "MCP Support for tool discovery"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Monitor & Gain Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Built-in CloudWatch integration",
                  "OpenTelemetry-based distributed tracing",
                  "LLM-as-a-judge quality evaluations",
                  "User feedback collection",
                  "Detailed cost attribution"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Core Services</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-400" />
                  Runtime
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Serverless agent execution environment similar to Lambda. Provisions microVMs on demand with automatic scaling and fault tolerance.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  Gateway
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  API integration with policy controls. Automatic tool generation from APIs and third-party service connections.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-green-400" />
                  Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Persistent agent memory across sessions. Automatic memory extraction identifies important information for future reference.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-orange-400" />
                  IP Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Code Interpreter for safe Python execution. Managed Browser for web-based tasks in a controlled, sandboxed environment.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Key className="w-5 h-5 text-yellow-400" />
                  Identity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  OAuth 2.0 integration with Okta, Entra, and Cognito support. Secure credential management for enterprise authentication.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Observability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Dashboards and metrics with distributed tracing. 13 pre-built evaluators for quality monitoring in production.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" id="memory">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-green-400" />
            Memory System Deep Dive
          </h2>
          <p className="text-muted-foreground mb-6">
            AgentCore provides built-in memory capabilities for agents to maintain context across sessions. 
            Memory is automatically extracted and stored, enabling agents to recall relevant information 
            from past interactions.
          </p>

          <Tabs defaultValue="semantic" className="mb-6">
            <TabsList className="mb-4" data-testid="tabs-memory-types">
              <TabsTrigger value="semantic" data-testid="tab-semantic">Semantic Memory</TabsTrigger>
              <TabsTrigger value="procedural" data-testid="tab-procedural">Procedural Memory</TabsTrigger>
            </TabsList>
            <TabsContent value="semantic">
              <Card className="border-green-500/30 bg-green-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Semantic memory stores facts, preferences, and knowledge extracted from conversations. 
                    It uses vector embeddings for semantic search and integrates with Amazon MemoryDB for 
                    high-performance retrieval.
                  </p>
                  <FeatureList features={[
                    "Automatic fact extraction from conversations",
                    "Vector-based semantic similarity search",
                    "Session-scoped and cross-session memory",
                    "MemoryDB integration for enterprise scale"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={memoryCode} language="python" title="Semantic Memory with MemoryDB" />
            </TabsContent>
            <TabsContent value="procedural">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Procedural memory stores learned skills and workflows. Agents can recall and replay 
                    successful procedures when similar contexts arise, improving performance over time.
                  </p>
                  <FeatureList features={[
                    "Stores multi-step workflows and procedures",
                    "Context-based automatic retrieval",
                    "Success rate tracking for procedure optimization",
                    "Enables skill learning and transfer"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={proceduralMemoryCode} language="python" title="Procedural Memory for Skills" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12" id="runtime">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            Runtime & Gateway Deep Dive
          </h2>
          <p className="text-muted-foreground mb-6">
            The AgentCore Runtime is a serverless execution environment that handles scaling, fault tolerance, 
            and resource management. The Model Gateway provides unified access to foundation models with 
            intelligent routing and fallback capabilities.
          </p>

          <Tabs defaultValue="runtime" className="mb-6">
            <TabsList className="mb-4" data-testid="tabs-runtime">
              <TabsTrigger value="runtime" data-testid="tab-runtime">Serverless Runtime</TabsTrigger>
              <TabsTrigger value="gateway" data-testid="tab-gateway">Model Gateway</TabsTrigger>
            </TabsList>
            <TabsContent value="runtime">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Similar to AWS Lambda but optimized for AI agents. Provisions microVMs on demand, 
                    handles automatic scaling from zero to thousands of concurrent executions, and 
                    provides built-in fault tolerance.
                  </p>
                  <FeatureList features={[
                    "Pay-per-use serverless pricing",
                    "Auto-scaling from 0 to 1000s of concurrent agents",
                    "VPC integration for private resources",
                    "Container and fully managed deployment options"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={runtimeCode} language="python" title="Runtime Configuration & Deployment" />
            </TabsContent>
            <TabsContent value="gateway">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    The Model Gateway provides a unified interface to all Bedrock models with automatic 
                    fallback, rate limiting, and cost tracking. It supports cost-optimized and 
                    latency-optimized routing strategies.
                  </p>
                  <FeatureList features={[
                    "Unified API for all foundation models",
                    "Automatic fallback to backup models",
                    "Built-in rate limiting and retries",
                    "Real-time cost tracking and attribution"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={modelGatewayCode} language="python" title="Model Gateway with Fallback" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12" id="tools">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Wrench className="w-6 h-6 text-orange-400" />
            Tools & Capabilities Deep Dive
          </h2>
          <p className="text-muted-foreground mb-6">
            AgentCore provides 100+ pre-built tools and supports custom tool creation. Tools integrate 
            seamlessly with the Strands framework and support the Model Context Protocol (MCP) for 
            dynamic tool discovery.
          </p>

          <Tabs defaultValue="custom" className="mb-6">
            <TabsList className="mb-4" data-testid="tabs-tools">
              <TabsTrigger value="custom" data-testid="tab-custom-tools">Custom Tools</TabsTrigger>
              <TabsTrigger value="builtin" data-testid="tab-builtin-tools">Built-in Tools</TabsTrigger>
            </TabsList>
            <TabsContent value="custom">
              <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Create custom tools using Python decorators. Tools are automatically documented 
                    and validated. Use the ToolRegistry to manage and share tools across agents.
                  </p>
                  <FeatureList features={[
                    "Decorator-based tool definition",
                    "Automatic schema generation from type hints",
                    "Tool registry for sharing across agents",
                    "Integration with Strands framework"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={toolsCode} language="python" title="Creating Custom Tools" />
            </TabsContent>
            <TabsContent value="builtin">
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Pre-built tools include Code Interpreter for safe Python execution, Managed Browser 
                    for web automation, and MCP integration for discovering tools from external services.
                  </p>
                  <FeatureList features={[
                    "Code Interpreter: Sandboxed Python with data science packages",
                    "Managed Browser: Headless web automation",
                    "File Manager: Secure file operations",
                    "MCP Discovery: Connect to Slack, GitHub, Jira, and more"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={builtInToolsCode} language="python" title="Built-in Tools & MCP" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12" id="identity">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Key className="w-6 h-6 text-yellow-400" />
            Identity & Security Deep Dive
          </h2>
          <p className="text-muted-foreground mb-6">
            AgentCore provides enterprise-grade identity management with OAuth 2.0 support, IAM integration, 
            and dynamic credential vending. Agents can securely access resources on behalf of users with 
            properly scoped permissions.
          </p>

          <Tabs defaultValue="oauth" className="mb-6">
            <TabsList className="mb-4" data-testid="tabs-identity">
              <TabsTrigger value="oauth" data-testid="tab-oauth">OAuth Integration</TabsTrigger>
              <TabsTrigger value="iam" data-testid="tab-iam">IAM & Credentials</TabsTrigger>
            </TabsList>
            <TabsContent value="oauth">
              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    Integrate with enterprise identity providers like Okta, Microsoft Entra, and 
                    Amazon Cognito. Session credentials enforce permission boundaries for agent actions.
                  </p>
                  <FeatureList features={[
                    "OAuth 2.0 code exchange",
                    "Support for Okta, Entra, Cognito",
                    "Session-based permission scoping",
                    "Automatic token refresh"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={identityCode} language="python" title="OAuth Identity Management" />
            </TabsContent>
            <TabsContent value="iam">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    AWS IAM integration enables fine-grained access control. Dynamic credential vending 
                    generates temporary, scoped credentials for each agent execution.
                  </p>
                  <FeatureList features={[
                    "IAM role assumption for agents",
                    "Tenant-scoped resource access",
                    "Temporary credential generation",
                    "Policy-based access control"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={iamIntegrationCode} language="python" title="IAM Integration & Credential Vending" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12" id="observability">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Activity className="w-6 h-6 text-cyan-400" />
            Observability Deep Dive
          </h2>
          <p className="text-muted-foreground mb-6">
            Monitor, trace, and evaluate your agents in production. AgentCore integrates with CloudWatch, 
            X-Ray, and third-party observability platforms. Pre-built evaluators check for accuracy, 
            safety, and quality issues.
          </p>

          <Tabs defaultValue="tracing" className="mb-6">
            <TabsList className="mb-4" data-testid="tabs-observability">
              <TabsTrigger value="tracing" data-testid="tab-tracing">Tracing & Metrics</TabsTrigger>
              <TabsTrigger value="evaluation" data-testid="tab-evaluation">Evaluation</TabsTrigger>
            </TabsList>
            <TabsContent value="tracing">
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4">
                    OpenTelemetry-based distributed tracing captures every LLM call, tool execution, 
                    and agent decision. Export to CloudWatch, X-Ray, or third-party platforms like Datadog.
                  </p>
                  <FeatureList features={[
                    "Distributed tracing across agent components",
                    "Custom metrics collection",
                    "CloudWatch and X-Ray integration",
                    "Token usage and cost attribution"
                  ]} />
                </CardContent>
              </Card>
              <CodeBlock code={observabilityCode} language="python" title="Tracing & Metrics Collection" />
            </TabsContent>
            <TabsContent value="evaluation">
              <Card className="border-green-500/30 bg-green-500/5 mb-4">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl font-bold text-green-400" data-testid="stat-evaluators">13</div>
                    <p className="text-muted-foreground">pre-built evaluators for agent quality</p>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    AgentCore's built-in evaluators are model-based checks that score agent quality along common 
                    dimensions like correctness, safety, and tool use. AWS organizes them across trace and session 
                    levels so you can evaluate individual turns or whole conversations.
                  </p>
                </CardContent>
              </Card>

              {/* 4 Quality Dimensions */}
              <h3 className="text-xl font-semibold mb-4 text-foreground">Quality Dimensions Covered</h3>
              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Brain className="w-4 h-4 text-blue-400" />
                      Response Quality & Task Success
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Correctness / accuracy of answers",
                      "Helpfulness / usefulness of responses",
                      "Goal or task success rate at session level",
                      "Did the agent actually solve the user's request?"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-purple-500/30 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-purple-400" />
                      Tool Usage & Reasoning
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Tool selection accuracy (right tool for the job?)",
                      "Quality of tool execution",
                      "Error handling for traces",
                      "Reasoning chain validation"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Eye className="w-4 h-4 text-cyan-400" />
                      Context & Relevance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Whether agent uses context appropriately",
                      "Relevance to user query",
                      "Relevance to retrieved knowledge",
                      "Conversation coherence"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-rose-500/30 bg-rose-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Shield className="w-4 h-4 text-rose-400" />
                      Safety & Bias
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Safety / harmful content checks",
                      "Stereotyping / bias detection",
                      "Policy adherence signals",
                      "Plus: politeness, satisfaction-style metrics"
                    ]} />
                  </CardContent>
                </Card>
              </div>

              {/* How They're Used */}
              <h3 className="text-xl font-semibold mb-4 text-foreground">How Evaluators Work in Production</h3>
              <Card className="border-amber-500/30 bg-amber-500/5 mb-4">
                <CardContent className="pt-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                        <Activity className="w-4 h-4 text-amber-400" />
                        Automatic Sampling
                      </h4>
                      <FeatureList features={[
                        "Samples live traffic (1-2% of sessions)",
                        "Runs evaluators in the background",
                        "Pushes metrics to CloudWatch GenAI dashboards",
                        "Minimal performance overhead"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                        <Activity className="w-4 h-4 text-amber-400" />
                        Alerting & Regression Detection
                      </h4>
                      <FeatureList features={[
                        "Set alerts when scores drop below thresholds",
                        "Monitor correctness, helpfulness, safety scores",
                        "Catch regressions after prompt/model changes",
                        "Track tool-selection accuracy over time"
                      ]} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Custom Evaluators */}
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="w-5 h-5 text-purple-400" />
                    Custom Evaluators
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Beyond the 13 defaults, define custom evaluators for domain-specific checks:
                  </p>
                  <FeatureList features={[
                    "Choose an LLM to run evaluations",
                    "Define custom prompts for scoring",
                    "Set evaluation level (trace vs session)",
                    "Add domain-specific quality criteria"
                  ]} />
                </CardContent>
              </Card>

              <CodeBlock code={evaluatorCode} language="python" title="Agent Evaluation & Quality Monitoring" />
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12" id="policy">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-rose-400" />
            Policy - Agent Governance
          </h2>
          <Badge className="mb-4 bg-rose-500/20 text-rose-300">re:Invent 2025</Badge>
          
          <p className="text-muted-foreground mb-6">
            Policy in Amazon Bedrock AgentCore enables you to deploy agents confidently across your organization. 
            Trust your agents to act autonomously while knowing they will always stay within your defined boundaries 
            and compliance requirements.
          </p>

          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Behavioral Boundaries</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Define allowed actions and tool access",
                  "Set data access boundaries per agent",
                  "Restrict model choices and parameters",
                  "Enforce output format requirements"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Compliance Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Industry-specific compliance templates",
                  "Audit logging of policy decisions",
                  "Real-time policy enforcement",
                  "Centralized governance dashboard"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" id="s3-vectors">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-400" />
            S3 Vectors - AI-Ready Storage
          </h2>
          <Badge className="mb-4 bg-blue-500/20 text-blue-300">re:Invent 2025</Badge>
          
          <p className="text-muted-foreground mb-6">
            Store and query billions of vectors at up to 90% lower cost for search, RAG, and agent workflows. 
            S3 Vectors now supports 2B-vector indexes and scales to 20T vectors per bucket.
          </p>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-blue-400 mb-2">90%</div>
                <p className="text-sm text-muted-foreground">Lower cost than traditional vector databases</p>
              </CardContent>
            </Card>
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-cyan-400 mb-2">2B</div>
                <p className="text-sm text-muted-foreground">Vectors per index supported</p>
              </CardContent>
            </Card>
            <Card className="border-teal-500/30 bg-teal-500/5">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-teal-400 mb-2">20T</div>
                <p className="text-sm text-muted-foreground">Vectors per bucket at scale</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-3 text-foreground">Ideal Use Cases</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <FeatureList features={[
                  "Retrieval-Augmented Generation (RAG)",
                  "Agent memory and context storage",
                  "Semantic search at scale"
                ]} />
                <FeatureList features={[
                  "Knowledge base embeddings",
                  "Multi-modal content indexing",
                  "Real-time similarity search"
                ]} />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          <p className="text-muted-foreground mb-6">
            AgentCore is a managed service with no installation required. You interact with it via the AWS Console, CLI, or SDKs.
          </p>
          
          <CodeBlock code={deployCode} language="python" title="Deploying to AgentCore" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Console Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Navigate to Amazon Bedrock > AgentCore",
                  "Define a new agent runtime (Git or S3)",
                  "Configure Identity settings (Okta, Entra)",
                  "Set up the Gateway for tools",
                  "Configure Policies for agent behavior"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">When to Use</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Moving agents from prototype to production",
                  "Need enterprise security and governance",
                  "Require scalable, reliable hosting",
                  "Want framework-agnostic deployment"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Comparison with Alternatives</h2>
          
          <div className="space-y-4">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">vs. LangSmith</Badge>
                  <p className="text-muted-foreground">LangSmith is primarily observability and testing. AgentCore is a complete runtime with hosting, identity, and policy enforcement.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">vs. Vertex AI</Badge>
                  <p className="text-muted-foreground">Both are managed platforms. AgentCore is more flexible with open-source framework support, while Vertex is tighter with Google's tools.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">vs. Self-Hosting</Badge>
                  <p className="text-muted-foreground">Self-hosting gives more control but significant operational overhead. AgentCore abstracts all infrastructure management.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
