import type { ComponentProps } from "react";
import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Network, Brain, Wrench, Bot, Shield, Zap, Database, Lock, Key, Eye, Filter, DollarSign, Search, Globe, Server, Cloud } from "lucide-react";

const litellmCode = `# LiteLLM SDK call: one API across providers
from litellm import completion

response = completion(
    model="bedrock/<your-claude-sonnet-5-5-bedrock-model-id>",  # placeholder: copy from the Bedrock console
    messages=[{"role": "user", "content": "Hello!"}],
    # Fallback to alternative models if the primary fails
    fallbacks=["bedrock/<your-nova-2-lite-or-ergo-model-id>"],
    # Tags used for cost attribution in the proxy's spend logs
    metadata={"user_id": "user_123", "team": "claims-analytics"},
    # Caps the length of this one answer; it is NOT a rate limit or a budget
    max_tokens=1000,
)`;

const litellmProxyCode = `# LiteLLM proxy config.yaml: limits live in the proxy, not in the app
model_list:
  - model_name: claude-sonnet
    litellm_params:
      model: bedrock/<your-claude-sonnet-5-5-bedrock-model-id>
      rpm: 300          # requests per minute for this deployment
      tpm: 400000       # tokens per minute for this deployment

general_settings:
  master_key: os.environ/LITELLM_MASTER_KEY
  database_url: os.environ/DATABASE_URL   # spend tracking per key and team

# Per-team budgets and rate limits are set when you create the team or key, e.g.
# POST /team/new {"team_alias": "client-a", "max_budget": 500, "budget_duration": "30d",
#                 "rpm_limit": 100, "tpm_limit": 200000}`;

const gatewayTargetCode = `{
  "name": "claims-tools",
  "targetConfiguration": {
    "mcp": {
      "lambda": {
        "lambdaArn": "arn:aws:lambda:us-east-1:<account-id>:function:claims-tools",
        "toolSchema": {
          "inlinePayload": [
            {
              "name": "get_claim_status",
              "description": "Read-only. Return status and pend reason for one claim.",
              "inputSchema": {
                "type": "object",
                "properties": { "claim_id": { "type": "string" } },
                "required": ["claim_id"]
              }
            }
          ]
        }
      }
    }
  },
  "credentialProviderConfigurations": [
    { "credentialProviderType": "GATEWAY_IAM_ROLE" }
  ]
}`;

const agentCardCode = `// A2A 1.0 Agent Card, served at /.well-known/agent-card.json
{
  "name": "Medical Policy Agent",
  "description": "Answers coverage questions from the plan's published medical policies, with citations.",
  "version": "2.3.0",
  "supportedInterfaces": [
    { "url": "https://agents.example.com/a2a/v1", "protocolBinding": "JSONRPC", "protocolVersion": "1.0" }
  ],
  "capabilities": { "streaming": true, "pushNotifications": false },
  "securitySchemes": {
    "corp-oidc": { "openIdConnectSecurityScheme": { "openIdConnectUrl": "https://login.example.com/.well-known/openid-configuration" } }
  },
  "defaultInputModes": ["text/plain"],
  "defaultOutputModes": ["text/plain", "application/json"],
  "skills": [
    { "id": "coverage-lookup", "name": "Coverage lookup", "description": "Find the policy and criteria for a procedure code.", "tags": ["medical-policy"] }
  ],
  "signatures": [ { "protected": "<JWS header>", "signature": "<JWS signature>" } ]
}`;

// ContentPage wraps children in .prose, whose pre styles give code a dark background in light mode.
function GatewayCode(props: ComponentProps<typeof CodeBlock>) {
  return (
    <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words">
      <CodeBlock {...props} />
    </div>
  );
}

