import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NewBadge } from "@/components/NewBadge";
import { DollarSign, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles, Calculator, Server, Database } from "lucide-react";

/*
 * Prices: list prices per million tokens (input / output), standard tier, USD, as of 2026-12-06.
 * Source: docs/investigations/industry-update-2026-12.md sections 1.12 and 3.5.
 */
const PRICES_AS_OF = "2026-12-06";

const tips = [
  { icon: Database, title: "Prompt Caching First", desc: "Claude cache reads cost 2.5% to 10% of the input price. Put the stable prefix first and the token bill drops by half or more.", color: "text-emerald-400", updated: true },
  { icon: Lightbulb, title: "Model per Step", desc: "Route each step to the cheapest model and effort level that passes its eval. Small tier is $0.10 / $0.50 per 1M.", color: "text-green-400", updated: true },
  { icon: AlertTriangle, title: "Hidden Costs", desc: "Human review, retries, embeddings, storage, reranking and dev time often exceed the token bill.", color: "text-amber-400", updated: true },
  { icon: Zap, title: "Cost per Outcome", desc: "Price the accepted result, not the call. A pricier model that halves review can be cheaper overall.", color: "text-cyan-400", updated: true },
];

const pricingComparison = [
  { model: "Claude Fable 5.2", provider: "Anthropic", tier: "Frontier", inputCost: "$8.00", outputCost: "$40.00", cacheRead: "0.025x input", context: "1M / 128K" },
  { model: "GPT-6.2 Astra", provider: "OpenAI", tier: "Frontier", inputCost: "$8.00", outputCost: "$40.00", cacheRead: "$0.40 (single source)", context: "1.05M / 128K" },
  { model: "Gemini 4 Carbon", provider: "Google", tier: "Frontier", inputCost: "$4.00", outputCost: "$20.00", cacheRead: "not captured", context: "1M / 64K" },
  { model: "Muse Wonder", provider: "Meta", tier: "Frontier", inputCost: "$4.00", outputCost: "$20.00", cacheRead: "not captured", context: "not stated" },
  { model: "Claude Opus 5.5", provider: "Anthropic", tier: "Default flagship", inputCost: "$4.00", outputCost: "$20.00", cacheRead: "0.05x input", context: "1M / 128K" },
  { model: "Gemini 4 Neon", provider: "Google", tier: "Default flagship", inputCost: "$3.00", outputCost: "$15.00", cacheRead: "not captured", context: "1M / 64K" },
  { model: "Claude Sonnet 5.5", provider: "Anthropic", tier: "Workhorse", inputCost: "$2.00", outputCost: "$10.00", cacheRead: "0.05x input", context: "1M / 128K" },
  { model: "GPT-6.2 Sol", provider: "OpenAI", tier: "Workhorse", inputCost: "$2.00", outputCost: "$10.00", cacheRead: "not captured", context: "1.05M / 128K" },
  { model: "Gemini 4 Hydrogen", provider: "Google", tier: "Workhorse", inputCost: "$1.50", outputCost: "$7.50", cacheRead: "not captured", context: "1M / 64K" },
  { model: "GPT-6.1 Terra", provider: "OpenAI", tier: "Fast", inputCost: "$1.00", outputCost: "$5.00", cacheRead: "not captured", context: "1.05M / 128K" },
  { model: "Claude Haiku 5.5", provider: "Anthropic", tier: "Small", inputCost: "from $0.10", outputCost: "from $0.50", cacheRead: "0.1x input", context: "1M / 128K" },
  { model: "GPT-6 Luna", provider: "OpenAI", tier: "Small", inputCost: "$0.10", outputCost: "$0.50", cacheRead: "not captured", context: "1.05M / 128K" },
  { model: "Gemini 3.5 Flash-Lite", provider: "Google", tier: "Small", inputCost: "$0.30", outputCost: "$2.50", cacheRead: "not captured", context: "not stated" },
];

