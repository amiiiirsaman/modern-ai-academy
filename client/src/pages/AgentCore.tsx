import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, Shield, Database, Key, Globe, Brain, Wrench, Activity, Zap, CheckCircle } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";

export default function AgentCore() {
  const runtimeConfigCode = `from bedrock_agentcore.runtime import BedrockAgentCoreApp

app = BedrockAgentCoreApp()

@app.entrypoint
def agent_handler(payload):
    user_input = payload.get("prompt")
    # Your agent logic (Strands, LangGraph, Claude Agent SDK, etc.)
    return {"result": run_agent(user_input)}

if __name__ == "__main__":
    app.run()

# Deploy with the AgentCore CLI; VPC, scaling and identity are runtime
# configuration, not code. Check calls against the current bedrock-agentcore SDK docs.`;

  const toolsCode = `from strands import Agent, tool

@tool
def query_claims(member_id: str) -> dict:
    """Return open claims for a member (read-only)."""
    return {"claims": [...]}

# Placeholder: copy the exact model ID from the Bedrock console
MODEL_ID = "<your-bedrock-model-id>"

agent = Agent(model=MODEL_ID, tools=[query_claims])

# Shared tools (APIs, Lambda functions, MCP servers) belong behind
# AgentCore Gateway so every agent gets the same auth and policy checks.`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Bedrock AgentCore"
        subtitle="AWS's managed platform for running, securing and operating AI agents in production, under the AWS BAA."
        badge="Production Runtime"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/agentcore" },
          { label: "AgentCore", href: "/services/agentcore" },
        ]}
      >
        <TLDRBox points={[
          "AgentCore is the production runtime for deploying and operating AI agents",
          "Works with any framework (Strands, LangGraph, CrewAI, Microsoft Agent Framework, Claude Agent SDK, etc.)",
          "Three core jobs: Deploy & Run Securely, Operate at Scale, Observe & Improve",
          "Provides managed memory, a tool and MCP gateway, identity, policy and evaluations; it is not a model router"
        ]} />

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Updated for AWS re:Invent 2026 (Nov 30 to Dec 4, 2026).</span>
        </div>

        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4" data-testid="section-agentcore-2026">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">AgentCore in December 2026 <NewBadge /></h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Capability</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Status</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Runtime, Memory, Gateway, Identity, Observability, Code Interpreter, Browser", "GA", "2025-10-13"],
                  ["AgentCore Policy (Cedar-based, enforced outside agent code)", "GA", "2026-03-03"],
                  ["AgentCore Evaluations", "GA", "2026-03-31"],
                  ["AgentCore harness (config-defined agents)", "GA", "2026-06-17"],
                  ["Optimization: recommendations and A/B testing", "GA", "2026-06-17"],
                  ["Web Search on AgentCore; Bedrock Guardrails integrated into AgentCore policy", "Announced (status not stated)", "2026-06-17"],
                  ["Memory fine-grained access control (episodic memory, tenant-partitioned access)", "Available", "2026-08-28"],
                  ["AgentCore connections (simpler external tool integration)", "Preview", "Nov 2026"],
                  ["AgentCore fleet cost visibility", "Announced (status not stated)", "Dec 2026"],
                  ["AWS IAM for agents (per-agent identity in IAM policies and CloudTrail; works with AgentCore Runtime and Gateway)", "Preview", "2026-12-01"],
                  ["AWS Greenlight (natural-language rules compiled to deterministic rules, enforced outside the agent)", "Preview", "2026-12-01"],
                  ["Claude Managed Agents for Amazon Bedrock (AWS-operated Anthropic harness in your account)", "Preview", "2026-12-02"],
                ].map(([cap, status, date]) => (
                  <tr key={cap} className="border-b border-border/50">
                    <td className="py-2 px-3 text-muted-foreground">{cap}</td>
                    <td className="py-2 px-3 text-foreground">{status}</td>
                    <td className="py-2 px-3 text-muted-foreground">{date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FeatureList features={[
            "New agent builds on AWS start on AgentCore, not Amazon Bedrock Agents Classic (legacy name: Bedrock Agents), which is reported to be in maintenance (secondary source; confirm with AWS)",
            "AgentCore is on the AWS HIPAA eligible services list; Greenlight, Bedrock Gateway and Claude Managed Agents are not yet listed, so keep PHI off them",
            "How Greenlight relates to AgentCore Policy and Guardrails Automated Reasoning checks is not stated by AWS (unverified)",
            "Pin model IDs and read each Bedrock model card's end-of-life date; plan migrations at least 6 months ahead",
          ]} />
          <div className="mt-4 grid gap-4 md:grid-cols-2" data-testid="agentcore-pricing-when-not">
            <div className="rounded-md border border-border/60 p-3">
              <h3 className="font-semibold text-foreground mb-1 flex flex-wrap items-center gap-2">Pricing model <NewBadge /></h3>
              <p className="text-sm text-muted-foreground">Consumption-based per component (Runtime, Gateway, Memory, Identity, Observability); AWS has not published a single bundle price, so model cost per completed task from a pilot. Fleet cost visibility was announced in Dec 2026 for chargeback per agent and team.</p>
            </div>
            <div className="rounded-md border border-border/60 p-3">
              <h3 className="font-semibold text-foreground mb-1 flex flex-wrap items-center gap-2">When not to use AgentCore <NewBadge /></h3>
              <FeatureList features={[
                "Fixed, known steps: that is a workflow, so use Step Functions",
                "Claude-only agent where you want AWS to operate the harness: Claude Managed Agents for Bedrock (preview, not on the HIPAA list, so no PHI yet)",
                "Existing Bedrock Agents Classic estates: maintain them, but start nothing new there",
              ]} />
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Agent Lifecycle on AgentCore <NewBadge kind="updated" /></h2>
          <p className="text-muted-foreground mb-6">
            How a typical agent moves from idea to production runtime:
          </p>
          
          <div className="space-y-4">
            {[
              { step: "1", title: "Develop locally", desc: "Define your agent using Strands, LangGraph, Microsoft Agent Framework, or other SDKs. Implement tools, prompts, and basic RAG/memory behavior." },
              { step: "2", title: "Wrap in a handler", desc: "Create a function (e.g., agent_handler(payload)) that takes a request and returns a JSON response." },
              { step: "3", title: "Configure", desc: "Use the AgentCore CLI to set runtime options (network, VPC), attach inbound identity (OIDC or IAM), and register shared tools behind the Gateway." },
              { step: "4", title: "Deploy and expose", desc: "Deploy to AgentCore Runtime (dev, staging, prod), or define the agent in configuration with the harness, and call it through its runtime endpoint from front ends, workflows or other agents." },
              { step: "5", title: "Observe & improve", desc: "Use logs, traces, metrics, and evaluators to tune prompts, tools, and models. Update agents and roll back safely with versioned deployments." }
            ].map((item) => (
              <Card key={item.step} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                      <span className="text-purple-400 font-bold text-sm">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Core Pillars</h2>
          
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  1. Deploy & Run Securely
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Serverless Agent Runtime</h4>
                    <FeatureList features={[
                      "Pay-per-use; no servers to manage",
                      "Scales with demand; set concurrency limits and test at your expected peak",
                      "VPC integration for private resources"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Security & Identity</h4>
                    <FeatureList features={[
                      "IAM integration; per-agent identity via IAM for agents (preview)",
                      "Session isolation per user in the runtime"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  2. Operate at Scale
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Auto-scaling Runtime</h4>
                    <FeatureList features={[
                      "MicroVM infrastructure for LLM workloads",
                      "Configurable concurrency & timeouts"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Deployment Workflow</h4>
                    <FeatureList features={[
                      "Code or container, deployed with the AgentCore CLI",
                      "Harness option: define an agent in configuration (GA 2026-06-17)"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  3. Observe & Improve
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Monitoring & Tracing</h4>
                    <FeatureList features={[
                      "Distributed tracing across LLM calls",
                      "Dashboards for latency, errors, tokens"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Evaluation & Feedback</h4>
                    <FeatureList features={[
                      "AgentCore Evaluations (GA 2026-03-31): offline and online",
                      "Recommendations and A/B testing (GA 2026-06-17)"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Core Services</h2>
          <p className="text-muted-foreground mb-4">Six components: Runtime, Gateway, Memory, Tools (Code Interpreter, Browser, Web Search), Identity and Observability. Policy and Evaluations are covered below.</p>
          
          <Tabs defaultValue="runtime" className="mb-6">
            <TabsList className="mb-4 flex-wrap" data-testid="tabs-core-services">
              <TabsTrigger value="runtime" data-testid="tab-runtime">Runtime</TabsTrigger>
              <TabsTrigger value="gateway" data-testid="tab-gateway">Gateway</TabsTrigger>
              <TabsTrigger value="memory" data-testid="tab-memory">Memory</TabsTrigger>
              <TabsTrigger value="tools" data-testid="tab-tools">Tools</TabsTrigger>
              <TabsTrigger value="identity" data-testid="tab-identity">Identity</TabsTrigger>
              <TabsTrigger value="observability" data-testid="tab-observability">Observability</TabsTrigger>
            </TabsList>
            
            <TabsContent value="runtime">
              <Card className="border-orange-500/30 bg-orange-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Server className="w-5 h-5 text-orange-400" />
                    Runtime: Where Agents Execute
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    A serverless execution environment similar to Lambda but tuned for agent workloads:
                  </p>
                  <FeatureList features={[
                    "Session-isolated execution for long-running agent work",
                    "Framework-agnostic: wrap any agent in one entrypoint",
                    "Scaling is managed by the service, not by your code"
                  ]} />
                </CardContent>
              </Card>
              <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={runtimeConfigCode} language="python" title="Minimal AgentCore Runtime entrypoint" /></div>
            </TabsContent>
            
            <TabsContent value="gateway">
              <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" />
                    Gateway: How Agents Are Reached
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore Gateway is a tool gateway, not a model router. It exposes your APIs, Lambda functions and MCP servers to agents as MCP tools, with authentication on both sides. <NewBadge kind="updated" />
                  </p>
                  <FeatureList features={[
                    "Converts OpenAPI specs and Lambda functions into MCP tools",
                    "Fronts existing MCP servers as targets",
                    "Applies inbound auth and outbound credentials per tool; AgentCore Policy decides which calls are allowed",
                    "Model choice and spend caps live elsewhere: Bedrock smart routing and Bedrock Gateway (both gated preview)"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="memory">
              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    Memory: What Agents Remember
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore Memory is managed storage (GA October 2025); you do not bring a vector database. <NewBadge kind="updated" />
                  </p>
                  <FeatureList features={[
                    "Short-term: session events for the current conversation",
                    "Long-term: extracted facts, preferences and summaries across sessions",
                    "Episodic memory and fine-grained, Cedar-governed, tenant-partitioned access (2026-08-28)",
                    "Risk: memory poisoning. An injected instruction written to long-term memory persists, so validate writes and isolate by namespace"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="tools">
              <Card className="border-green-500/30 bg-green-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-green-400" />
                    Tools: How Agents Affect the World
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Built-in managed tools plus your own tools, defined in the agent framework and shared through the Gateway.
                  </p>
                  <FeatureList features={[
                    "Built-in: Code Interpreter, Browser, Web Search",
                    "Custom: framework tools (for example Strands @tool) or Gateway targets",
                    "Protocols: MCP for tools; A2A 1.0 for agent-to-agent across team boundaries"
                  ]} />
                </CardContent>
              </Card>
              <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={toolsCode} language="python" title="A Strands tool on AgentCore" /></div>
            </TabsContent>
            
            <TabsContent value="identity">
              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Key className="w-5 h-5 text-yellow-400" />
                    Identity & Security: Who Agents Act As
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore integrates with enterprise identity providers and IAM so agents act within defined permission boundaries.
                  </p>
                  <div className="mb-4 rounded-md border border-emerald-500/40 bg-emerald-500/5 p-3">
                    <div className="mb-2"><NewBadge /></div>
                    <p className="text-sm text-muted-foreground">
                      AWS IAM for agents (preview, 2026-12-01) gives each agent or workload its own verifiable identity alongside IAM roles, usable in IAM policies and visible in CloudTrail. It works with EKS, AgentCore Runtime and AgentCore Gateway in all commercial Regions; IAM Credential Broker is also in preview. This answers "which agent did this" in access reviews.
                    </p>
                  </div>
                  <FeatureList features={[
                    "Inbound: OIDC from Okta, Microsoft Entra or Amazon Cognito authenticates the caller",
                    "Outbound: a token vault holds OAuth credentials so the agent calls tools on the user's behalf without seeing secrets",
                    "IAM roles and policies still protect backend resources"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="observability">
              <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    Observability: What You See
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    AgentCore Observability emits OpenTelemetry traces into CloudWatch, so you instrument once and use the existing ops tool.
                  </p>
                  <FeatureList features={[
                    "Traces for each model call, tool call and agent step (OpenTelemetry GenAI conventions are still Development status)",
                    "CloudWatch Observations (preview) adds agent views; fleet cost visibility supports chargeback",
                    "Pair traces with AgentCore Evaluations on sampled production sessions"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Shield className="w-6 h-6 text-rose-400" />
            Policy & Agent Governance <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            AgentCore Policy (GA 2026-03-03) is a Cedar-based policy engine that sits outside agent code, so a prompt-injected agent cannot rewrite its own limits. Bedrock Guardrails is now integrated into AgentCore policy (2026-06-17). For rules that must be provably followed (claims, prior authorization), pilot AWS Greenlight (preview); never rely on prompt instructions alone.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-rose-500/30 bg-rose-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Behavioral Boundaries</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Allowed tools and actions per agent",
                  "Data access boundaries and redaction rules",
                  "Required output formats for downstream systems"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Compliance Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policy decisions logged for audit",
                  "Enforced on every tool call, outside the model",
                  "Keep PHI on HIPAA-listed services only (AgentCore is listed)"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-amber-500/30 bg-amber-500/5">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">Example:</span> A claims-status agent may read claims and draft member letters, but cannot change adjudication, issue a denial or export member files. Denials route to a human reviewer. Policy logs every decision.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4" data-testid="section-tenant-isolation">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-emerald-400" />
            Tenant Isolation for Multi-Client Agents <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-4">
            A consultancy running agents for several health plan clients must prove one client's PHI can never reach another's agent. Pick the model per client contract, not per project.
          </p>
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Silo: account or runtime per client</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Separate AWS account (or at least a separate Runtime) per client",
                  "Fits: PHI workloads, client-owned builds, contracts that require physical separation or client-held keys",
                  "Cost: more accounts to run; use AWS Organizations and shared deployment pipelines",
                ]} />
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Pool: shared runtime, partitioned data</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Shared Runtime; AgentCore Memory namespaces partitioned per tenant with fine-grained access (2026-08-28)",
                  "Per-tenant AgentCore Policy and per-tenant credentials in Identity",
                  "Fits: de-identified or non-PHI accelerators, internal tools, early pilots",
                ]} />
              </CardContent>
            </Card>
          </div>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">For PHI, in either model:</span> run Runtime in a VPC with private endpoints and no public data path, use customer-managed KMS keys per client, and include cross-tenant leakage tests in the evaluation suite.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-400" />
            AI-Ready Storage for RAG & Memory
          </h2>
          <p className="text-muted-foreground mb-6">
            For large-scale RAG and agent memory, AgentCore integrates with S3 Vectors (GA 2025-12-02) and Knowledge Bases. For simple enterprise RAG, start with Amazon Bedrock Managed Knowledge Base (fully managed, GA 2026-06-17) before hand-assembling a vector store.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">S3 Vectors</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "GA 2025-12-02 in 14 Regions; integrates with Bedrock Knowledge Bases",
                  "Lowest-cost option at large scale when latency can be relaxed",
                  "Choose OpenSearch when you need high QPS or hybrid search"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Knowledge Bases (Amazon Bedrock)</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Managed ingestion, chunking, embeddings, and vector search",
                  "Built-in connectors and metadata filters",
                  "Enterprise knowledge integration"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">When to Use AgentCore</h2>
          <Card className="border-green-500/30 bg-green-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                When to Use AgentCore
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FeatureList features={[
                "The path varies per request, so a model must choose steps (otherwise use a workflow)",
                "You need per-agent identity, policy outside the model, evaluations and traces under the AWS BAA"
              ]} />
            </CardContent>
          </Card>
        </section>

        <p className="mb-12 text-sm text-muted-foreground" data-testid="link-foundation">
          For the cloud-neutral layered platform view (clients, orchestration, runtime, data, operations), see <a href="/architecture/foundation" className="text-primary underline">Foundation Architecture</a>.
        </p>
      </ContentPage>
    </PageLayout>
  );
}
