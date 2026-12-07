import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";
import {
  Building2, Brain, TrendingUp, Gauge, DollarSign, Wrench, Scale, Ban, MessageSquareQuote, ArrowRight,
} from "lucide-react";
import type { ReactNode } from "react";

/**
 * "What changed in 2026, say it cold."
 * Every fact on this page comes from docs/investigations/industry-update-2026-12.md (as of 2026-12-06).
 * Each item shows the date of the source the dossier cites for it.
 */

const AS_OF = "2026-12-06";

/** Source date chip: the publication date of the source cited in the dossier, or the access date for living docs. */
function Src({ d }: { d: string }) {
  return <span className="ml-1 whitespace-nowrap font-mono text-[11px] text-muted-foreground/80">[{d}]</span>;
}

/** Marks a claim the dossier could not confirm or could confirm from only one source. */
function Flag({ kind }: { kind: "unverified" | "single source" | "vendor-reported" }) {
  return (
    <Badge variant="outline" className="ml-1 border-amber-500/50 px-1.5 py-0 text-[10px] font-normal text-amber-300">
      {kind}
    </Badge>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: typeof Brain; children: ReactNode }) {
  return (
    <CardTitle className="flex flex-wrap items-center gap-2 text-xl">
      <Icon className="h-5 w-5 text-cyan-400" />
      {children}
      <NewBadge />
    </CardTitle>
  );
}

type LabRow = {
  lab: string;
  models: ReactNode;
  weights: string;
  context: string;
  price: ReactNode;
};

