import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import TLDRBox from "@/components/TLDRBox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NewBadge } from "@/components/NewBadge";
import { 
  Scale, BarChart3, Settings, Layers, Puzzle,
  AlertCircle, CheckCircle, ShieldCheck, Boxes
} from "lucide-react";

interface FeatureListProps {
  items: string[];
  icon?: typeof CheckCircle;
  color?: string;
}

function FeatureList({ items, icon: Icon = CheckCircle, color = "green" }: FeatureListProps) {
  const colorClasses: Record<string, string> = {
    green: "text-green-400",
    blue: "text-blue-400",
    purple: "text-purple-400",
    cyan: "text-cyan-400",
    orange: "text-orange-400",
    yellow: "text-yellow-400",
    indigo: "text-indigo-400"
  };
  return (
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colorClasses[color]}`} />
          <span className="text-sm text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BuyVsMake() {
  return (
    <PageLayout>
      <ContentPage
        title="Build, Assemble or Buy: AI Agent Decisions"
        subtitle="How to choose between a custom build, assembling on a managed agent platform, or buying a finished product, with the health plan checks that decide most of these calls."
        badge="Decision Framework"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Agent Frameworks", href: "/services/strands" },
          { label: "Buy vs Make", href: "/services/buy-vs-make" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Rewritten for December 2026: three options instead of two, the current platform landscape and a health plan lens.</span>
        </div>

        <TLDRBox points={[
          "The 2026 choice has three options: build (your own code and harness), assemble (your agents on a managed agent platform) or buy (a finished product)",
          "Assemble is now the default for most enterprise agents: AgentCore, Foundry Agent Service, Agent Bricks and Gemini Enterprise Agent Platform handle runtime, identity, policy and evaluation",
          "For health plans, BAA coverage of the exact product, no-training terms, audit trail and human review of adverse determinations decide more calls than features do",
          "Plan for model changes every 1 to 3 months; require vendor notice and regression evidence in the contract",
          "MCP and A2A 1.0 support reduce lock-in at the tool and agent layers; ask for both"
        ]} />

        <section className="mb-8" data-testid="section-buy-vs-make">
          <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Scale className="w-5 h-5 text-purple-400" />
                Build, Assemble or Buy <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Time and cost depend on scope, data readiness and the client's review process. Estimate them per use case from a pilot; do not use generic benchmarks.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-buy-vs-make">
                  <thead className="bg-purple-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Factor</th>
                      <th className="text-left py-2 px-3 font-medium">Build</th>
                      <th className="text-left py-2 px-3 font-medium">Assemble</th>
                      <th className="text-left py-2 px-3 font-medium">Buy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {[
                      ["What you own", "Code, harness, runtime and operations", "Agent logic, tools, prompts and evaluations; platform runs runtime, identity, memory and policy", "Configuration and data only"],
                      ["Model changes", "You run the regression suite on every change", "You run your evaluations; platform pins and versions models", "Vendor changes models on its schedule; demand notice and evidence"],
                      ["Fit for unique workflow", "Full", "High: custom tools behind MCP, custom policy", "Limited to vendor configuration"],
                      ["Ongoing team", "Platform engineers plus context and evaluation engineering", "Context and evaluation engineering; small platform team", "Product owner, vendor management, evaluation"],
                      ["Best when", "Truly unique IP, or no platform meets a control requirement", "Most enterprise agents, especially regulated ones", "Commodity task (meeting notes, knowledge search, BI questions) with a HIPAA-listed product"],
                    ].map(([f, b, a, y]) => (
                      <tr key={f}>
                        <td className="py-2 px-3 font-medium text-purple-300">{f}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{b}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{a}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{y}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-8" data-testid="card-platform-landscape">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Boxes className="w-5 h-5 text-emerald-400" />
                2026 Platform Landscape <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-platforms">
                  <thead className="bg-emerald-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Option</th>
                      <th className="text-left py-2 px-3 font-medium">Product</th>
                      <th className="text-left py-2 px-3 font-medium">Status (2026-12-06)</th>
                      <th className="text-left py-2 px-3 font-medium">PHI note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {[
                      ["Assemble", "Amazon Bedrock AgentCore, including harness (config-defined agents)", "GA; harness GA 2026-06-17", "On the AWS HIPAA eligible list"],
                      ["Assemble", "Claude Managed Agents for Amazon Bedrock", "Preview (2026-12-02)", "Not on the AWS HIPAA list; no PHI yet"],
                      ["Assemble", "Microsoft Foundry Agent Service", "GA", "Check the Service Trust Portal appendix"],
                      ["Assemble", "Databricks Agent Bricks", "GA status of most items not stated", "AI Functions listed for PHI; full agent platform not confirmed"],
                      ["Assemble", "Gemini Enterprise Agent Platform (ADK, Agent Engine)", "GA", "Covered under the Google Cloud BAA; pre-GA features excluded"],
                      ["Buy", "AWS Quick (formerly Amazon Quick)", "GA; Quick Docs and industry solutions in preview", "Listed as Amazon Quick on the AWS HIPAA list"],
                      ["Buy", "Microsoft 365 Copilot, with Microsoft Agent 365 for agent governance", "Agent 365 cost management in preview", "Check Microsoft's HIPAA scope for each workload"],
                      ["Buy", "Gemini Enterprise", "GA", "Covered under the Google Cloud BAA"],
                      ["Buy", "Vertical payer vendors (prior auth, payment integrity, appeals, member service)", "Varies", "Run the health plan checks below on each vendor"],
                    ].map(([o, prod, st, phi]) => (
                      <tr key={prod}>
                        <td className="py-2 px-3 font-medium text-emerald-300">{o}</td>
                        <td className="py-2 px-3 text-muted-foreground">{prod}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{st}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{phi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground">Sources: AWS HIPAA eligible services list (updated 2026-11-16), Google Cloud HIPAA page (updated 2026-11-11), Databricks HIPAA page (updated 2026-12-03), Microsoft Ignite 2026 Book of News. Bedrock Agents Classic is in maintenance; do not start new builds there.</p>
            </CardContent>
          </Card>

          <Card className="border-rose-500/30 bg-rose-500/5 mb-8" data-testid="card-health-plan-lens">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-400" />
                Health Plan Checks (apply to every option) <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-health-plan">
                  <thead className="bg-rose-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Check</th>
                      <th className="text-left py-2 px-3 font-medium">What to require</th>
                      <th className="text-left py-2 px-3 font-medium">Deal breaker if</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {[
                      ["BAA coverage", "The exact product and feature is HIPAA eligible and in BAA scope, not just the vendor or the parent service", "Preview feature, or product missing from the eligible list"],
                      ["Data retention and training", "Written no-training terms; retention period and deletion on exit; where prompts and logs are stored", "Vendor trains on client data or cannot state retention"],
                      ["Client TPRM and AI governance", "Vendor passes the health plan's third-party risk review and AI governance intake; SOC 2 and HITRUST evidence", "Vendor cannot complete the questionnaire or refuses audit rights"],
                      ["Adverse determinations", "Full audit trail and a human reviewer before any prior auth or claim denial; reason codes stored", "Product issues or drafts denials with no human review step"],
                      ["IP ownership", "For AArete: reusable accelerator (AArete owns, client licenses) or client-owned build, agreed in the SOW", "Ownership left undefined in the contract"],
                    ].map(([c, r, d]) => (
                      <tr key={c}>
                        <td className="py-2 px-3 font-medium text-rose-300">{c}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{r}</td>
                        <td className="py-2 px-3 text-xs text-muted-foreground">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Agent Maturity & Performance Metrics <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Set every target per use case from your golden-set baseline and current human performance. A vendor's benchmark is not your baseline.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-metrics">
                  <thead className="bg-blue-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Metric Category</th>
                      <th className="text-left py-2 px-3 font-medium">Key Metrics</th>
                      <th className="text-left py-2 px-3 font-medium">How to set the target</th>
                      <th className="text-left py-2 px-3 font-medium">Evaluation Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Task Completion</td>
                      <td className="py-2 px-3 text-muted-foreground">Success rate, partial completion, failure rate</td>
                      <td className="py-2 px-3 text-xs text-foreground">Golden set: compare with current human completion rate</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask for live deployment stats, not just benchmarks</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Response Accuracy</td>
                      <td className="py-2 px-3 text-muted-foreground">Factual correctness, hallucination rate, citation accuracy</td>
                      <td className="py-2 px-3 text-xs text-foreground">Field-level accuracy on labeled cases; zero tolerance for wrong denials</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Request customer case studies with verified metrics</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Latency</td>
                      <td className="py-2 px-3 text-muted-foreground">p50, p95, p99 response times</td>
                      <td className="py-2 px-3 text-xs text-foreground">Set from the workflow (member call vs batch claims review)</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Test with your data volume during evaluation</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Tool Execution</td>
                      <td className="py-2 px-3 text-muted-foreground">Correct tool selection, parameter accuracy</td>
                      <td className="py-2 px-3 text-xs text-foreground">Measure on your own APIs and tool schemas</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify with your specific API integrations</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">User Satisfaction</td>
                      <td className="py-2 px-3 text-muted-foreground">CSAT, NPS, thumbs up/down ratio</td>
                      <td className="py-2 px-3 text-xs text-foreground">Compare with the current channel (call center, portal)</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask for aggregated feedback from similar industries</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-blue-300">Error Recovery</td>
                      <td className="py-2 px-3 text-muted-foreground">Self-correction rate, graceful degradation</td>
                      <td className="py-2 px-3 text-xs text-foreground">Test malformed inputs, missing documents and tool outages</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Test edge cases and malformed inputs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="w-5 h-5 text-orange-400" />
                Agent Configurability: Out-of-the-Box vs Customization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understanding the real effort required to deploy and maintain agents. Know where no-code ends and custom development begins.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-configurability">
                  <thead className="bg-orange-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Configuration Type</th>
                      <th className="text-left py-2 px-3 font-medium">Typical Capabilities</th>
                      <th className="text-center py-2 px-3 font-medium">Effort Level</th>
                      <th className="text-left py-2 px-3 font-medium">When You Hit the Limit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-green-400">No-Code Config</td>
                      <td className="py-2 px-3 text-muted-foreground">Prompt templates, persona settings, knowledge base upload, pre-built connectors</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-300">Hours</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need custom data transformations or complex logic</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-yellow-400">Low-Code Config</td>
                      <td className="py-2 px-3 text-muted-foreground">Visual workflow builder, conditional logic, API mapping, custom fields</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300">Days</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need custom UI, complex orchestration, or new models</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-orange-400">Pro Services</td>
                      <td className="py-2 px-3 text-muted-foreground">Custom agents, bespoke integrations, model fine-tuning, UI customization</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-orange-500/20 text-orange-300">Weeks</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Need on-premise deployment or regulatory compliance</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-red-400">Custom Dev</td>
                      <td className="py-2 px-3 text-muted-foreground">Full source access, custom models, unique architectures, white-label</td>
                      <td className="text-center py-2 px-3">
                        <Badge variant="secondary" className="bg-red-500/20 text-red-300">Months</Badge>
                      </td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Platform fundamentally cannot support your use case</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-medium text-yellow-300 text-sm mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Questions to Ask Vendors
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>What percentage of customers require professional services engagement?</li>
                    <li>What is the average time from contract to first production agent?</li>
                    <li>Can you provide examples of requests that exceeded platform capabilities?</li>
                    <li>What is the typical ratio of no-code vs pro-services implementations?</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-cyan-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                System Architecture & LLM Change Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understanding how platform layers interact and the downstream impact when LLMs are updated or swapped.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-architecture">
                  <thead className="bg-cyan-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Layer</th>
                      <th className="text-left py-2 px-3 font-medium">Communication Method</th>
                      <th className="text-center py-2 px-3 font-medium">LLM Change Impact</th>
                      <th className="text-left py-2 px-3 font-medium">Integration Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">UI Agent Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">REST API, WebSocket for streaming</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify API versioning and backward compatibility guarantees</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Orchestration Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Internal event bus, async queues</td>
                      <td className="text-center py-2 px-3 text-red-400">High</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Require vendor notice and regression evidence before each model change</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Tool Execution Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Function calling API, JSON schemas</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Medium</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Confirm tool schemas are model-agnostic</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Knowledge/RAG Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">Vector DB queries, embedding APIs</td>
                      <td className="text-center py-2 px-3 text-red-400">High</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Embedding model changes require full re-indexing</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Workflow Engine</td>
                      <td className="py-2 px-3 text-muted-foreground">Webhook triggers, state machines</td>
                      <td className="text-center py-2 px-3 text-green-400">Low</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ensure workflows are LLM-independent</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-cyan-300">Data/Database Layer</td>
                      <td className="py-2 px-3 text-muted-foreground">SQL/NoSQL queries, data pipelines</td>
                      <td className="text-center py-2 px-3 text-green-400">Low</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify schema stability across model versions</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/30 bg-indigo-500/5 mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Puzzle className="w-5 h-5 text-indigo-400" />
                Custom Component Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Understand what components customers can bring and integrate with pre-built agent platforms.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border/50 rounded-lg overflow-hidden" data-testid="table-integration">
                  <thead className="bg-indigo-500/10">
                    <tr>
                      <th className="text-left py-2 px-3 font-medium">Component Type</th>
                      <th className="text-center py-2 px-3 font-medium">BYOC Support</th>
                      <th className="text-left py-2 px-3 font-medium">Integration Method</th>
                      <th className="text-left py-2 px-3 font-medium">Consideration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom LLMs</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenAI-compatible API, custom endpoints</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check if fine-tuned models are supported</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Vector Databases</td>
                      <td className="text-center py-2 px-3 text-green-400">Common</td>
                      <td className="py-2 px-3 text-muted-foreground">Pinecone, Weaviate, Qdrant, pgvector</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify embedding dimension compatibility</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300 flex flex-wrap items-center gap-1">MCP (tools) <NewBadge /></td>
                      <td className="text-center py-2 px-3 text-green-400">Expected</td>
                      <td className="py-2 px-3 text-muted-foreground">MCP spec 2026-07-28 (stateless), governed by the Linux Foundation's Agentic AI Foundation</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Lock-in reducer: tools built once work across platforms; ask which spec version is supported</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300 flex flex-wrap items-center gap-1">A2A 1.0 (agents) <NewBadge /></td>
                      <td className="text-center py-2 px-3 text-yellow-400">Growing</td>
                      <td className="py-2 px-3 text-muted-foreground">A2A 1.0 (March 2026), signed Agent Cards, multi-tenancy</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Lock-in reducer: a bought agent can hand work to your own agents across vendor lines</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom Tools/APIs</td>
                      <td className="text-center py-2 px-3 text-green-400">Standard</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenAPI spec, custom function definitions</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check authentication method support (OAuth, API keys)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Identity Providers</td>
                      <td className="text-center py-2 px-3 text-green-400">Common</td>
                      <td className="py-2 px-3 text-muted-foreground">SAML, OIDC, SCIM</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Verify attribute mapping for RBAC</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Observability Stack</td>
                      <td className="text-center py-2 px-3 text-yellow-400">Varies</td>
                      <td className="py-2 px-3 text-muted-foreground">OpenTelemetry, Datadog, Splunk</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Check trace context propagation support</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium text-indigo-300">Custom UI Components</td>
                      <td className="text-center py-2 px-3 text-red-400">Limited</td>
                      <td className="py-2 px-3 text-muted-foreground">Embed SDK, iFrame, white-label</td>
                      <td className="py-2 px-3 text-xs text-muted-foreground">Ask about CSS customization depth</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Card className="border-indigo-500/20 bg-indigo-500/5">
                <CardContent className="pt-4">
                  <h4 className="font-medium text-indigo-300 text-sm mb-2">API Documentation Access</h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    Critical questions about inter-layer APIs:
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>Are internal APIs documented and accessible for custom integrations?</li>
                    <li>What is the API versioning strategy and deprecation policy?</li>
                    <li>How much notice do we get before a model change, and what regression evidence comes with it?</li>
                    <li>Can customers subscribe to webhooks for real-time event streaming?</li>
                    <li>Is there a sandbox environment for integration testing?</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-purple-400" />
                Decision Summary <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-green-300 mb-3">Choose Buy When:</h4>
                  <FeatureList
                    items={[
                      "The task is a commodity (notes, search, BI questions)",
                      "The exact product is HIPAA-listed and passes client TPRM",
                      "No differentiating IP is at stake",
                      "Vendor commits to model-change notice and regression evidence"
                    ]}
                    color="green"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-300 mb-3">Choose Assemble When:</h4>
                  <FeatureList
                    items={[
                      "The workflow is specific to the plan (claims, prior auth, payment integrity)",
                      "You need policy outside the model, per-agent identity and evaluations under a BAA",
                      "You want a reusable accelerator across clients",
                      "Plan for model changes every 1 to 3 months"
                    ]}
                    color="cyan"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-orange-300 mb-3">Choose Build When:</h4>
                  <FeatureList
                    items={[
                      "No platform meets a control or residency requirement",
                      "The harness itself is strategic IP",
                      "You have platform engineers plus context and evaluation engineering",
                      "You accept running every regression yourself"
                    ]}
                    color="orange"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
