import { useEffect } from "react";
import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ComparisonTable from "@/components/ComparisonTable";
import ArchitectureShowcase from "@/components/ArchitectureShowcase";
import TLDRBox from "@/components/TLDRBox";
import { NewBadge } from "@/components/NewBadge";
import {
  Layers, Cloud, Cpu, DollarSign, Zap, Brain,
  Building2, Globe, Lock, BarChart3, Sparkles, Gauge, ArrowRight
} from "lucide-react";

/*
 * Model landscape as of 2026-12-06.
 * Source of truth: docs/investigations/industry-update-2026-12.md, sections 1 and 2.
 * Prices are list prices per million tokens (input / output), standard tier, USD.
 * Do not add models, prices or dates that are not in that dossier.
 */
const LANDSCAPE_AS_OF = "2026-12-06";

const llmComparisonData = [
  { model: "Claude Fable 5.2", provider: "Anthropic", released: "2026-11-09", contextWindow: "1M / 128K", thinking: "Adaptive, always on (default high)", weights: "Closed", inputCost: "$8.00", outputCost: "$40.00" },
  { model: "Claude Opus 5.5", provider: "Anthropic", released: "2026-09-22", contextWindow: "1M / 128K", thinking: "Adaptive, always on (default medium)", weights: "Closed", inputCost: "$4.00", outputCost: "$20.00" },
  { model: "Claude Sonnet 5.5", provider: "Anthropic", released: "2026-09-28", contextWindow: "1M / 128K", thinking: "Adaptive (default high)", weights: "Closed", inputCost: "$2.00", outputCost: "$10.00" },
  { model: "Claude Haiku 5.5", provider: "Anthropic", released: "2026-10-07", contextWindow: "1M / 128K", thinking: "Adaptive (default medium)", weights: "Closed", inputCost: "from $0.10", outputCost: "from $0.50" },
  { model: "GPT-6.2 Astra", provider: "OpenAI", released: "2026-11-17", contextWindow: "1.05M / 128K", thinking: "Effort low to max", weights: "Closed", inputCost: "$8.00", outputCost: "$40.00" },
  { model: "GPT-6.2 Sol", provider: "OpenAI", released: "2026-11-17", contextWindow: "1.05M / 128K", thinking: "Effort low to max", weights: "Closed", inputCost: "$2.00", outputCost: "$10.00" },
  { model: "GPT-6.1 Terra", provider: "OpenAI", released: "2026-10-26", contextWindow: "1.05M / 128K", thinking: "Effort none to max", weights: "Closed", inputCost: "$1.00", outputCost: "$5.00" },
  { model: "GPT-6 Luna", provider: "OpenAI", released: "2026-09-22", contextWindow: "1.05M / 128K", thinking: "Effort none to max", weights: "Closed", inputCost: "$0.10", outputCost: "$0.50" },
  { model: "Gemini 4 Carbon", provider: "Google", released: "2026-11-10", contextWindow: "1M / 64K", thinking: "Not stated in docs", weights: "Closed", inputCost: "$4.00", outputCost: "$20.00" },
  { model: "Gemini 4 Neon", provider: "Google", released: "2026-11-18", contextWindow: "1M / 64K", thinking: "Not stated in docs", weights: "Closed", inputCost: "$3.00", outputCost: "$15.00" },
  { model: "Gemini 4 Hydrogen", provider: "Google", released: "2026-11-12 (single source)", contextWindow: "1M / 64K", thinking: "Four configurable levels (single source)", weights: "Closed", inputCost: "$1.50", outputCost: "$7.50" },
  { model: "Gemini 3.8 Flash", provider: "Google", released: "2026-09-02 (GA)", contextWindow: "Not stated", thinking: "Not stated", weights: "Closed", inputCost: "$0.75", outputCost: "$3.75" },
  { model: "Muse Wonder", provider: "Meta", released: "2026-10-12", contextWindow: "Not stated", thinking: "Not stated", weights: "Closed", inputCost: "$4.00", outputCost: "$20.00" },
  { model: "grok-4.7", provider: "xAI", released: "2026-09-21", contextWindow: "500K", thinking: "Encrypted reasoning (Responses API)", weights: "Closed", inputCost: "$2.00", outputCost: "$6.00" },
  { model: "Amazon Ergo", provider: "Amazon", released: "2026-12-01", contextWindow: "Not stated", thinking: "Not stated", weights: "Open", inputCost: "$1.00 (single source)", outputCost: "$3.00 (single source)" },
];

