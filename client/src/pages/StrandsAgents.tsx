import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Bot, Zap, Cloud, Code, CheckCircle, XCircle, Minus, Package, Wrench, Brain, Rocket } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

const installCode = `# Install Strands Agents
pip install strands-agents

# Optional: Install with AWS Bedrock support
pip install strands-agents[bedrock]

# Optional: Install with all providers
pip install strands-agents[all]`;

const basicAgentCode = `# Basic Strands Agent with Bedrock
from strands import Agent
from strands.models import BedrockModel

# Initialize the model
model = BedrockModel(
    model_id="anthropic.claude-3-sonnet-20240229-v1:0",
    region_name="us-east-1"
)

# Create an agent with a system prompt
agent = Agent(
    model=model,
    system_prompt="You are a helpful assistant that provides concise answers."
)

# Simple invocation
response = agent("What is the capital of France?")
print(response)  # "The capital of France is Paris."`;

const toolsAgentCode = `# Strands Agent with Tools
from strands import Agent, tool
from strands.models import BedrockModel

# Define custom tools using the @tool decorator
@tool
def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    # In production, call a real weather API
    return f"The weather in {location} is sunny, 72°F"

@tool
def search_database(query: str) -> str:
    """Search the company database for information."""
    # In production, query your actual database
    return f"Found 3 results for: {query}"

# Create agent with tools
model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[get_weather, search_database],
    system_prompt="You are an assistant with access to weather and database tools."
)

# The agent will automatically use tools when needed
response = agent("What's the weather in Seattle and find info about Project Alpha?")
print(response)`;

const streamingAgentCode = `# Streaming Responses with Strands
from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")
agent = Agent(model=model)

# Stream the response token by token
for chunk in agent.stream("Explain quantum computing in simple terms"):
    print(chunk, end="", flush=True)`;

const multiAgentCode = `# Multi-Agent Collaboration with Strands
from strands import Agent, Swarm
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

# Create specialized agents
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

# Create a swarm for coordination
swarm = Swarm(
    agents=[researcher, writer, reviewer],
    orchestrator_prompt="Coordinate agents to research, write, and review content."
)

# Execute multi-agent workflow
result = swarm.run("Create a guide on AWS Lambda best practices")
print(result)`;

const agentCoreDeployCode = `# Deploy Strands Agent with AgentCore
from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent
from strands.models import BedrockModel

app = BedrockAgentCoreApp()

# Initialize your Strands agent
model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")
agent = Agent(model=model, system_prompt="Enterprise assistant")

@app.entrypoint
def handle_request(payload: dict) -> dict:
    """Handle incoming requests with Strands agent."""
    user_message = payload.get("message", "")
    
    # Use Strands agent for processing
    response = agent(user_message)
    
    return {
        "response": response,
        "status": "success"
    }

if __name__ == "__main__":
    app.run()`;

const comparisonData = [
  { feature: "Learning Curve", strands: "Low", langchain: "High", autogen: "Medium", crewai: "Medium" },
  { feature: "AWS Integration", strands: "Native", langchain: "Plugin", autogen: "Plugin", crewai: "Plugin" },
  { feature: "Production Ready", strands: true, langchain: true, autogen: false, crewai: true },
  { feature: "Model Agnostic", strands: true, langchain: true, autogen: true, crewai: true },
  { feature: "Streaming Support", strands: true, langchain: true, autogen: false, crewai: false },
  { feature: "Multi-Agent", strands: true, langchain: true, autogen: true, crewai: true },
  { feature: "Type Safety", strands: true, langchain: false, autogen: true, crewai: false },
  { feature: "Minimal Boilerplate", strands: true, langchain: false, autogen: false, crewai: true },
];