const roiMetrics = [
  { category: "Developer Productivity", metric: "Coding agents shorten task time", measurement: "Task completion time and change failure rate vs a pre-pilot baseline", example: "Coding agents (Claude Code, Codex, Copilot, Kiro)" },
  { category: "Payment Integrity", metric: "More findings per reviewer hour at the same accuracy", measurement: "Cost per claim reviewed, findings per reviewer hour, provider overturn rate vs baseline", example: "Claim triage plus evidence summaries" },
  { category: "Customer Service", metric: "More contacts resolved without escalation", measurement: "Resolution rate, cost per resolved contact, CSAT vs baseline", example: "Support assistant" },
  { category: "Prior Authorization", metric: "Shorter nurse review per packet with no missed criteria", measurement: "Review minutes per packet, turnaround vs CMS-0057-F timeframes, criteria-miss rate on audit", example: "Packet summary mapped to plan criteria" },
];

const costOptimizationStrategies = [
  { strategy: "Prompt caching", savings: "Cache reads at 2.5% to 10% of input price (Claude)", effort: "Low", risk: "Needs a stable prefix; 512-token minimum" },
  { strategy: "Model per step", savings: "Up to 80x between small and frontier list prices", effort: "Medium", risk: "Needs a per-step eval" },
  { strategy: "Effort tuning", savings: "Thinking tokens are billed as output tokens, so a lower effort level on easy steps cuts the most expensive line of the bill", effort: "Low", risk: "Quality drop on hard cases; Opus 5.5 and Fable 5.2 cannot turn thinking off, only lower it" },
  { strategy: "Batch processing", savings: "Discount vs on-demand (check vendor terms)", effort: "Medium", risk: "Asynchronous; hours, not seconds" },
  { strategy: "Provisioned capacity", savings: "Lower unit cost at steady high volume", effort: "High", risk: "Pay for idle capacity" },
  { strategy: "Spend limits per team", savings: "Bedrock Gateway dollar caps per user, group or IAM role (gated preview, Dec 2026)", effort: "Low", risk: "Preview; AWS only" },
  { strategy: "Cut human review rate", savings: "Often the largest lever on cost per outcome", effort: "High", risk: "Needs calibrated confidence and audits" },
];

const consumptionModes = [
  {
    mode: "On-demand",
    how: "Pay list price per token, no commitment.",
    when: "Prototypes, spiky or unknown volume, interactive apps.",
    watch: "Rate limits at scale; premium tiers cost more (for example Opus 5.5 fast mode at $8 / $40 vs $4 / $20 standard).",
  },
  {
    mode: "Batch",
    how: "Submit jobs asynchronously at a discount to on-demand. Anthropic Batches also allow up to 300K output tokens (beta).",
    when: "Nightly document runs, backfills, evals, anything not user-facing.",
    watch: "Latency is hours, not seconds. Discount levels vary by vendor; confirm on the current pricing page.",
  },
  {
    mode: "Provisioned",
    how: "Reserve throughput for a fixed term and fee.",
    when: "Steady, predictable high volume or strict latency SLOs.",
    watch: "You pay for idle capacity. Re-check the commitment when the model you reserved is superseded.",
  },
];

type Item = { title: string; desc: string; updated?: boolean };

