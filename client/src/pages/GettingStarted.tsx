import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/CodeBlock";
import { Link } from "wouter";
import { Lightbulb, Rocket, CheckCircle, ArrowRight, Terminal, Cloud } from "lucide-react";

const prerequisites = [
  "AWS Account with Bedrock access enabled",
  "Python 3.10+ installed",
  "Basic understanding of AI/ML concepts",
  "AWS CLI configured with appropriate credentials"
];

const quickStartCode = `# Install the Strands Agents SDK
pip install strands-agents strands-agents-tools

# Create your first agent
from strands import Agent
from strands.tools import calculator

# Initialize an agent with a tool
agent = Agent(
    system_prompt="You are a helpful assistant that can do math.",
    tools=[calculator]
)

# Run the agent
response = agent("What is 42 * 17?")
print(response)`;

const bedrockSetupCode = `import boto3

# Initialize Bedrock client
bedrock = boto3.client(service_name='bedrock-runtime')

# Invoke a Nova 2 model
response = bedrock.invoke_model(
    modelId='amazon.nova-2-pro-v1',
    body='{"prompt": "Hello, world!", "max_tokens_to_sample": 100}'
)

print(response['body'].read().decode())`;

export default function GettingStarted() {
  return (
    <PageLayout>
      <ContentPage
        title="Getting Started"
        subtitle="Everything you need to build your first AI agent on AWS in under 30 minutes."
        badge="Quick Start"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/getting-started" },
          { label: "Getting Started", href: "/implementation/getting-started" },
        ]}
      >
        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  Start with Strands Agents for the fastest path to a working agent. It handles the agentic loop, tool orchestration, and integrates seamlessly with AgentCore for production deployment. This is the "Developer Path" recommended for most teams.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Prerequisites
          </h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {prerequisites.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-purple-400" />
            Quick Start with Strands Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            Build a working AI agent in just a few lines of Python code using the Strands Agents framework.
          </p>
          <CodeBlock
            title="Your First Agent"
            language="python"
            code={quickStartCode}
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Cloud className="w-6 h-6 text-blue-400" />
            Direct Bedrock Access
          </h2>
          <p className="text-muted-foreground mb-6">
            For more control, you can call Amazon Bedrock directly using the AWS SDK.
          </p>
          <CodeBlock
            title="Calling Bedrock with Boto3"
            language="python"
            code={bedrockSetupCode}
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Rocket className="w-6 h-6 text-orange-400" />
            Next Steps
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-purple-500/30 bg-purple-500/5 hover-elevate">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Add Memory</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Give your agent the ability to remember past conversations and user preferences.
                </p>
                <Link href="/advanced/memory" className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1" data-testid="link-next-memory">
                  Learn about Memory <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5 hover-elevate">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Connect Knowledge</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Ground your agent in your enterprise documents with RAG.
                </p>
                <Link href="/advanced/rag" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1" data-testid="link-next-rag">
                  Explore RAG Patterns <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-green-500/30 bg-green-500/5 hover-elevate">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Deploy to Production</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Move your agent to AgentCore for serverless, production-grade operation.
                </p>
                <Link href="/services/agentcore" className="text-sm text-green-400 hover:text-green-300 flex items-center gap-1" data-testid="link-next-agentcore">
                  Learn AgentCore <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5 hover-elevate">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Build Multi-Agent Systems</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Design collaborative agent architectures for complex workflows.
                </p>
                <Link href="/architecture/multi-agent" className="text-sm text-orange-400 hover:text-orange-300 flex items-center gap-1" data-testid="link-next-multiagent">
                  Multi-Agent Patterns <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
