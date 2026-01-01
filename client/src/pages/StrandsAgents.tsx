import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Bot, Zap, Cloud, Code, CheckCircle, XCircle, Minus, Package, Wrench, Brain, Rocket, Settings, Shield, Play } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

const installCode = `# Core Strands Agents
pip install strands-agents

# With AWS Bedrock support
pip install "strands-agents[bedrock]"

# With all supported providers
pip install "strands-agents[all]"`;

const firstAgentCode = `from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(
    model_id="anthropic.claude-3-sonnet-20240229-v1:0",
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

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[get_weather, search_database],
    system_prompt="You are an assistant with access to weather and database tools."
)

response = agent("What's the weather in Seattle and find info about Project Alpha?")
print(response)`;

const streamingCode = `from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")
agent = Agent(model=model)

for chunk in agent.stream("Explain quantum computing in simple terms."):
    print(chunk, end="", flush=True)`;

const swarmCode = `from strands import Agent, Swarm
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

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

swarm = Swarm(
    agents=[researcher, writer, reviewer],
    orchestrator_prompt="Coordinate agents to research, write, and review content."
)

result = swarm.run("Create a guide on AWS Lambda best practices.")
print(result)`;

const errorHandlingCode = `from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")
agent = Agent(model=model)

def safe_call(prompt: str, retries: int = 2):
    last_err = None
    for attempt in range(retries + 1):
        try:
            return agent(prompt)
        except Exception as e:
            last_err = e
            if attempt == retries:
                raise
            # log and retry
            continue`;

const configCode = `import os
from strands.models import BedrockModel

model = BedrockModel(
    model_id=os.environ.get("BEDROCK_MODEL_ID", "anthropic.claude-3-sonnet-20240229-v1:0"),
    region_name=os.environ.get("AWS_REGION", "us-east-1"),
)`;

const agentCoreDeployCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent
from strands.models import BedrockModel

app = BedrockAgentCoreApp()

model = BedrockModel(model_id="anthropic.claude-3-sonnet-4-20250514-v1:0")
agent = Agent(model=model, system_prompt="Enterprise assistant.")

@app.entrypoint
def handle_request(payload: dict) -> dict:
    message = payload.get("message", "")
    response = agent(message)
    return {"response": response, "status": "success"}

if __name__ == "__main__":
    app.run()  # Local testing
    # app.deploy()  # For deployment to AgentCore`;

