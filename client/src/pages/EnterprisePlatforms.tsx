import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import { Building, Workflow, CheckCircle, AlertTriangle, Zap, Cog, Target, Layers, ShieldCheck, HeartPulse } from "lucide-react";

/** Facts as of 2026-12-06 from docs/investigations/cloud-services-2026-12.md and industry-update-2026-12.md, plus vendor pages where noted. */

type Platform = {
  name: string;
  category: string;
  agentStack: string[];
  phi: string;
  limitations: string[];
  bestFor: string;
  mark?: "new" | "updated";
};

const platforms: Platform[] = [
  {
    name: "AWS: Amazon Bedrock + AgentCore",
    category: "Cloud agent platform",
    agentStack: [
      "Models: Claude (Opus 5.5, Fable 5.2, Sonnet 5.5, Haiku 5.5), Amazon Ergo, Nova 2, Mistral, Meta and others. OpenAI GPT-6.2 Astra and GPT-6.2 Sol listed in the Bedrock catalog; Daybreak variants (GPT-6 Cyber, Daybreak Blue) for eligible customers.",
      "Agents: AgentCore (Runtime, Gateway, Memory, Identity, Policy GA 2026-03-03, Evaluations GA 2026-03-31), plus harness and A/B testing (GA 2026-06-17). Bedrock Agents Classic is in maintenance with no new customers after 2026-07-30 (secondary source).",
      "Previews from re:Invent 2026: Claude Managed Agents for Bedrock, IAM for agents, AWS Greenlight, Bedrock Gateway spend limits.",
      "Knowledge: Managed Knowledge Base (GA), Knowledge Bases, Guardrails (now integrated into AgentCore policy).",
    ],
    phi: "Bedrock and AgentCore are on the AWS HIPAA eligible list (updated 2026-11-16). Preview services (Greenlight, Bedrock Gateway, Claude Managed Agents, AWS Context) are not.",
    limitations: ["AWS-specific", "Many governance features still in preview"],
    bestFor: "AWS-centric payers; regulated agent builds needing policy enforcement outside the model.",
    mark: "updated",
  },
  {
    name: "Microsoft Foundry",
    category: "Cloud agent platform",
    agentStack: [
      "Models: OpenAI first-party, Anthropic Claude, Meta Muse Spark Open, Microsoft MAI models, model router.",
      "Agents: Foundry Agent Service, GA per the Ignite 2026 Book of News. Foundry on AKS (preview) for your own clusters.",
      "Identity and governance: Microsoft Entra Agent ID (agent identities as directory objects); Microsoft Agent 365 for agent governance and cost (cost management in preview).",
      "Knowledge: Foundry IQ (SharePoint indexed source GA).",
    ],
    phi: "Microsoft's BAA is in the Product Terms by default. Per-service scope for Foundry Agent Service and Foundry IQ: to confirm in the Service Trust Portal appendix.",
    limitations: ["Microsoft ecosystem focus", "Per-SKU pricing complex"],
    bestFor: "Microsoft 365, Entra and Fabric-centric enterprises.",
    mark: "updated",
  },
  {
    name: "Google Gemini Enterprise Agent Platform",
    category: "Cloud agent platform",
    agentStack: [
      "Formerly Vertex AI (rebranded 2026). Models: Gemini 4 family, Gemma 4 and partner models in Model Garden.",
      "Agents: Agent Development Kit (ADK 2.0), Agent Engine for deployment (some secondary sources call it Agent Runtime), Sessions, Memory Bank (managed long-term memory).",
      "Governance: Agent Gateway, Agent Identity and Agent Registry, agent evaluation, traces.",
    ],
    phi: "Gemini Enterprise Agent Platform is on the Google Cloud BAA covered list (updated 2026-11-11). Pre-GA features are excluded from PHI use.",
    limitations: ["Naming in flux (Agent Engine vs Agent Runtime)", "Smaller payer footprint than AWS or Azure"],
    bestFor: "Gemini-first or BigQuery-centric analytics estates.",
    mark: "new",
  },
  {
    name: "Databricks Agent Bricks",
    category: "Data platform agents",
    agentStack: [
      "Announced at Data + AI Summit 2026-06-16: agent platform with model choice (OpenAI, Anthropic, Gemini, Qwen, Kimi, Grok), Omnigent managed harness, Lakebase agent memory.",
      "Governance: Unity Catalog (data, models, tools and MCP server policies), Unity AI Gateway, agent traces.",
      "AI Functions for documents: ai_parse_document, ai_extract, ai_classify.",
    ],
    phi: "Only the Agent Bricks AI Functions are confirmed on the Databricks HIPAA feature list (compliance security profile required). The full agent platform, Omnigent and Sandbox are not confirmed for PHI.",
    limitations: ["GA status of most agent components not stated", "Needs the compliance security profile on every PHI workspace"],
    bestFor: "Payers whose claims and analytics system of record is already the Databricks lakehouse.",
    mark: "new",
  },
  {
    name: "Snowflake Cortex Agents",
    category: "Data platform agents",
    agentStack: [
      "Cortex Agents went GA 2025-11-04 per Snowflake release notes, together with Snowflake Intelligence (business-user agent interface).",
      "Not covered by the December 2026 dossiers: current features and 2026 changes to confirm on docs.snowflake.com.",
    ],
    phi: "To confirm: which Cortex AI features are in scope of the client's Snowflake BAA.",
    limitations: ["Agent features outside the dossiers: verify before recommending", "Strongest when data already lives in Snowflake"],
    bestFor: "Payers with Snowflake as the warehouse who want agents next to governed data.",
    mark: "new",
  },
  {
    name: "Salesforce Agentforce 360",
    category: "CRM agent platform",
    agentStack: [
      "Agentforce 360 platform (launched Dreamforce, October 2025) with the Atlas Reasoning Engine.",
      "Agentforce Builder (2026) in Agentforce Studio, with Agent Script for hybrid reasoning: deterministic steps plus LLM reasoning.",
      "Pre-built agents for sales, service and marketing, grounded in CRM data.",
    ],
    phi: "To confirm: which Agentforce components are in scope of the client's Salesforce BAA.",
    limitations: ["Strongest inside Salesforce", "Premium pricing", "Limited reach into non-CRM systems of record"],
    bestFor: "Member and provider service teams already running on Salesforce.",
    mark: "updated",
  },
  {
    name: "UiPath",
    category: "Automation platform with agents",
    agentStack: [
      "Agent Builder: low-code canvas in UiPath Studio plus a code-first Python SDK and CLI.",
      "Maestro: agentic orchestration of agents, robots and people for long-running processes, including agents built in LangChain, CrewAI or Salesforce.",
      "Existing strengths: Document Understanding, Action Center for human review, AI Trust Layer. Product packaging changes often: confirm current names on uipath.com.",
    ],
    phi: "To confirm with UiPath for the deployment model in use (cloud vs self-hosted).",
    limitations: ["Licensing complexity", "Agent value depends on existing robot estate"],
    bestFor: "Clients with a large RPA estate adding agent steps to existing automations.",
    mark: "updated",
  },
  {
    name: "Pega",
    category: "Case management with agents",
    agentStack: [
      "Pega Agentic Process Fabric (introduced PegaWorld 2025): routes, governs and coordinates agents across workflows.",
      "Pega Blueprint: AI-assisted workflow design using Anthropic and OpenAI models.",
      "Case management and decisioning remain the core; agents act inside governed cases. Confirm current availability on pega.com.",
    ],
    phi: "To confirm with Pega for Pega Cloud vs client-managed deployments.",
    limitations: ["High complexity", "Requires Pega skills", "Enterprise pricing"],
    bestFor: "Claims, appeals and grievance workflows already built on Pega.",
    mark: "updated",
  },
  {
    name: "Copilot Studio",
    category: "Low-code agent builder",
    agentStack: ["No-code agents inside Microsoft 365 and Power Platform", "Publishes to Teams and Microsoft 365 Copilot"],
    phi: "To confirm in the Microsoft Service Trust Portal for the client's tenant.",
    limitations: ["Microsoft ecosystem", "Limited for complex logic"],
    bestFor: "Internal FAQ, HR and IT helpdesk agents.",
  },
  {
    name: "n8n",
    category: "Workflow platform",
    agentStack: ["Visual plus code workflow builder with AI agent nodes", "Self-hostable under its fair-code Sustainable Use License (not OSI open source)"],
    phi: "Self-hosted: PHI controls are the client's responsibility end to end.",
    limitations: ["Limited enterprise governance", "Manual scaling"],
    bestFor: "Prototypes and internal workflows where the team owns hosting.",
  },
];

