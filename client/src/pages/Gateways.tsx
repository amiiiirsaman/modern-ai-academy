import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Network, Brain, Wrench, Bot, Shield, Zap, Database, Lock, Key, Eye, Filter, DollarSign, Search, Globe, Server, Cloud } from "lucide-react";

const litellmCode = `# LiteLLM Gateway Configuration
from litellm import completion

# Unified API for multiple providers
response = completion(
    model="bedrock/anthropic.claude-3-sonnet",
    messages=[{"role": "user", "content": "Hello!"}],
    # Automatic fallback to alternative models
    fallbacks=["bedrock/amazon.titan-text-express", "openai/gpt-4"],
    # Cost tracking and budget enforcement
    metadata={"user_id": "user_123", "team": "engineering"},
    # Rate limiting
    max_tokens=1000
)`;

const mcpServerCode = `# MCP Tool Server Registration
from bedrock_agentcore.tools import MCPToolServer

# Register tools with the Tool Gateway
tool_server = MCPToolServer(
    name="enterprise-tools",
    version="1.0.0",
    tools=[
        {
            "name": "search_documents",
            "description": "Search internal documents",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "query": {"type": "string"},
                    "filters": {"type": "object"}
                }
            }
        },
        {
            "name": "create_ticket",
            "description": "Create a support ticket",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "title": {"type": "string"},
                    "description": {"type": "string"},
                    "priority": {"type": "string", "enum": ["low", "medium", "high"]}
                }
            }
        }
    ]
)

# Tools are now discoverable via semantic search
tool_server.start(port=8080)`;

const a2aProtocolCode = `# A2A Protocol Implementation
import asyncio
from bedrock_agentcore.a2a import AgentCard, A2AClient

# Define agent capabilities
research_agent = AgentCard(
    name="research-agent",
    description="Specialized in information gathering and analysis",
    capabilities=["web_search", "document_analysis", "summarization"],
    endpoint="https://agents.example.com/research"
)

async def delegate_research_task():
    # Agent-to-Agent communication
    client = A2AClient()
    
    # Capability-based agent discovery
    agents = client.discover(capabilities=["document_analysis"])
    
    # Delegate task to specialized agent
    result = await client.delegate(
        agent=research_agent,
        task="Analyze Q3 earnings reports for tech sector",
        context={
            "requester": "planning-agent",
            "priority": "high",
            "deadline": "2024-01-15"
        }
    )
    return result

# Run the async function
result = asyncio.run(delegate_research_task())`;

