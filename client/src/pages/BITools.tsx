import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import {
  BarChart3, MessageSquare, Brain, Layers, Shield, CheckCircle,
  DollarSign, Building2, AlertTriangle, Database
} from "lucide-react";
import { SiAmazon } from "react-icons/si";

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
    emerald: "text-emerald-400",
    teal: "text-teal-400"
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

/** Payer KPIs that natural-language BI must answer from one governed definition each. */
const payerKpis = [
  { kpi: "PMPM cost", question: "Why did PMPM rise in Q3 for the Medicare Advantage line?", trap: "Allowed vs paid, and which member months count" },
  { kpi: "Denial rate by reason code", question: "Which denial reason codes grew most this quarter?", trap: "Initial vs final denials; overturned appeals" },
  { kpi: "Claims lag", question: "How has paid-date lag changed by provider group?", trap: "Incurred vs paid date; open IBNR months" },
  { kpi: "Medical loss ratio (MLR)", question: "What is MLR year to date by line of business?", trap: "Regulatory MLR vs internal MLR definitions" },
  { kpi: "Prior auth turnaround", question: "Are we meeting turnaround targets for expedited requests?", trap: "Clock start and stop rules differ by line of business" },
];

/** Current BI and semantic options payer clients run. Items marked "to confirm" were not verified against vendor docs. */
const comparisonData = [
  { platform: "Quick Sight (AWS Quick)", ai: "Generative BI in AWS Quick", semantic: "Topics and datasets; AWS Context (GA) for shared business definitions", phi: "Listed as Amazon Quick on the AWS HIPAA list (2026-11-16); AWS Context not yet listed" },
  { platform: "Microsoft Fabric / Power BI", ai: "Copilot in Power BI and Fabric; requires paid Fabric capacity (SKU to confirm)", semantic: "Semantic models; Fabric IQ", phi: "Check Microsoft's HIPAA scope for Fabric and Copilot" },
  { platform: "Tableau", ai: "Tableau Pulse and Tableau Agent, part of Salesforce Agentforce (to confirm current naming). Ask Data was retired in Tableau 2024.1", semantic: "Tableau semantic layer (to confirm)", phi: "Confirm BAA scope with Salesforce" },
  { platform: "Databricks AI/BI", ai: "AI/BI Genie (natural-language questions) and AI/BI Dashboards", semantic: "Unity Catalog metric definitions (to confirm feature name)", phi: "Confirm against the Databricks HIPAA regional feature table" },
  { platform: "Snowflake", ai: "Snowflake AI layer (Cortex Analyst, Snowflake Intelligence; to confirm current naming)", semantic: "Semantic views (to confirm)", phi: "Confirm Snowflake BAA and feature scope" },
  { platform: "Sigma", ai: "AI features on the warehouse (to confirm)", semantic: "Uses the warehouse's governed tables", phi: "Confirm BAA with Sigma and the warehouse" },
  { platform: "Looker", ai: "Gemini in Looker (to confirm feature status)", semantic: "LookML semantic model", phi: "Confirm Looker is in the Google Cloud BAA product list" },
];

const converseCode = `// Explain a governed payer KPI with Bedrock (Converse API).
// Send only aggregated, de-identified metrics and their definitions, never member-level rows.
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

const bedrock = new BedrockRuntimeClient({ region: "us-east-1" });
const MODEL_ID = "<your-claude-bedrock-model-id>"; // placeholder: copy from the Bedrock console and pin it

type Kpi = {
  name: string;          // e.g. "Denial rate by reason code"
  definition: string;    // from the semantic layer, not from the model
  current: Record<string, number>;
  prior: Record<string, number>;
};

export async function explainKpi(kpi: Kpi, question: string): Promise<string> {
  const response = await bedrock.send(new ConverseCommand({
    modelId: MODEL_ID,
    system: [{ text: "Explain health plan KPIs using only the figures provided. If a figure is missing, say so. Do not estimate." }],
    messages: [{
      role: "user",
      content: [{ text: \`KPI: \${JSON.stringify(kpi)}\\nQuestion: \${question}\` }],
    }],
    inferenceConfig: { maxTokens: 800 },
  }));
  return response.output?.message?.content?.[0]?.text ?? "";
}`;