const labs: LabRow[] = [
  {
    lab: "Anthropic (Claude 5)",
    models: (
      <>
        <b>Fable 5.2</b> (hardest work)<Src d="2026-11-09" />, <b>Opus 5.5</b> (recommended default)<Src d="2026-09-22" />,{" "}
        <b>Sonnet 5.5</b><Src d="2026-09-28" />, <b>Haiku 5.5</b><Src d="2026-10-07" />. Mythos 5.2 is limited access (vetted orgs)<Src d="2026-11-09" />.
      </>
    ),
    weights: "Closed",
    context: "1M in / 128K out (all)",
    price: <>Fable $8 / $40; Opus $4 / $20; Sonnet $2 / $10; Haiku from $0.10 / $0.50</>,
  },
  {
    lab: "OpenAI (GPT-6.x)",
    models: (
      <>
        <b>GPT-6.2 Astra</b> (frontier) and <b>GPT-6.2 Sol</b> (everyday)<Src d="2026-11-17" />, GPT-6.1 Terra (fast, computer use)<Src d="2026-10-26" />,
        GPT-6 Luna (high volume)<Src d="2026-09-22" />. Restricted: GPT-6 Cyber, GPT-Rosalind.
      </>
    ),
    weights: "Closed (gpt-oss-120b / 20b, Aug 2025, still the only open models)",
    context: "1.05M in / 128K out",
    price: <>Astra $8 / $40; Sol $2 / $10; Terra $1 / $5; Luna $0.10 / $0.50</>,
  },
  {
    lab: "Google (Gemini 4)",
    models: (
      <>
        <b>Gemini 4 Carbon</b> (hardest)<Src d="2026-11-10" />, <b>Neon</b> (balanced)<Src d="2026-11-18" />, <b>Hydrogen</b> (fast)<Src d="2026-11-12" />
        <Flag kind="single source" />. Gemini 3.8 Flash stays current at the Flash tier. Open: Gemma 4<Src d="2026-04-02" />.
      </>
    ),
    weights: "Closed (Gemma 4 open, Apache 2.0)",
    context: "1M in / 64K out",
    price: <>Carbon $4 / $20; Neon $3 / $15; Hydrogen $1.50 / $7.50; 3.8 Flash $0.75 / $3.75 (rises to $1.50 / $7.50 on 2027-01-01)</>,
  },
  {
    lab: "Meta (Muse)",
    models: (
      <>
        <b>Muse Wonder</b> (frontier)<Src d="2026-10-12" />, <b>Muse Spark Open</b> (816B MoE, 42B active)<Src d="2026-10-15" />. Llama is legacy; no Llama 5.
      </>
    ),
    weights: "Wonder closed; Spark Open open (Muse Model License)",
    context: "1M (Spark Open)",
    price: <>Muse Wonder $4 / $20</>,
  },
  {
    lab: "Amazon",
    models: (
      <>
        <b>Amazon Ergo</b>, first Amazon open-weight model, about 1.1T MoE, about 55B active, aimed at coding and agents<Src d="2026-12-01" />.
        Surviving Nova: Nova 2 Lite, Nova 2 Sonic, Nova Forge.
      </>
    ),
    weights: "Open (Ergo Open-Weights License)",
    context: "not stated",
    price: <>Ergo on Bedrock $1 / $3<Flag kind="single source" /></>,
  },
  {
    lab: "Microsoft (MAI)",
    models: (
      <>
        Seven MAI models at Ignite, led by <b>MAI Code 2</b> (GA in GitHub Copilot)<Src d="2026-11-17" />. No general-purpose MAI frontier model yet.
      </>
    ),
    weights: "Closed",
    context: "not stated",
    price: <>not captured</>,
  },
  {
    lab: "xAI",
    models: (
      <>
        <b>grok-4.7</b><Src d="2026-09-21" />. Grok 5 not released.
      </>
    ),
    weights: "Closed",
    context: "500K",
    price: <>$2 / $6 (double above 200K prompt)</>,
  },
  {
    lab: "Mistral",
    models: (
      <>
        <b>Mistral Large 4</b> (about 1.05T MoE, about 52B active; preview, weights later in Oct)<Src d="2026-10-06" />, Mistral Small 4 (unifies reasoning,
        vision, coding)<Src d="2026-03-16" />
        <Flag kind="single source" />.
      </>
    ),
    weights: "Open",
    context: "not stated",
    price: <>not captured</>,
  },
  {
    lab: "DeepSeek",
    models: (
      <>
        <b>V4-Pro</b> (1.6T, 49B active; GA)<Src d="2026-08-13" />, <b>V4.1-Flash</b> (updated as V4.1-Flash-1017)<Src d="2026-10-17" />.
      </>
    ),
    weights: "Open (MIT)",
    context: "1M",
    price: <>not captured</>,
  },
  {
    lab: "Alibaba Qwen",
    models: (
      <>
        <b>Qwen4-Max</b><Src d="2026-11-16" />, <b>Qwen4-35B-A3B</b> (about 3B active, multimodal)<Src d="2026-12-04" />.
      </>
    ),
    weights: "Max closed; 35B-A3B open (Apache 2.0)",
    context: "1M (35B-A3B)",
    price: <>not captured</>,
  },
  {
    lab: "Moonshot, Z.ai",
    models: (
      <>
        <b>Kimi K3.1 Pro</b> (2.8T MoE, 104B active), top open-weights model on AA Index v5 at 46<Src d="2026-10-27" />. Z.ai GLM-5.4<Src d="2026-11-23" />,
        weights status<Flag kind="unverified" />.
      </>
    ),
    weights: "Kimi open (MIT-style with large-operator terms)",
    context: "1M (Kimi)",
    price: <>not captured</>,
  },
];