const chapters: { num: number; title: string; icon: typeof DollarSign; topics: { name: string; items: Item[] }[] }[] = [
  {
    num: 30,
    title: "Generative AI Economics and Costs",
    icon: DollarSign,
    topics: [
      {
        name: "Cost Structure",
        items: [
          { title: "Token-Based Pricing", desc: "APIs charge per million tokens, with output priced about 5x input at the frontier. December 2026 tiers: frontier $4 to $8 / $20 to $40, workhorse $2 / $10, small $0.10 / $0.50.", updated: true },
          { title: "Thinking Tokens Are Output Tokens", desc: "Reasoning (thinking) tokens are billed at the output rate. Thinking is always on for Claude Opus 5.5 and Fable 5.2 and is steered by the effort setting (low to max), so effort level directly multiplies the output bill. Set effort per step and track output tokens per task, not just per call.", updated: true },
          { title: "Price Evolution", desc: "Price for a fixed capability falls about 13x per year since 2023, but the rate is slowing. Flagship list prices also fell in 2026: Opus 5.5 is 20% cheaper than its predecessor.", updated: true },
          { title: "Hidden Costs", desc: "Don't just count API calls. Consider: human review, retries, embedding generation, storage, re-ranking, infrastructure, development time.", updated: true },
          { title: "Self-Hosting Economics", desc: "Open weights now reach trillion scale (Kimi K3.1 Pro, Muse Spark Open, Mistral Large 4, Amazon Ergo). High upfront GPU cost, low marginal cost; break-even only at high, steady volume. Compare TCO, not list price.", updated: true }
        ]
      },
      {
        name: "Cost Optimization",
        items: [
          { title: "Model Selection", desc: "Use the cheapest model and effort level that passes your eval. Small models (Haiku 5.5, GPT-6 Luna) are 80x cheaper per input token than the frontier tier.", updated: true },
          { title: "Prompt Caching", desc: "Put stable content (system prompt, tools, reference documents) first so it is cached. Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2.", updated: true },
          { title: "Response Caching", desc: "Cache identical or similar requests at the application layer. Useful for repetitive FAQs; risk of stale answers." },
          { title: "Batching", desc: "Move non-interactive work to batch APIs for a discount. Confirm the current discount with each vendor.", updated: true },
          { title: "Hybrid Routing", desc: "Route simple queries to cheap models, complex to expensive. Classify query complexity first. Optimize cost/quality trade-off." }
        ]
      },
      {
        name: "ROI Calculation",
        items: [
          { title: "Productivity Gains", desc: "Measure time saved against a pre-pilot baseline on the same task mix. Vendor productivity studies are not your baseline." },
          { title: "Quality Improvements", desc: "Fewer errors, better consistency. Hard to quantify but real. Customer satisfaction metrics." },
          { title: "Spend Governance", desc: "Set dollar limits per team and per workload (Bedrock Gateway offers per-user, group or IAM-role caps in gated preview), tag every call with a cost center, and review the top workloads monthly.", updated: true },
          { title: "Dashboard KPIs", desc: "Cost per outcome, human review rate, output tokens per task (effort drift shows up here), and cache hit rate per workload. A falling cache hit rate is usually a prompt change that broke the stable prefix.", updated: true }
        ]
      },
      {
        name: "Business Models",
        items: [
          { title: "API Providers", desc: "Anthropic, OpenAI, Google and Meta sell model access. Frontier prices converged in 2026, so differentiation is capability, safety and platform reach.", updated: true },
          { title: "Application Layer", desc: "Build applications on top of APIs. Add value through UX, domain expertise, integrations. Higher margins." },
          { title: "Infrastructure", desc: "GPUs, custom accelerators (Trainium, TPU), cloud services and tooling." },
          { title: "Open Weights", desc: "Meta, Mistral, Amazon, DeepSeek, Alibaba and Moonshot release open weights. Monetized through cloud hosting, enterprise support and ecosystem pull.", updated: true }
        ]
      },
      {
        name: "Market Dynamics",
        items: [
          { title: "Commoditization", desc: "Base capabilities becoming commodity. Differentiation moving to specialized models, fine-tuning, applications." },
          { title: "Multi-Cloud Models", desc: "Exclusive pairings faded. Claude runs on the Claude API, Bedrock, Google Cloud and Microsoft Foundry; OpenAI GPT-6.2 Astra and GPT-6.2 Sol are listed in the Bedrock catalog, with Daybreak variants for eligible customers.", updated: true },
          { title: "Open vs Closed", desc: "Kimi K3.1 Pro, the top open-weights model, scored 46 on AA Index v5 vs 58 for the top closed model (2026-10-27). The gap is real but narrow enough to pressure pricing.", updated: true }
        ]
      },
      {
        name: "Total Cost of Ownership",
        items: [
          { title: "Direct Costs", desc: "API usage, compute, storage, embeddings. Track per-query costs. Monitor spending dashboards." },
          { title: "Indirect Costs", desc: "Development time, integration effort, testing, maintenance. Budget for them explicitly; they often exceed the token bill." },
          { title: "Infrastructure", desc: "Load balancers, caching layers, monitoring, logging. Consider managed vs self-hosted trade-offs." },
          { title: "Human Oversight", desc: "Content review, quality assurance, prompt engineering. Budget for ongoing human involvement." }
        ]
      },
      {
        name: "Consulting Delivery Economics",
        items: [
          { title: "The Leverage Pyramid Changes", desc: "Agents and coding tools absorb much of the analyst-level work (data pulls, first drafts, record review prep). Projects need fewer junior hours and more senior review, domain judgment and engineering. Staffing models and training paths have to change with it.", updated: true },
          { title: "Pricing Models", desc: "Time and materials passes AI savings to the client and shrinks revenue. Fixed fee keeps the savings as margin if delivery gets faster. Contingency and outcome-based pricing (common in payment integrity, where fees are a share of recoveries) make the firm pay the AI and review cost per claim, so cost per claim reviewed goes straight to margin.", updated: true },
          { title: "Reusable Assets", desc: "Accelerators, evaluated prompt and policy libraries, and golden sets built once and reused across clients turn delivery effort into an asset. Price them as licensed tools or bake them into fixed fees.", updated: true }
        ]
      }
    ]
  }
];

