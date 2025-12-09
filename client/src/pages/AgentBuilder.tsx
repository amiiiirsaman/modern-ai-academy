import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Hammer, Code, Package, Users, Zap, Shield, Globe, Lightbulb, Terminal, Layers, Workflow, Settings } from "lucide-react";
import { SiGithub } from "react-icons/si";

const multiAgentCode = `from strands import Agent, tool
from strands.models import BedrockModel
from strands.multiagent import Swarm

# Define specialized agents
model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")

news_agent = Agent(
    name="news_agent",
    model=model,
    tools=[web_search_tool],
    system_prompt="You are a news researcher. Find and summarize recent news."
)

analysis_agent = Agent(
    name="analysis_agent", 
    model=model,
    tools=[calculate_tool, chart_tool],
    system_prompt="You are a financial analyst. Analyze data and create visualizations."
)

report_agent = Agent(
    name="report_agent",
    model=model,
    system_prompt="You are a report writer. Synthesize information into clear reports."
)

# Create an orchestrator that coordinates the specialists
orchestrator = Swarm(
    name="research_orchestrator",
    agents=[news_agent, analysis_agent, report_agent],
    model=model,
    system_prompt="""You are a research coordinator. 
    Delegate tasks to the appropriate specialist agents:
    - news_agent: For gathering current information
    - analysis_agent: For data analysis and calculations  
    - report_agent: For synthesizing final deliverables"""
)

# Run a complex multi-step task
result = orchestrator("Generate a comprehensive report on Tesla's Q4 2024 performance")`;

const agentCoreDeployCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent
from strands.models import BedrockModel

app = BedrockAgentCoreApp()

@app.entrypoint
def investment_research_agent(payload: dict):
    """Production-ready investment research agent."""
    
    model = BedrockModel(model_id="anthropic.claude-3-sonnet-20240229-v1:0")
    
    agent = Agent(
        model=model,
        tools=[kb_tool, web_search, financial_data],
        system_prompt="""You are an investment research analyst.
        Use your tools to gather information and provide analysis.
        Always cite your sources and explain your reasoning."""
    )
    
    query = payload.get("query", "")
    response = agent(query)
    
    return {
        "response": response.message['content'][0]['text'],
        "sources": response.citations,
        "tokens_used": response.usage
    }

if __name__ == "__main__":
    app.run()  # Local testing
    # app.deploy()  # Deploy to AgentCore`;

const mcpToolCode = `from strands.tools.mcp import MCPClient

# Connect to MCP servers for tool discovery
mcp_client = MCPClient()

# Add tools from MCP-compatible services
github_tools = mcp_client.connect("github-mcp-server")
slack_tools = mcp_client.connect("slack-mcp-server") 
jira_tools = mcp_client.connect("jira-mcp-server")

# Use discovered tools with your agent
agent = Agent(
    model=model,
    tools=[*github_tools, *slack_tools, *jira_tools],
    system_prompt="You are a project assistant with access to GitHub, Slack, and Jira."
)

# Agent can now interact with all connected services
response = agent("Create a Jira ticket for the bug reported in Slack and link the GitHub PR")`;

