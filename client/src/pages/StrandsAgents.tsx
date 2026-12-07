import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Bot, Zap, Cloud, Code, CheckCircle, XCircle, Minus, Package, Wrench, Brain, Rocket, Settings, Shield, Play } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";

const installCode = `# Core Strands Agents
pip install strands-agents

# With AWS Bedrock support
pip install "strands-agents[bedrock]"

# With all supported providers
pip install "strands-agents[all]"`;

const firstAgentCode = `from strands import Agent
from strands.models import BedrockModel

# Placeholder: copy the exact Claude Opus 5.5 model ID (or inference profile ID)
# from the Bedrock console. Pin it; dateless Claude IDs are fixed snapshots.
CLAUDE_MODEL_ID = "<your-claude-opus-5-5-bedrock-model-id>"

model = BedrockModel(
    model_id=CLAUDE_MODEL_ID,
    region_name="us-east-1",
)

agent = Agent(
    model=model,
    system_prompt="You are a helpful assistant that provides concise answers."
)

response = agent("What is the capital of France?")
print(response)  # "The capital of France is Paris."`;

const toolsCode = `from strands import Agent, tool
from strands.models import BedrockModel

@tool
def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    # In production, call a weather API here
    return f"The weather in {location} is sunny, 72°F."

@tool
def search_database(query: str) -> str:
    """Search the company database for information."""
    # In production, query your actual database
    return f"Found 3 results for: {query}"

model = BedrockModel(model_id=CLAUDE_MODEL_ID)  # placeholder constant, see first example

agent = Agent(
    model=model,
    tools=[get_weather, search_database],
    system_prompt="You are an assistant with access to weather and database tools."
)

response = agent("What's the weather in Seattle and find info about Project Alpha?")
print(response)`;

const streamingCode = `import asyncio
from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(model_id=CLAUDE_MODEL_ID)  # placeholder constant, see first example
agent = Agent(model=model)

async def main():
    async for event in agent.stream_async("Explain prior authorization in plain terms."):
        if "data" in event:
            print(event["data"], end="", flush=True)

asyncio.run(main())`;

const swarmCode = `from strands import Agent, Swarm
from strands.models import BedrockModel

model = BedrockModel(model_id=CLAUDE_MODEL_ID)  # placeholder constant, see first example

researcher = Agent(
    model=model,
    name="researcher",
    system_prompt="You are a research specialist. Find and summarize information."
)

writer = Agent(
    model=model,
    name="writer", 
    system_prompt="You are a technical writer. Create clear documentation."
)

reviewer = Agent(
    model=model,
    name="reviewer",
    system_prompt="You are a quality reviewer. Check for accuracy and clarity."
)

# Swarm: agents hand off to each other; the model chooses the order.
# If the order is fixed (research, then write, then review), use a Graph
# or plain code instead: that is a workflow. Check the current Strands docs.
swarm = Swarm([researcher, writer, reviewer])

result = swarm("Create a guide on AWS Lambda best practices.")
print(result)`;

const errorHandlingCode = `import time
from strands import Agent, tool
from strands.models import BedrockModel
from strands.types.exceptions import ModelThrottledException

model = BedrockModel(model_id=CLAUDE_MODEL_ID)  # placeholder constant, see first example

@tool
def create_ticket(summary: str, idempotency_key: str) -> str:
    """Create a service ticket. The same idempotency_key never creates a second ticket."""
    # The ticketing API stores the key and returns the existing ticket on a repeat call.
    return ticketing_api.create(summary=summary, idempotency_key=idempotency_key)

agent = Agent(model=model, tools=[create_ticket])

def call_with_backoff(prompt: str, retries: int = 2):
    # Retry ONLY throttling and transient model errors, never any Exception.
    # A blind retry of a whole run can repeat tools that already wrote data.
    for attempt in range(retries + 1):
        try:
            return agent(prompt)
        except ModelThrottledException:
            if attempt == retries:
                raise
            time.sleep(2 ** attempt)  # exponential backoff
    # Any other error: log it, check what the tools already wrote, then decide.`;

const mcpCode = `from mcp.client.streamable_http import streamablehttp_client
from strands import Agent
from strands.models import BedrockModel
from strands.tools.mcp import MCPClient

# For example, an AgentCore Gateway endpoint that fronts claims and policy APIs
policy_tools = MCPClient(lambda: streamablehttp_client("https://<your-gateway-endpoint>/mcp"))

agent = Agent(
    model=BedrockModel(model_id=CLAUDE_MODEL_ID),  # placeholder constant, see first example
    tools=[policy_tools],  # Strands opens and closes the MCP session
)`;