const trends: { title: string; body: ReactNode }[] = [
  { title: "Reasoning is a dial, not a model", body: <>Thinking is built into every flagship and steered by an effort setting. Fable 5.2 and Opus 5.5 do not allow thinking off.<Src d={`accessed ${AS_OF}`} /></> },
  { title: "1M context is table stakes", body: <>Every Anthropic, OpenAI and Gemini 4 flagship lists 1M (OpenAI 1.05M). Open models DeepSeek V4, Kimi K3.1 Pro, Muse Spark Open and Qwen4 also ship 1M.<Src d={`accessed ${AS_OF}`} /></> },
  { title: "Long outputs", body: <>128K synchronous output is standard at Anthropic and OpenAI; Anthropic offers 300K on Batches (beta).<Src d={`accessed ${AS_OF}`} /></> },
  { title: "Computer use passed the human baseline", body: <>OSWorld human baseline (about 72%) was passed in Feb 2026. Claude in Chrome went GA in Aug 2026. Opus 5.5 reports 81.8% on OSWorld 2.1 (partial)<Flag kind="vendor-reported" /><Src d="2026-09-22" /></> },
  { title: "Coding agents lead commercial use", body: <>Claude Code, Codex, GitHub Copilot (with MAI Code 2), Google Antigravity, Muse Code. Launches now headline Terminal-Bench, FrontierCode and CursorBench.<Src d="2026-10-27" /></> },
  { title: "Voice is its own model class", body: <>Real-time voice models from every major lab: GPT-Realtime-2.1, Gemini 4 Live, grok-voice-3.0, MAI Realtime 1, Nova 2 Sonic.<Src d={`accessed ${AS_OF}`} /></> },
  { title: "Video shifted away from OpenAI", body: <>OpenAI shut down its video API on 2026-09-24 with no replacement. Google Gemini Omni Flash and Chinese models lead video.<Src d={`accessed ${AS_OF}`} /></> },
  { title: "Open weights at trillion scale", body: <>Kimi K3.1 Pro leads open models (46 vs 58 for the top closed model in Oct). US labs returned: Muse Spark Open, Amazon Ergo; plus Mistral Large 4 from the EU.<Src d="2026-10-27" /></> },
  { title: "Cost per capability keeps falling", body: <>About 13x cheaper per year for a fixed capability since 2023, but slowing. Opus 5.5 is 20% cheaper than its predecessor.<Src d="2026-09" /></> },
  { title: "Restricted variants for dual-use", body: <>Claude Mythos (verification program), GPT-6 Cyber and GPT-Rosalind (approved orgs) are now a normal tier.<Src d={`accessed ${AS_OF}`} /></> },
];

const priceTiers = [
  { tier: "Frontier / hardest", anthropic: "Fable 5.2 $8 / $40", openai: "GPT-6.2 Astra $8 / $40", google: "Gemini 4 Carbon $4 / $20", meta: "Muse Wonder $4 / $20" },
  { tier: "Default flagship", anthropic: "Opus 5.5 $4 / $20", openai: "n/a", google: "Gemini 4 Neon $3 / $15", meta: "n/a" },
  { tier: "Workhorse", anthropic: "Sonnet 5.5 $2 / $10", openai: "GPT-6.2 Sol $2 / $10", google: "Gemini 4 Hydrogen $1.50 / $7.50", meta: "n/a" },
  { tier: "Small / high volume", anthropic: "Haiku 5.5 from $0.10 / $0.50", openai: "GPT-6 Luna $0.10 / $0.50", google: "Gemini 3.5 Flash-Lite $0.30 / $2.50", meta: "n/a" },
];

const engineering: { area: string; change: ReactNode }[] = [
  { area: "RAG", change: <>Hybrid search (dense plus BM25) plus a reranker is the production baseline. Agentic RAG works on top of strong retrieval, not instead of it. 1M windows did not replace RAG in enterprises.<Src d="2026" /></> },
  { area: "Evaluation", change: <>LLM judges must be calibrated against human labels with chance-corrected agreement (Cohen's or Fleiss' kappa), not raw match. MMLU, GPQA Diamond and SWE-bench Verified are saturated; leaderboards moved to private test sets.<Src d="2026-10-27" /></> },
  { area: "Guardrails", change: <>Model side: restricted variants and Fable-class cyber and bio safeguards on Opus 5.5. App side: policy engines outside agent code, for example Bedrock AgentCore Policy in Cedar (GA Mar 2026).<Src d="2026-03" /></> },
  { area: "Prompt caching", change: <>Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2. Default TTL 5 minutes, 1 hour optional; minimum 512 tokens. Discounts of 95% to 97.5% make prompt structure a first-order cost lever.<Src d={`accessed ${AS_OF}`} /></> },
  { area: "Structured outputs", change: <>Claude structured outputs is GA on the Claude API, Bedrock, Google Cloud and Microsoft Foundry: schema-constrained JSON and strict tool use. No recursive schemas, oneOf or not. Constrained decoding is now a vendor feature, not a library trick.<Src d={`accessed ${AS_OF}`} /></> },
  { area: "Sampling knobs", change: <>temperature, top_p and top_k were removed from the Claude API in version 2026-10-21. Steer with prompting and effort.<Src d={`accessed ${AS_OF}`} /></> },
  { area: "Model IDs", change: <>Dateless Claude model IDs (4.6 generation on) are pinned snapshots, not moving aliases. Pin and re-validate on every change.<Src d={`accessed ${AS_OF}`} /></> },
];