export default function AgentBuilder() {
  return (
    <PageLayout>
      <ContentPage
        title="Agent Builder"
        subtitle="Tools, IDE extensions, and development frameworks for building production-grade AI agents."
        badge="Development Tools"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Development", href: "/development/builder" },
          { label: "Agent Builder", href: "/development/builder" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Hammer className="w-6 h-6 text-purple-400" />
            Building Blocks for Agents
          </h2>
          <p className="text-muted-foreground mb-6">
            The Agent Builder ecosystem provides everything you need to develop sophisticated AI agents: from IDE extensions and frameworks to deployment pipelines and observability tools.
          </p>
          
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            {[
              { icon: Code, label: "Code-First", desc: "Full control with Python" },
              { icon: Package, label: "Modular", desc: "Composable components" },
              { icon: Zap, label: "Fast Iteration", desc: "Hot reload support" },
              { icon: Shield, label: "Enterprise Ready", desc: "Security built-in" }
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
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Terminal className="w-6 h-6 text-blue-400" />
            IDE Extensions & Development Tools
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Code className="w-8 h-8 text-blue-400" />
                  <div>
                    <CardTitle className="text-lg">VS Code Extension</CardTitle>
                    <Badge className="mt-1 bg-purple-500/20 text-purple-300">Official</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AWS Toolkit for VS Code includes agent development features for testing, debugging, and deploying agents directly from your IDE.
                </p>
                <FeatureList features={[
                  "IntelliSense for Strands SDK",
                  "Local agent debugging with breakpoints",
                  "One-click deployment to AgentCore",
                  "Integrated log streaming",
                  "Tool schema validation"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <SiGithub className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-lg">Kiro IDE</CardTitle>
                    <Badge className="mt-1 bg-blue-500/20 text-blue-300">Autonomous</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AWS's flagship autonomous development agent. Kiro can work on complex multi-day development tasks with minimal human intervention.
                </p>
                <FeatureList features={[
                  "Autonomous multi-day task execution",
                  "Full project understanding",
                  "Automatic testing and debugging",
                  "GitHub/Jira integration",
                  "kiro.dev"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  Don't try to build a single "god agent" that does everything. Adopt a multi-agent approach where you build smaller, specialized agents that are experts in a single domain. This makes them easier to build, test, and maintain. Think of it like microservices for AI.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-green-400" />
            Multi-Agent Systems
          </h2>
          <p className="text-muted-foreground mb-6">
            For complex problems, build teams of specialized agents that collaborate. The Swarm pattern enables orchestration of multiple agents working together.
          </p>
          
          <CodeBlock code={multiAgentCode} language="python" title="Multi-Agent Investment Research System" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" />
                  Orchestrator Agent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The master agent that receives requests, breaks them into subtasks, and delegates to specialists. It synthesizes the final response.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-400" />
                  Specialist Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Focused agents with specific tools and expertise. Each handles a narrow domain extremely well rather than being a generalist.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-green-400" />
                  Collaborative Workflow
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Agents pass structured data to each other. The orchestrator collects and synthesizes outputs into a coherent response.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Globe className="w-6 h-6 text-cyan-400" />
            MCP: Model Context Protocol
          </h2>
          <p className="text-muted-foreground mb-6">
            MCP is an open protocol for tool discovery and integration. Connect your agents to any MCP-compatible service without writing custom integration code.
          </p>
          
          <CodeBlock code={mcpToolCode} language="python" title="Dynamic Tool Discovery with MCP" />
          
          <Card className="border-amber-500/30 bg-amber-500/5 mt-6">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                  <p className="text-muted-foreground">
                    MCP dramatically reduces integration effort. Instead of building custom connectors for each service, you connect to MCP servers that expose tools dynamically. This is the future of agent interoperability - invest in understanding and adopting MCP early.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Settings className="w-6 h-6 text-orange-400" />
            Production Deployment with AgentCore
          </h2>
          <p className="text-muted-foreground mb-6">
            When your agent is ready for production, deploy it to AgentCore for enterprise-grade hosting with security, scaling, and observability built in.
          </p>
          
          <CodeBlock code={agentCoreDeployCode} language="python" title="Deploying to AgentCore" />
          
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">What AgentCore Provides</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Serverless scaling from 0 to thousands",
                  "Built-in IAM integration for security",
                  "Automatic memory persistence",
                  "Full observability with CloudWatch",
                  "Cost attribution and usage tracking",
                  "Multi-tenancy support"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Deployment Options</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Git-based deployment (GitHub, CodeCommit)",
                  "S3 artifact deployment",
                  "Container-based deployment",
                  "Blue/green deployment support",
                  "Automatic rollback on failures",
                  "Environment-specific configurations"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">AWS Marketplace: Partner Ecosystem</h2>
          <p className="text-muted-foreground mb-6">
            The AWS Marketplace offers a rapidly expanding ecosystem of pre-built agents, tools, and development solutions. Accelerate your projects with proven components.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Pre-Built Agents</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Ready-to-deploy agents for common use cases like customer support, code review, and document processing.
                </p>
                <Badge variant="outline" className="text-xs">aws.amazon.com/marketplace</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Tool Libraries</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Curated collections of tools for web search, data analysis, API integrations, and enterprise connectors.
                </p>
                <Badge variant="outline" className="text-xs">MCP Compatible</Badge>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Development Accelerators</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Starter kits, templates, and frameworks from AWS partners to jumpstart your agent development.
                </p>
                <Badge variant="outline" className="text-xs">Partner Solutions</Badge>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