const llmColumns = [
  { key: "model", label: "Model", sortable: true },
  { key: "provider", label: "Lab", sortable: true },
  { key: "released", label: "Released", sortable: true },
  { key: "contextWindow", label: "Context / max out" },
  { key: "thinking", label: "Thinking control" },
  { key: "weights", label: "Weights", type: "badge" as const },
  { key: "inputCost", label: "Input/1M", sortable: true, type: "text" as const },
  { key: "outputCost", label: "Output/1M", sortable: true, type: "text" as const },
];

const openWeightModels = [
  { model: "Kimi K3.1 Pro", lab: "Moonshot", date: "API 2026-10-23; weights about 2026-11-04", size: "2.8T MoE, 104B active, 1M context", license: "MIT-style, large-operator conditions", note: "Top open-weights model on AA Index v5 (46)" },
  { model: "Muse Spark Open", lab: "Meta", date: "2026-10-15", size: "816B MoE, 42B active, 1M context, multimodal", license: "Muse Model License", note: "Also on SageMaker AI, Model Garden, Microsoft Foundry (single source)" },
  { model: "Mistral Large 4", lab: "Mistral", date: "Preview 2026-10-06; weights later in Oct", size: "About 1.05T MoE, about 52B active, multimodal", license: "Open weights", note: "Trained in Mistral's own European datacenters" },
  { model: "Amazon Ergo", lab: "Amazon", date: "2026-12-01", size: "Reported about 1.1T total, about 55B active (to confirm against the AWS model card)", license: "Amazon Ergo Open-Weights License", note: "Software engineering and agents; Bedrock or Hugging Face" },
  { model: "DeepSeek V4-Pro / V4.1-Flash", lab: "DeepSeek", date: "V4-Pro GA 2026-08-13; V4.1-Flash 2026-09-10", size: "V4-Pro 1.6T / 49B active; 1M context", license: "MIT", note: "V4.1-Flash-1017 adds image input" },
  { model: "Qwen4-35B-A3B", lab: "Alibaba", date: "2026-12-04", size: "35B MoE, about 3B active, 1M context, multimodal", license: "Apache 2.0 (secondary source)", note: "Closed sibling: Qwen4-Max (2026-11-16)" },
  { model: "Gemma 4", lab: "Google", date: "2026-04-02", size: "E2B, E4B, 26B MoE, 31B dense", license: "Apache 2.0", note: "E2B / E4B run in about 5 GB RAM at 4-bit" },
  { model: "Mistral Small 4", lab: "Mistral", date: "2026-03-16", size: "Unifies reasoning, vision and coding", license: "Apache 2.0", note: "Single source" },
  { model: "gpt-oss-120b / 20b", lab: "OpenAI", date: "Aug 2025", size: "", license: "Apache 2.0", note: "Still OpenAI's only open models; successor status unverified" },
];

/* Embeddings and rerankers: only Gemini Embedding 2 is verified current in the Dec 2026 dossier. */
const embeddingNotes = [
  { name: "Gemini Embedding 2 (Google)", text: "Current Google embedding model (Gemini API and Gemini Enterprise Agent Platform)." },
  { name: "Amazon Bedrock", text: "Choose an embedding model and a reranker from the Bedrock catalog; pin the version. Current model versions and prices to confirm in the console." },
  { name: "Selection rule", text: "Pick on your own retrieval golden set (recall@k on real queries), not a public leaderboard. Changing the embedding model means re-embedding the whole corpus." },
];

