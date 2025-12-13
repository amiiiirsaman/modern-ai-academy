import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { 
  Network, MessageSquare, Shield, Zap, GitBranch, 
  Server, ArrowRightLeft, FileJson, Lock, Globe,
  CheckCircle, AlertTriangle, Clock, Layers, Plug,
  Radio, Settings, BarChart3, Users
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

  const acpImplementationCode = `# ACP (Agent Communication Protocol) Implementation
from typing import Dict, Any, List, Optional
from dataclasses import dataclass, field
from enum import Enum
import asyncio
import json

class ACPMessageType(Enum):
    """Standard ACP message types"""
    CAPABILITY_DISCOVERY = "capability_discovery"
    CAPABILITY_RESPONSE = "capability_response"
    TASK_INVOKE = "task_invoke"
    TASK_RESULT = "task_result"
    STREAM_START = "stream_start"
    STREAM_CHUNK = "stream_chunk"
    STREAM_END = "stream_end"
    ERROR = "error"

@dataclass
class ACPCapability:
    """Defines an agent capability exposed via ACP"""
    name: str
    description: str
    input_schema: Dict[str, Any]
    output_schema: Dict[str, Any]
    streaming: bool = False
    tags: List[str] = field(default_factory=list)

@dataclass  
class ACPMessage:
    """Standard ACP message format"""
    message_type: ACPMessageType
    capability_name: Optional[str]
    payload: Dict[str, Any]
    request_id: str
    source_agent: str
    target_agent: str
    metadata: Dict[str, Any] = field(default_factory=dict)

class ACPAdapter:
    """Base adapter for connecting agents via ACP"""
    
    def __init__(self, agent_id: str):
        self.agent_id = agent_id
        self.capabilities: Dict[str, ACPCapability] = {}
        self.handlers: Dict[str, callable] = {}
    
    def register_capability(
        self, 
        capability: ACPCapability,
        handler: callable
    ):
        """Register a capability with its handler"""
        self.capabilities[capability.name] = capability
        self.handlers[capability.name] = handler
    
    async def discover_capabilities(
        self, 
        target_agent: str
    ) -> List[ACPCapability]:
        """Discover capabilities from another agent"""
        message = ACPMessage(
            message_type=ACPMessageType.CAPABILITY_DISCOVERY,
            capability_name=None,
            payload={},
            request_id=self._generate_id(),
            source_agent=self.agent_id,
            target_agent=target_agent
        )
        response = await self._send_message(message)
        return [ACPCapability(**cap) for cap in response.payload["capabilities"]]
    
    async def invoke_capability(
        self,
        target_agent: str,
        capability_name: str,
        params: Dict[str, Any],
        stream: bool = False
    ) -> Any:
        """Invoke a capability on another agent"""
        message = ACPMessage(
            message_type=ACPMessageType.TASK_INVOKE,
            capability_name=capability_name,
            payload=params,
            request_id=self._generate_id(),
            source_agent=self.agent_id,
            target_agent=target_agent,
            metadata={"stream": stream}
        )
        
        if stream:
            async for chunk in self._stream_response(message):
                yield chunk
        else:
            response = await self._send_message(message)
            return response.payload

# Example: Multi-agent system using ACP
class ResearchAgent(ACPAdapter):
    def __init__(self):
        super().__init__("research-agent")
        
        # Register capabilities
        self.register_capability(
            ACPCapability(
                name="search_papers",
                description="Search academic papers",
                input_schema={"query": "string", "limit": "integer"},
                output_schema={"papers": "array"},
                tags=["research", "academic"]
            ),
            handler=self.search_papers
        )
    
    async def search_papers(self, query: str, limit: int = 10):
        # Implementation
        return {"papers": [...]}`;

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
      protocol: "ACP (Agent Communication Protocol)", 
      developer: "Community/BeeAI",
      pattern: "Capability-based",
      transport: "HTTP, WebSocket, gRPC",
      status: "Emerging (2024)",
      useCase: "Agent-to-agent interoperability"
    },
    { 
      protocol: "A2A (Agent-to-Agent)", 
      developer: "Google",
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

        {/* ACP Protocol Deep Dive */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Layers className="w-6 h-6 text-orange-400" />
            Agent Communication Protocol (ACP)
          </h2>
          <p className="text-muted-foreground mb-6">
            ACP is an emerging open protocol designed specifically for agent-to-agent interoperability. 
            Unlike MCP which focuses on tool discovery, ACP enables agents built on different frameworks 
            to communicate seamlessly through a capability-based architecture.
          </p>
          
          <Tabs defaultValue="overview" className="mb-6">
            <TabsList data-testid="tabs-acp">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="adapters">Adapters</TabsTrigger>
              <TabsTrigger value="patterns">Communication Patterns</TabsTrigger>
              <TabsTrigger value="implementation">Implementation</TabsTrigger>
              <TabsTrigger value="comparison">MCP vs ACP</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="border-orange-500/30 bg-orange-500/5">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Users className="w-6 h-6 text-orange-400" />
                        <h3 className="font-semibold">Framework Agnostic</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Connect agents built with LangGraph, AutoGen, CrewAI, or custom frameworks 
                        without modification to their core logic.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-yellow-500/30 bg-yellow-500/5">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Radio className="w-6 h-6 text-yellow-400" />
                        <h3 className="font-semibold">Capability Discovery</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Agents dynamically discover each other's capabilities at runtime, 
                        enabling flexible composition of multi-agent systems.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-amber-500/30 bg-amber-500/5">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Zap className="w-6 h-6 text-amber-400" />
                        <h3 className="font-semibold">Streaming Support</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Built-in support for streaming responses, enabling real-time 
                        collaboration between long-running agent processes.
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Key Benefits of ACP</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <FeatureList features={[
                        "Vendor-neutral agent interoperability",
                        "Standardized capability descriptions",
                        "Built-in authentication and authorization",
                        "Async-first communication model"
                      ]} />
                      <FeatureList features={[
                        "Schema validation for all messages",
                        "Streaming and batch operation modes",
                        "Extensible metadata for custom use cases",
                        "Registry support for agent discovery"
                      ]} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="architecture">
              <div className="space-y-6">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-orange-400" />
                      ACP Architecture Layers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-orange-500/10 to-transparent rounded-lg border-l-4 border-orange-500">
                        <h4 className="font-semibold mb-2">Application Layer</h4>
                        <p className="text-sm text-muted-foreground">
                          Agent logic and capability implementations. Defines what each agent can do and 
                          how it processes incoming requests.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-yellow-500/10 to-transparent rounded-lg border-l-4 border-yellow-500">
                        <h4 className="font-semibold mb-2">Protocol Layer</h4>
                        <p className="text-sm text-muted-foreground">
                          Message format, capability schemas, and communication semantics. Handles 
                          serialization, validation, and routing.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-amber-500/10 to-transparent rounded-lg border-l-4 border-amber-500">
                        <h4 className="font-semibold mb-2">Transport Layer</h4>
                        <p className="text-sm text-muted-foreground">
                          HTTP, WebSocket, gRPC, or message queues. Pluggable transport with 
                          built-in retry and circuit breaker patterns.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-red-500/10 to-transparent rounded-lg border-l-4 border-red-500">
                        <h4 className="font-semibold mb-2">Security Layer</h4>
                        <p className="text-sm text-muted-foreground">
                          Authentication, authorization, encryption. Supports OAuth2, API keys, 
                          and mutual TLS for secure agent communication.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Core Components</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <FeatureList features={[
                        "Agent Registry: Centralized or distributed discovery",
                        "Capability Catalog: Schema definitions and versions",
                        "Message Router: Request routing and load balancing",
                        "State Manager: Session and context persistence",
                        "Observability: Tracing, metrics, and logging"
                      ]} />
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Message Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <span className="text-sm font-medium">CAPABILITY_DISCOVERY</span>
                          <Badge variant="outline" className="text-xs">Query</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <span className="text-sm font-medium">TASK_INVOKE</span>
                          <Badge variant="outline" className="text-xs">Request</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <span className="text-sm font-medium">TASK_RESULT</span>
                          <Badge variant="outline" className="text-xs">Response</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <span className="text-sm font-medium">STREAM_CHUNK</span>
                          <Badge variant="outline" className="text-xs">Streaming</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <span className="text-sm font-medium">ERROR</span>
                          <Badge variant="outline" className="text-xs">Error</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="adapters">
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  ACP Adapters are framework-specific connectors that enable existing agents to 
                  communicate via ACP without modifying their core logic.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Plug className="w-4 h-4 text-purple-400" />
                        LangGraph Adapter
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Wraps LangGraph nodes as ACP capabilities with automatic state serialization.
                      </p>
                      <FeatureList features={[
                        "Node-to-capability mapping",
                        "Graph state as context",
                        "Checkpointing support"
                      ]} />
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Plug className="w-4 h-4 text-blue-400" />
                        AutoGen Adapter
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Exposes AutoGen agents and their conversations as ACP endpoints.
                      </p>
                      <FeatureList features={[
                        "Agent role preservation",
                        "Conversation threading",
                        "GroupChat support"
                      ]} />
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Plug className="w-4 h-4 text-green-400" />
                        CrewAI Adapter
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Maps CrewAI agents, tasks, and tools to ACP capabilities.
                      </p>
                      <FeatureList features={[
                        "Task delegation patterns",
                        "Tool bridging",
                        "Crew coordination"
                      ]} />
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4 flex-wrap">
                      <Settings className="w-6 h-6 text-orange-400 shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Building Custom Adapters</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Custom adapters inherit from the base ACPAdapter class and implement 
                          capability registration and message handling for your framework.
                        </p>
                        <FeatureList features={[
                          "Extend ACPAdapter base class",
                          "Register capabilities with schemas",
                          "Implement async message handlers",
                          "Handle streaming if supported"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="patterns">
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Request-Response</CardTitle>
                      <CardDescription>Synchronous capability invocation</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="p-2 bg-muted/30 rounded">1. Agent A discovers Agent B's capabilities</div>
                        <div className="p-2 bg-muted/30 rounded">2. Agent A sends TASK_INVOKE message</div>
                        <div className="p-2 bg-muted/30 rounded">3. Agent B processes and returns TASK_RESULT</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Streaming</CardTitle>
                      <CardDescription>Progressive response delivery</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="p-2 bg-muted/30 rounded">1. Agent A requests streaming capability</div>
                        <div className="p-2 bg-muted/30 rounded">2. Agent B sends STREAM_START</div>
                        <div className="p-2 bg-muted/30 rounded">3. Multiple STREAM_CHUNK messages</div>
                        <div className="p-2 bg-muted/30 rounded">4. Agent B sends STREAM_END</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Broadcast</CardTitle>
                      <CardDescription>One-to-many communication</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="p-2 bg-muted/30 rounded">1. Agent broadcasts capability discovery</div>
                        <div className="p-2 bg-muted/30 rounded">2. All agents respond with capabilities</div>
                        <div className="p-2 bg-muted/30 rounded">3. Orchestrator selects best agent</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Pipeline</CardTitle>
                      <CardDescription>Chained capability execution</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="p-2 bg-muted/30 rounded">1. Define pipeline of capabilities</div>
                        <div className="p-2 bg-muted/30 rounded">2. Output of stage N feeds stage N+1</div>
                        <div className="p-2 bg-muted/30 rounded">3. Error handling at each stage</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Best Practices for ACP Communication</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <FeatureList features={[
                        "Use structured schemas for all capabilities",
                        "Implement idempotency for retryable operations",
                        "Set appropriate timeouts per capability",
                        "Version capabilities for backward compatibility"
                      ]} />
                      <FeatureList features={[
                        "Use correlation IDs for request tracing",
                        "Implement circuit breakers for failing agents",
                        "Cache capability discovery results",
                        "Monitor message latency and throughput"
                      ]} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="implementation">
              <CodeBlock code={acpImplementationCode} language="python" title="ACP Implementation Example" />
              
              <div className="mt-6 space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Use Cases</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <FeatureList features={[
                        "Multi-framework agent orchestration",
                        "Distributed agent deployments",
                        "Agent marketplaces and registries",
                        "Enterprise agent integration",
                        "Cross-organization agent collaboration",
                        "Hybrid cloud agent architectures"
                      ]} />
                    </CardContent>
                  </Card>
                  
                  <Card className="border-border/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-orange-400" />
                        Quantitative Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Integration time reduction</span>
                          <Badge className="bg-green-500/20 text-green-300">60-80%</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Framework interop overhead</span>
                          <Badge className="bg-blue-500/20 text-blue-300">&lt;5ms</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Capability discovery latency</span>
                          <Badge className="bg-blue-500/20 text-blue-300">&lt;100ms</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Message throughput</span>
                          <Badge className="bg-purple-500/20 text-purple-300">10K+ msg/s</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="border-orange-500/30 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-400" />
                      ACP Best Practices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="font-semibold mb-3 text-sm">Design Principles</h4>
                        <FeatureList features={[
                          "Define clear capability boundaries with single responsibility",
                          "Use semantic versioning for all capabilities (v1.0.0)",
                          "Design for failure with graceful degradation",
                          "Keep capability schemas simple and well-documented",
                          "Avoid capability dependencies where possible"
                        ]} />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 text-sm">Operational Excellence</h4>
                        <FeatureList features={[
                          "Implement comprehensive logging and tracing",
                          "Set up health checks for all agent endpoints",
                          "Use dead letter queues for failed messages",
                          "Monitor capability usage and performance metrics",
                          "Automate capability registration in CI/CD"
                        ]} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-cyan-400" />
                      Adoption Metrics and Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-orange-400">Early 2024</p>
                        <p className="text-sm text-muted-foreground">Protocol Introduction</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-400">Growing</p>
                        <p className="text-sm text-muted-foreground">Ecosystem Adoption</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-400">4+</p>
                        <p className="text-sm text-muted-foreground">Framework Adapters</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      ACP adoption is accelerating as organizations build multi-agent systems that span 
                      different frameworks. Key drivers include the need for vendor-neutral interoperability 
                      and the growing complexity of enterprise AI deployments.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="comparison">
              <div className="space-y-6">
                <Card className="border-border/50 overflow-hidden">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Aspect</TableHead>
                          <TableHead>MCP</TableHead>
                          <TableHead>ACP</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Primary Focus</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Tool integration for models</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Agent-to-agent communication</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Communication Model</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Client-Server (Model to Tool)</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Peer-to-Peer (Agent to Agent)</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Discovery</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Tool schemas at connection</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Dynamic capability discovery</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Streaming</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Limited (SSE-based)</TableCell>
                          <TableCell className="text-sm text-muted-foreground">First-class streaming support</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">State Management</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Stateless tools</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Agent state preservation</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Best For</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Single agent with many tools</TableCell>
                          <TableCell className="text-sm text-muted-foreground">Multi-agent collaboration</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </Card>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-purple-500/30">
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <FileJson className="w-4 h-4 text-purple-400" />
                        When to Choose MCP
                      </h4>
                      <FeatureList features={[
                        "Building tool ecosystems for LLMs",
                        "Need standardized tool schemas",
                        "Single agent accessing many tools",
                        "Anthropic ecosystem integration"
                      ]} />
                    </CardContent>
                  </Card>
                  
                  <Card className="border-orange-500/30">
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-orange-400" />
                        When to Choose ACP
                      </h4>
                      <FeatureList features={[
                        "Multi-agent system coordination",
                        "Cross-framework interoperability",
                        "Distributed agent deployment",
                        "Complex agent collaboration patterns"
                      ]} />
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4 flex-wrap">
                      <CheckCircle className="w-6 h-6 text-green-400 shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2">Complementary Protocols</h4>
                        <p className="text-sm text-muted-foreground">
                          MCP and ACP are not mutually exclusive. Use MCP for your agents' tool integrations, 
                          and ACP for agent-to-agent communication. Many production systems combine both 
                          protocols for comprehensive interoperability.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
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
            
            <Card className="border-orange-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-orange-500/20 text-orange-300 shrink-0">ACP</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Cross-framework agent interoperability, capability-based discovery, distributed agent systems</p>
                    <p className="text-sm"><span className="font-medium text-green-400">Best for:</span> Multi-framework agent orchestration and collaboration</p>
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