export default function StrandsAgents() {
  return (
    <PageLayout>
      <ContentPage
        title="Strands Agents Framework"
        subtitle="AWS's lightweight, production-ready Python framework for building agentic AI applications."
        badge="Open Source"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/strands" },
          { label: "Strands Agents", href: "/services/strands" },
        ]}
      >
        <TLDRBox points={[
          "Strands is AWS's lightweight, production-ready Python framework for AI agents",
          "Build agents in under 5 lines of code with native AWS Bedrock support",
          "Lower learning curve than LangChain with better AWS integration",
          "Deploys seamlessly to AgentCore for enterprise production workloads"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Why Strands?</h2>
          <p className="text-muted-foreground mb-6">
            Strands is AWS's answer to the complexity of existing agent frameworks. Built with simplicity, AWS integration, and production readiness in mind.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            {[
              { icon: Zap, label: "Simple", desc: "Minimal boilerplate code" },
              { icon: Cloud, label: "AWS Native", desc: "First-class Bedrock support" },
              { icon: Rocket, label: "Production Ready", desc: "Built for enterprise scale" },
              { icon: Brain, label: "Model Agnostic", desc: "Works with any LLM" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <item.icon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <h4 className="font-medium">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Quick Start</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Installation</CardTitle>
                  <Badge className="mt-1 bg-purple-500/20 text-purple-300">pip install</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CodeBlock code={installCode} language="bash" title="Install Strands Agents" />
            </CardContent>
          </Card>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Your First Agent</CardTitle>
                  <Badge className="mt-1 bg-blue-500/20 text-blue-300">5 Lines of Code</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CodeBlock code={basicAgentCode} language="python" title="Basic Strands Agent" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Adding Tools</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Tool Integration</CardTitle>
                  <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">@tool Decorator</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Define custom tools using the simple @tool decorator. Strands automatically handles tool discovery, validation, and execution.
              </p>
              <CodeBlock code={toolsAgentCode} language="python" title="Agent with Custom Tools" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Streaming Responses</h2>
          
          <Card className="border-green-500/30 bg-green-500/5 mb-6">
            <CardHeader>
              <CardTitle className="text-xl">Real-time Output</CardTitle>
            </CardHeader>
            <CardContent>
              <CodeBlock code={streamingAgentCode} language="python" title="Streaming Agent Responses" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Multi-Agent Systems</h2>
          
          <Card className="border-amber-500/30 bg-amber-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Swarm Coordination</CardTitle>
                  <Badge className="mt-1 bg-amber-500/20 text-amber-300">Multi-Agent</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Build sophisticated multi-agent systems with Strands Swarm. Coordinate specialized agents for complex workflows.
              </p>
              <CodeBlock code={multiAgentCode} language="python" title="Multi-Agent Swarm" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Deploy with AgentCore</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Production Deployment</CardTitle>
                  <Badge className="mt-1 bg-emerald-500/20 text-emerald-300">AgentCore Runtime</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Deploy your Strands agents to production using Bedrock AgentCore for enterprise-grade scaling and management.
              </p>
              <CodeBlock code={agentCoreDeployCode} language="python" title="AgentCore Deployment" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Framework Comparison</h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 font-medium">Feature</th>
                    <th className="text-center py-3 px-4 font-medium text-purple-400">Strands</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">LangChain</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">AutoGen</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">CrewAI</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row) => (
                    <tr key={row.feature} className="border-b border-border/30">
                      <td className="py-3 px-4">{row.feature}</td>
                      <td className="py-3 px-4 text-center">
                        {typeof row.strands === 'boolean' ? (
                          row.strands ? <CheckCircle className="w-5 h-5 text-green-400 mx-auto" /> : <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                        ) : (
                          <span className="text-purple-400 font-medium">{row.strands}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {typeof row.langchain === 'boolean' ? (
                          row.langchain ? <CheckCircle className="w-5 h-5 text-green-400 mx-auto" /> : <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">{row.langchain}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {typeof row.autogen === 'boolean' ? (
                          row.autogen ? <CheckCircle className="w-5 h-5 text-green-400 mx-auto" /> : <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">{row.autogen}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {typeof row.crewai === 'boolean' ? (
                          row.crewai ? <CheckCircle className="w-5 h-5 text-green-400 mx-auto" /> : <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">{row.crewai}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Advantages</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Pros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Simplicity - minimal code to get started",
                  "Native AWS/Bedrock integration",
                  "Production-ready from day one",
                  "Model-agnostic design",
                  "Type-safe Python implementation",
                  "Active development by AWS"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-400" />
                  Best For
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Teams already using AWS",
                  "Rapid prototyping needs",
                  "Production agent deployments",
                  "Multi-agent system development",
                  "Bedrock-based applications",
                  "Enterprise AI projects"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