const configCode = `import os
from strands.models import BedrockModel

model = BedrockModel(
    # Set BEDROCK_MODEL_ID per environment to a pinned, current model ID
    # (for example Claude Opus 5.5 or Sonnet 5.5). Fail fast if it is missing.
    model_id=os.environ["BEDROCK_MODEL_ID"],
    region_name=os.environ.get("AWS_REGION", "us-east-1"),
)`;

const agentCoreDeployCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent
from strands.models import BedrockModel

app = BedrockAgentCoreApp()

CLAUDE_MODEL_ID = "<your-claude-opus-5-5-bedrock-model-id>"  # placeholder: copy from the Bedrock console
model = BedrockModel(model_id=CLAUDE_MODEL_ID)
agent = Agent(model=model, system_prompt="Enterprise assistant.")

@app.entrypoint
def handle_request(payload: dict) -> dict:
    message = payload.get("message", "")
    response = agent(message)
    # AgentResult is not JSON-serializable; return its text
    return {"response": str(response), "status": "success"}

if __name__ == "__main__":
    app.run()  # Local testing; deploy with the AgentCore CLI`;

export default function StrandsAgents() {
  return (
    <PageLayout>
      <ContentPage
        title="Strands Agents Framework"
        subtitle="AWS's open-source agent SDK (Python and TypeScript) for building agents on Bedrock and running them on AgentCore."
        badge="Agent SDK"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agentic AI", href: "/agentic" },
          { label: "Agent SDK", href: "/agentic/strands" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Reviewed against December 2026 sources; code samples use a current Claude model placeholder.</span>
        </div>

        <TLDRBox points={[
          "Strands is AWS's open-source agent SDK, with Python and TypeScript releases",
          "A basic agent is a model, a system prompt and typed @tool functions",
          "Multi-agent options: Swarm, Graph, agents-as-tools and A2A",
          "Best fit: AWS-first teams deploying to AgentCore; not the default for a non-AWS runtime"
        ]} />

        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Strands in December 2026 <NewBadge /></h2>
          <FeatureList features={[
            "Active open-source SDK: Python v1.69.0 (released 2026-12-03) and TypeScript v1.26.0 (2026-11-19)",
            "AWS Summit New York (2026-06-17) added the Strands Harness SDK, Strands Shell and Strands Evals",
            "Deploy targets on AWS: AgentCore Runtime (GA since October 2025) or the config-defined AgentCore harness (GA 2026-06-17)",
            "If Claude is the chosen model and you want AWS to run the harness, compare with Claude Managed Agents for Amazon Bedrock (preview, re:Invent 2026)",
            "Model IDs: pin a current model (for example Claude Opus 5.5 or Sonnet 5.5) and read its Bedrock end-of-life date; Claude 3.x and Claude Sonnet 4 IDs are retired on Bedrock",
          ]} />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Why Strands?</h2>
          <p className="text-muted-foreground mb-6">
            Strands is designed to reduce friction from idea to prototype to production on AWS.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-4 h-4 text-green-400" />
                  Simple
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Minimal boilerplate",
                  "Clear primitives (Agent, tool, Swarm, Graph)",
                  "Python and TypeScript SDKs"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-orange-400" />
                  AWS-Native
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "First-class Bedrock integration",
                  "Streaming and configuration",
                  "Designed for AgentCore runtime"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-blue-400" />
                  Production-Ready
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Wraps in one AgentCore entrypoint",
                  "Strands Evals for testing agents",
                  "Harness SDK for config-defined agents"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Model-Agnostic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Bedrock by default",
                  "Optional additional providers",
                  "Same codebase, swap models"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                In this Academy, <span className="text-foreground font-medium">Strands is the primary way you define agents</span>; <span className="text-foreground font-medium">AgentCore is where those agents run</span>.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Quick Start</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">Installation</h3>
              <div className="not-prose"><CodeBlock code={installCode} language="bash" title="Install Strands Agents" /></div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">Your First Agent</h3>
              <Card className="border-border/50 mb-4">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">
                    Use this as the "Hello, Agent" example: the minimum to go from nothing to a working Bedrock-backed agent.
                  </p>
                </CardContent>
              </Card>
              <div className="not-prose"><CodeBlock code={firstAgentCode} language="python" title="Basic Strands Agent with Bedrock" /></div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Wrench className="w-6 h-6 text-orange-400" />
            Tools: How Strands Agents Act
          </h2>
          <p className="text-muted-foreground mb-6">
            Strands uses a Pythonic tool model: regular functions decorated with <code className="text-purple-400">@tool</code>.
          </p>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Defining Tools with @tool</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Tools have typed signatures and docstrings. Strands automatically:
              </p>
              <FeatureList features={[
                "Generates schemas from type hints",
                "Validates tool inputs/outputs",
                "Handles invocation and error propagation"
              ]} />
            </CardContent>
          </Card>
          
          <div className="not-prose"><CodeBlock code={toolsCode} language="python" title="Agent with Custom Tools" /></div>
          
          <Card className="border-border/50 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground italic">
                Mental model: tools are capabilities your agent can call when necessary, with strong typing and simple registration.
              </p>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mt-8 mb-4 text-foreground flex flex-wrap items-center gap-2">Tools via MCP <NewBadge /></h3>
          <p className="text-muted-foreground mb-4">
            MCP is how a Strands agent reaches most enterprise tools in December 2026. The current MCP spec is 2026-07-28 (stateless), governed by the Agentic AI Foundation under the Linux Foundation.
          </p>
          <FeatureList features={[
            "Strands consumes MCP servers as tools: wrap the server in an MCPClient and pass it in tools=[...]; Strands manages the connection",
            "AgentCore Gateway exposes existing APIs (OpenAPI) and Lambda functions as MCP tools, so teams do not hand-write MCP servers for each system",
            "MCP tool annotations (for example read-only or destructive) are hints from the server, not enforcement: put permission checks in the gateway or a policy engine",
          ]} />
          <div className="mt-4">
            <div className="not-prose"><CodeBlock code={mcpCode} language="python" title="MCP server as Strands tools" /></div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Production Controls <NewBadge />
          </h2>
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <FeatureList features={[
                "Human approval: a hook on BeforeToolCallEvent calls event.interrupt(...) before a write tool runs; the run stops with stop_reason \"interrupt\" and resumes when you pass back the reviewer's response",
                "Tracing: Strands emits OpenTelemetry traces for each model and tool call; export them to AgentCore Observability (CloudWatch)",
                "Policy outside the agent: AgentCore Policy (Cedar, GA 2026-03-03) allows or denies each tool call at AgentCore Gateway, so a prompt-injected agent cannot talk its way past it",
                "Identity: AgentCore Identity for OAuth to downstream systems; AWS IAM for agents (preview, 2026-12-01) gives each agent its own identity in IAM policies and CloudTrail. Preview features stay away from PHI",
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Play className="w-6 h-6 text-cyan-400" />
            Streaming Responses <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            Streaming improves user experience and observability for long answers.
          </p>
          
          <div className="not-prose"><CodeBlock code={streamingCode} language="python" title="Streaming Token by Token" /></div>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mt-4">
            <CardContent className="pt-6">
              <h4 className="font-medium text-foreground mb-2">Use streaming in:</h4>
              <FeatureList features={[
                "Chat UIs where partial answers are helpful",
                "Long-form content where latency matters more than strict atomic responses"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Bot className="w-6 h-6 text-purple-400" />
            Multi-Agent with Strands <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            Strands offers Swarm (agents hand off to each other), Graph (explicit edges), agents-as-tools (an orchestrator calls specialists) and A2A for agents owned by other teams. Each agent re-reads its context, so multi-agent runs multiply tokens: set a step and spend cap per task.
          </p>
          
          <div className="not-prose"><CodeBlock code={swarmCode} language="python" title="Swarm Coordination Example" /></div>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mt-4">
            <CardContent className="pt-6">
              <h4 className="font-medium text-foreground mb-2">When to use Swarm:</h4>
              <FeatureList features={[
                "The path varies per request and specialists need different tools or permissions",
                "Not for a fixed research, draft, review sequence: that is a workflow, cheaper and easier to audit"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Error Handling & Retries <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            A retry is only safe when repeating the work cannot change data twice.
          </p>
          
          <div className="not-prose"><CodeBlock code={errorHandlingCode} language="python" title="Safe Call with Retries" /></div>
          
          <Card className="border-green-500/30 bg-green-500/5 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                Retry only throttling and transient model errors, with backoff. Make every write tool idempotent (pass an idempotency key so a repeat call returns the first result). Never blindly re-run an agent after a tool has written data, such as creating a ticket or updating a claim: check what was written first, or resume from the failed step.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Settings className="w-6 h-6 text-blue-400" />
            Configuration & Environments
          </h2>
          <p className="text-muted-foreground mb-6">
            Strands is environment-aware so the same code runs in dev, staging, and prod with different configs.
          </p>
          
          <div className="not-prose"><CodeBlock code={configCode} language="python" title="Environment-Aware Configuration" /></div>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                Align environment variables with AgentCore runtime configuration so you can change models, regions, or endpoints per environment without code changes.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Rocket className="w-6 h-6 text-orange-400" />
            Deploying Strands Agents to AgentCore
          </h2>
          <p className="text-muted-foreground mb-6">
            The recommended stack is: <span className="text-foreground font-medium">Strands for logic, AgentCore for runtime, security, and ops.</span>
          </p>
          
          <h3 className="text-xl font-semibold mb-4 text-foreground">From Strands Agent to AgentCore Runtime</h3>
          <div className="not-prose"><CodeBlock code={agentCoreDeployCode} language="python" title="Deploy to AgentCore" /></div>
          
          <Card className="border-orange-500/30 bg-orange-500/5 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                Deploy with the AgentCore CLI, or define the agent in configuration with the AgentCore harness (GA 2026-06-17).
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" data-testid="section-framework-comparison">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Framework Comparison <NewBadge kind="updated" /></h2>
          <p className="text-muted-foreground mb-6">
            Strands fits AWS-first teams deploying to AgentCore. Microsoft Agent Framework (1.0 GA about April 2026) replaces AutoGen (legacy, archived) and Semantic Kernel agents (legacy, fixes only); LangGraph remains on 1.x. The vendor SDKs are the real alternatives in 2026.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-3 font-semibold text-foreground">Dec 2026</th>
                  {["Strands", "LangGraph", "Microsoft Agent Framework", "Claude Agent SDK", "OpenAI Agents SDK", "Google ADK 2.x"].map((h) => (
                    <th key={h} className={`text-left py-3 px-3 font-semibold ${h === "Strands" ? "text-purple-400" : "text-foreground"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Status", "Python v1.69.0, TypeScript v1.26.0", "1.x (1.2 added per-call approvals, built-in MCP)", "1.0 GA about April 2026", "Python and TypeScript; Claude Code's agent loop as a library", "April 2026 update: native sandboxing, model harness", "2.0 GA for Python, Go, TypeScript; Java on 1.x"],
                  ["Tied to", "AWS (model-agnostic)", "Cloud-neutral", "Microsoft Foundry", "Claude models", "OpenAI models (Responses API)", "Google Cloud and Gemini"],
                  ["Multi-agent", "Swarm, Graph, agents-as-tools, A2A", "Graphs", "Workflows", "Subagents", "Handoffs, agents-as-tools", "Graph-based workflows"],
                  ["Managed runtime", "AgentCore Runtime or harness", "Any (AgentCore, Databricks Apps)", "Foundry Agent Service", "Claude Managed Agents (Bedrock: preview)", "Native sandboxing in the SDK; no AWS-managed GA option", "Agent Engine on Gemini Enterprise Agent Platform"],
                  ["When not to use", "Non-AWS runtime, or a team already standardized on LangGraph or ADK", "A single simple agent where a vendor SDK is less code", "No Microsoft estate", "You need several model vendors in one agent", "You need several model vendors in one agent", "Non-Google runtime"],
                ].map(([row, ...cells]) => (
                  <tr key={row} className="border-b border-border/50 align-top">
                    <td className="py-3 px-3 font-medium text-foreground">{row}</td>
                    {cells.map((c, i) => (
                      <td key={i} className="py-3 px-3 text-muted-foreground">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Best For</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <FeatureList features={[
                "Teams already building on AWS and Bedrock, deploying to AgentCore under the AWS BAA",
                "Agents that must mix models (Claude, Ergo, Nova 2, OpenAI on Bedrock) behind one SDK",
                "Teams that want Python or TypeScript code rather than configuration graphs"
              ]} />
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
