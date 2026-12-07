import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { NewBadge } from "@/components/NewBadge";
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
  const mcpServerCode = `# MCP Server Implementation (illustrative pseudocode; real SDK class names differ)
# Under spec 2026-07-28 the server is stateless: no initialize handshake,
# capabilities are served from server/discover, version arrives per request in _meta.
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
server.run(transport="stdio")  # or Streamable HTTP for remote servers`;

  const mcpClientCode = `# MCP Client Implementation (illustrative pseudocode; real SDK class names differ)
from mcp import Client, StdioTransport
import asyncio

async def use_weather_tools():
    # Connect to MCP server
    transport = StdioTransport(
        command=["python", "weather_server.py"]
    )
    
    # Spec 2026-07-28 is stateless: no initialize handshake; the client calls server/discover
    async with Client(transport) as client:
        # List available tools (tools/list)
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

  const a2aCode = `# A2A 1.0 flow (illustrative pseudocode; check the A2A 1.0 spec for exact field names)

# 1. A remote agent publishes a signed Agent Card describing who it is and what it can do.
agent_card = {
    "name": "claims-analyst",
    "description": "Summarizes claim history for a member",
    "skills": ["summarize_claims"],
    "signature": "<signed by the publishing organization>",
}

# 2. A client agent verifies the card signature, then sends a task.
task = client.send_task(
    agent="claims-analyst",
    message="Summarize claims for member 123 in the last 12 months",
)

# 3. The task moves through states. Two states hand control back to a human or system:
#    input-required -> the remote agent needs more information
#    auth-required  -> the remote agent needs the caller to authorize access
while task.state not in ("completed", "failed"):
    if task.state == "input-required":
        task = client.reply(task, ask_human(task.question))
    elif task.state == "auth-required":
        task = client.authorize(task)  # delegated OAuth flow
    else:
        task = client.poll(task)
