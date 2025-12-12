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
                  <p className="text-muted-foreground mb-4">
                    13 pre-built evaluators automatically check agent responses for factual accuracy, 
                    hallucinations, toxicity, PII exposure, and more. Use LLM-as-a-judge for nuanced 
                    quality assessments.
                  </p>
                  <FeatureList features={[
                    "Factual accuracy checking",
                    "Hallucination detection",
                    "Toxicity and safety filtering",
                    "PII detection and masking",
                    "LLM-as-a-judge for complex evaluation"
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
