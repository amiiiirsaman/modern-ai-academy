import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import TLDRBox from "@/components/TLDRBox";
import { 
  Brain, TrendingUp, DollarSign, Shield, Users, 
  Target, Briefcase, CheckCircle2, AlertTriangle, Zap 
} from "lucide-react";

// No cost-savings ranges: none could be sourced, so each row names what to measure instead.
const roiComparisonData = [
  { useCase: "Prior-authorization intake", measure: "Nurse review minutes per packet; turnaround vs CMS-0057-F timeframes; criteria-miss rate on audit", riskLevel: "Medium", timeToValue: "Medium" },
  { useCase: "Payment-integrity claim triage", measure: "Cost per claim reviewed; findings per reviewer hour; provider overturn rate", riskLevel: "Medium", timeToValue: "Fast" },
  { useCase: "Appeals and grievance letters", measure: "Drafting minutes per case; reviewer edit rate; timeliness", riskLevel: "Medium", timeToValue: "Fast" },
  { useCase: "Provider data cleanup", measure: "Records corrected per hour; directory accuracy on audit sample", riskLevel: "Low", timeToValue: "Fast" },
  { useCase: "Medical-policy comparison", measure: "Analyst hours per policy review; medical director change rate", riskLevel: "Low", timeToValue: "Fast" },
  { useCase: "Contact-center agent assist", measure: "Cost per resolved contact; handle time; escalation rate", riskLevel: "Medium", timeToValue: "Medium" },
  { useCase: "Coding agents (delivery teams)", measure: "Cycle time and change failure rate vs a pre-pilot baseline", riskLevel: "Low", timeToValue: "Fast" },
];

const roiColumns = [
  { key: "useCase", label: "Use Case", sortable: true },
  { key: "measure", label: "What to measure (against your own baseline)" },
  { key: "riskLevel", label: "Risk", type: "badge" as const },
  { key: "timeToValue", label: "Time to Value", type: "badge" as const },
];

// HIPAA facts: docs/investigations/cloud-services-2026-12.md section 4 (AWS list updated 2026-11-16;
// GCP list updated 2026-11-11). A BAA covers only in-scope services; preview features are generally out of scope.
const vendorComparisonData = [
  { vendor: "AWS", flagship: "Amazon Bedrock (Claude, GPT-6 family for eligible customers, Ergo, open models), AgentCore", hipaa: "Yes: Bedrock and AgentCore are on the HIPAA eligible list (BAA via AWS Artifact)", pricing: "Per token" },
  { vendor: "Microsoft", flagship: "Microsoft Foundry (OpenAI, Claude, MAI, open models)", hipaa: "BAA included in Product Terms; per-service scope in the Service Trust Portal (confirm each Foundry service)", pricing: "Per token / provisioned" },
  { vendor: "Google", flagship: "Gemini 4 on Gemini Enterprise Agent Platform", hipaa: "Yes: Agent Platform and Gemini Enterprise are covered under the Google Cloud BAA; pre-GA features excluded", pricing: "Per token" },
  { vendor: "Anthropic", flagship: "Claude Opus 5.5 / Fable 5.2 (Claude API, or via Bedrock, Google Cloud, Foundry)", hipaa: "BAA available for eligible Claude API use; or inherit the cloud provider's BAA", pricing: "Per token" },
  { vendor: "OpenAI", flagship: "GPT-6.2 Astra / Sol (OpenAI API)", hipaa: "BAA available for eligible API use (typically with zero data retention)", pricing: "Per token" },
  { vendor: "Meta", flagship: "Muse Wonder (closed) / Muse Spark Open (open weights)", hipaa: "Depends on the host (for example SageMaker AI or Foundry)", pricing: "Per token / self-host" },
];

const vendorColumns = [
  { key: "vendor", label: "Vendor", sortable: true },
  { key: "flagship", label: "Where you buy it" },
  { key: "hipaa", label: "HIPAA-eligible with BAA?" },
  { key: "pricing", label: "Pricing Model" },
];