export default function Gateways() {
  return (
    <PageLayout>
      <ContentPage
        title="Gateway Patterns"
        subtitle="Architecture for building scalable, secure, and manageable agent systems at enterprise scale."
        badge="Session 2: Scaling Agentic AI"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/gateways" },
          { label: "Gateway Patterns", href: "/architecture/gateways" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Why Gateways Matter</h2>
          <p className="text-muted-foreground mb-6">
            The gateway pattern is fundamental to building scalable, secure, and manageable agent systems. Gateways serve as the control plane, sitting between agents and the resources they consume.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { icon: Shield, label: "Security", desc: "Centralized access control" },
              { icon: Zap, label: "Performance", desc: "Load balancing and caching" },
              { icon: Database, label: "Governance", desc: "Policy enforcement and audit" }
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
          <h2 className="text-2xl font-bold mb-4 text-foreground">LLM Gateway (Model Registry)</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">LLM Gateway</CardTitle>
                  <Badge className="mt-1 bg-purple-500/20 text-purple-300">Foundation Models</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Provides a unified interface to multiple foundation models while adding enterprise-grade capabilities for security, cost management, and governance.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4 text-purple-400" />
                    API Key Management
                  </h4>
                  <FeatureList features={[
                    "Credential isolation per team",
                    "Automatic key rotation",
                    "Secrets Manager integration",
                    "Provider abstraction"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    Unified API
                  </h4>
                  <FeatureList features={[
                    "Single integration point",
                    "Request/response normalization",
                    "Provider abstraction layer",
                    "Automatic failover"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-red-400" />
                    Content Filtering
                  </h4>
                  <FeatureList features={[
                    "PII detection & redaction",
                    "Topic restrictions",
                    "Toxicity filtering",
                    "Prompt injection detection"
                  ]} />
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-400" />
                    Cost Attribution
                  </h4>
                  <FeatureList features={[
                    "Per-user cost tracking",
                    "Per-agent cost breakdown",
                    "Budget enforcement",
                    "Rate limiting per team"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-cyan-400" />
                    Observability
                  </h4>
                  <FeatureList features={[
                    "Request/response logging",
                    "Latency tracking",
                    "Token usage metrics",
                    "Error rate monitoring"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={litellmCode} language="python" title="LiteLLM Gateway Example" />
            </CardContent>
          </Card>

          <Card className="border-border/50 mb-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">LLM Gateway Reference Architecture</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-4 text-center text-sm">
                {[
                  { label: "Route 53", desc: "DNS routing" },
                  { label: "WAF", desc: "Web firewall" },
                  { label: "ALB", desc: "Load balancing" },
                  { label: "EKS/ECS", desc: "Container runtime" },
                  { label: "LiteLLM", desc: "Model proxy" },
                  { label: "Secrets Manager", desc: "API keys" },
                  { label: "RDS", desc: "Usage data" },
                  { label: "ElastiCache", desc: "Response cache" },
                  { label: "S3", desc: "Logs storage" },
                  { label: "CloudWatch", desc: "Monitoring" }
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-lg bg-background/50 border border-border/50">
                    <p className="font-medium text-purple-400">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Tool Gateway</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Tool Gateway</CardTitle>
                  <Badge className="mt-1 bg-blue-500/20 text-blue-300">APIs & Services</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Manages agent access to external tools, APIs, and services with policy controls and standardized integration via MCP (Model Context Protocol).
              </p>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Search className="w-4 h-4 text-blue-400" />
                    Tool Discovery
                  </h4>
                  <FeatureList features={[
                    "Centralized registry",
                    "Semantic search for tools",
                    "Version management",
                    "Capability matching"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-400" />
                    Security Controls
                  </h4>
                  <FeatureList features={[
                    "Authentication per tool",
                    "Network isolation",
                    "Input validation",
                    "Output sanitization"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Server className="w-4 h-4 text-green-400" />
                    MCP Support
                  </h4>
                  <FeatureList features={[
                    "Standard tool protocol",
                    "Schema validation",
                    "Error handling",
                    "Retry policies"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={mcpServerCode} language="python" title="MCP Tool Server Registration" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">A2A Gateway (Agent-to-Agent)</h2>
          
          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Agent-to-Agent Gateway</CardTitle>
                  <Badge className="mt-1 bg-cyan-500/20 text-cyan-300">Multi-Agent Protocol</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Enables secure communication between specialized agents using the A2A Protocol with capability-based discovery and delegation.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Search className="w-4 h-4 text-cyan-400" />
                    Agent Discovery
                  </h4>
                  <FeatureList features={[
                    "Capability-based search",
                    "Agent card registry",
                    "Load balancing",
                    "Health monitoring"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-red-400" />
                    Security
                  </h4>
                  <FeatureList features={[
                    "Mutual authentication",
                    "Context boundary enforcement",
                    "Permission scoping",
                    "Delegation chains"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Network className="w-4 h-4 text-purple-400" />
                    Communication
                  </h4>
                  <FeatureList features={[
                    "Context passing",
                    "Transaction management",
                    "Async messaging",
                    "Streaming support"
                  ]} />
                </div>
              </div>
              
              <CodeBlock code={a2aProtocolCode} language="python" title="A2A Protocol Implementation" />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Gateway Architecture Best Practices</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lock className="w-5 h-5 text-purple-400" />
                  Security First
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Implement defense in depth at gateway level",
                  "Use least-privilege access for all agents",
                  "Enable comprehensive audit logging",
                  "Encrypt all inter-gateway communication",
                  "Use Bedrock Guardrails for content filtering"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Network className="w-5 h-5 text-blue-400" />
                  Scalability Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Use horizontal scaling for all gateways",
                  "Implement intelligent request routing",
                  "Cache frequently used responses",
                  "Design for graceful degradation",
                  "Implement circuit breakers for failures"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Sage UK Case Study: Agent Mesh Architecture</h2>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-4">
                Enterprise case study demonstrating how multiple specialized agents can work together through a mesh architecture to solve complex business problems.
              </p>
              <FeatureList features={[
                "Multiple specialized agents collaborate through A2A gateway",
                "Centralized policy enforcement for compliance",
                "Distributed tracing across agent boundaries",
                "Shared memory with namespace isolation",
                "Cost attribution per business unit"
              ]} />
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Implementation Tips</h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Quick Wins
                  </h4>
                  <FeatureList features={[
                    "Start with LiteLLM for model gateway",
                    "Use AgentCore Identity for OAuth 2.0",
                    "Tag all requests for cost allocation",
                    "Enable OpenTelemetry tracing"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-blue-400" />
                    AWS Services to Use
                  </h4>
                  <FeatureList features={[
                    "Secrets Manager for API keys",
                    "ElastiCache for response caching",
                    "CloudWatch for monitoring",
                    "X-Ray for distributed tracing"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