const cloudComparisonData = [
  { provider: "Amazon Bedrock", models: "Claude 5.5 family and Fable 5.2, Amazon Ergo, Nova 2 Lite and Sonic; GPT-6 Sol (superseded on the OpenAI API by GPT-6.2 Sol), GPT-6 Luna and GPT-6 Cyber for eligible customers", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "AWS shops" },
  { provider: "Microsoft Foundry", models: "Claude, OpenAI models, Muse Spark Open and others", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "Microsoft shops" },
  { provider: "Gemini Enterprise Agent Platform", models: "Gemini 4, Claude (Google- and Anthropic-managed), Model Garden incl. Muse Spark Open", rag: true, agents: true, guardrails: true, fineTuning: true, bestFor: "GCP users" },
  { provider: "OpenAI API", models: "GPT-6.x lineup, GPT-Realtime-2.1, GPT-Image-2.6", rag: true, agents: true, guardrails: false, fineTuning: true, bestFor: "OpenAI-first" },
  { provider: "Claude API", models: "Claude 5.5 family and Fable 5.2; Claude Agent SDK and Managed Agents", rag: false, agents: true, guardrails: true, fineTuning: false, bestFor: "Claude-first" },
];

const cloudColumns = [
  { key: "provider", label: "Platform", sortable: true },
  { key: "models", label: "Frontier models (Dec 2026)" },
  { key: "rag", label: "Managed retrieval (hosted file search or knowledge base)", type: "boolean" as const },
  { key: "agents", label: "Agent Framework", type: "boolean" as const },
  { key: "guardrails", label: "Guardrails", type: "boolean" as const },
  { key: "fineTuning", label: "Fine-Tuning", type: "boolean" as const },
  { key: "bestFor", label: "Best For", type: "badge" as const },
];

const architectureNodes = [
  { id: "user", label: "User Query", icon: Globe, color: "cyan" },
  { id: "gateway", label: "API Gateway", icon: Lock, color: "purple" },
  { id: "router", label: "Model Router", icon: Brain, color: "blue" },
  { id: "llm", label: "Foundation Model", icon: Cpu, color: "green" },
  { id: "response", label: "Response", icon: Sparkles, color: "orange" },
];

type LabCard = {
  lab: string;
  family: string;
  border: string;
  gradient: string;
  rows: { name: string; tag: string; text: string }[];
  note?: string;
};