`;

  const protocolComparison = [
    { 
      protocol: "MCP (Model Context Protocol)", 
      developer: "AAIF (Linux Foundation); donated by Anthropic", 
      pattern: "Tool and context integration",
      transport: "stdio, Streamable HTTP",
      status: "Standard: spec 2026-07-28",
      useCase: "Standardized tool integration"
    },
    { 
      protocol: "ACP (legacy)", 
      developer: "Community/BeeAI",
      pattern: "Capability-based",
      transport: "n/a",
      status: "Legacy: merged into A2A (Aug 2025)",
      useCase: "Use A2A instead"
    },
    { 
      protocol: "A2A (Agent2Agent)", 
      developer: "AAIF (Linux Foundation)",
      pattern: "Agent-to-agent tasks",
      transport: "Multiple transports (1.0)",
      status: "1.0 (Mar 2026); 1.1 in RC",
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
      protocol: "AutoGen Messages (legacy)", 
      developer: "Microsoft",
      pattern: "Conversational",
      transport: "In-process",
      status: "Legacy: AutoGen archived",
      useCase: "Migrate to Microsoft Agent Framework"
    },
  ];

  const mcpFeatures = [
    { feature: "Tool Discovery", description: "Agents dynamically discover available tools at runtime" },
    { feature: "Resource Access", description: "Standardized URIs for data and context (files, APIs, databases)" },
    { feature: "Prompt Templates", description: "Reusable prompt patterns exposed by servers" },
    { feature: "Schema Validation", description: "JSON Schema for input/output validation" },
    { feature: "Versioning", description: "Date-stamped spec versions (current: 2026-07-28); protocol version sent per request in _meta; features get at least 12 months notice before removal" },
    { feature: "Discovery", description: "Mandatory server/discover call replaces the old initialize handshake" },
    { feature: "Security", description: "OAuth-based authorization; Enterprise-Managed Authorization extension. Tool annotations are hints, not enforcement" },
    { feature: "Extensions", description: "MCP Apps (UI), Enterprise-Managed Authorization, file transfer work" },
  ];

  return (
    <PageLayout>
      <ContentPage
        title="Standardized Communication Protocols"
        subtitle="MCP for tools, A2A for agent-to-agent calls: how the two standards work as of December 2026 and what to ask of vendors."
        badge="Advanced Topic"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced/memory" },
          { label: "Communication Protocols", href: "/advanced/protocols" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Protocol status refreshed to December 6, 2026: MCP 2026-07-28, A2A 1.0, Agentic AI Foundation.</span>
        </div>
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2" data-testid="heading-overview">
            The Decision in One Screen <NewBadge kind="updated" />
          </h2>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-purple-500/30 bg-purple-500/5" data-testid="card-interoperability">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Network className="w-8 h-8 text-purple-400" />
                  <h3 className="font-semibold">MCP for tools and context</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Write each integration once as an MCP server and reuse it across agents and vendors. Ask vendors which MCP spec version they support (current: 2026-07-28).
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5" data-testid="card-ecosystem">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-8 h-8 text-blue-400" />
                  <h3 className="font-semibold">A2A only across boundaries</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Use A2A 1.0 when agents belong to different teams or vendors. Inside one codebase, subagents in your framework are simpler and cheaper.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5" data-testid="card-security">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-8 h-8 text-green-400" />
                  <h3 className="font-semibold">Neither is a security control</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Protocols carry identity and intent; they do not enforce it. Per-agent identity and a policy engine outside the model do.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Protocol Comparison */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRightLeft className="w-6 h-6 text-cyan-400" />
            Protocol Comparison <NewBadge kind="updated" />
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
                        <Badge className={`text-xs ${p.status.startsWith('Legacy') ? 'bg-muted text-muted-foreground' : p.status === 'Mature' ? 'bg-green-500/20 text-green-300' : 'bg-blue-500/20 text-blue-300'}`}>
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
            Model Context Protocol (MCP) <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-4">
            MCP won the tool-integration layer. Anthropic donated it to the Agentic AI Foundation (AAIF) under the Linux Foundation
            on December 9, 2025, so it is now vendor-neutral, with an open SEP (proposal) process and a predictable release cycle announced November 11, 2026.
          </p>
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">Current spec: 2026-07-28 (stateless) <NewBadge /></CardTitle>
            </CardHeader>
            <CardContent>
              <FeatureList features={[
                "Removes the initialize handshake and the session header: each request stands alone",
                "Adds a mandatory server/discover call for capabilities",
                "Carries the protocol version per request in _meta",
                "Formal feature-deprecation policy with at least 12 months notice",
                "Extensions: MCP Apps (UI), Enterprise-Managed Authorization, file transfer work"
              ]} />
              <p className="text-xs text-muted-foreground mt-3">
                Earlier spec versions (2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25) are superseded. Stateless servers are easier to load-balance and scale behind ordinary HTTP infrastructure.
              </p>
            </CardContent>
          </Card>
          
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
                      "Capabilities returned by server/discover"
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
                      "Protocol version on every request"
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
                      "stdio: local processes",
                      "Streamable HTTP: remote servers",
                      "HTTP+SSE: legacy transport",
                      "WebSocket: not a standard MCP transport"
                    ]} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="server">
              <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={mcpServerCode} language="python" title="MCP Server Example" /></div>
            </TabsContent>
            
            <TabsContent value="client">
              <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={mcpClientCode} language="python" title="MCP Client Example" /></div>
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
                  <h4 className="font-semibold mb-2 flex flex-wrap items-center gap-2">Where MCP Stands, December 2026 <NewBadge kind="updated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    MCP is the default way to connect agents to tools. LangGraph 1.2 has built-in MCP, the Claude Agent SDK supports it,
                    and Amazon Bedrock AgentCore Gateway accepts MCP targets. The planning question is no longer whether to adopt MCP but
                    how to govern which MCP servers your agents may call.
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
            Agent2Agent (A2A) Protocol <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            A2A lets an agent hand a task to another agent built on a different framework or run by another team. Version 1.0 shipped in March 2026
            (signed Agent Cards, multi-tenancy, multiple transports), 1.0.1 followed in May, and 1.1 is in release candidate. A2A moved into the
            Agentic AI Foundation in August 2026, alongside MCP. The project reports more than 150 supporting organizations.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">A2A 1.0 Building Blocks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Signed Agent Cards</h4>
                    <p className="text-xs text-muted-foreground">A published, signed description of an agent so callers can verify who they are delegating to</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Tasks and task states</h4>
                    <p className="text-xs text-muted-foreground">Includes input-required and auth-required, which are the human-in-the-loop and authorization hooks</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Multi-tenancy</h4>
                    <p className="text-xs text-muted-foreground">One agent endpoint can serve several tenants</p>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">Multiple transports</h4>
                    <p className="text-xs text-muted-foreground">Not tied to a single wire protocol</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">When A2A Is Actually Needed</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "The other agent is owned by another team, vendor or company",
                  "The other agent runs on a different framework or cloud",
                  "You need to verify the remote agent's identity (signed card)",
                  "Inside one codebase, plain subagents or function calls are simpler",
                  "If the remote side only exposes tools, MCP is the better fit",
                  "Treat every remote agent's output as untrusted input"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={a2aCode} language="python" title="A2A 1.0 Task Flow (illustrative)" /></div>
        </section>

        {/* ACP: legacy note */}
        <section className="mb-12">
          <Card className="border-border/50 bg-muted/20" data-testid="card-acp-legacy">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 flex-wrap">
                <Layers className="w-6 h-6 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-[200px]">
                  <h3 className="font-semibold mb-2 flex flex-wrap items-center gap-2">
                    Legacy: Agent Communication Protocol (ACP) <NewBadge kind="updated" />
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ACP (legacy) was a separate agent-to-agent protocol. It merged into A2A in August 2025, so earlier
                    material that presents ACP as a live alternative is out of date. If a vendor still pitches an ACP
                    integration, ask for its A2A 1.0 plan.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Identity and telemetry around the protocols */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Identity and Telemetry Around the Protocols <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Agent identity building blocks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  There is no single agent-identity standard yet. Implementations combine existing pieces (single source):
                </p>
                <FeatureList features={[
                  "OAuth 2.1 with PKCE",
                  "Resource indicators (RFC 8707) to scope tokens to one server",
                  "Token exchange (RFC 8693) for delegation",
                  "IETF on-behalf-of draft for agents"
                ]} />
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Telemetry</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  OpenTelemetry GenAI semantic conventions define agent spans such as <code>invoke_agent</code> and
                  <code> execute_tool</code>. They are widely emitted but still at Development status, not Stable, so expect
                  attribute names to change. Ask vendors which version they emit.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Security Considerations */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-red-400" />
            Security Considerations <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-4">
            The OWASP Top 10 for Agentic Applications (2026) ranks Agent Goal Hijack first: indirect prompt injection arriving through emails,
            documents, tickets and tool outputs. Model hardening alone does not solve it. Enforce policy outside the model.
          </p>
          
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
                  "Scope tool permissions narrowly (least privilege)",
                  "Enforce tool policy outside the agent (for example AgentCore Policy, Cedar)",
                  "Require human approval for high-risk actions"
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
                  "Trusting unvalidated tool outputs (indirect prompt injection)",
                  "Treating MCP tool annotations as enforcement (they are hints)",
                  "Tool poisoning: a malicious or altered tool description",
                  "Over-broad OAuth scopes on MCP servers",
                  "Unpinned third-party MCP servers whose tool descriptions can change",
                  "Using A2A inside one codebase where subagents suffice",
                  "One shared service identity for every agent"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* When to Use */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">When to Use Each Protocol <NewBadge kind="updated" /></h2>
          
          <div className="space-y-4">
            <Card className="border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 flex-wrap">
                  <Badge className="bg-purple-500/20 text-purple-300 shrink-0">MCP</Badge>
                  <div className="flex-1 min-w-[200px]">
                    <p className="text-muted-foreground mb-2">Connecting any agent to tools and data; the vendor-neutral standard governed by AAIF</p>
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
                    <p className="text-muted-foreground mb-2">Delegating tasks to agents owned by other teams or vendors, across frameworks (A2A 1.0, AAIF)</p>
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