function SectionTitle({ icon: Icon, children, kind = "new" }: { icon: typeof DollarSign; children: React.ReactNode; kind?: "new" | "updated" }) {
  return (
    <CardTitle className="text-lg flex flex-wrap items-center gap-2">
      <Icon className="w-5 h-5 text-emerald-400" />
      {children}
      <NewBadge kind={kind} />
    </CardTitle>
  );
}

export default function GenAIEconomics() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XIV"
        title="AI Economics & Business"
        description="What generative AI costs per outcome, which levers move the bill, and how to buy capacity. Prices as of 2026-12-06."
        gradientColors="from-emerald-500 to-green-500"
      >
        <div className="space-y-8">
          <div className="not-prose flex flex-wrap items-center gap-3" data-testid="economics-refresh-strip">
            <NewBadge kind="updated" />
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-300">Prices verified as of {PRICES_AS_OF}</Badge>
            <Link href="/genai/models" className="text-sm text-cyan-400 underline">Full model landscape</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-emerald-500/20 bg-emerald-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-row items-start gap-3">
                      <Icon className={`w-5 h-5 ${tip.color} mt-0.5 shrink-0`} />
                      <div>
                        <p className="font-medium text-foreground text-sm">{tip.title}</p>
                        <p className="text-muted-foreground text-xs mt-1">{tip.desc}</p>
                        {tip.updated && <NewBadge kind="updated" className="mt-2 text-[10px] px-1.5 py-0" />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-pricing">
            <CardHeader>
              <SectionTitle icon={DollarSign} kind="updated">LLM API List Prices per Million Tokens (as of {PRICES_AS_OF})</SectionTitle>
              <CardDescription>Standard tier, input / output, USD. Cache read shown as a multiple of the input price where the vendor publishes it.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>Input / 1M</TableHead>
                    <TableHead>Output / 1M</TableHead>
                    <TableHead>Cache read</TableHead>
                    <TableHead>Context / max out</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pricingComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-pricing-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{row.tier}</Badge></TableCell>
                      <TableCell>{row.inputCost}</TableCell>
                      <TableCell>{row.outputCost}</TableCell>
                      <TableCell className="text-muted-foreground">{row.cacheRead}</TableCell>
                      <TableCell className="text-muted-foreground">{row.context}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-xs text-muted-foreground mt-3">
                Gemini 3.8 Flash is $0.75 / $3.75 and rises to $1.50 / $7.50 on 2027-01-01. Amazon Ergo on Bedrock is reported at $1 / $3 (single source).
                Older per-1K-token prices you may see in legacy decks are not comparable; quote per million.
              </p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="section-cost-per-outcome">
            <CardHeader>
              <SectionTitle icon={Calculator}>Cost per Outcome: a Worked Example</SectionTitle>
              <CardDescription>
                Illustrative assumptions, not benchmarks: document extraction, 20K input tokens (15K stable instructions and schema, 5K document), 1K output, 5% retries,
                human review at 2 minutes and $60 per loaded hour ($2.00 per reviewed document). List prices as of {PRICES_AS_OF}.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scenario</TableHead>
                    <TableHead>Tokens per doc</TableHead>
                    <TableHead>Review rate</TableHead>
                    <TableHead>Review per doc</TableHead>
                    <TableHead>Cost per outcome</TableHead>
                    <TableHead>Per 100K docs</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">A. Sonnet 5.5, no caching</TableCell>
                    <TableCell>$0.0525</TableCell>
                    <TableCell>20%</TableCell>
                    <TableCell>$0.40</TableCell>
                    <TableCell>$0.45</TableCell>
                    <TableCell>$45,250</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">B. Sonnet 5.5, prefix cached</TableCell>
                    <TableCell>$0.0226</TableCell>
                    <TableCell>20%</TableCell>
                    <TableCell>$0.40</TableCell>
                    <TableCell>$0.42</TableCell>
                    <TableCell>$42,260</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">C. Opus 5.5, prefix cached, fewer escalations</TableCell>
                    <TableCell>$0.0452</TableCell>
                    <TableCell>10% (assumed)</TableCell>
                    <TableCell>$0.20</TableCell>
                    <TableCell>$0.25</TableCell>
                    <TableCell>$24,515</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className="grid gap-3 md:grid-cols-3 mt-4 text-sm text-muted-foreground">
                <div className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">Caching is the main token lever</p>
                  <p>Caching the 15K prefix cuts the token bill 57% (A to B), because cache reads on Sonnet 5.5 cost 0.05x input.</p>
                </div>
                <div className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">Review is the main outcome lever</p>
                  <p>Human review is about 90% of the cost per outcome in A and B. Halving the review rate saves more than any token change.</p>
                </div>
                <div className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">Cheaper per token is not cheaper per outcome</p>
                  <p>If the bigger model really halves escalations (prove it on your golden set), C costs 42% less per outcome than B despite 2x the token price.</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Token math: Sonnet 5.5 uncached = 20,000 x $2/1M + 1,000 x $10/1M = $0.05, plus 5% retries. Cached = 15,000 x $2 x 0.05/1M + 5,000 x $2/1M + $0.01 = $0.0215, plus 5% retries.
                Cache writes (1.25x input for the 5-minute TTL) are ignored here because the prefix is reused within the TTL at volume.
              </p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="section-payer-example">
            <CardHeader>
              <SectionTitle icon={Calculator}>Payer Worked Example: Cost per Prior-Authorization Packet</SectionTitle>
              <CardDescription>
                Illustrative assumptions, not benchmarks: 60K input tokens per packet (10K stable criteria and instructions, cached; 50K clinical record), 2K output, 5% retries.
                Nurse review at $90 per loaded hour: 20 minutes without AI, 12 minutes with an AI summary mapped to the plan's criteria (assumed; measure it). Same method as above.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scenario</TableHead>
                    <TableHead>Tokens per packet</TableHead>
                    <TableHead>Nurse review</TableHead>
                    <TableHead>Cost per packet</TableHead>
                    <TableHead>Per 10K packets</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">0. No AI</TableCell>
                    <TableCell>$0</TableCell>
                    <TableCell>20 min, $30.00</TableCell>
                    <TableCell>$30.00</TableCell>
                    <TableCell>$300,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">1. Sonnet 5.5, criteria cached</TableCell>
                    <TableCell>$0.127</TableCell>
                    <TableCell>12 min, $18.00</TableCell>
                    <TableCell>$18.13</TableCell>
                    <TableCell>$181,271</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">2. Opus 5.5, higher effort (8K extra thinking tokens)</TableCell>
                    <TableCell>$0.422</TableCell>
                    <TableCell>12 min, $18.00</TableCell>
                    <TableCell>$18.42</TableCell>
                    <TableCell>$184,221</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className="grid gap-3 md:grid-cols-2 mt-4 text-sm text-muted-foreground">
                <div className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">Nurse time is the cost</p>
                  <p>Tokens are under 3% of cost per packet even on the bigger model at higher effort. The business case rests on review minutes saved, so measure them in a pilot before quoting savings.</p>
                </div>
                <div className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">Spend tokens to buy minutes</p>
                  <p>If a stronger model or higher effort saves even one more minute of nurse review ($1.50), it pays for itself several times over. The AI never makes the adverse determination; a clinician does.</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Token math: Sonnet 5.5 = 10,000 x $2 x 0.05/1M + 50,000 x $2/1M + 2,000 x $10/1M = $0.121, plus 5% retries = $0.127.
                Opus 5.5 = 10,000 x $4 x 0.05/1M + 50,000 x $4/1M + 10,000 x $20/1M (2K answer plus 8K thinking, billed as output) = $0.402, plus 5% retries = $0.422.
                The same method applies to cost per payment-integrity claim reviewed, with coder time in place of nurse time.
              </p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="section-caching">
            <CardHeader>
              <SectionTitle icon={Database}>Prompt Caching: the First Lever</SectionTitle>
              <CardDescription>Cache-read discounts reached 90% to 97.5% in 2026, so prompt structure is a first-order cost decision.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground mb-1">How Claude prices it</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Cache writes: 1.25x input (5-minute TTL, default) or 2x (1-hour TTL)</li>
                  <li>Cache reads: 0.1x input on most models; 0.05x on Opus 5.5 and Sonnet 5.5; 0.025x on Fable 5.2</li>
                  <li>Minimum cacheable prompt: 512 tokens on current models</li>
                  <li>Automatic caching via a top-level cache_control (not on Bedrock bedrock-runtime)</li>
                </ul>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground mb-1">What to ask your team</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Is the stable content (system prompt, tools, schemas, reference docs) first in every prompt?</li>
                  <li>What is our cache hit rate per workload, and is it on the cost dashboard?</li>
                  <li>Does traffic arrive often enough to stay inside the 5-minute TTL, or do we need the 1-hour option?</li>
                  <li>Other vendors publish cached rates too (GPT-6.2 Astra cached input reported at $0.40, single source).</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="section-consumption">
            <CardHeader>
              <SectionTitle icon={Server}>On-Demand vs Batch vs Provisioned</SectionTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mode</TableHead>
                    <TableHead>How it works</TableHead>
                    <TableHead>Use when</TableHead>
                    <TableHead>Watch out</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consumptionModes.map((m) => (
                    <TableRow key={m.mode}>
                      <TableCell className="font-medium">{m.mode}</TableCell>
                      <TableCell className="text-sm">{m.how}</TableCell>
                      <TableCell className="text-sm">{m.when}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{m.watch}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-roi">
            <CardHeader>
              <SectionTitle icon={TrendingUp} kind="updated">AI ROI Hypotheses by Use Case</SectionTitle>
              <CardDescription>Illustrative; prove on your own baseline. No improvement figure here is a benchmark.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Hypothesis to measure</TableHead>
                    <TableHead>How to Measure</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roiMetrics.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-roi-${idx}`}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell>{row.metric}</TableCell>
                      <TableCell>{row.measurement}</TableCell>
                      <TableCell className="text-muted-foreground">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="table-optimization">
            <CardHeader>
              <SectionTitle icon={TrendingUp} kind="updated">Cost Optimization Levers</SectionTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Strategy</TableHead>
                    <TableHead>What it saves</TableHead>
                    <TableHead>Effort</TableHead>
                    <TableHead>Risk/Trade-off</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costOptimizationStrategies.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-cost-${idx}`}>
                      <TableCell className="font-medium">{row.strategy}</TableCell>
                      <TableCell>{row.savings}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.effort}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.risk}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-emerald-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Explore AI Economics Topics
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-30"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem
                      key={chapter.num}
                      value={`chapter-${chapter.num}`}
                      className="border border-emerald-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-emerald-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-emerald-500/10">Chapter {chapter.num}</Badge>
                          </div>
                          <span className="text-lg font-semibold text-left">{chapter.title}</span>
                          <Badge variant="secondary" className="ml-auto mr-2 shrink-0">
                            {chapter.topics.length} topics
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <Accordion type="multiple" className="space-y-2 mt-2">
                          {chapter.topics.map((topic, topicIdx) => (
                            <AccordionItem
                              key={topicIdx}
                              value={`topic-${chapter.num}-${topicIdx}`}
                              className="border border-border/50 rounded-md px-3 bg-muted/30"
                              data-testid={`accordion-topic-${chapter.num}-${topicIdx}`}
                            >
                              <AccordionTrigger className="hover:no-underline py-3 text-sm" data-testid={`trigger-topic-${chapter.num}-${topicIdx}`}>
                                <div className="flex items-center gap-2">
                                  <ChevronRight className="w-4 h-4 text-emerald-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-emerald-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
                                        {item.updated && <NewBadge kind="updated" className="ml-2 text-[10px] px-1.5 py-0" />}
                                        <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