const governance: { item: string; status: ReactNode }[] = [
  { item: "EU AI Act: GPAI enforcement and Article 50 transparency", status: <>Live since <b>2026-08-02</b>. AI Office fines up to 3% of global turnover; chatbot disclosure, machine-readable marking, deepfake labels.<Src d="2026-08-04" /></> },
  { item: "EU AI Act: new prohibition", status: <><b>2026-12-02</b>: non-consensual intimate imagery apps and CSAM; Article 50(2) marking deadline for systems already on the market.<Src d="2026-07-29" /></> },
  { item: "EU AI Act: high-risk (Digital Omnibus)", status: <>Annex III moved to <b>2027-12-02</b>; Annex I (regulated products) to <b>2028-08-02</b>. Omnibus in force 2026-07-27.<Src d="2026-07-29" /></> },
  { item: "US federal", status: <>No federal preemption statute. EO 14365 created a DOJ AI Litigation Task Force but cannot override state law.<Src d="2026" /></> },
  { item: "US states", status: <>Colorado SB 26-189 replaced its AI Act, effective <b>2027-01-01</b>. California SB 53 in force since 2026-01-01.<Src d="2026-05-14" /></> },
  { item: "NIST and ISO", status: <>NIST AI RMF 1.0 and the GenAI Profile (AI 600-1) still current; revision announced, no draft as of 2026-10-30. ISO/IEC 42001:2023 still the AI management standard<Flag kind="unverified" />.</> },
  { item: "Healthcare: CMS-0057-F", status: <>FHIR Prior Authorization, Provider Access and Payer-to-Payer APIs due <b>2027-01-01</b> for MA, Medicaid, CHIP and QHP payers.<Src d="2024-01-17" /></> },
  { item: "Healthcare: CMS WISeR", status: <>Voluntary model testing technology-assisted (including AI) prior auth in Original Medicare, 2026-01-01 to 2031-12-31, six states.<Src d="2026-01" /></> },
  { item: "Healthcare: HIPAA Security Rule", status: <>Overhaul still proposed; HHS target for final action moved to July 2027<Flag kind="unverified" />.<Src d="2026-09" /></> },
];

