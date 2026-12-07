import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import CodeBlock from "@/components/CodeBlock";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, TrendingUp,
  Hammer, Monitor, Rocket, Shield,
  CheckCircle
} from "lucide-react";

export default function Nova() {
  const invokeCode = `import boto3

# Placeholder: copy the exact model ID from the Bedrock console.
# Nova 2 Lite is a retained Nova model; Amazon Ergo is the new open-weight option.
MODEL_ID = "<your-nova-2-lite-or-ergo-bedrock-model-id>"

bedrock = boto3.client("bedrock-runtime")

response = bedrock.converse(
    modelId=MODEL_ID,
    messages=[{"role": "user", "content": [{"text": "Classify this provider inquiry by topic: claim status, eligibility or prior auth..."}]}],
    inferenceConfig={"maxTokens": 500},
)

print(response["output"]["message"]["content"][0]["text"])`;

  const actCode = `# Nova Act SDK: an agent that operates a web UI
from nova_act import NovaAct

with NovaAct(starting_page="https://portal.example.com") as nova:
    nova.act("Open Claim Status and look up claim CLM-0001; do not submit anything")

# Keep each act() call small and specific; check results in code,
# and keep credentials out of the prompt.`;

  return (
    <PageLayout>
      <ContentPage
        title="Amazon Nova and Amazon Ergo"
        subtitle="Amazon's own models: what survived the 2026 Nova wind-down, and Ergo, Amazon's first open-weight model (re:Invent 2026)."
        badge="Status: Nova wind-down, Dec 2026"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/nova" },
          { label: "Nova 2 Models", href: "/services/nova" },
        ]}
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Rewritten for the 2026 Nova wind-down and the Amazon Ergo launch (2026-12-01).</span>
        </div>

        <TLDRBox points={[
          "Amazon Ergo (2026-12-01) is Amazon's first open-weight model: agentic and software-engineering focus, on Bedrock at $1 / $3 per million input / output tokens, weights downloadable",
          "Retained Nova products: Nova 2 Lite, Nova 2 Sonic and Nova 2.5 Sonic (speech), Nova Multimodal Embeddings, Nova Forge (custom model training) and Nova Act (UI automation, HIPAA eligible)",
          "Retired (end of life on Bedrock): Nova Canvas, Nova Reel and Nova Sonic v1. Nova Premier and Nova Omni are reported wound down (not on the AWS EOL table). Nova Pro, Lite and Micro (v1) are still active with no EOL announced, but plan a move",
          "AWS frontier agents changed names: AWS DevOps Agent (legacy name) is now AWS Ops Agent; AWS Security Agent (legacy) is part of AWS Continuum"
        ]} />

        <section className="mb-12 rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4" data-testid="section-ergo">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Amazon Ergo (Ergo-1.0) <NewBadge /></h2>
          <FeatureList features={[
            "Released 2026-12-01 at re:Invent: Amazon's open-weights agentic reasoning model for software engineering and agents",
            "Runs managed on Bedrock (served on Trainium3) or self-hosted from downloadable weights",
            "Bedrock price $1.00 / $3.00 per million input / output tokens; runs with Zero Data Retention and Zero Operator Access on Bedrock",
            "Reported size about 1.1T total parameters, about 55B active (MoE); AWS has not confirmed the counts (unverified)",
            "Where it fits: a low-cost default for coding and agent workloads where Claude-class cost is too high, and a self-hosted option when data cannot leave a facility (plan a proof of concept, not a commitment)",
            "PHI: Bedrock is HIPAA eligible, but confirm Ergo's coverage with your AWS account team before PHI use; self-hosted weights fall under your own controls and BAA scope",
          ]} />
        </section>

        <section className="mb-12" data-testid="section-nova-status-table">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Nova Lineup Status <NewBadge kind="updated" /></h2>
          <p className="text-sm text-muted-foreground mb-4">"Legacy" is a defined Bedrock lifecycle state with a published end-of-life date. Only models on the AWS Legacy or EOL tables are called legacy or retired here.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Model or product</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Status (2026-12-06)</th>
                  <th className="text-left py-2 px-3 font-semibold text-foreground">Use instead</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Nova 2 Lite", "Retained", "Current"],
                  ["Nova 2.5 Sonic (speech-to-speech)", "Listed on Bedrock (endpoint availability page, accessed 2026-12-06)", "Current Sonic version for new voice builds"],
                  ["Nova 2 Sonic (speech-to-speech)", "Retained", "Nova 2.5 Sonic for new builds"],
                  ["Amazon Nova Multimodal Embeddings", "Listed on Bedrock (endpoint availability page, accessed 2026-12-06)", "Current: text, image, document, audio and video embeddings for search and RAG"],
                  ["Nova Forge (custom model training)", "Retained", "Current"],
                  ["Nova Act (UI automation agents)", "Retained; HIPAA eligible", "Current"],
                  // stale-ok: status row marking Nova Premier as wound down
                  ["Nova Premier", "Reported wound down (secondary sources; not on the AWS EOL table)", "Amazon Ergo or partner models on Bedrock"],
                  ["Nova Canvas, Nova Reel", "Retired: end of life on Bedrock 2026-09-30", "Partner image and video models on Bedrock"],
                  ["Nova Sonic v1", "Retired: end of life on Bedrock 2026-09-14", "Nova 2.5 Sonic"],
                  ["Nova Omni (Nova 2 Omni)", "Reported wound down (secondary sources)", "Partner multimodal models on Bedrock"],
                  ["Nova 2 Pro", "Not on the retained list; current status unverified", "Confirm in the Bedrock console before use"],
                  ["Nova Pro, Nova Lite, Nova Micro (v1)", "Active on Bedrock, no EOL announced as of 2026-12-06; not on the 2026 retained list", "Plan a move to Nova 2 Lite or Amazon Ergo and watch the Bedrock model lifecycle page"],
                ].map(([m, st, rep]) => (
                  <tr key={m} className="border-b border-border/50">
                    <td className="py-2 px-3 text-foreground">{m}</td>
                    <td className="py-2 px-3 text-muted-foreground">{st}</td>
                    <td className="py-2 px-3 text-muted-foreground">{rep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          <p className="text-muted-foreground mb-6">
            Access retained Nova models and Amazon Ergo through Amazon Bedrock with the Converse API. Pin the exact model ID and read the model card's end-of-life date.
          </p>
          
          <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={invokeCode} language="python" title="Invoking an Amazon model on Bedrock (Converse API)" /></div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2">Where Amazon Models Fit in December 2026 <NewBadge kind="updated" /></h2>
          <FeatureList features={[
            "Frontier work on Bedrock: partner models such as Claude Opus 5.5 (Anthropic's recommended default) and Claude Fable 5.2 for the hardest reasoning and long-horizon agent work",
            "Low-cost coding and agent work, or self-hosting: Amazon Ergo ($1 / $3 on Bedrock, open weights)",
            "Speech-to-speech: Nova 2.5 Sonic (current Sonic version; Nova 2 Sonic retained); for member calls, pair with Amazon Connect Customer and keep a human handoff",
            "Multimodal search and RAG: Amazon Nova Multimodal Embeddings (pin the version; changing it means re-embedding)",
            "Custom models on your data: Nova Forge",
            "UI automation of systems without APIs: Nova Act",
          ]} />
        </section>

        {/* Nova Advanced Capabilities - Tabbed Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Rocket className="w-6 h-6 text-amber-400" />
            Advanced Nova Capabilities
          </h2>
          <Badge className="mb-4 bg-amber-500/20 text-amber-300">Launched re:Invent 2025; Forge and Act retained in 2026</Badge>
          
          <Tabs defaultValue="forge" className="mt-6">
            <TabsList className="grid w-full grid-cols-3" data-testid="tabs-nova-advanced">
              <TabsTrigger value="forge" data-testid="tab-forge">
                <Hammer className="w-4 h-4 mr-2" />
                Nova Forge
              </TabsTrigger>
              <TabsTrigger value="act" data-testid="tab-act">
                <Monitor className="w-4 h-4 mr-2" />
                Nova Act
              </TabsTrigger>
              <TabsTrigger value="frontier" data-testid="tab-frontier">
                <Sparkles className="w-4 h-4 mr-2" />
                Frontier Agents
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forge" className="mt-6">
              <Card className="border-amber-500/30 bg-amber-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Hammer className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Nova Forge: custom models from Nova checkpoints</CardTitle>
                      <p className="text-sm text-muted-foreground">Retained in 2026 <NewBadge kind="updated" /></p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Nova Forge lets you train a custom model starting from Nova checkpoints using your own data and preferences.
                  </p>
                  <FeatureList features={[
                    "When it fits: a narrow, high-volume task where prompting, retrieval and a smaller model all fell short on your golden set",
                    "When it does not: most enterprise use cases, which are solved faster with retrieval and a current model",
                    "Cost is training plus hosting plus re-training when the base changes; budget all three",
                    "Self-hosted fine-tuning on open weights (Amazon Ergo and others) is the main alternative"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="act" className="mt-6">
              <Card className="border-teal-500/30 bg-teal-500/5 mb-6">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Nova Act: UI Automation Agents</CardTitle>
                      <p className="text-sm text-muted-foreground">HIPAA eligible <NewBadge kind="updated" /></p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Nova Act builds agents that operate web UIs for systems without APIs; HIPAA eligible. Use it when no API exists; when one does, call the API, which is cheaper and easier to audit.
                  </p>
                  
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Use Cases</h4>
                      <FeatureList features={[
                        "Legacy portals with no API (for example provider or payer portals)",
                        "Form entry and regression testing of web apps"
                      ]} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">Controls to require</h4>
                      <FeatureList features={[
                        "Small, checked steps rather than one long instruction",
                        "Credentials from a secrets store, never in prompts",
                        "Human approval before any submit or payment step"
                      ]} />
                    </div>
                  </div>

                  <div className="not-prose [&_pre]:whitespace-pre-wrap [&_pre]:break-words"><CodeBlock code={actCode} language="python" title="Nova Act SDK (check against the current nova-act docs)" /></div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="frontier" className="mt-6">
              <div className="mb-6">
                <p className="text-muted-foreground mb-6">
                  AWS frontier agents are long-running agents for development, security and operations. Two of the original three were renamed or absorbed in 2026.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3 mb-6">
                <Card className="border-violet-500/30 bg-violet-500/5" data-testid="card-kiro">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Kiro</CardTitle>
                        <Badge className="mt-1 bg-violet-500/20 text-violet-300">Development</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Agentic IDE and CLI for spec-driven development (requirements, design, tasks). Kiro is GA and HIPAA eligible (excludes Kiro Web); Shared Kiro Crew (re:Invent 2026) adds a team-shared agent workspace with shared memory, skills and schedules.
                    </p>
                    <FeatureList features={[
                      "Spec files leave an audit trail of what the agent was asked to build",
                      "Kiro has no Python SDK; you drive it from the IDE or CLI"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-red-500/30 bg-red-500/5" data-testid="card-security-agent">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">AWS Security Agent (legacy name)</CardTitle>
                        <Badge className="mt-1 bg-red-500/20 text-red-300">Now part of AWS Continuum</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Absorbed into AWS Continuum on 2026-06-17. At re:Invent 2026 Continuum added discovery and security of AI agents (gated preview) and continuous pentest.
                    </p>
                    <FeatureList features={[
                      "Agent discovery: find shadow agents in your AWS estate",
                      "Continuous pentest; supply chain (preview)"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-emerald-500/30 bg-emerald-500/5" data-testid="card-devops-agent">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">AWS Ops Agent</CardTitle>
                        <Badge className="mt-1 bg-emerald-500/20 text-emerald-300">Renamed 2026-12-02</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Formerly AWS DevOps Agent (legacy name). Update internal docs that use the old name.
                    </p>
                    <FeatureList features={[
                      "Cross-team incident response (\"constellations\")",
                      "Networking (preview) and FinOps",
                      "AI workload operations",
                      "Code-change risk analysis"
                    ]} />
                  </CardContent>
                </Card>
              </div>

              <Card className="border-violet-500/30 bg-violet-500/5">
                <CardHeader>
                  <CardTitle className="flex flex-wrap items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-violet-400" />
                    What to ask before adopting a long-running agent <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FeatureList features={[
                    "Which identity does it act under, and can we revoke it (IAM for agents, preview)?",
                    "Which actions need human approval, and where is that enforced?",
                    "Is it on the HIPAA eligible list before it touches PHI (Kiro yes, excluding Kiro Web)?",
                    "What does a completed task cost, and who sees that number?"
                  ]} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
