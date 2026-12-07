import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  CheckCircle2, ArrowLeft, Lightbulb,
  Brain, Target, BarChart3, RefreshCw,
  DollarSign, TrendingUp, Zap, Shuffle, Stethoscope
} from "lucide-react";

const classicalLifecycle = [
  { phase: "Data collection and preparation", activities: "Source, clean and label data; engineer features", gate: "Representative, labeled dataset" },
  { phase: "Training and development", activities: "Select architecture, tune, cross-validate, test for bias", gate: "Meets thresholds on validation data" },
  { phase: "Evaluation and validation", activities: "Holdout test, A/B against baseline, security and compliance review", gate: "Documented performance, sign-off" },
  { phase: "Deployment and integration", activities: "Serve the model, integrate, canary or blue-green rollout, monitoring", gate: "Reliable predictions at scale" },
  { phase: "Monitoring and retraining", activities: "Track drift, collect feedback, retrain and re-release with versioning", gate: "Sustained performance" },
];

const genAILifecycle = [
  { step: "Decision, baseline and golden set", text: "Name the business decision, measure today's cycle time and error rate, and freeze a labeled set of real cases before any build." },
  { step: "Prompt, retrieval and model per step", text: "Choose the cheapest model and effort level per step that passes the golden set. Retrieval and prompting come before fine-tuning." },
  { step: "Evaluation gate", text: "Every prompt, model or retrieval change must match or beat a frozen baseline on the golden set before release." },
  { step: "Canary on one tenant", text: "Ship to one client or team first, compare against the baseline, then widen." },
  { step: "Monitor", text: "Track sampled accuracy, reviewer override rate and cost per outcome in production, not just uptime." },
  { step: "Model upgrades on the provider's schedule", text: "Providers retire versions on their own calendar. Pin each step to a version, and treat an upgrade as a release: rerun the golden set." },
];

const costLevers = [
  { lever: "Effort level per step", text: "Current flagships steer reasoning with an effort setting. Run extraction and classification at low effort and keep high effort for the steps that need it." },
  { lever: "Prompt caching", text: "Cache the stable part of the prompt (policy text, instructions). Cache reads cost 5% to 10% of base input on current Claude models, and 2.5% on Fable 5.2." },
  { lever: "Batch for work that can wait", text: "Overnight claim or chart review runs in batch mode at a discount to on-demand pricing (Anthropic, OpenAI and Bedrock all offer it; check the current discount)." },
  { lever: "Budget per completed task (agents)", text: "Set a spend and step cap per task, stop or escalate when it is hit, and report cost per completed task, not cost per call." },
];

const technicalVsBusinessMetrics = [
  { category: "Model Performance", technical: "Accuracy: 92%", business: "Claims routed to the correct queue: 88%", insight: "Technical accuracy does not equal business accuracy because of edge cases" },
  { category: "Speed", technical: "Latency: 200ms p99", business: "Reviewer wait time acceptable", insight: "Perceived speed matters more than raw latency" },
  { category: "Quality", technical: "F1-Score: 0.89", business: "Reviewer override rate", insight: "Users care about outcomes, not precision and recall tradeoffs" },
  { category: "Efficiency", technical: "Cost per call: $0.002", business: "Cost per completed review", insight: "An agent makes many calls per outcome; price and budget the outcome" },
  { category: "Reliability", technical: "Uptime: 99.9%", business: "Cases completed without human escalation", insight: "System availability is not task completion" }
];

const businessMetrics = [
  { metric: "Adoption Rate", definition: "Share of eligible users actively using the AI product", target: "Set against a measured baseline", measurement: "Active-use tracking, feature usage analytics" },
  { metric: "Task Completion Rate", definition: "Share of AI-initiated tasks completed successfully", target: "Set against a measured baseline", measurement: "End-to-end workflow tracking, completion logs" },
  { metric: "Time Savings", definition: "Hours saved per user per week", target: "Set against a measured baseline", measurement: "Before and after time studies" },
  { metric: "User Satisfaction (NPS/CSAT)", definition: "User perception of AI product value", target: "Set against a measured baseline", measurement: "In-app surveys, periodic feedback" },
  { metric: "Error Rate", definition: "Share of AI outputs requiring human correction", target: "Set against a measured baseline", measurement: "Correction tracking, escalation logs" },
  { metric: "ROI", definition: "Return on AI investment", target: "Set against a measured baseline", measurement: "Measured savings and revenue vs. total cost, including review and re-validation" }
];