const labCards: LabCard[] = [
  {
    lab: "Anthropic",
    family: "Claude 5 family",
    border: "border-orange-500/20 bg-orange-500/5",
    gradient: "from-orange-500 to-red-500",
    rows: [
      { name: "Claude Fable 5.2", tag: "Hardest work", text: "Demanding reasoning and long-horizon agentic work. 1M / 128K. $8 / $40. Released 2026-11-09." },
      { name: "Claude Opus 5.5", tag: "Recommended default", text: "Anthropic's default for most workloads. Effort low, medium, high, xhigh, max. Thinking cannot be turned off. $4 / $20; fast mode $8 / $40. Released 2026-09-22." },
      { name: "Claude Sonnet 5.5", tag: "Workhorse", text: "1M / 128K, adaptive thinking (default high). $2 / $10. Released 2026-09-28." },
      { name: "Claude Haiku 5.5", tag: "Small", text: "From $0.10 / $0.50. Anthropic says about 75% cheaper to run than its predecessor (vendor-reported). Released 2026-10-07." },
    ],
    note: "Claude Mythos 5.2 (2026-11-09) is limited to vetted organizations. All current Claude models take text and image input and produce text.",
  },
  {
    lab: "OpenAI",
    family: "GPT-6 family (named tiers)",
    border: "border-green-500/20 bg-green-500/5",
    gradient: "from-green-500 to-emerald-500",
    rows: [
      { name: "GPT-6.2 Astra", tag: "Frontier", text: "1.05M / 128K, effort low to max. $8 / $40. Released 2026-11-17." },
      { name: "GPT-6.2 Sol", tag: "Everyday", text: "1.05M / 128K, effort low to max. $2 / $10. Released 2026-11-17." },
      { name: "GPT-6.1 Terra", tag: "Fast", text: "Visual reasoning and computer use. Effort none to max. $1 / $5. Released 2026-10-26." },
      { name: "GPT-6 Luna", tag: "High volume", text: "Effort none to max. $0.10 / $0.50. Released 2026-09-22." },
    ],
    note: "Restricted: GPT-6 Cyber and GPT-Rosalind (life sciences, approved orgs). Voice: GPT-Live-1.1, GPT-Realtime-2.1. Image: GPT-Image-2.6.",
  },
  {
    lab: "Google",
    family: "Gemini 4 family (element names)",
    border: "border-blue-500/20 bg-blue-500/5",
    gradient: "from-blue-500 to-purple-500",
    rows: [
      { name: "Gemini 4 Carbon", tag: "Hardest", text: "1M / 64K; text, image, audio, video, documents in. $4 / $20 (launched at an introductory $2 / $10). Released 2026-11-10." },
      { name: "Gemini 4 Neon", tag: "Balanced", text: "1M / 64K. $3 / $15. Released 2026-11-18." },
      { name: "Gemini 4 Hydrogen", tag: "Fast", text: "Everyday coding and agentic work. 1M / 64K. Four configurable thinking levels (single source). $1.50 / $7.50. Released 2026-11-12 (single source)." },
      { name: "Gemini 3.8 Flash", tag: "Flash tier", text: "$0.75 / $3.75, rising to $1.50 / $7.50 on 2027-01-01. GA 2026-09-02." },
    ],
    note: "Gemini 4 Live handles real-time voice and video (128K / 64K). Gemini 4 Argon is deprecated and routes to Carbon after 2026-12-15.",
  },
  {
    lab: "Meta, xAI, Microsoft",
    family: "Other closed frontier",
    border: "border-purple-500/20 bg-purple-500/5",
    gradient: "from-purple-500 to-pink-500",
    rows: [
      { name: "Muse Wonder (Meta)", tag: "Frontier", text: "Meta's first frontier model, closed. Meta Model API and Muse Code. $4 / $20. Released 2026-10-12." },
      { name: "grok-4.7 (xAI)", tag: "Coding", text: "500K context. $2 / $6; prompts over 200K bill at double. Released 2026-09-21. Grok 5 not released." },
      { name: "MAI Code 2 (Microsoft)", tag: "Coding", text: "GA in GitHub Copilot (Ignite, 2026-11-17). Foundry availability unverified. Microsoft's price-performance claim is vendor-reported." },
    ],
  },
];