export default function BITools() {
  return (
    <PageLayout>
      <ContentPage
        title="Business Intelligence & Generative BI"
        subtitle="What to trust in natural-language BI for health plans, how to govern it, what it costs, and how the current platforms compare (December 2026)."
        badge="BI & Analytics"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/catalog" },
          { label: "BI Tools", href: "/services/bi-tools" }
        ]}
      >
        <TLDRBox
          points={[
            "Natural-language BI is only as good as the definitions under it: one governed definition of \"paid claim\", PMPM and MLR, in a semantic layer, before anyone asks a question",
            "Quick Sight (AWS Quick) is on the AWS HIPAA list as Amazon Quick; AWS Context (GA) is not yet listed, so keep PHI off it",
            "Licensing moved to bundled AWS Quick per-user plans in Nov 2026; check aws.amazon.com/quick/pricing before budgeting",
            "Payer clients also run Fabric with Copilot, Databricks AI/BI Genie, Snowflake, Sigma, Tableau and Looker; meet them where their governed data already is",
            "Amazon Q Business is reported in maintenance with no new customers; start new work on AWS Quick or Bedrock Managed Knowledge Base"
          ]}
        />

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Rewritten for December 2026. Amazon QuickSight is now Quick Sight inside AWS Quick (formerly QuickSight).</span>
        </div>

        <Tabs defaultValue="genbi" className="mt-8">
          <TabsList className="mb-6 flex flex-wrap gap-1">
            <TabsTrigger value="genbi" className="gap-2" data-testid="tab-q-features">
              <MessageSquare className="w-4 h-4" />
              Generative BI
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2" data-testid="tab-comparison">
              <Layers className="w-4 h-4" />
              Platform Comparison
            </TabsTrigger>
            <TabsTrigger value="quick" className="gap-2" data-testid="tab-quick-suite">
              <Building2 className="w-4 h-4" />
              AWS Quick
            </TabsTrigger>
            <TabsTrigger value="integration" className="gap-2" data-testid="tab-integration">
              <Brain className="w-4 h-4" />
              Build on Bedrock
            </TabsTrigger>
          </TabsList>

          {/* Generative BI: trust, governance, cost */}
          <TabsContent value="genbi">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2" data-testid="text-q-title">Generative BI for Health Plans <NewBadge /></h2>
              <p className="text-muted-foreground mb-6">
                Business users ask questions in plain English and get a chart or a narrative. The risk is a confident wrong number. For a payer, a wrong MLR or denial rate can reach a regulator or a client board.
              </p>

              <Card className="border-cyan-500/30 bg-cyan-500/5 mb-6">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                    Test it on payer KPIs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" data-testid="table-payer-kpis">
                      <thead>
                        <tr className="border-b border-border/50">
                          <th className="text-left py-2 px-3 font-medium">KPI</th>
                          <th className="text-left py-2 px-3 font-medium">Sample question</th>
                          <th className="text-left py-2 px-3 font-medium">Definition trap to settle first</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payerKpis.map((row) => (
                          <tr key={row.kpi} className="border-b border-border/30">
                            <td className="py-2 px-3 font-medium text-cyan-300">{row.kpi}</td>
                            <td className="py-2 px-3 text-muted-foreground">{row.question}</td>
                            <td className="py-2 px-3 text-xs text-muted-foreground">{row.trap}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      What to trust
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList items={[
                      "Answers built on a governed semantic layer (AWS Context, Fabric semantic models, Unity Catalog metrics, LookML)",
                      "Answers that show the query or definition used",
                      "Accuracy measured on a golden set of real KPI questions with known answers, rerun after every model or schema change",
                      "Narratives limited to figures the tool returned, never estimates"
                    ]} />
                  </CardContent>
                </Card>
                <Card className="border-rose-500/30 bg-rose-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="w-5 h-5 text-rose-400" />
                      Governance and PHI
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList items={[
                      "Row-level security per client and per line of business; test it with a user from each",
                      "Use only HIPAA-listed services for PHI; Amazon Quick is listed, AWS Context is not yet",
                      "Aggregate or de-identify before any data reaches a model outside the BI tool",
                      "Log questions and answers for audit; certify the dashboards that go to executives"
                    ]} color="purple" />
                  </CardContent>
                </Card>
                <Card className="border-amber-500/30 bg-amber-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-amber-400" />
                      Cost
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList items={[
                      "AWS Quick: bundled per-user licensing since Nov 2026; check aws.amazon.com/quick/pricing",
                      "Power BI Copilot needs paid Fabric capacity; size capacity, not seats",
                      "Warehouse-native AI (Databricks, Snowflake) bills as compute; cap it per workspace",
                      "The bigger cost is building and maintaining the semantic layer; budget it first"
                    ]} color="yellow" />
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* Comparison Tab */}
          <TabsContent value="comparison">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2" data-testid="text-comparison-title">BI Platform Comparison <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                Items marked "to confirm" were not verified against vendor documentation this cycle. Confirm BAA scope for the exact feature before PHI touches it.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-bi-comparison">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-medium">Platform</th>
                      <th className="text-left py-3 px-4 font-medium">Natural-language and AI features</th>
                      <th className="text-left py-3 px-4 font-medium">Semantic layer</th>
                      <th className="text-left py-3 px-4 font-medium">PHI note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, idx) => (
                      <tr key={row.platform} className="border-b border-border/30" data-testid={`row-comparison-${idx}`}>
                        <td className="py-3 px-4 font-medium text-foreground">{row.platform}</td>
                        <td className="py-3 px-4 text-muted-foreground">{row.ai}</td>
                        <td className="py-3 px-4 text-muted-foreground">{row.semantic}</td>
                        <td className="py-3 px-4 text-xs text-muted-foreground">{row.phi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Card className="border-blue-500/30 bg-blue-500/5 mt-6">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Rule of thumb:</span> put generative BI where the governed data and definitions already live. A Snowflake or Databricks client gets more from warehouse-native AI on its own semantic layer than from moving data into a new BI tool.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* AWS Quick Tab */}
          <TabsContent value="quick">
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center">
                  <SiAmazon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground flex flex-wrap items-center gap-2" data-testid="text-quick-suite-title">AWS Quick and Quick Sight <NewBadge kind="updated" /></h2>
                  <p className="text-muted-foreground">AWS's AI workspace for business users; Quick Sight is its BI component</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-emerald-500/30 bg-emerald-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg">What it is</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList items={[
                      "AWS Quick (renamed from Amazon Quick in Nov 2026): chat, research, BI (Quick Sight), documents and automation",
                      "re:Invent 2026 added Quick Docs, industry solutions and legal solutions (preview) and Kiro integration under one license",
                      "Quick Sight keeps dashboards, embedded analytics and generative BI on governed datasets",
                      "Amazon Q Business customers should plan a move to AWS Quick"
                    ]} color="emerald" />
                  </CardContent>
                </Card>
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Database className="w-5 h-5 text-cyan-400" />
                      Payer setup checklist
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList items={[
                      "Under the AWS BAA (listed as Amazon Quick); keep preview features off PHI",
                      "Row-level security by client and line of business",
                      "Shared KPI definitions in AWS Context (GA, free to create graphs) for non-PHI metadata until it is HIPAA-listed",
                      "Pricing: per-user AWS Quick plans; check aws.amazon.com/quick/pricing before budgeting"
                    ]} color="teal" />
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* Build on Bedrock Tab */}
          <TabsContent value="integration">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex flex-wrap items-center gap-2" data-testid="text-integration-title">Build on Bedrock <NewBadge kind="updated" /></h2>
              <p className="text-muted-foreground mb-6">
                When the BI tool's built-in features are not enough, for example a KPI explainer inside a client portal, call Bedrock with governed, aggregated metrics. Keep the semantic layer as the source of every number.
              </p>
              <div className="bg-background/50 rounded-lg p-4 mb-6 font-mono text-xs overflow-x-auto border border-border/50">
                <pre className="text-blue-300">{converseCode}</pre>
              </div>
              <Card className="border-orange-500/30 bg-orange-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                    Avoid
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FeatureList items={[
                    "Sending dashboard JSON or member-level rows to a model",
                    "Letting the model compute KPIs; the semantic layer computes, the model explains",
                    "Unpinned model IDs; pin the version and read its end-of-life date on the model card"
                  ]} color="orange" icon={Shield} />
                  <div className="mt-4 flex flex-wrap gap-1">
                    {["Quick Sight (AWS Quick)", "AWS Context", "Amazon Bedrock", "Bedrock Managed Knowledge Base"].map((t) => (
                      <Badge key={t} variant="secondary">{t}</Badge>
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
