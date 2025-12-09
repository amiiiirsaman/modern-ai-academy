import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Server, Shield, Eye, Database, Key, Code, Globe, Cpu } from "lucide-react";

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
