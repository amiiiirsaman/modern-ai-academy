import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/CodeBlock";
import { Link } from "wouter";
import { Rocket, CheckCircle, ArrowRight, Terminal, Cloud, Compass, ShieldAlert, Plug } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";

const prerequisites = [
  "AWS account with Amazon Bedrock access in your chosen Region",
  "Python 3.10+ (agent code) and Node.js 20.12+ (the AgentCore CLI is an npm package)",
  "AWS CLI configured with credentials scoped to a sandbox account",
  "A current model ID copied from the Bedrock console (for example Claude Sonnet 5.5 or Opus 5.5), stored in BEDROCK_MODEL_ID"
];

const regulatedDataChecks = [
  "PHI only after a signed AWS BAA, and only on services on the AWS HIPAA eligible services list (Amazon Bedrock and Bedrock AgentCore are on it). Preview features are generally out of scope for PHI.",
  "Prototype on synthetic or de-identified data. A sandbox or demo account never receives real member data.",
  "Set an AWS Budgets alarm on the account before the first agent runs. Agent loops call the model many times per task.",
  "Pin the model ID and note its end-of-life date on the Bedrock model card, so a retirement does not break the agent."
];

const quickStartCode = `# Install the Strands Agents SDK
pip install strands-agents strands-agents-tools

import os
from strands import Agent
from strands_tools import calculator

# Pin the model explicitly. If you omit it, Strands falls back to its own
# default Bedrock model, which lags the current generation and can change
# when you upgrade the SDK.
agent = Agent(
    model=os.environ["BEDROCK_MODEL_ID"],   # e.g. Claude Sonnet 5.5 ID from the Bedrock console
    system_prompt="You are a helpful assistant that can do math.",
    tools=[calculator],
)

response = agent("What is 42 * 17?")
print(response)`;

const deployCode = `# Install the AgentCore CLI (npm package)
npm install -g @aws/agentcore

# Scaffold a code-based Strands agent (adds an AgentCore Memory resource)
agentcore create --name MyProject --template agent-python-strands
cd MyProject

# Run locally with the Agent Inspector, then deploy to AgentCore Runtime
agentcore dev --mode browser
agentcore deploy
agentcore invoke --runtime agent --payload '{"prompt":"Hello, what can you do?"}'

# Add an MCP tool through AgentCore Gateway (opens a wizard), then redeploy
agentcore add gateway
agentcore deploy`;

const bedrockSetupCode = `import os
import boto3

client = boto3.client("bedrock-runtime")

# Set BEDROCK_MODEL_ID to a pinned, current model ID copied from the
# Bedrock console, e.g. Claude Sonnet 5.5 or Opus 5.5.
response = client.converse(
    modelId=os.environ["BEDROCK_MODEL_ID"],
    messages=[{"role": "user", "content": [{"text": "Hello, world!"}]}],
    inferenceConfig={"maxTokens": 100},
)

print(response["output"]["message"]["content"][0]["text"])`;

const paths = [
  {
    name: "AWS-native",
    stack: "Strands Agents + Bedrock AgentCore (Runtime, Gateway, Identity, Policy, Evaluations)",
    when: "Default for AWS estates and most payer clients running on AWS. This page walks this path.",
  },
  {
    name: "Claude-first",
    stack: "Claude Agent SDK (Python, TypeScript), or Claude Managed Agents for Amazon Bedrock (preview, 2026-12-02)",
    when: "Coding and long-running agents that benefit from Claude Code's built-in tools, hooks and subagents. Keep preview services away from PHI.",
  },
  {
    name: "Other estates",
    stack: "OpenAI Agents SDK, Google ADK 2.0, Microsoft Agent Framework 1.0",
    when: "When the client's platform is OpenAI, Google Cloud or Microsoft Foundry. All speak MCP for tools.",
  },
];

export default function GettingStarted() {
  return (
    <PageLayout>
      <ContentPage
        title="Getting Started"
        subtitle="Build, pin and deploy a first AI agent on AWS, with the guardrails a regulated client expects."
        badge="Quick Start"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/getting-started" },
          { label: "Getting Started", href: "/implementation/getting-started" },
        ]}
      >
        <TLDRBox points={[
          "Pick the path by the client's estate: Strands + AgentCore on AWS, Claude Agent SDK or Managed Agents for Claude-first work, the native SDK elsewhere",
          "Always pass the model ID explicitly; framework defaults lag the current model generation",
          "No real PHI until a BAA is signed and every service is HIPAA eligible; prototype on synthetic data with a budget alarm",
          "Deploy with the AgentCore CLI (agentcore create, dev, deploy) and add tools through AgentCore Gateway as MCP targets"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyan-400" />
            Choose Your Path <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {paths.map((p) => (
              <Card key={p.name} className="border-border/50" data-testid={`card-path-${p.name}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{p.name}</CardTitle>
                  <Badge variant="outline" className="w-fit text-xs">{p.stack}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{p.when}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Prerequisites <NewBadge kind="updated" />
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
            <ShieldAlert className="w-6 h-6 text-red-400" />
            Before You Touch Real Data <NewBadge />
          </h2>
          <Card className="border-red-500/30 bg-red-500/5">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {regulatedDataChecks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-red-400 mt-1 shrink-0" />
                    <span className="text-muted-foreground text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-purple-400" />
            Quick Start with Strands Agents <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            A working agent with one tool. The model is pinned so behavior does not change when the SDK default moves.
          </p>
          <div className="not-prose">
            <CodeBlock
              title="Your First Agent"
              language="python"
              code={quickStartCode}
            />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Plug className="w-6 h-6 text-green-400" />
            Deploy to AgentCore and Add an MCP Tool <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            The AgentCore CLI scaffolds the project, runs it locally, and deploys it to AgentCore Runtime with CloudWatch logging and traces. AgentCore Gateway exposes APIs and MCP servers to the agent as governed tools; MCP (spec 2026-07-28) is the standard tool interface across vendors. The CLI also offers a config-defined managed harness if you do not want to write the agent loop.
          </p>
          <div className="not-prose">
            <CodeBlock
              title="AgentCore CLI workflow"
              language="bash"
              code={deployCode}
            />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Cloud className="w-6 h-6 text-blue-400" />
            Direct Bedrock Access (Converse API) <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            For a single model call without an agent loop, call Amazon Bedrock directly with the AWS SDK.
          </p>
          <div className="not-prose">
            <CodeBlock
              title="Calling Bedrock with Boto3"
              language="python"
              code={bedrockSetupCode}
            />
          </div>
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
                <CardTitle className="text-lg">Harden for Production</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Policy outside the model, agent identity, evaluations and observability on AgentCore.
                </p>
                <Link href="/services/agentcore" className="text-sm text-green-400 hover:text-green-300 flex items-center gap-1" data-testid="link-next-agentcore">
                  Learn AgentCore <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5 hover-elevate">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Multi-Agent, Only When Earned</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Start with one agent and good tools; split into multiple agents only when evaluation shows a single agent cannot cope.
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