export default function EnterprisePlatforms() {
  return (
    <PageLayout>
      <ContentPage
        title="Enterprise Agent Platforms"
        subtitle="The managed agent platforms a health plan engagement compares, and how to choose."
        badge="Chapter 21"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation" },
          { label: "Enterprise Platforms", href: "/implementation/platforms" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Platform facts as of December 6, 2026.</span>
        </div>
        <TLDRBox points={[
          "Cloud agent platforms: AWS (Bedrock + AgentCore), Microsoft Foundry (Foundry Agent Service, Entra Agent ID), Google Gemini Enterprise Agent Platform (ADK, Agent Engine, Memory Bank)",
          "Data platform agents: Databricks Agent Bricks and Snowflake Cortex Agents, chosen when the system of record already lives there",
          "Process suites (Pega, UiPath, Agentforce) now add agents inside existing cases, robots and CRM records",
          "For PHI, the BAA scope decides: Bedrock and AgentCore are HIPAA eligible; preview services generally are not",
          "Measure time-to-first-agent, cost per successful task and automation rate in your own pilot"
        ]} />

        <Tabs defaultValue="platforms" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="platforms" data-testid="tab-platforms">Platforms</TabsTrigger>
            <TabsTrigger value="pega" data-testid="tab-pega">Process Suites</TabsTrigger>
            <TabsTrigger value="metrics" data-testid="tab-metrics">Measure</TabsTrigger>
            <TabsTrigger value="selection" data-testid="tab-selection">Selection Guide</TabsTrigger>
          </TabsList>

          <TabsContent value="platforms" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Building className="w-6 h-6 text-cyan-400" />
                Platform Comparison <NewBadge kind="updated" />
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                {platforms.map((platform) => (
                  <Card key={platform.name} className="border-border/50" data-testid={`card-platform-${platform.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                          {platform.name}
                          {platform.mark ? <NewBadge kind={platform.mark} /> : null}
                        </CardTitle>
                        <Badge variant="outline">{platform.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold text-green-400 mb-1">Agent stack</h4>
                          <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                            {platform.agentStack.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-blue-400 mb-1 flex items-center gap-1">
                            <ShieldCheck className="w-4 h-4" /> PHI / BAA
                          </h4>
                          <p className="text-xs text-muted-foreground">{platform.phi}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-orange-400 mb-1">Limitations</h4>
                          <p className="text-xs text-muted-foreground">{platform.limitations.join(", ")}</p>
                        </div>
                        <div className="pt-2 border-t border-border/50">
                          <p className="text-xs"><strong>Best for:</strong> <span className="text-muted-foreground">{platform.bestFor}</span></p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Sources: Cloud AI Services Guide and AI Industry Update (December 2026); AWS, Google Cloud and Databricks HIPAA pages; Snowflake release notes (2025-11-04); Salesforce, UiPath and Pega product pages. Items marked "to confirm" were not verified against a primary source.
              </p>
            </section>
          </TabsContent>

          <TabsContent value="pega" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Cog className="w-6 h-6 text-blue-400" />
                Process Suites: Pega, UiPath, Agentforce <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Many payers already run claims, appeals and service on these suites. Each now adds agents inside its own
                governed objects: Pega inside cases (Agentic Process Fabric, Blueprint), UiPath alongside robots (Agent Builder,
                Maestro), Agentforce inside CRM records (Atlas Reasoning Engine, Agentforce Builder). The question is rarely
                which suite wins; it is where case state lives and where the model step runs.
              </p>

              <Card className="border-blue-500/30 bg-blue-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    When to keep the suite, when to add a cloud agent platform
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold text-sm text-green-400 mb-2">Keep the suite in charge when</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />Case state, SLAs and audit already live there</li>
                        <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />Regulated steps (UM, appeals) need its work queues and approvals</li>
                        <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />The client has a trained team on the platform</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-orange-400 mb-2">Add a cloud agent platform when</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />You need model choice beyond what the suite bundles</li>
                        <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />The model step must run under the cloud BAA with policy outside the model</li>
                        <li className="flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />Agents must span several systems of record</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="metrics" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Zap className="w-6 h-6 text-purple-400" />
                Measure in Your Own Pilot <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground">
                Measure time-to-first-agent, cost per successful task and automation rate in your own pilot. Published
                platform comparisons do not transfer: latency and cost depend on the model and prompt, and automation
                rates depend on the process and data quality.
              </p>
            </section>
          </TabsContent>

          <TabsContent value="selection" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Workflow className="w-6 h-6 text-green-400" />
                Platform Selection Guide <NewBadge kind="updated" />
              </h2>

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Decision Factors for a Health Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>HIPAA eligibility and BAA scope:</strong> only named services may touch PHI. Bedrock and AgentCore are on the AWS list (updated 2026-11-16); preview services are not. Google excludes pre-GA features; Databricks confirms only the AI Functions.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Data gravity:</strong> if Snowflake or Databricks is the system of record, weigh agents next to the data against moving data to a cloud agent platform.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Model choice and lock-in:</strong> can you swap models without rebuilding? Check MCP and A2A support and each model's end-of-life date.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Where identity and policy are enforced:</strong> per-agent identity (AgentCore Identity, Entra Agent ID, Google Agent Identity) and a policy engine outside the model (AgentCore Policy), not prompt instructions.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>GA vs preview:</strong> design production PHI workloads on GA services only; pilot previews on synthetic data.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Existing ecosystem and skills:</strong> AWS to Bedrock/AgentCore, Microsoft to Foundry or Copilot Studio, CRM to Agentforce, case management to Pega.</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Strategic Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Start small: pilot one platform on one workflow, prove value against a baseline</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Standardize on one to three platforms to manage complexity</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Govern from day one: agent inventory, identities, spend limits, eval gates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>New AWS builds start on AgentCore, not Bedrock Agents Classic</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-blue-500/30 bg-blue-500/5 mb-8" data-testid="card-payer-example">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-blue-400" />
                    Payer example <NewBadge />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Claims or appeals workflow already on Pega: keep Pega for case state and call Bedrock/AgentCore for the
                    model step under the AWS BAA. AgentCore Policy limits which tools the agent can call, and adverse
                    medical-necessity decisions stay with a clinician in the Pega work queue.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                    <Target className="w-5 h-5 text-purple-400" />
                    Where Platforms Are Heading <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                      { trend: "Open protocols", desc: "MCP and A2A, both under the Agentic AI Foundation, make cross-vendor agents practical" },
                      { trend: "Managed harnesses", desc: "AgentCore harness, Claude Managed Agents, Databricks Omnigent" },
                      { trend: "Identity and policy built in", desc: "Per-agent identities and policy engines become standard platform features" },
                      { trend: "Agent governance", desc: "Shadow-agent discovery and per-team spend limits (AWS Continuum, Agent 365, Bedrock Gateway, all preview)" }
                    ].map((item) => (
                      <div key={item.trend} className="text-center">
                        <p className="font-semibold text-sm">{item.trend}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
