import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Play, Terminal, Globe, Code, Zap, Shield, Eye, Lightbulb, Bot, MessageSquare, Database, Cpu } from "lucide-react";

const basicAgentCode = `from strands import Agent
from strands.models import BedrockModel

# Configure the model to use
model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

# Create the agent
agent = Agent(
    model=model,
    system_prompt="You are a helpful assistant."
)

# Run the agent
response = agent("Hello, world!")
print(response.message['content'][0]['text'])`;

const toolAgentCode = `from strands import Agent, tool
from strands.models import BedrockModel

@tool
def get_weather(city: str) -> str:
    """Get the current weather for a city."""
    # In production, call a real weather API
    return f"The weather in {city} is sunny and 72°F"

@tool
def search_web(query: str) -> str:
    """Search the web for information."""
    # In production, use a real search API
    return f"Search results for: {query}"

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[get_weather, search_web],
    system_prompt="You are a helpful assistant with access to weather and search tools."
)

# The agent will automatically use tools when needed
response = agent("What's the weather in Seattle?")
print(response.message['content'][0]['text'])`;

const ragAgentCode = `from strands import Agent
from strands.models import BedrockModel
from strands.tools.aws import KnowledgeBaseTool

# Create a RAG tool connected to a Bedrock Knowledge Base
kb_tool = KnowledgeBaseTool(
    knowledge_base_id="YOUR_KB_ID",
    description="Search company policies and procedures"
)

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    tools=[kb_tool],
    system_prompt="""You are a company policy expert.
    Always search the knowledge base before answering questions.
    Cite specific documents in your responses."""
)

response = agent("What is our vacation policy?")
print(response.message['content'][0]['text'])`;

const streamingCode = `import asyncio
from strands import Agent
from strands.models import BedrockModel

model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

agent = Agent(
    model=model,
    system_prompt="You are a helpful assistant."
)

async def main():
    # Stream the response token by token
    async for chunk in agent.stream("Explain quantum computing in simple terms"):
        if chunk.text:
            print(chunk.text, end="", flush=True)
    print()

asyncio.run(main())`;

export default function AgentPlayground() {
  return (
    <PageLayout>
      <ContentPage
        title="Agent Playground"
        subtitle="A sandbox environment for testing, experimenting, and prototyping AI agents before production deployment."
        badge="Development Environment"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Development", href: "/development/playground" },
          { label: "Agent Playground", href: "/development/playground" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Play className="w-6 h-6 text-purple-400" />
            What is Agent Playground?
          </h2>
          <p className="text-muted-foreground mb-6">
            The Agent Playground is your sandbox environment for testing and experimentation. It provides a safe, controlled space to prototype agents, test tool integrations, and validate behaviors before moving to production with AgentCore.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            {[
              { icon: Terminal, label: "Interactive Testing", desc: "Real-time agent execution" },
              { icon: Eye, label: "Full Observability", desc: "Trace every decision" },
              { icon: Shield, label: "Safe Environment", desc: "Isolated from production" },
              { icon: Zap, label: "Rapid Iteration", desc: "Quick feedback loops" }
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

        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  Use the Playground to validate agent behavior with real user scenarios before investing in production infrastructure. The cost of finding bugs here is orders of magnitude lower than in production. Create a library of test cases that cover edge cases and potential failure modes.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Bot className="w-6 h-6 text-blue-400" />
            Getting Started: Your First Agent
          </h2>
          <p className="text-muted-foreground mb-6">
            Start with a basic conversational agent. The Strands framework makes it simple to create and test agents with just a few lines of code.
          </p>
          
          <CodeBlock code={basicAgentCode} language="python" title="Basic Conversational Agent" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">What This Does</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Connects to Claude 3 Sonnet via Amazon Bedrock",
                  "Creates an agent with a simple system prompt",
                  "Sends a user message and receives a response",
                  "Handles all the complexity of API calls internally"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Prerequisites</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "pip install strands-agents",
                  "AWS credentials configured (via AWS CLI)",
                  "Amazon Bedrock access enabled in your account",
                  "IAM permissions for bedrock:InvokeModel"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Code className="w-6 h-6 text-green-400" />
            Adding Tools to Your Agent
          </h2>
          <p className="text-muted-foreground mb-6">
            Tools give agents the power to interact with the external world. The @tool decorator makes it trivial to expose any Python function to your agent.
          </p>
          
          <CodeBlock code={toolAgentCode} language="python" title="Agent with Custom Tools" />
          
          <Card className="border-amber-500/30 bg-amber-500/5 mt-6">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                  <p className="text-muted-foreground">
                    The docstring in your tool function is critical. The LLM uses it to understand when and how to use the tool. Write clear, specific descriptions. Include example inputs and expected outputs in complex cases. Poor docstrings lead to poor tool selection.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            RAG Integration with Knowledge Bases
          </h2>
          <p className="text-muted-foreground mb-6">
            Connect your agent to Amazon Bedrock Knowledge Bases for Retrieval-Augmented Generation (RAG). This grounds responses in your enterprise data.
          </p>
          
          <CodeBlock code={ragAgentCode} language="python" title="RAG-Enabled Agent" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  Grounded Responses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Responses are based on actual documents, dramatically reducing hallucinations and improving accuracy.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Automatic Citations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Knowledge Bases automatically include citations to source documents, enabling transparency and trust.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-400" />
                  Managed Infrastructure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  No need to manage vector databases. AWS handles chunking, embedding, and retrieval automatically.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-orange-400" />
            Streaming Responses
          </h2>
          <p className="text-muted-foreground mb-6">
            For interactive applications, stream responses token-by-token for a better user experience. Users see the response as it's generated, rather than waiting for the complete answer.
          </p>
          
          <CodeBlock code={streamingCode} language="python" title="Streaming Agent Response" />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Playground Best Practices</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-400">Do</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Test with diverse, realistic user inputs",
                  "Validate tool behavior with edge cases",
                  "Monitor token usage and latency",
                  "Log all agent decisions for debugging",
                  "Create regression test suites",
                  "Test failure scenarios explicitly"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-red-400">Avoid</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Using production data without sanitization",
                  "Skipping negative test cases",
                  "Ignoring latency in interactive scenarios",
                  "Deploying without thorough testing",
                  "Assuming LLM behavior is deterministic",
                  "Testing only the happy path"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">From Playground to Production</h2>
          <p className="text-muted-foreground mb-6">
            Once your agent is validated in the Playground, deploy it to AgentCore for production use. The transition is seamless.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-purple-400">1</span>
                </div>
                <h4 className="font-semibold mb-2">Validate in Playground</h4>
                <p className="text-sm text-muted-foreground">Test thoroughly with real scenarios and edge cases</p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-blue-400">2</span>
                </div>
                <h4 className="font-semibold mb-2">Package for AgentCore</h4>
                <p className="text-sm text-muted-foreground">Add runtime configuration and security policies</p>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-green-400">3</span>
                </div>
                <h4 className="font-semibold mb-2">Deploy to Production</h4>
                <p className="text-sm text-muted-foreground">Scale automatically with enterprise governance</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