const consultingPricing = [
  {
    model: "Fixed fee",
    description: "One price for a defined scope and deliverables",
    fit: "Strategy, assessments, a scoped pilot with clear acceptance criteria",
    risk: "AArete carries overrun risk if data access or evaluation acceptance slips. Tie scope to a named golden set and acceptance thresholds."
  },
  {
    model: "Time and materials",
    description: "Billed by hours worked",
    fit: "Discovery, open-ended build work, staff augmentation",
    risk: "AI tools shrink hours, so revenue falls as delivery gets faster. Use it where scope is genuinely unknown, not as the default."
  },
  {
    model: "Contingency or shared savings",
    description: "Fee is a share of measured savings or recoveries; common in payment integrity",
    fit: "Payment integrity, overpayment recovery, cost of care programs",
    risk: "Attribution and baseline disputes. Agree the baseline, the measurement method and who audits it before work starts."
  },
  {
    model: "Per transaction",
    description: "Price per claim, chart or document reviewed",
    fit: "High-volume, repeatable reviews run on an AI-enabled asset",
    risk: "Model cost changes. Inference cost per transaction moves with model choice, effort level and provider price changes; reprice clauses protect margin."
  },
  {
    model: "Subscription",
    description: "Recurring fee for a productized asset or managed service",
    fit: "Reusable assets (for example, Amplif.AI-based tools) licensed across clients",
    risk: "AArete owns run cost, model upgrades and re-validation for the life of the contract. Price that in."
  }
];

const pricingFactors = [
  { factor: "Inference Cost", description: "Model calls per outcome, effort level, caching and batch use", impact: "Sets the floor: must cover costs with margin", example: "A workhorse model such as GPT-6.2 Sol or Claude Sonnet 5.5 lists at about $2 input / $10 output per 1M tokens" },
  { factor: "Human Review Cost", description: "Reviewer time on every output that needs a person", impact: "Often larger than inference cost in regulated work", example: "Adverse coverage decisions always keep a qualified human decision-maker" },
  { factor: "Value Delivered", description: "Measured business value per outcome", impact: "Sets the ceiling", example: "Price below the measured value per task; the gap is set by competition and switching cost, not a fixed ratio" },
  { factor: "Re-validation", description: "Rerunning the golden set on every model upgrade", impact: "Recurring cost on long contracts", example: "Budget a re-validation cycle per provider version change" },
  { factor: "Switching Costs", description: "How hard it is for the client to leave", impact: "Higher switching costs give more pricing power", example: "Workflow embedded in the client's operations with their own evaluation data" }
];