export default function StrandsAgents() {
  return (
    <PageLayout>
      <ContentPage
        title="Strands Agents Framework"
        subtitle="AWS's lightweight, production-ready Python framework for building agentic AI applications on top of Bedrock and AgentCore."
        badge="Agent SDK"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agentic AI", href: "/agentic" },
          { label: "Agent SDK", href: "/agentic/strands" },
        ]}
      >
        <TLDRBox points={[
          "Strands is a lightweight, production-ready Python framework for AI agents, focused on AWS",
          "Build a basic agent in a few lines of code with native Bedrock model support",
          "Simpler learning curve than heavy graph-based frameworks while still supporting multi-agent patterns",
          "Strands agents deploy directly to AgentCore, inheriting enterprise security, scaling, and observability"
        ]} />

        <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
          <CardContent className="pt-6">
            <p className="text-muted-foreground italic">
              Strands is the default SDK for this Academy: you describe agent behavior in Strands; AgentCore runs and operates those agents in production.
            </p>
          </CardContent>
        </Card>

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
                  "Clear primitives (Agent, tool, Swarm)",
                  "Python-first with type hints"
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
                  "Patterns for deployment, retries",
                  "Easy AgentCore wrapping",
                  "Ship as versioned services"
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
              <CodeBlock code={installCode} language="bash" title="Install Strands Agents" />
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
              <CodeBlock code={firstAgentCode} language="python" title="Basic Strands Agent with Bedrock" />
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
          
          <CodeBlock code={toolsCode} language="python" title="Agent with Custom Tools" />
          
          <Card className="border-border/50 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground italic">
                Mental model: tools are capabilities your agent can call when necessary, with strong typing and simple registration.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Play className="w-6 h-6 text-cyan-400" />
            Streaming Responses
          </h2>
          <p className="text-muted-foreground mb-6">
            Streaming improves user experience and observability for long answers.
          </p>
          
          <CodeBlock code={streamingCode} language="python" title="Streaming Token by Token" />
          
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
            Multi-Agent with Strands Swarm
          </h2>
          <p className="text-muted-foreground mb-6">
            Strands Swarm lets you orchestrate multiple specialized agents, aligning directly with the Multi-Agent Systems patterns in this Academy.
          </p>
          
          <CodeBlock code={swarmCode} language="python" title="Swarm Coordination Example" />
          
          <Card className="border-purple-500/30 bg-purple-500/5 mt-4">
            <CardContent className="pt-6">
              <h4 className="font-medium text-foreground mb-2">When to use Swarm:</h4>
              <FeatureList features={[
                "Multi-step workflows like research → drafting → review",
                "Clear separation of responsibilities (maker, checker, explainer) while keeping code readable"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Error Handling & Retries
          </h2>
          <p className="text-muted-foreground mb-6">
            For production agents, wrap calls with defensive patterns.
          </p>
          
          <CodeBlock code={errorHandlingCode} language="python" title="Safe Call with Retries" />
          
          <Card className="border-green-500/30 bg-green-500/5 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                This pattern makes it easier to integrate with monitoring and SLOs when running on AgentCore.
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
          
          <CodeBlock code={configCode} language="python" title="Environment-Aware Configuration" />
          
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
          <CodeBlock code={agentCoreDeployCode} language="python" title="Deploy to AgentCore" />
          
          <Card className="border-orange-500/30 bg-orange-500/5 mt-4">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                This mirrors the Agent Runtime page, giving learners a concrete way to go from notebook to production.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Framework Comparison</h2>
          <p className="text-muted-foreground mb-6">
            Highlight why someone should choose Strands over other options.
          </p>
          
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold text-purple-400">Strands</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">LangChain</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">AutoGen</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">CrewAI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Learning curve</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">Low</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Higher</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Medium</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Medium</Badge></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">AWS integration</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">Native</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Plugin-based</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Plugin-based</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Plugin-based</Badge></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Production runtime</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">AgentCore-ready</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Custom / vendor</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Custom</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Custom</Badge></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Model agnostic</td>
                  <td className="py-3 px-4 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                  <td className="py-3 px-4 text-center"><CheckCircle className="w-4 h-4 text-green-400 mx-auto" /></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Streaming</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">Built-in</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Built-in</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Built-in</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Built-in</Badge></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Multi-agent</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-purple-500/20 text-purple-300">Swarm</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Graph/agents</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Multi-agent</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Multi-agent</Badge></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Type safety</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">Python typing</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Varies</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Varies</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Varies</Badge></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Boilerplate</td>
                  <td className="py-3 px-4 text-center"><Badge className="bg-green-500/20 text-green-300">Minimal</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Higher</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Medium</Badge></td>
                  <td className="py-3 px-4 text-center"><Badge variant="outline" className="text-muted-foreground">Medium</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Advantages of Strands</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardContent className="pt-6">
                <FeatureList features={[
                  "Simplicity – focus on business logic, not framework plumbing",
                  "Native AWS/Bedrock integration – less glue code, better fit with AgentCore, IAM, and logging"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardContent className="pt-6">
                <FeatureList features={[
                  "Production-first – easy to wrap in an AgentCore app and deploy as versioned service",
                  "Model-agnostic – adapt as new models and providers appear"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Best For</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <FeatureList features={[
                "Teams already building on AWS and Bedrock",
                "Rapid prototyping that must graduate to enterprise production",
                "Multi-agent systems where you prefer clear Python code over complex configuration graphs",
                "Enterprise AI projects that need strong alignment between SDK and platform"
              ]} />
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