/** Section 7 of the dossier, condensed: names that are retired, deprecated or superseded as of 2026-12-06. */
const retired: { name: string; status: string; say: string }[] = [
  { name: "Claude 3.x, Claude Sonnet 4, Claude Opus 4 and 4.1 (legacy)", status: "Retired (Opus 4.1 on 2026-08-05)", say: "Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5" },
  { name: "Claude Sonnet 4.5 (legacy)", status: "Retired 2026-11-30", say: "Claude Sonnet 5.5" },
  { name: "Claude Opus 4.5 (legacy)", status: "Deprecated; retires 2027-01-22", say: "Claude Opus 5.5" },
  { name: "Claude Opus 4.6 to 4.8, Claude Opus 5, Sonnet 4.6, Fable 5.1 (legacy)", status: "Superseded, still served", say: "Opus 5.5, Sonnet 5.5, Fable 5.2" },
  { name: "Manual thinking budgets, \"extended thinking\" (legacy API)", status: "Not accepted on post-4.6 Claude models", say: "Adaptive thinking plus effort" },
  { name: "GPT-4o (retired), GPT-4o mini, GPT-4.1, GPT-4.5 (legacy)", status: "GPT-4o retired 2026-10-23; others superseded", say: "GPT-6.2 Sol / GPT-6 Luna / GPT-6.2 Astra" },
  { name: "o-series: o1, o3, o3-pro, o4-mini (retired or deprecated)", status: "o4-mini retired 2026-10-23; o3 shuts down 2026-12-11", say: "GPT-6.2 Sol with effort; GPT-6.1 Terra" },
  { name: "GPT-5, GPT-5 mini, GPT-5 nano (deprecated)", status: "Shut down 2026-12-11", say: "GPT-6.2 Sol / GPT-6.1 Terra / GPT-6 Luna" },
  { name: "GPT-5.4, GPT-5.5, GPT-5.6 (superseded)", status: "Superseded", say: "GPT-6.2 Astra / Sol" },
  { name: "DALL-E and Sora (retired)", status: "DALL-E retired 2026-05-12; Sora API 2026-09-24", say: "GPT-Image-2.6; no OpenAI video model" },
  { name: "Assistants API (retired)", status: "Retired 2026-08-26", say: "Responses API plus Conversations API" },
  { name: "Gemini 2.5 Pro / Flash (deprecated), Gemini 3 Pro (shut down)", status: "Deprecated or shut down", say: "Gemini 4 Neon / Hydrogen / Carbon" },
  { name: "Gemini 4 Argon (deprecated)", status: "Routes to Carbon after 2026-12-15", say: "Gemini 4 Carbon" },
  { name: "Vertex AI (former platform name)", status: "Renamed 2026-04-22", say: "Gemini Enterprise Agent Platform" },
  { name: "Llama 4 Scout / Maverick as Meta's current models (legacy)", status: "Superseded; Behemoth never shipped", say: "Muse Wonder / Muse Spark Open" },
  { name: "Grok 3, Grok 4 Fast (retired)", status: "Retired from API 2026-05-15", say: "grok-4.7" },
  { name: "Mistral Large 3 (superseded), Mistral Medium 3.5 (deprecated)", status: "Medium 3.5 retires 2027-04-30", say: "Mistral Large 4 / Small 4" },
  { name: "Amazon Nova Canvas, Reel (retired); Nova Premier (reported wound down)", status: "Canvas and Reel EOL on Bedrock 2026-09-30; Premier reported EOL 2026-09-14, not on the AWS EOL table", say: "Amazon Ergo or partner models on Bedrock" },
  { name: "DeepSeek R1, DeepSeek V3.x (legacy)", status: "Superseded", say: "DeepSeek V4-Pro / V4.1-Flash" },
  { name: "Qwen3, Kimi K2 (legacy)", status: "Superseded", say: "Qwen4-Max / Qwen4-35B-A3B; Kimi K3.1 Pro" },
  { name: "AutoGen, Semantic Kernel agents (legacy)", status: "Maintenance or archived", say: "Microsoft Agent Framework" },
  { name: "Azure AI Foundry (former name)", status: "Renamed", say: "Microsoft Foundry" },
  { name: "\"EU high-risk rules apply Aug 2, 2026\" (outdated claim)", status: "Moved by the Digital Omnibus", say: "Annex III 2027-12-02; Annex I 2028-08-02" },
  { name: "\"200K context\" as the Claude default (outdated claim)", status: "Outdated", say: "1M on all current Claude models" },
];

const sayItCold: ReactNode[] = [
  <>"Our default is Claude Opus 5.5; we escalate to Fable 5.2 or GPT-6.2 Astra only for the hardest work." <Src d="2026-11-17" /></>,
  <>"Frontier prices converged: about $4 to $8 in and $20 to $40 out per million tokens; workhorse tier $2 / $10; small tier $0.10 / $0.50." <Src d={AS_OF} /></>,
  <>"Reasoning is a dial now. We set effort per step instead of buying a separate reasoning model." <Src d={AS_OF} /></>,
  <>"Prompt caching is our biggest cost lever: cache reads are 2.5% to 10% of input price on Claude." <Src d={AS_OF} /></>,
  <>"1M context is standard, but we still run hybrid retrieval with a reranker. Long context did not replace RAG." <Src d="2026" /></>,
  <>"We pin model versions and re-run our golden set before any upgrade or vendor retirement; our LLM judge is calibrated against human labels." <Src d="2026" /></>,
  <>"Open weights are near the frontier: Kimi K3.1 Pro, Muse Spark Open, Mistral Large 4 and Amazon Ergo give us a credible self-host option." <Src d="2026-12-01" /></>,
  <>"EU AI Act GPAI enforcement and transparency rules are live since August 2, 2026; high-risk obligations moved to December 2027." <Src d="2026-07-29" /></>,
  <>"There is no US federal preemption; Colorado's new AI law takes effect January 1, 2027." <Src d="2026-05-14" /></>,
  <>"For payers, the hard date is CMS-0057-F: prior authorization APIs by January 1, 2027." <Src d="2024-01-17" /></>,
];