export default function GenAIExecutives() {
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Briefing"
        title="GenAI for Executives"
        subtitle="Strategic insights and decision frameworks for enterprise Generative AI adoption. Business-focused guidance for C-suite and leadership teams."
      >
        <TLDRBox points={[
          "For a health plan practice, start with document-heavy work under human review: prior-auth intake, payment-integrity triage, appeals letters, provider data, medical policy",
          "Measure a baseline before the pilot: ROI is measured per outcome, not assumed from benchmarks",
          "Agents act, not just answer: give each one an identity, a policy engine outside the model, and human approval for high-risk actions",
          "Build AI literacy across the organization: EU AI Act Article 4 (applicable since 2025-02-02, softened by the Digital Omnibus from 2026-07-27) asks providers and deployers to take measures to support staff AI literacy (exact wording to confirm in the Official Journal text)"
        ]} />

        <Tabs defaultValue="strategy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid" data-testid="executive-tabs">
            <TabsTrigger value="strategy" data-testid="tab-strategy">Strategy</TabsTrigger>
            <TabsTrigger value="roi" data-testid="tab-roi">ROI Analysis</TabsTrigger>
            <TabsTrigger value="vendors" data-testid="tab-vendors">Vendor Landscape</TabsTrigger>
            <TabsTrigger value="governance" data-testid="tab-governance">Governance</TabsTrigger>
          </TabsList>

          <TabsContent value="strategy" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-why-now">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Why Generative AI Now?</CardTitle>
                      <CardDescription>The business case for action</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Competitive Pressure</p>
                        <p className="text-xs text-muted-foreground">Competitors are moving pilots into production. The gap opens in operating discipline (evaluation, cost per outcome), not model access.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Productivity Gains</p>
                        <p className="text-xs text-muted-foreground">Gains vary widely by task and are mostly vendor-reported. Measure cycle time against your own baseline.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Technology Maturity</p>
                        <p className="text-xs text-muted-foreground">Four labs ship frontier models with 1M-token context and built-in reasoning (Dec 2026).</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-quick-wins">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Quick Wins for Health Plans <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>Start here for fast impact</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Developer Productivity</p>
                        <p className="text-xs text-muted-foreground">Coding tools now run agents across whole repositories. Measure cycle time and defect rate, not suggestion acceptance.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Prior-Auth Intake Summarization</p>
                        <p className="text-xs text-muted-foreground">Summarize the packet and map evidence to the plan's criteria. A clinician makes every adverse determination.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Payment-Integrity Claim Triage</p>
                        <p className="text-xs text-muted-foreground">Rank claims for review and pre-build evidence summaries. Every recovery traces to a human-confirmed finding.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Appeals Letters, Provider Data, Medical Policy</p>
                        <p className="text-xs text-muted-foreground">Draft appeal and grievance letters, clean provider rosters, compare medical policies with CMS NCDs and LCDs. Reviewer signs off on each.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-agents">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      <Brain className="w-5 h-5 text-cyan-400 shrink-0" />
                      <span className="min-w-0 break-words">Agents: What Changes for the Executive</span>
                    </span>
                    <NewBadge />
                  </CardTitle>
                  <CardDescription>Agents take actions in systems, not just answer questions.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                    <li><span className="font-medium text-foreground">Identity per agent:</span> Microsoft Entra Agent ID, AWS AgentCore Identity and IAM for agents (preview), Google Agent Identity. You must be able to answer "which agent did this".</li>
                    <li><span className="font-medium text-foreground">Policy outside the model:</span> rules the agent cannot rewrite, for example AgentCore Policy in Cedar (GA March 2026).</li>
                    <li><span className="font-medium text-foreground">Human approval for high-risk actions:</span> payments, coverage decisions, external messages, data deletion.</li>
                    <li><span className="font-medium text-foreground">Top security risk:</span> agent goal hijack (indirect prompt injection through documents, emails, tickets) ranks first on the OWASP Top 10 for Agentic Applications (2026). Defense in depth, not model hardening alone.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-build-buy">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      <Briefcase className="w-5 h-5 text-green-400 shrink-0" />
                      <span className="min-w-0 break-words">Build vs Buy vs Partner</span>
                    </span>
                    <NewBadge />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                    <li><span className="font-medium text-foreground">Buy</span> when the workflow is standard and a vendor product already sits in it (ambient documentation, contact-center platforms, coding tools). Decide on data terms and BAA scope, not features.</li>
                    <li><span className="font-medium text-foreground">Build</span> on a managed platform (Bedrock, Foundry, Agent Platform) when the logic is the plan's own: its medical policies, edits, contracts. That is where the differentiation is.</li>
                    <li><span className="font-medium text-foreground">Partner</span> when you need domain content plus delivery capacity, for example a firm that brings payment-integrity expertise and evaluated assets.</li>
                    <li><span className="font-medium text-foreground">Never build</span> foundation models. Avoid one-model lock-in by keeping prompts, evals and data portable across providers.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="border-green-500/20 bg-green-500/5" data-testid="card-roadmap">
              <CardHeader>
                <CardTitle className="text-xl flex flex-wrap items-center gap-2">First-Year Decisions and Owners <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-green-500/20 text-green-300">First 90 days</Badge>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Approved platforms and BAA scope (CIO and compliance)</li>
                      <li>Two or three use cases with a measured baseline (business owner)</li>
                      <li>AI policy and data classification for PHI (privacy officer)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-blue-500/20 text-blue-300">By month 6</Badge>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Golden sets and eval gates in place for every production use case (AI lead)</li>
                      <li>Agent identity, policy and approval pattern adopted (security)</li>
                      <li>Cost per outcome on a dashboard (finance and AI lead)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-purple-500/20 text-purple-300">By month 12</Badge>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Scale or stop each pilot on its measured result (executive sponsor)</li>
                      <li>Model risk inventory with version pinning and retirement tracking (model risk)</li>
                      <li>Readiness for CMS-0057-F APIs and state AI rules (compliance)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roi" className="space-y-6">
            <ComparisonTable
              title={<>Use Case ROI Analysis <NewBadge kind="updated" /></>}
              description="No savings percentages: published ranges do not transfer. Measure these on your own process before and after the pilot."
              columns={roiColumns}
              data={roiComparisonData}
              highlightColumn="useCase"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-costs">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    Cost Considerations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">API Costs</h4>
                      <p className="text-xs text-muted-foreground">$4 to $8 input / $20 to $40 output per million tokens for frontier models (Dec 2026 list); $2 / $10 workhorse; $0.10 / $0.50 small. Thinking tokens bill as output. Budget on cost per outcome, not per token.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">Infrastructure</h4>
                      <p className="text-xs text-muted-foreground">Vector databases, compute, storage, observability. Count them in cost per outcome alongside model calls.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">People & Process</h4>
                      <p className="text-xs text-muted-foreground">AI/ML engineers, change management, training. Often the largest investment.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-key-metrics">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">Metrics to Measure <NewBadge kind="updated" /></CardTitle>
                  <CardDescription>Measure these yourself. Published averages do not transfer to your process.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 grid-cols-2">
                    <div className="p-4">
                      <div className="font-semibold text-green-400 mb-1">Baseline cycle time</div>
                      <p className="text-sm text-muted-foreground">Time per task before the pilot, measured the same way after</p>
                    </div>
                    <div className="p-4">
                      <div className="font-semibold text-blue-400 mb-1">Cost per outcome</div>
                      <p className="text-sm text-muted-foreground">Model, infrastructure and review cost per completed task</p>
                    </div>
                    <div className="p-4">
                      <div className="font-semibold text-purple-400 mb-1">Override rate</div>
                      <p className="text-sm text-muted-foreground">Share of outputs a reviewer corrects or rejects</p>
                    </div>
                    <div className="p-4">
                      <div className="font-semibold text-orange-400 mb-1">Adoption rate</div>
                      <p className="text-sm text-muted-foreground">Share of eligible users using it weekly</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vendors" className="space-y-6">
            <ComparisonTable
              title={<>Enterprise AI Vendor Comparison <NewBadge kind="updated" /></>}
              description="The decision-relevant fact for a health plan: can PHI go there under a BAA, and on which services. Confirm scope with each vendor before use."
              columns={vendorColumns}
              data={vendorComparisonData}
              highlightColumn="vendor"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-openai">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">Choose by evaluation <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    No independent leaderboard yet ranks Fable 5.2, GPT-6.2 and Gemini 4 Neon together. Run your own golden set; capability gaps between the top labs are narrow and change every quarter.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-anthropic">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">Choose the platform first <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Most frontier models are now on more than one cloud. Pick the cloud where the client's data, BAA and identity already live, then choose models within it.</p>
                </CardContent>
              </Card>
              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-google-aws">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">Watch the fine print <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Preview features are usually outside BAA scope, models retire on published schedules, and output-use terms limit training other models. Put each in the contract review.</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="governance" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-red-500/20 bg-red-500/5" data-testid="card-risks">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Key Risks <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>What boards should know</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">PHI Exposure</p>
                        <p className="text-xs text-muted-foreground">Member data sent to a model, tool or log outside BAA scope. Check the BAA covers the specific service, region and feature.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Wrong Answers in Adverse Decisions</p>
                        <p className="text-xs text-muted-foreground">A plausible but wrong rationale in a denial or appeal is a regulatory and legal exposure. Clinician review stays on every adverse determination.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Agent Goal Hijack</p>
                        <p className="text-xs text-muted-foreground">Instructions hidden in a fax, PDF or web page redirect an agent with real permissions (ASI01 in the OWASP Top 10 for Agentic Applications). Limit tools, enforce policy outside the model, log every action.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Model Retirement and Lock-in</p>
                        <p className="text-xs text-muted-foreground">Vendors retire models on fixed schedules (GPT-4o retired 2026-10-23; Claude Opus 4.5 retires 2027-01-22). Pin versions, track deprecation notices, and keep an eval set so a swap is a test run, not a project.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-framework">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Governance Frameworks to Cite <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>What auditors, clients and boards expect to hear</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">NIST AI RMF 1.0 and the GenAI Profile (NIST AI 600-1)</p>
                        <p className="text-xs text-muted-foreground">The common US risk vocabulary (govern, map, measure, manage). A revision is announced but no draft was published as of late 2026.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">ISO/IEC 42001:2023</p>
                        <p className="text-xs text-muted-foreground">The certifiable AI management system standard. Clients increasingly ask vendors about it in due diligence.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Model risk management</p>
                        <p className="text-xs text-muted-foreground">Inventory every model use, pin model and prompt versions, track vendor deprecations, and re-validate on a golden set before any change.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Human review by risk tier</p>
                        <p className="text-xs text-muted-foreground">Mandatory human decision for coverage, payment and clinical outcomes; sampling for low-risk drafting.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-dates-that-bind">
              <CardHeader>
                <CardTitle className="text-xl flex flex-wrap items-center gap-2">
                  Dates That Bind <NewBadge kind="updated" />
                </CardTitle>
                <CardDescription>Orientation, not legal advice. Confirm classification and obligations with counsel.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <span className="font-medium text-foreground">EU AI Act, Article 50 transparency (2026-08-02, in force):</span> chatbot
                    disclosure, machine-readable marking of AI output, deepfake labels. GPAI enforcement also live.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Colorado SB 26-189 (2027-01-01):</span> replaces the 2024 Colorado AI
                    Act. California SB 53 has been in force since 2026-01-01. No federal statute preempts state AI laws.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">EU AI Act, Annex III high-risk (2027-12-02):</span> employment, credit,
                    education, biometrics, critical infrastructure. Moved from 2026 by the Digital Omnibus.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">EU AI Act, Article 4 AI literacy (applicable since 2025-02-02, softened by the Digital Omnibus from 2026-07-27):</span> providers
                    and deployers must take measures to support sufficient AI literacy of staff who operate AI systems. The Omnibus,
                    Regulation (EU) 2026/1744, changed the duty from "ensure" to a means-based one (exact wording to confirm in the Official Journal text).
                  </li>
                  <li>
                    <span className="font-medium text-foreground">CMS-0057-F (2027-01-01):</span> MA, Medicaid, CHIP and QHP payers must have FHIR
                    Prior Authorization, Provider Access and Payer-to-Payer APIs live.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">CMS WISeR model (2026 to 2031):</span> AI-assisted prior authorization in
                    Original Medicare in six states. Raises scrutiny of payer AI in coverage decisions.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-board-questions">
              <CardHeader>
                <CardTitle className="text-xl flex flex-wrap items-center gap-2">Board-Level Questions <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-purple-400" />
                      Strategy
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Which three workflows will AI change this year, and who owns each result?</li>
                      <li>Where do we build, where do we buy, and where do we partner?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-400" />
                      Organization
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>How does our staffing model change as agents absorb analyst work?</li>
                      <li>Who is accountable for AI governance, by name?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Shield className="w-4 h-4 text-red-400" />
                      Risk
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Can we show which model version and reviewer made each coverage-related recommendation?</li>
                      <li>What is our AI incident process, and has it been tested?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      Investment
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>What is cost per outcome for each production use case, against its baseline?</li>
                      <li>Which pilots will we stop, and on what evidence?</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
