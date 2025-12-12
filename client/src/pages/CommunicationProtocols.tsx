import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Network, MessageSquare, Shield, Zap, GitBranch, 
  Server, ArrowRightLeft, FileJson, Lock, Globe,
  CheckCircle, AlertTriangle, Clock
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CommunicationProtocols() {
  const mcpServerCode = `# MCP Server Implementation
from mcp import Server, Tool, Resource
import json

class WeatherMCPServer(Server):
    """MCP server exposing weather data tools"""
    
    def __init__(self):
        super().__init__(
            name="weather-service",
            version="1.0.0",
            description="Weather data and forecasting tools"
        )
        
        # Register tools
        self.register_tool(Tool(
            name="get_current_weather",
            description="Get current weather for a location",
            input_schema={
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "City name or coordinates"
                    },
                    "units": {
                        "type": "string",
                        "enum": ["celsius", "fahrenheit"],
                        "default": "celsius"
                    }
                },
                "required": ["location"]
            },
            handler=self.get_weather
        ))
        
        self.register_tool(Tool(
            name="get_forecast",
            description="Get weather forecast for next 7 days",
            input_schema={
                "type": "object",
                "properties": {
                    "location": {"type": "string"},
                    "days": {"type": "integer", "minimum": 1, "maximum": 14}
                },
                "required": ["location"]
            },
            handler=self.get_forecast
        ))
        
        # Register resources
        self.register_resource(Resource(
            uri="weather://alerts",
            name="Active Weather Alerts",
            description="Current weather alerts and warnings",
            handler=self.get_alerts
        ))
    
    async def get_weather(self, location: str, units: str = "celsius"):
        # Implementation
        return {
            "location": location,
            "temperature": 22,
            "units": units,
            "conditions": "partly_cloudy",
            "humidity": 65
        }
    
    async def get_forecast(self, location: str, days: int = 7):
        # Implementation
        return {"location": location, "days": days, "forecast": [...]}
    
    async def get_alerts(self):
        return {"alerts": [...]}

# Run the server
server = WeatherMCPServer()
server.run(transport="stdio")`;

  const mcpClientCode = `# MCP Client Implementation
from mcp import Client, StdioTransport
import asyncio

async def use_weather_tools():
    # Connect to MCP server
    transport = StdioTransport(
        command=["python", "weather_server.py"]
    )
    
    async with Client(transport) as client:
        # Discover available tools
        tools = await client.list_tools()
        print(f"Available tools: {[t.name for t in tools]}")
        
        # Call a tool
        result = await client.call_tool(
            name="get_current_weather",
            arguments={
                "location": "San Francisco",
                "units": "celsius"
            }
        )
        print(f"Weather: {result}")
        
        # List resources
        resources = await client.list_resources()
        print(f"Resources: {[r.uri for r in resources]}")
        
        # Read a resource
        alerts = await client.read_resource("weather://alerts")
        print(f"Alerts: {alerts}")

asyncio.run(use_weather_tools())`;

  const a2aCode = `# Agent-to-Agent (A2A) Protocol
from typing import Dict, Any
import json

class A2AMessage:
    """Standardized agent-to-agent message format"""
    
    def __init__(
        self,
        sender_id: str,
        receiver_id: str,
        message_type: str,
        content: Dict[str, Any],
        correlation_id: str = None
    ):
        self.sender_id = sender_id
        self.receiver_id = receiver_id
        self.message_type = message_type
        self.content = content
        self.correlation_id = correlation_id or str(uuid4())
        self.timestamp = datetime.utcnow().isoformat()
    
    def to_json(self) -> str:
        return json.dumps({
            "version": "1.0",
            "sender": self.sender_id,
            "receiver": self.receiver_id,
            "type": self.message_type,
            "correlation_id": self.correlation_id,
            "timestamp": self.timestamp,
            "content": self.content
        })

# Message Types
class MessageTypes:
    # Task delegation
    TASK_REQUEST = "task_request"
    TASK_RESPONSE = "task_response"
    TASK_STATUS = "task_status"
    
    # Queries
    QUERY = "query"
    QUERY_RESPONSE = "query_response"
    
    # Coordination
    CAPABILITY_ANNOUNCE = "capability_announce"
    HEARTBEAT = "heartbeat"
    
    # Negotiation
    PROPOSAL = "proposal"
    ACCEPT = "accept"
    REJECT = "reject"
    COUNTER_PROPOSAL = "counter_proposal"

# Example: Research agent requesting data from analyst agent
research_agent = "agent://research-001"
analyst_agent = "agent://analyst-002"

message = A2AMessage(
    sender_id=research_agent,
    receiver_id=analyst_agent,
    message_type=MessageTypes.TASK_REQUEST,
    content={
        "task": "analyze_market_data",
        "parameters": {
            "sector": "technology",
            "timeframe": "Q4_2024",
            "metrics": ["revenue", "growth_rate", "market_share"]
        },
        "priority": "high",
        "deadline": "2024-12-15T18:00:00Z"
    }
)`;

  const protocolComparison = [
    { 
      protocol: "MCP (Model Context Protocol)", 
      developer: "Anthropic", 
      pattern: "Tool Discovery",
      transport: "stdio, HTTP, WebSocket",
      status: "Growing (2024)",
      useCase: "Standardized tool integration"
    },
    { 
      protocol: "A2A (Agent-to-Agent)", 
      developer: "Community",
      pattern: "Peer-to-Peer",
      transport: "HTTP, gRPC, Message Queue",
      status: "Emerging",
      useCase: "Multi-agent coordination"
    },
    { 
      protocol: "OpenAI Function Calling", 
      developer: "OpenAI",
      pattern: "Request-Response",
      transport: "HTTP API",
      status: "Mature",
      useCase: "Single-model tool use"
    },
    { 
      protocol: "LangChain Tools", 
      developer: "LangChain",
      pattern: "Framework-specific",
      transport: "In-process",
      status: "Mature",
      useCase: "Python/JS agent apps"
    },
    { 
      protocol: "AutoGen Messages", 
      developer: "Microsoft",
      pattern: "Conversational",
      transport: "In-process",
      status: "Growing",
      useCase: "Multi-agent chat"
    },
  ];

  const mcpFeatures = [
    { feature: "Tool Discovery", description: "Agents dynamically discover available tools at runtime" },
    { feature: "Resource Access", description: "Standardized URIs for data and context (files, APIs, databases)" },
    { feature: "Prompt Templates", description: "Reusable prompt patterns exposed by servers" },
    { feature: "Schema Validation", description: "JSON Schema for input/output validation" },
    { feature: "Versioning", description: "Semantic versioning for backward compatibility" },
    { feature: "Security", description: "Authentication, rate limiting, audit logging" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Standardized Communication Protocols"
        subtitle="Deep dive into MCP, A2A, and other protocols enabling interoperability between AI agents and tools."
        badge="Advanced Topic"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/memory" },
          { label: "Communication Protocols", href: "/advanced/protocols" },
        ]}
      >
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground" data-testid="heading-overview">
            Why Standardized Protocols Matter
          </h2>
          <p className="text-muted-foreground mb-6">
            As agentic AI systems become more complex, standardized communication protocols are essential for 
            interoperability, security, and scalability. These protocols define how agents discover tools, 
            exchange messages, and coordinate actions across distributed systems.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-interoperability">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Network className="w-8 h-8 text-purple-400" />
                  <h3 className="font-semibold">Interoperability</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Agents from different vendors can communicate seamlessly, enabling best-of-breed architectures.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-ecosystem">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-8 h-8 text-blue-400" />
                  <h3 className="font-semibold">Ecosystem Growth</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Third-party tools and community contributions reduce development time for common capabilities.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5" data-testid="card-security">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-8 h-8 text-green-400" />
                  <h3 className="font-semibold">Security & Governance</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Standardized authentication, authorization, and audit patterns across all integrations.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Protocol Comparison */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRightLeft className="w-6 h-6 text-cyan-400" />
            Protocol Comparison
          </h2>
          
          <Card className="border-border/50 mb-6 overflow-hidden" data-testid="table-protocols">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Developer</TableHead>
                    <TableHead>Pattern</TableHead>
                    <TableHead>Transport</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {protocolComparison.map((p) => (
                    <TableRow key={p.protocol}>
                      <TableCell className="font-medium">{p.protocol}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{p.developer}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{p.pattern}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{p.transport}</TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${p.status === 'Mature' ? 'bg-green-500/20 text-green-300' : 'bg-blue-500/20 text-blue-300'}`}>
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </section>

        {/* MCP Deep Dive */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <FileJson className="w-6 h-6 text-purple-400" />
            Model Context Protocol (MCP)
          </h2>
          <p className="text-muted-foreground mb-6">
            MCP is an emerging standard from Anthropic for structured, scalable tool use. It provides a 
            standardized way for agents to discover, invoke, and manage tools across different providers.
          </p>
          
          <Tabs defaultValue="concepts" className="mb-6">
            <TabsList data-testid="tabs-mcp">
              <TabsTrigger value="concepts">Core Concepts</TabsTrigger>
              <TabsTrigger value="server">Server Implementation</TabsTrigger>
              <TabsTrigger value="client">Client Integration</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
            </TabsList>
            
            <TabsContent value="concepts">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Server className="w-4 h-4 text-purple-400" />
                      MCP Servers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Expose tools and resources through standardized interfaces.
                    </p>
                    <FeatureList features={[
                      "Tool definitions with schemas",
                      "Resource URIs for data access",
                      "Prompt templates",
                      "Capability announcements"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      MCP Clients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Consume tools from MCP servers in agent applications.
                    </p>
                    <FeatureList features={[
                      "Tool discovery at runtime",
                      "Schema-validated invocations",
                      "Resource reading",
                      "Connection management"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-green-400" />
                      Transports
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Multiple transport options for different deployment scenarios.
                    </p>
                    <FeatureList features={[
                      "stdio: Local processes",
                      "HTTP/SSE: Remote servers",
                      "WebSocket: Real-time",
                      "Custom transports"
                    ]} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="server">
              <CodeBlock code={mcpServerCode} language="python" title="MCP Server Example" />
            </TabsContent>
            
            <TabsContent value="client">
              <CodeBlock code={mcpClientCode} language="python" title="MCP Client Example" />
            </TabsContent>
            
            <TabsContent value="features">
              <Card className="border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Feature</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mcpFeatures.map((f) => (
                      <TableRow key={f.feature}>
                        <TableCell className="font-medium">{f.feature}</TableCell>
                        <TableCell className="text-muted-foreground">{f.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
          
          <Card className="border-blue-500/30 bg-blue-500/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 flex-wrap">
                <Clock className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">MCP Adoption Timeline</h4>
                  <p className="text-sm text-muted-foreground">
                    MCP adoption is growing rapidly. Supported by Anthropic with community tools emerging. 
                    Expect mainstream adoption in 12-24 months as the ecosystem matures and more providers 
                    offer MCP-compatible tools.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* A2A Protocol */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-cyan-400" />
            Agent-to-Agent (A2A) Protocol
          </h2>
          <p className="text-muted-foreground mb-6">
            A2A protocols enable peer-to-peer communication between autonomous agents for task delegation, 
            negotiation, and coordination in multi-agent systems.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Message Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Task Delegation</h4>
                    <p className="text-xs text-muted-foreground">TASK_REQUEST, TASK_RESPONSE, TASK_STATUS</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Queries</h4>
                    <p className="text-xs text-muted-foreground">QUERY, QUERY_RESPONSE</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Coordination</h4>
                    <p className="text-xs text-muted-foreground">CAPABILITY_ANNOUNCE, HEARTBEAT</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Negotiation</h4>
                    <p className="text-xs text-muted-foreground">PROPOSAL, ACCEPT, REJECT, COUNTER_PROPOSAL</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Design Principles</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Asynchronous messaging for scalability",
                  "Correlation IDs for request tracking",
                  "Structured content with schemas",
                  "Transport-agnostic design",
                  "Built-in retry and timeout handling",
                  "Priority and deadline support"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <CodeBlock code={a2aCode} language="python" title="A2A Message Implementation" />
        </section>

        {/* Security Considerations */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-red-400" />
            Security Considerations
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <CardTitle className="text-lg">Best Practices</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Authenticate all MCP server connections",
                  "Validate tool schemas before invocation",
                  "Implement rate limiting per client",
                  "Audit log all tool executions",
                  "Use TLS for remote transports",
                  "Scope tool permissions narrowly"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-red-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <CardTitle className="text-lg">Common Pitfalls</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Trusting unvalidated tool outputs",
                  "Over-permissive tool access",
                  "No input sanitization",
                  "Missing error handling",
                  "Hardcoded credentials",
                  "No monitoring or alerting"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* When to Use */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">When to Use Each Protocol</h2>
          
          <div className="space-y-4">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">MCP</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Building tool ecosystems, need dynamic discovery, planning long-term infrastructure</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Best for:</span> Standardized tooling across multiple agents</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-blue-500/20 text-blue-300 shrink-0">A2A</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Multi-agent coordination, task delegation, distributed reasoning</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Best for:</span> Complex workflows with specialized agents</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-green-500/20 text-green-300 shrink-0">Function Calling</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Single-model applications, simple tool use, quick prototyping</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Best for:</span> Straightforward tool integration with one LLM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