export default function GenAIWhatsNew() {
  return (
    <PageLayout>
      <ContentPage
        badge="Industry update"
        title="What Changed in 2026"
        description="The current model lineup, prices, engineering practice and regulation, in the form you can say cold in a meeting."
      >
        <div className="not-prose space-y-8">
          <div className="flex flex-wrap items-center gap-3" data-testid="whats-new-intro">
            <NewBadge />
            <Badge variant="outline" className="border-cyan-500/40 text-cyan-300">Industry state as of {AS_OF}</Badge>
            <span className="text-sm text-muted-foreground">
              Dates in brackets are the source dates cited in the December 2026 industry dossier. Items marked "unverified" are not confirmed.
            </span>
          </div>

          <Card className="border-cyan-500/30 bg-cyan-500/5" data-testid="section-headline">
            <CardHeader>
              <SectionTitle icon={TrendingUp}>The headline in five lines</SectionTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Frontier is a four-way race: Anthropic (Fable 5.2, Opus 5.5), OpenAI (GPT-6.2 Astra, Sol), Google (Gemini 4 Carbon, Neon, Hydrogen) and, since October, Meta (Muse Wonder). All ship 1M context.<Src d={AS_OF} /></li>
                <li>List prices converged: about $4 to $8 / $20 to $40 frontier, $2 / $10 workhorse, $0.10 / $0.50 small.<Src d={AS_OF} /></li>
                <li>Reasoning is built in and steered by effort; several Claude models no longer allow thinking off.<Src d={AS_OF} /></li>
                <li>Open weights reached trillion scale: Kimi K3.1 Pro leads; Muse Spark Open, Mistral Large 4 and Amazon Ergo shipped this fall.<Src d="2026-12-01" /></li>
                <li>EU AI Act GPAI enforcement started 2026-08-02; high-risk obligations moved to 2027-12-02 and 2028-08-02.<Src d="2026-07-29" /></li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5" data-testid="section-lineup">
            <CardHeader>
              <SectionTitle icon={Building2}>Current frontier lineup by lab</SectionTitle>
              <CardDescription>List prices per million tokens, input / output, standard tier, USD. Full detail on the <Link href="/genai/models" className="text-cyan-400 underline">Models page</Link>.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lab</TableHead>
                    <TableHead>Current models</TableHead>
                    <TableHead>Weights</TableHead>
                    <TableHead>Context</TableHead>
                    <TableHead>Price in / out</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {labs.map((r) => (
                    <TableRow key={r.lab} data-testid={`row-lab-${r.lab}`}>
                      <TableCell className="font-medium align-top">{r.lab}</TableCell>
                      <TableCell className="text-sm align-top">{r.models}</TableCell>
                      <TableCell className="text-sm align-top text-muted-foreground">{r.weights}</TableCell>
                      <TableCell className="text-sm align-top">{r.context}</TableCell>
                      <TableCell className="text-sm align-top">{r.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="mt-3 text-xs text-muted-foreground">
                Overall ranking after Fable 5.2, GPT-6.2 and Gemini 4 Neon<Flag kind="unverified" />: the latest independent snapshot (AA Index v5, 2026-10-27) predates them.
                Not covered: Cohere, NVIDIA Nemotron, Apple Foundation Models, Microsoft Phi<Flag kind="unverified" />.
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5" data-testid="section-trends">
            <CardHeader>
              <SectionTitle icon={Brain}>Capability trends</SectionTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {trends.map((t) => (
                <div key={t.title} className="rounded-lg border border-border/50 bg-background/50 p-3">
                  <p className="text-sm font-semibold">{t.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5" data-testid="section-effort">
            <CardHeader>
              <SectionTitle icon={Gauge}>Effort-based thinking: what replaced reasoning models</SectionTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3 text-sm text-muted-foreground">
              <div className="rounded-lg border border-border/50 bg-background/50 p-3">
                <p className="font-semibold text-foreground">Anthropic</p>
                <p className="mt-1">Adaptive thinking plus an effort setting. Opus 5.5 effort levels: low, medium, high, xhigh, max; default medium. Fable 5.2 defaults to high. Thinking cannot be turned off on Fable 5.2 or Opus 5.5.<Src d="2026-09-22" /></p>
              </div>
              <div className="rounded-lg border border-border/50 bg-background/50 p-3">
                <p className="font-semibold text-foreground">OpenAI</p>
                <p className="mt-1">Reasoning effort on every GPT-6.x model: low to max on Astra and Sol, none to max on Terra and Luna. The separate o-series is legacy.<Src d={`accessed ${AS_OF}`} /></p>
              </div>
              <div className="rounded-lg border border-border/50 bg-background/50 p-3">
                <p className="font-semibold text-foreground">What to tell the team</p>
                <p className="mt-1">Set effort per pipeline step and measure cost and latency per step. Legacy: manual thinking budgets and temperature tuning no longer apply to current Claude models (removed in API version 2026-10-21).<Src d={`accessed ${AS_OF}`} /></p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-emerald-500/5" data-testid="section-prices">
            <CardHeader>
              <SectionTitle icon={DollarSign}>Price tiers converged</SectionTitle>
              <CardDescription>List prices per million tokens, December 2026.<Src d={AS_OF} /> Cost math on the <Link href="/genai/economics" className="text-cyan-400 underline">Economics page</Link>.</CardDescription>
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
                  {priceTiers.map((r) => (
                    <TableRow key={r.tier}>
                      <TableCell className="font-medium">{r.tier}</TableCell>
                      <TableCell>{r.anthropic}</TableCell>
                      <TableCell>{r.openai}</TableCell>
                      <TableCell>{r.google}</TableCell>
                      <TableCell>{r.meta}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/30 bg-indigo-500/5" data-testid="section-engineering">
            <CardHeader>
              <SectionTitle icon={Wrench}>Engineering practice: what changed</SectionTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {engineering.map((e) => (
                  <div key={e.area} className="grid gap-1 rounded-md border border-border/40 bg-background/50 p-3 md:grid-cols-[160px_1fr]">
                    <p className="text-sm font-semibold">{e.area}</p>
                    <p className="text-sm text-muted-foreground">{e.change}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Deeper: <Link href="/genai/evaluation" className="text-cyan-400 underline">Evaluation</Link>, <Link href="/genai/rag" className="text-cyan-400 underline">RAG</Link>, <Link href="/genai/safety" className="text-cyan-400 underline">Safety</Link>.
              </p>
            </CardContent>
          </Card>

          <Card className="border-rose-500/30 bg-rose-500/5" data-testid="section-governance">
            <CardHeader>
              <SectionTitle icon={Scale}>Governance: dates that matter</SectionTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableBody>
                  {governance.map((g) => (
                    <TableRow key={g.item}>
                      <TableCell className="w-1/3 align-top font-medium">{g.item}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{g.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-red-500/30 bg-red-500/5" data-testid="section-retired">
            <CardHeader>
              <SectionTitle icon={Ban}>Retired names you should stop saying</SectionTitle>
              <CardDescription>Every name below is legacy as of {AS_OF}. Saying one as current is the fastest way to sound out of date.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stop saying (legacy)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Say instead</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {retired.map((r) => (
                    <TableRow key={r.name}>
                      <TableCell className="text-sm text-muted-foreground line-through decoration-red-400/60">{r.name}</TableCell>
                      <TableCell className="text-xs">{r.status}</TableCell>
                      <TableCell className="text-sm font-medium">{r.say}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-yellow-500/30 bg-yellow-500/5" data-testid="section-say-it">
            <CardHeader>
              <SectionTitle icon={MessageSquareQuote}>10 things to say in a meeting</SectionTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                {sayItCold.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <Link href="/genai/models" className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-400 underline">
                Go to the full model landscape <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