export default function GenAIModels() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <PageLayout>
      <ContentPage
        badge="Part II"
        title="Foundation Models & Cloud Providers"
        subtitle="The current frontier and open-weight models, what they cost, how thinking is controlled, and how to choose. Landscape as of 2026-12-06."
      >
        <div className="not-prose mb-6 flex flex-wrap items-center gap-3" data-testid="models-refresh-strip">
          <NewBadge kind="updated" />
          <Badge variant="outline" className="border-cyan-500/40 text-cyan-300">Landscape verified as of {LANDSCAPE_AS_OF}</Badge>
          <Link href="/genai/whats-new" className="inline-flex items-center gap-1 text-sm text-cyan-400 underline">
            What changed in 2026 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <TLDRBox points={[
          "Four-way frontier race: Anthropic (Claude Fable 5.2, Opus 5.5), OpenAI (GPT-6.2 Astra, Sol), Google (Gemini 4 Carbon, Neon, Hydrogen) and Meta (Muse Wonder). All four flagships ship 1M-token context.",
          "List prices converged: about $4 to $8 input / $20 to $40 output at the top, $2 / $10 for the workhorse tier, $0.10 / $0.50 for small models (Haiku 5.5, GPT-6 Luna).",
          "Reasoning is a dial, not a separate model: every flagship has an effort setting, and Fable 5.2 and Opus 5.5 do not allow thinking off.",
          "Open weights reached trillion scale: Kimi K3.1 Pro leads, with Muse Spark Open, Mistral Large 4, DeepSeek V4, Qwen4 and Amazon Ergo close behind.",
          "Default pick for most workloads: Claude Opus 5.5 (Anthropic's recommendation); route by step, not by vendor loyalty.",
        ]} />

        <Tabs defaultValue="models" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid" data-testid="models-tabs">
            <TabsTrigger value="models" data-testid="tab-models">LLM Comparison</TabsTrigger>
            <TabsTrigger value="architectures" data-testid="tab-architectures">Architectures</TabsTrigger>
            <TabsTrigger value="providers" data-testid="tab-providers">Cloud Providers</TabsTrigger>
            <TabsTrigger value="architecture" data-testid="tab-architecture">Deployment</TabsTrigger>
            <TabsTrigger value="selection" data-testid="tab-selection">Selection Guide</TabsTrigger>
          </TabsList>

          <TabsContent value="models" className="space-y-6">
            <div className="not-prose flex items-center gap-2">
              <h3 className="text-lg font-semibold">Frontier model comparison</h3>
              <NewBadge kind="updated" />
            </div>
            <ComparisonTable
              title={`Frontier LLM Comparison (as of ${LANDSCAPE_AS_OF})`}
              description="List prices per million tokens, input / output, standard tier, USD. Context shows input window / maximum synchronous output."
              columns={llmColumns}
              data={llmComparisonData}
              highlightColumn="model"
            />

            <div className="grid gap-6 md:grid-cols-2">
              {labCards.map((c) => (
                <Card key={c.lab} className={c.border} data-testid={`card-${c.lab.toLowerCase().split(",")[0]}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center`}>
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg flex flex-wrap items-center gap-2">{c.lab} <NewBadge kind="updated" /></CardTitle>
                        <CardDescription>{c.family}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {c.rows.map((r) => (
                      <div key={r.name}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{r.name}</span>
                          <Badge variant="outline" className="text-xs">{r.tag}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{r.text}</p>
                      </div>
                    ))}
                    {c.note && <p className="text-xs text-muted-foreground border-t border-border/40 pt-2">{c.note}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card id="thinking" className="scroll-mt-24 border-orange-500/20 bg-orange-500/5" data-testid="card-thinking-controls">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Gauge className="w-5 h-5 text-orange-400" />
                  <CardTitle className="text-xl flex flex-wrap items-center gap-2">Thinking and effort controls <NewBadge /></CardTitle>
                </div>
                <CardDescription>Reasoning stopped being a separate model class in 2026.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-3 text-sm text-muted-foreground">
                <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                  <p className="font-semibold text-foreground mb-1">Anthropic</p>
                  <p>Adaptive thinking plus <code>effort</code> (low to max). Default effort: Fable 5.2 high, Opus 5.5 medium, Sonnet 5.5 high, Haiku 5.5 medium. Fable 5.2 and Opus 5.5 cannot turn thinking off.</p>
                </div>
                <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                  <p className="font-semibold text-foreground mb-1">OpenAI</p>
                  <p>Reasoning effort low to max on GPT-6.2 Astra and Sol; none to max on GPT-6.1 Terra and GPT-6 Luna. The separate o-series reasoning models are legacy.</p>
                </div>
                <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                  <p className="font-semibold text-foreground mb-1">API changes to tell the team</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Legacy: manual thinking budgets are not accepted on Claude models after the 4.6 generation.</li>
                    <li>temperature, top_p and top_k were removed from the Claude API in version 2026-10-21.</li>
                    <li>Dateless Claude model IDs are pinned snapshots, not moving aliases.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-opensource">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl flex flex-wrap items-center gap-2">Open-weight models <NewBadge kind="updated" /></CardTitle>
                    <CardDescription>Trillion-parameter MoE with 40B to 105B active parameters is the open-weight norm. Kimi K3.1 Pro scored 46 on AA Index v5 vs 58 for the top closed model (2026-10-27).</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Model</TableHead>
                      <TableHead>Lab</TableHead>
                      <TableHead>Released</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>License</TableHead>
                      <TableHead>Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {openWeightModels.map((m) => (
                      <TableRow key={m.model}>
                        <TableCell className="font-medium">{m.model}</TableCell>
                        <TableCell>{m.lab}</TableCell>
                        <TableCell className="text-xs">{m.date}</TableCell>
                        <TableCell className="text-xs">{m.size}</TableCell>
                        <TableCell className="text-xs">{m.license}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{m.note}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-embeddings">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2"><Layers className="w-5 h-5 text-cyan-400" /> Embeddings and rerankers <NewBadge /></CardTitle>
                <CardDescription>The retrieval models behind RAG. Selection method and managed options: <Link href="/genai/rag" className="text-cyan-400 underline">RAG page</Link>.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                {embeddingNotes.map((e) => (
                  <p key={e.name}><b className="text-foreground">{e.name}:</b> {e.text}</p>
                ))}
              </CardContent>
            </Card>

            <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="card-price-tiers">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2"><DollarSign className="w-5 h-5 text-emerald-400" /> Price tiers at a glance <NewBadge /></CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tier</TableHead>
                      <TableHead>Anthropic</TableHead>
                      <TableHead>OpenAI</TableHead>
                      <TableHead>Google</TableHead>
                      <TableHead>Meta</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow><TableCell className="font-medium">Frontier / hardest</TableCell><TableCell>Fable 5.2 $8 / $40</TableCell><TableCell>GPT-6.2 Astra $8 / $40</TableCell><TableCell>Gemini 4 Carbon $4 / $20</TableCell><TableCell>Muse Wonder $4 / $20</TableCell></TableRow>
                    <TableRow><TableCell className="font-medium">Default flagship</TableCell><TableCell>Opus 5.5 $4 / $20</TableCell><TableCell>n/a</TableCell><TableCell>Gemini 4 Neon $3 / $15</TableCell><TableCell>n/a</TableCell></TableRow>
                    <TableRow><TableCell className="font-medium">Workhorse</TableCell><TableCell>Sonnet 5.5 $2 / $10</TableCell><TableCell>GPT-6.2 Sol $2 / $10</TableCell><TableCell>Gemini 4 Hydrogen $1.50 / $7.50</TableCell><TableCell>n/a</TableCell></TableRow>
                    <TableRow><TableCell className="font-medium">Small / high volume</TableCell><TableCell>Haiku 5.5 from $0.10 / $0.50</TableCell><TableCell>GPT-6 Luna $0.10 / $0.50</TableCell><TableCell>Gemini 3.5 Flash-Lite $0.30 / $2.50</TableCell><TableCell>n/a</TableCell></TableRow>
                  </TableBody>
                </Table>
                <p className="text-xs text-muted-foreground mt-2">Worked cost math, caching and batch: see the <Link href="/genai/economics" className="text-cyan-400 underline">Economics page</Link>.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="architectures" className="space-y-6">
            <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-architectures-summary">
              <CardHeader>
                <CardTitle className="text-xl flex flex-wrap items-center gap-2">Architectures: what a buyer needs to know <NewBadge kind="updated" /></CardTitle>
                <CardDescription>The deep dive on attention variants, state-space models and quantization formats lives on the NextGen Architectures page.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Every frontier model is a Transformer.</li>
                  <li>MoE with 40-105B active parameters is the open-weight norm; all weights still have to fit in memory.</li>
                  <li>4-bit quantization cuts self-host memory about 4x vs FP16 (a 70B dense model drops from about 140GB to about 35GB), at some quality cost you must measure.</li>
                  <li>Long-context cost grows with length, so prompt caching and RAG still matter at 1M tokens.</li>
                  <li>State-space and hybrid architectures (for example Mamba-style models) remain research for enterprise buyers.</li>
                </ul>
                <Link href="/genai/nextgen" className="inline-flex items-center gap-1 text-sm text-cyan-400 underline">
                  NextGen Architectures deep dive <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="providers" className="space-y-6">
            <div className="not-prose flex items-center gap-2">
              <h3 className="text-lg font-semibold">Where the models run</h3>
              <NewBadge kind="updated" />
            </div>
            <ComparisonTable
              title="Cloud AI Platform Comparison"
              description="Where the current frontier models are offered. Claude is on the Claude API, Amazon Bedrock, Google Cloud and Microsoft Foundry. GPT-6.2 on Microsoft Foundry and Databricks availability of all three vendors are unverified."
              columns={cloudColumns}
              data={cloudComparisonData}
              highlightColumn="provider"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-aws">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <Cloud className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Amazon Bedrock <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>AWS model platform</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> Claude 5.5 family and Fable 5.2</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> Amazon Ergo (open weights, 2026-12-01); Nova 2 Lite and Nova 2 Sonic</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> GPT-6 Sol (superseded on the OpenAI API by GPT-6.2 Sol), GPT-6 Luna and GPT-6 Cyber for eligible customers (announced 2026-12-01)</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> AgentCore Policy (Cedar) for agent guardrails, GA Mar 2026</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> Managed Knowledge Base (fully managed RAG, GA 2026-06-17); Claude on premises through AWS AI Factories (announced 2026-12-02, status not stated) <NewBadge /></li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-orange-400 shrink-0" /> On the AWS HIPAA Eligible Services list (updated 2026-11-16)</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">Nova Canvas and Reel reached end of life on Bedrock on 2026-09-30 (retired); Nova Premier is reported wound down but is not on the AWS EOL table.</p>
                  <Badge className="bg-orange-500/20 text-orange-300">Best for: AWS enterprises</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-azure">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Microsoft Foundry <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>Multi-vendor host (formerly Azure AI Foundry, renamed)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-blue-400 shrink-0" /> Hosts Claude, OpenAI models, Muse Spark Open and others</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-blue-400 shrink-0" /> Seven MAI models announced at Ignite (2026-11-17), incl. MAI Code 2</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-blue-400 shrink-0" /> GPT-6.2 and MAI Code 2 Foundry availability: unverified</li>
                  </ul>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Microsoft shops</Badge>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-gcp">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex flex-wrap items-center gap-2">Gemini Enterprise Agent Platform <NewBadge kind="updated" /></CardTitle>
                      <CardDescription>Google Cloud (Vertex AI was renamed and expanded on 2026-04-22)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-green-400 shrink-0" /> Gemini 4 Carbon, Neon, Hydrogen; Gemini 4 Live</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-green-400 shrink-0" /> Claude, Google-managed and Anthropic-managed</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-green-400 shrink-0" /> Model Garden, incl. Muse Spark Open (single source) and Gemma 4</li>
                    <li className="flex items-start gap-2"><Zap className="w-3 h-3 mt-1 text-green-400 shrink-0" /> Nano Banana 2.1 (image), Gemini Omni Flash (video)</li>
                  </ul>
                  <Badge className="bg-green-500/20 text-green-300">Best for: GCP users</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="architecture" className="space-y-6">
            <ArchitectureShowcase
              title="LLM Request Flow Architecture"
              description="Standard architecture pattern for production LLM applications with security and routing layers."
              nodes={architectureNodes}
              layout="horizontal"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-purple-500/20 bg-purple-500/5">
                <CardHeader>
                  <CardTitle className="text-lg">Model Gateway Pattern</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Centralize LLM access with a unified gateway that handles routing, rate limiting, and cost tracking.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Components</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>API Gateway with authentication</li>
                      <li>Model router for intelligent selection</li>
                      <li>Cost tracking and budget enforcement</li>
                      <li>Fallback and retry logic</li>
                      <li>Pinned model versions with an allowlist</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardHeader>
                  <CardTitle className="text-lg flex flex-wrap items-center gap-2">Model per step <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Route each pipeline step to the cheapest model and effort level that passes its eval.</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Routing strategy (list prices per 1M, in / out)</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Classify, extract, route: Haiku 5.5 or GPT-6 Luna ($0.10 / $0.50)</li>
                      <li>Standard drafting and tool use: Sonnet 5.5 or GPT-6.2 Sol ($2 / $10)</li>
                      <li>Default for hard business tasks: Opus 5.5 ($4 / $20) or Gemini 4 Neon ($3 / $15)</li>
                      <li>Hardest reasoning and long agent runs: Fable 5.2 or GPT-6.2 Astra ($8 / $40)</li>
                      <li>Tune effort per step before moving up a tier</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="selection" className="space-y-6">
            <Card className="border-green-500/20 bg-green-500/5" data-testid="card-selection-guide">
              <CardHeader>
                <CardTitle className="text-xl flex flex-wrap items-center gap-2">Model Selection Decision Tree <NewBadge kind="updated" /></CardTitle>
                <CardDescription>The questions are evergreen; the example models are current as of {LANDSCAPE_AS_OF}.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: DollarSign, color: "text-green-400", title: "Cost-Sensitive High Volume", need: "Millions of calls, simple tasks", picks: ["Claude Haiku 5.5", "GPT-6 Luna", "Gemini 3.8 Flash"] },
                    { icon: Zap, color: "text-yellow-400", title: "Balanced Production", need: "Good quality, reasonable cost, fast", picks: ["Claude Sonnet 5.5", "GPT-6.2 Sol", "Gemini 4 Hydrogen"] },
                    { icon: Brain, color: "text-purple-400", title: "Complex Reasoning", need: "Math, code, multi-step analysis", picks: ["Claude Opus 5.5 (raise effort)", "GPT-6.2 Sol (raise effort)"] },
                    { icon: BarChart3, color: "text-blue-400", title: "Maximum Capability", need: "Best quality regardless of cost", picks: ["Claude Fable 5.2", "GPT-6.2 Astra", "Gemini 4 Carbon"] },
                    { icon: Layers, color: "text-cyan-400", title: "Long Context Processing", need: "Large documents; 1M is now standard", picks: ["Any current flagship (1M)", "Still use RAG for large corpora"] },
                    { icon: Globe, color: "text-orange-400", title: "Multimodal Applications", need: "Audio and video input", picks: ["Gemini 4 family (audio, video in)", "Gemini 4 Live, GPT-Realtime-2.1 (voice)"] },
                    { icon: Lock, color: "text-pink-400", title: "Self-Host or Data Residency", need: "Weights on your own infrastructure; check license terms first", picks: ["Kimi K3.1 Pro", "Muse Spark Open", "Mistral Large 4", "Amazon Ergo"] },
                    { icon: Lock, color: "text-red-400", title: "Regulated data (PHI)", need: "Use models only through a service covered by your BAA. Preview features are generally out of scope for PHI.", picks: ["Amazon Bedrock (AWS HIPAA list, updated 2026-11-16)", "Microsoft Foundry (BAA via Product Terms; confirm service scope)", "Gemini Enterprise Agent Platform (covered list updated 2026-11-11)"], isNew: true },
                  ].map((b) => {
                    const Icon = b.icon;
                    return (
                      <div key={b.title} className="p-4 rounded-lg border border-border/50 bg-background/50">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${b.color}`} />
                          {b.title}
                          {"isNew" in b && b.isNew && <NewBadge />}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">{b.need}</p>
                        <div className="flex flex-wrap gap-2">
                          {b.picks.map((p) => (
                            <Badge key={p} variant="outline" className="text-xs">{p}</Badge>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">How to choose: five questions <NewBadge kind="updated" /></CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                  <li><b className="text-foreground">What does the step need to get right?</b> Build a small golden set first; pick the cheapest model and effort that passes it.</li>
                  <li><b className="text-foreground">What is the cost per outcome?</b> Include retries and human review time, not just tokens. Cache reads on Claude are 2.5% to 10% of input price, so prompt structure can matter more than the model.</li>
                  <li><b className="text-foreground">Where must it run?</b> Your cloud platform narrows the list (see Cloud Providers tab). Open weights cover self-host and residency needs. For PHI, only BAA-covered services qualify. Before proposing a self-hosted model, check the open-weight license terms (for example, Kimi K3.1 Pro's large-operator conditions) and the client's model-provenance policy.</li>
                  <li><b className="text-foreground">How will you survive a model change?</b> Pin versions, track vendor retirement dates, re-run evals before every upgrade.</li>
                  <li><b className="text-foreground">Is it a restricted domain?</b> Cyber and bio work may need restricted variants (Claude Mythos, GPT-6 Cyber, GPT-Rosalind) through vendor programs.</li>
                </ol>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