export default function ExecutiveAIProduct() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 2 - Chapter 25.5"
        title="AI Product Management & Commercialization"
        description="Run the GenAI product lifecycle, measure outcomes against a baseline, manage provider risk and price AI-enabled consulting work."
        gradientColors="from-emerald-500 to-teal-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book2">
              <Button variant="outline" size="sm" data-testid="button-back-book2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 2
              </Button>
            </Link>
          </div>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-emerald-400" />
                Section 1: The AI Product Lifecycle
              </CardTitle>
              <CardDescription>From golden set to provider-driven model upgrades</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-emerald-500/30" data-testid="card-genai-lifecycle">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Brain className="w-5 h-5 text-emerald-400" />
                The GenAI product lifecycle
                <NewBadge />
              </CardTitle>
              <CardDescription>
                Most 2026 AI products call a hosted model rather than train one. The work moves from data collection to evaluation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {genAILifecycle.map((s, i) => (
                  <li key={s.step} className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {i + 1}. {s.step}.
                    </span>{" "}
                    {s.text}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20" data-testid="card-cost-levers">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Cost per outcome: the 2026 levers
                <NewBadge />
              </CardTitle>
              <CardDescription>Inference cost is a design choice made step by step.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {costLevers.map((l) => (
                  <div key={l.lever} className="p-3 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{l.lever}</h4>
                    <p className="text-sm text-muted-foreground">{l.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20" data-testid="card-classical-lifecycle">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                Classical ML lifecycle
                <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>
                Still applies when you train your own predictive model (fraud, risk scoring, forecasting). Duration depends on data readiness.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Phase</TableHead>
                    <TableHead>Key activities</TableHead>
                    <TableHead>Exit gate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classicalLifecycle.map((p, idx) => (
                    <TableRow key={p.phase} data-testid={`lifecycle-phase-${idx}`}>
                      <TableCell className="font-medium">{idx + 1}. {p.phase}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{p.activities}</TableCell>
                      <TableCell className="text-sm">{p.gate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/20" data-testid="card-payer-product-example">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <Stethoscope className="w-5 h-5 text-cyan-400" />
                Payer product example: payment integrity review assistant
                <NewBadge />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">What it does:</span> gathers the claim, the provider contract terms and the
                applicable payment policy, then drafts a finding with citations for a reviewer.
              </p>
              <p>
                <span className="font-medium text-foreground">Who decides:</span> a qualified reviewer approves or rejects every finding. For
                clinical or adverse coverage decisions (prior authorization, medical necessity, appeals) a qualified human makes the decision;
                the AI drafts and assembles evidence only.
              </p>
              <p>
                <span className="font-medium text-foreground">How you measure it:</span> findings accepted by reviewers, reviewer override rate,
                time per review and cost per completed review, each against a measured baseline.
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Section 2: Measuring AI Product Success
              </CardTitle>
              <CardDescription>Going beyond technical metrics to business outcomes</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-metrics-gap">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                The Technical vs. Business Metrics Gap <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>Why 92% accuracy does not mean 92% correct outcomes (illustrative figures)</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Technical Metric</TableHead>
                    <TableHead>Business Metric</TableHead>
                    <TableHead>Insight</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {technicalVsBusinessMetrics.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.category}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.technical}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.business}</TableCell>
                      <TableCell className="text-sm italic">{row.insight}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20" data-testid="card-business-metrics">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Key Business Metrics for AI Products <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>What to track to prove value. There are no reliable cross-industry benchmarks: every target starts from a measured baseline.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {businessMetrics.map((metric, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="font-medium text-foreground">{metric.metric}</h4>
                      <Badge variant="outline" className="text-xs">{metric.target}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{metric.definition}</p>
                    <p className="text-xs text-blue-400">Measurement: {metric.measurement}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-amber-400" />
                Section 3: Pricing AI-Enabled Consulting Work <NewBadge kind="updated" />
              </CardTitle>
              <CardDescription>How a consulting firm prices work that AI makes faster, and the risk each model carries</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-amber-500/20" data-testid="table-consulting-pricing">
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Best fit</TableHead>
                    <TableHead>Main risk and how to manage it</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consultingPricing.map((m, idx) => (
                    <TableRow key={m.model} data-testid={`pricing-model-${idx}`}>
                      <TableCell>
                        <div className="font-medium">{m.model}</div>
                        <div className="text-xs text-muted-foreground">{m.description}</div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{m.fit}</TableCell>
                      <TableCell className="text-sm">{m.risk}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-sm text-muted-foreground mt-4">
                Model list prices (Dec 2026, per million tokens, input/output): about $0.10/$0.50 small (Claude Haiku 5.5, GPT-6 Luna),
                $2/$10 workhorse (Claude Sonnet 5.5, GPT-6.2 Sol), $4/$20 to $8/$40 frontier (Claude Opus 5.5; Claude Fable 5.2 and GPT-6.2 Astra).
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-500/20" data-testid="card-build-buy-lockin">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shuffle className="w-5 h-5 text-orange-400" />
                Build, Buy or Partner, and Vendor Lock-in <NewBadge />
              </CardTitle>
              <CardDescription>Provider decisions are commercial decisions.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> <span><span className="font-medium text-foreground">Build or buy:</span> buy commodity capabilities (OCR, transcription, generic chat); build where the client's workflow and data are the advantage; partner when a vendor already holds the data or the certification.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> <span><span className="font-medium text-foreground">Portability:</span> put a thin abstraction at each step so the model can change without a rewrite, and pin every step to a model version.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> <span><span className="font-medium text-foreground">Retirement cadence:</span> providers ship new versions every few months and retire old ones on their own schedule (Anthropic commits to no retirement sooner than one year after release). Each upgrade means rerunning the golden set; budget it.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> <span><span className="font-medium text-foreground">Legacy pricing:</span> on Amazon Bedrock, models in Legacy status can move to higher "public extended access" pricing before end of life. Staying on an old model is not free.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" /> <span><span className="font-medium text-foreground">List prices move:</span> Opus 5.5 launched 20% below Opus 5. Price client contracts on cost per outcome, not on a fixed token price.</span></li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20" data-testid="table-pricing-factors">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                Key Pricing Factors
               <NewBadge kind="updated" /></CardTitle>
              <CardDescription>What sets the floor and the ceiling</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Factor</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Impact on Pricing</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pricingFactors.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.factor}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.description}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.impact}</TableCell>
                      <TableCell className="text-sm">{row.example}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">Executive Takeaway <NewBadge kind="updated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    Three decisions matter. First, gate every release on a golden set and treat each provider upgrade as a release.
                    Second, set every target against a measured baseline and track cost per outcome, including human review.
                    Third, pick the pricing model per engagement: contingency needs an agreed baseline, per-transaction pricing needs
                    a reprice clause for model cost, and subscriptions need re-validation priced in. Keep a qualified human on every
                    adverse coverage decision.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