export default function Gateways() {
  return (
    <PageLayout>
      <ContentPage
        title="Gateway Patterns"
        subtitle="Gateways are where you enforce identity, policy, spend and logging between agents and the models, tools and other agents they call."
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
            An agent's own instructions can be overridden by a prompt injection; a gateway cannot. Put identity, policy, budgets and audit logs in the gateway, between agents and the models, tools and other agents they call.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { icon: Shield, label: "Security", desc: "Centralized access control" },
              { icon: Zap, label: "Performance", desc: "Load balancing and caching" },
              { icon: Database, label: "Governance", desc: "Policy enforcement and audit" }
            ].map((item) => (
              <Card key={item.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <item.icon className="w-8 h-8 text-purple-400 shrink-0" />
                    <h4 className="font-medium">{item.label}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12" data-testid="section-gateway-products">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Gateway Products in December 2026 <NewBadge /></h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Gateway type</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">What it does</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["AgentCore Gateway (AWS)", "Tool", "GA (Oct 2025); HIPAA eligible as part of AgentCore", "Turns APIs (OpenAPI) and Lambda into MCP tools; semantic tool search; OAuth to targets"],
                  ["AgentCore Policy (AWS)", "Tool policy", "GA 2026-03-03", "Cedar rules evaluated at the gateway for every tool call, outside the agent's code"],
                  ["Amazon Bedrock Gateway (AWS)", "Model", "Gated preview (2026-12-01); not HIPAA eligible yet", "Dollar spend limits per user, group or IAM role across Bedrock models; smart routing within a model family"],
                  ["AWS IAM for agents", "Identity", "Preview (2026-12-01)", "Each agent gets its own identity, usable in IAM policies and visible in CloudTrail"],
                  ["Agent Gateway (Google Cloud)", "Tool and agent", "Announced 2026-04-22", "Gateway on Gemini Enterprise Agent Platform with Agent Identity and Agent Registry"],
                  ["Unity AI Gateway (Databricks)", "Model and tool", "Announced June 2026; GA status to confirm", "Governs model and MCP traffic under Unity Catalog permissions"],
                  ["LiteLLM (open source)", "Model", "Self-hosted", "One API across providers, budgets and rate limits per key and team; you run and patch it"],
                ].map(([p, t, st, d]) => (
                  <tr key={p} className="border-b border-border/50 align-top">
                    <td className="py-3 px-4 font-medium text-foreground">{p}</td>
                    <td className="py-3 px-4 text-muted-foreground">{t}</td>
                    <td className="py-3 px-4 text-muted-foreground">{st}</td>
                    <td className="py-3 px-4 text-muted-foreground">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12" data-testid="section-gateway-hipaa">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Gateways Under HIPAA <NewBadge />
          </h2>
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <FeatureList features={[
                "The PHI boundary sits at the gateway: redact PHI from request and response logs, and keep PHI out of prompt caches and third-party proxies that are not under a BAA",
                "Set spend caps per client engagement and per team, so one runaway agent cannot consume another client's budget",
                "Bedrock Gateway, AWS Greenlight and other preview features are not on the AWS HIPAA eligible list (updated 2026-11-16): keep them away from PHI until listed",
                "A self-hosted proxy such as LiteLLM is your own system to secure, patch and audit; for a regulated client, weigh it against managed options (AgentCore Gateway, and Bedrock Gateway once it is GA and eligible)",
              ]} />
            </CardContent>
          </Card>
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
                  <CardTitle className="text-xl">LLM Gateway <NewBadge kind="updated" /></CardTitle>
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
              
              <GatewayCode code={litellmCode} language="python" title="LiteLLM SDK Example" />
              <GatewayCode code={litellmProxyCode} language="yaml" title="Budgets and Rate Limits in the Proxy" />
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
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Tool Gateway <NewBadge kind="updated" /></h2>
          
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
                Manages agent access to tools over MCP. Current MCP spec: 2026-07-28 (stateless, with a mandatory server/discover call), governed by the Agentic AI Foundation (AAIF) under the Linux Foundation. MCP tool annotations such as read-only or destructive are hints from the server, not enforcement, so the gateway must enforce policy.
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
                    "MCP spec 2026-07-28",
                    "Schema validation",
                    "Policy check per call (Cedar)",
                    "12-month deprecation window"
                  ]} />
                </div>
              </div>
              
              <GatewayCode code={gatewayTargetCode} language="json" title="AgentCore Gateway Lambda Target (create_gateway_target body)" />
              <p className="text-sm text-muted-foreground">
                Agents see this tool on the gateway's MCP endpoint, prefixed with the target name. An OpenAPI spec can be a target the same way, and AgentCore Policy (Cedar) checks each call before it reaches the Lambda.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">A2A Gateway (Agent-to-Agent) <NewBadge kind="updated" /></h2>
          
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
                A2A connects agents owned by different teams or vendors. A2A 1.0 shipped in March 2026 (signed Agent Cards, multi-tenancy, multiple transports); v1.0.1 followed in May 2026, and the project moved into AAIF in August 2026. Each agent publishes an Agent Card that says what it can do and how to authenticate. Use A2A across team or vendor boundaries; inside one system, subagents are simpler.
              </p>
              
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Search className="w-4 h-4 text-cyan-400" />
                    Agent Discovery
                  </h4>
                  <FeatureList features={[
                    "Agent Cards at /.well-known/agent-card.json",
                    "Agent registry (e.g. Google Agent Registry)",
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
                    "Signed Agent Cards (JWS)",
                    "Auth per securitySchemes (OIDC, OAuth)",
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
              
              <GatewayCode code={agentCardCode} language="json" title="A2A 1.0 Agent Card" />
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
                  "Use Bedrock Guardrails for content filtering and AgentCore Policy for tool calls"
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
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Implementation Tips <NewBadge kind="updated" /></h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Quick Wins
                  </h4>
                  <FeatureList features={[
                    "Put tools behind AgentCore Gateway and Cedar policy before adding more agents",
                    "Use AgentCore Identity for OAuth to downstream systems",
                    "Tag every request with client, team and agent for cost allocation",
                    "Choose managed (AgentCore Gateway, Bedrock Gateway when GA) or self-hosted (LiteLLM) deliberately"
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
                    "AgentCore Observability and CloudWatch for monitoring",
                    "OpenTelemetry (AWS Distro for OpenTelemetry) for distributed tracing"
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
