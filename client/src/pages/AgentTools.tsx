import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Database, Cpu, Globe, Brain, Settings, Shield, Search, Code, Zap, Server, Key, Cloud, Wrench } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function AgentTools() {
  return (
    <PageLayout>
      <ContentPage
        title="Agent Tools"
        subtitle="What an agent can read, compute and change is set by its tools. This page covers tool categories, MCP, the design decisions that keep tools safe, and a payer example."
        badge="Capabilities"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agentic AI", href: "/agentic" },
          { label: "Agent Tools", href: "/services/tools" },
        ]}
      >
        <TLDRBox points={[
          "Tools give agents the ability to read data, compute, and interact with external systems",
          "MCP (spec 2026-07-28, under the Linux Foundation's AAIF) is the standard way to expose tools to any agent",
          "Separate read tools from write tools; writes get least privilege, policy outside the model and human approval",
          "Tool output is untrusted input: indirect prompt injection is the top agent risk (OWASP Agentic ASI01)",
          "Any tool that touches PHI runs on HIPAA-eligible services under the BAA; preview services stay out"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Tool Categories (Mental Model First)</h2>
          <p className="text-muted-foreground mb-6">
            Think in terms of capability categories; each category can be implemented with different cloud services.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="w-5 h-5 text-cyan-400" />
                  1. Data Access & Retrieval
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents read and interpret data from knowledge bases, databases, and documents.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">search_kb</Badge>
                  <Badge variant="outline" className="text-xs mr-1">query_database</Badge>
                  <Badge variant="outline" className="text-xs">read_document</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-orange-400" />
                  2. Computation & Transformation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents compute, transform, and process data beyond simple LLM math.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">calculate_quote</Badge>
                  <Badge variant="outline" className="text-xs mr-1">run_python</Badge>
                  <Badge variant="outline" className="text-xs">parse_csv</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  3. External Systems & APIs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that connect agents to business systems and third-party APIs.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">call_api</Badge>
                  <Badge variant="outline" className="text-xs mr-1">create_ticket</Badge>
                  <Badge variant="outline" className="text-xs">run_rpa_flow</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-5 h-5 text-green-400" />
                  4. Model & ML Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Tools that let agents call other models or ML workflows.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">call_vision_model</Badge>
                  <Badge variant="outline" className="text-xs mr-1">embed_text</Badge>
                  <Badge variant="outline" className="text-xs">start_training_job</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  5. Utility & Orchestration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Cross-cutting tools for state, scheduling, and control.
                </p>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs mr-1">save_memory</Badge>
                  <Badge variant="outline" className="text-xs mr-1">start_workflow</Badge>
                  <Badge variant="outline" className="text-xs">get_secret</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" data-testid="section-mcp">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Zap className="w-6 h-6 text-cyan-400" />
            MCP: The Standard Tool Interface <NewBadge />
          </h2>
          <p className="text-muted-foreground mb-6">
            In December 2026 most enterprise tools reach agents through the Model Context Protocol (MCP). Write a tool once as an MCP server and any MCP-capable agent (Strands, Claude Agent SDK, LangGraph, ADK, OpenAI Agents SDK) can use it.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Where the standard stands</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Current spec: 2026-07-28. Stateless: no initialize handshake or session header; a mandatory server/discover call; the protocol version travels with each request",
                  "Formal deprecation policy: a feature stays at least 12 months after it is deprecated",
                  "Governance: Anthropic donated MCP to the Agentic AI Foundation (AAIF) under the Linux Foundation on 2025-12-09; changes go through an open proposal process",
                  "Tool annotations (read-only, destructive) are hints from the server, not enforcement: the gateway or a policy engine must enforce permissions",
                ]} />
              </CardContent>
            </Card>
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Managed MCP tool gateways</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "AWS: AgentCore Gateway turns OpenAPI specs and Lambda functions into MCP tools, with semantic tool search so an agent finds the right tool among many; AgentCore Policy (Cedar) checks each call",
                  "Databricks: Unity Catalog registers and governs MCP servers and tools; Unity AI Gateway fronts model and tool traffic",
                  "Google Cloud: Agent Gateway on Gemini Enterprise Agent Platform",
                  "Azure: Foundry Agent Service tools with Entra Agent ID",
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12" data-testid="section-tool-design">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Wrench className="w-6 h-6 text-purple-400" />
            Agent Tool Design Decisions <NewBadge kind="updated" />
          </h2>
          <p className="text-muted-foreground mb-6">
            The model is rarely the risk. The tools are: they decide what an agent can read, change and leak.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["Separate read tools from write tools", "Reads can run freely. Every write (update, send, pay, submit) is its own tool with its own permission, so policy and approval attach to exactly the risky calls."],
              ["Least privilege per tool and per user", "Scope each tool to the minimum data and actions. Call downstream systems on behalf of the signed-in user (OAuth on-behalf-of, short-lived tokens through AgentCore Identity or Entra Agent ID), never with one shared service account."],
              ["Human approval before writes and high-stakes actions", "Pause the run before the write executes (framework interrupts, LangGraph per-call approvals) and record who approved what. Approval belongs in code, not in the prompt."],
              ["A few clear tools, not many overlapping ones", "Overlapping tools cause wrong picks. Give each tool one job, a precise name and a description that says when not to use it. Use gateway tool search when the catalog grows large."],
              ["Strict schemas", "Strict tool use is GA on Claude (Claude API, Bedrock, Google Cloud, Foundry): arguments are constrained to the schema. Validate again on the server side."],
              ["Treat tool output as untrusted input", "A claim note, fax or ticket can carry instructions. Indirect prompt injection (OWASP Agentic ASI01, goal hijack) and tool misuse (ASI02) are the top agent risks. Defense: least privilege, policy outside the model, approval on writes."],
              ["Sandbox code execution", "run_python and similar tools execute in an isolated sandbox (AgentCore Code Interpreter), never on the agent host, with no network or credentials by default."],
              ["Idempotent writes", "A retry must not create a second ticket or re-pend a claim. Pass an idempotency key on every write tool."],
            ].map(([t, d]) => (
              <Card key={t} className="border-purple-500/30 bg-purple-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{t}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12" data-testid="section-payer-tools">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">
            <Shield className="w-6 h-6 text-green-400" />
            Example: A Health Plan Tool Inventory <NewBadge />
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Tool</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Control</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["check_eligibility(member_id, date)", "Read", "Scoped to the case the user is working; logged"],
                  ["get_claim_history(member_id)", "Read", "Minimum necessary fields only; PHI redacted from traces"],
                  ["retrieve_medical_policy(code, plan)", "Read", "Returns the policy text with version and citation"],
                  ["pend_claim(claim_id, reason)", "Write", "Human approval; idempotency key; Cedar policy limits who and which claims"],
                  ["draft_appeal_letter(case_id)", "Write (draft)", "Creates a draft only; a reviewer edits and sends"],
                  ["update_provider_record(npi, fields)", "Write", "Human approval; field allowlist; full audit trail"],
                ].map(([t, k, c]) => (
                  <tr key={t} className="border-b border-border/50 align-top">
                    <td className="py-3 px-4 font-mono text-xs text-foreground">{t}</td>
                    <td className="py-3 px-4 text-muted-foreground">{k}</td>
                    <td className="py-3 px-4 text-muted-foreground">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Every tool that touches PHI must run on HIPAA-eligible services under the client's BAA. On AWS, Bedrock and AgentCore are on the HIPAA eligible list (updated 2026-11-16); Bedrock Gateway, AWS Greenlight and Claude Managed Agents for Bedrock are not, so keep them away from PHI until they are listed.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Cloud Services by Tool Category <NewBadge kind="updated" /></h2>
          <p className="text-muted-foreground mb-6">
            Where each category of tool usually runs. Pick the cloud the client's data and BAA already sit in.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-orange-400">AWS</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-400">Azure</th>
                  <th className="text-left py-3 px-4 font-semibold text-green-400">GCP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Tool gateway (MCP)</td>
                  <td className="py-3 px-4 text-muted-foreground">AgentCore Gateway (APIs and Lambda as MCP tools)</td>
                  <td className="py-3 px-4 text-muted-foreground">Foundry Agent Service tools, API Management</td>
                  <td className="py-3 px-4 text-muted-foreground">Agent Gateway</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">RAG & vector search</td>
                  <td className="py-3 px-4 text-muted-foreground">Bedrock Managed Knowledge Base (GA 2026-06-17), Knowledge Bases, S3 Vectors, OpenSearch, Aurora pgvector</td>
                  <td className="py-3 px-4 text-muted-foreground">Foundry IQ, Azure AI Search (name unverified), Cosmos DB vectors</td>
                  <td className="py-3 px-4 text-muted-foreground">RAG Engine, Vector Search, AlloyDB/BigQuery</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Model invocation</td>
                  <td className="py-3 px-4 text-muted-foreground">Amazon Bedrock (Claude 5.5 family, Amazon Ergo, Nova 2 Lite, OpenAI and other partner models)</td>
                  <td className="py-3 px-4 text-muted-foreground">Microsoft Foundry (Foundry Models: OpenAI, MAI, Claude)</td>
                  <td className="py-3 px-4 text-muted-foreground">Gemini Enterprise Agent Platform (Gemini 4)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Code execution</td>
                  <td className="py-3 px-4 text-muted-foreground">AgentCore Code Interpreter; Lambda for short functions</td>
                  <td className="py-3 px-4 text-muted-foreground">Azure Functions, Container Apps</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud Run, Cloud Functions</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Browser automation</td>
                  <td className="py-3 px-4 text-muted-foreground">AgentCore Browser</td>
                  <td className="py-3 px-4 text-muted-foreground">Power Automate, Playwright on Functions</td>
                  <td className="py-3 px-4 text-muted-foreground">Playwright on Cloud Run</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Document processing</td>
                  <td className="py-3 px-4 text-muted-foreground">Textract, Bedrock Data Automation, Comprehend Medical</td>
                  <td className="py-3 px-4 text-muted-foreground">Azure Document Intelligence, Azure Content Understanding</td>
                  <td className="py-3 px-4 text-muted-foreground">Document AI</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Workflow orchestration</td>
                  <td className="py-3 px-4 text-muted-foreground">Step Functions, EventBridge</td>
                  <td className="py-3 px-4 text-muted-foreground">Logic Apps, Data Factory</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud Workflows, Composer</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">Memory / state</td>
                  <td className="py-3 px-4 text-muted-foreground">AgentCore Memory, DynamoDB</td>
                  <td className="py-3 px-4 text-muted-foreground">Cosmos DB, Azure Cache for Redis</td>
                  <td className="py-3 px-4 text-muted-foreground">Memory Bank, Firestore</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Identity & policy</td>
                  <td className="py-3 px-4 text-muted-foreground">AgentCore Identity and Policy, IAM for agents (preview), KMS, Bedrock Guardrails</td>
                  <td className="py-3 px-4 text-muted-foreground">Entra ID, Entra Agent ID, Key Vault, RBAC</td>
                  <td className="py-3 px-4 text-muted-foreground">Cloud IAM, Agent Identity, Secret Manager, KMS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">How Tools Connect to Strands & AgentCore <NewBadge kind="updated" /></h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Code className="w-4 h-4 text-green-400" />
                  In Strands
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Local tools are Python functions with <code className="text-purple-400">@tool</code> (schemas generated from type hints). Shared enterprise tools come in as MCP servers through MCPClient.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Server className="w-4 h-4 text-orange-400" />
                  In AgentCore
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  AgentCore Gateway serves tools over MCP; AgentCore Policy (Cedar, GA 2026-03-03) allows or denies each call; AgentCore Identity handles OAuth to downstream systems; every call is traced in AgentCore Observability.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  In Planning & Reasoning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The model picks tools from their names and descriptions. Clear, non-overlapping descriptions matter more than clever prompts; policy decides what actually runs.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
