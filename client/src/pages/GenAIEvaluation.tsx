import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NewBadge } from "@/components/NewBadge";
import { BarChart3, Trophy, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles, Scale, ShieldCheck, Pin, ListChecks } from "lucide-react";

/*
 * Benchmark status, judge calibration guidance and model lifecycle dates as of 2026-12-06.
 * Source: docs/investigations/industry-update-2026-12.md sections 1, 2, 3.3 and 7.
 */
const EVAL_AS_OF = "2026-12-06";

const tips = [
  { icon: Lightbulb, title: "Calibrate the Judge", desc: "An LLM judge is only trusted after it agrees with human labels, measured with Cohen's or Fleiss' kappa, not raw match rate.", color: "text-violet-400" },
  { icon: TrendingUp, title: "Your Golden Set Beats Leaderboards", desc: "MMLU, GPQA Diamond and SWE-bench Verified are saturated. Decide on your own task data.", color: "text-purple-400" },
  { icon: AlertTriangle, title: "Data Contamination", desc: "Public test sets leak into training data. Leaderboards moved to private test sets in 2026.", color: "text-amber-400" },
  { icon: Zap, title: "Gate Every Release", desc: "No prompt, model or retrieval change ships unless the golden set passes its regression floor.", color: "text-cyan-400" },
];

const metricComparison = [
  { metric: "BLEU Score", measures: "N-gram overlap", bestFor: "Translation", limitations: "Ignores semantics", range: "0-1 (higher better)" },
  { metric: "ROUGE", measures: "Recall vs reference", bestFor: "Summarization", limitations: "Ignores fluency", range: "0-1 (higher better)" },
  { metric: "Perplexity", measures: "Prediction quality", bestFor: "Language modeling", limitations: "Not task-specific", range: "Lower is better" },
  { metric: "LLM-as-Judge", measures: "Overall quality", bestFor: "General evaluation", limitations: "Must be calibrated to human labels", range: "Custom rubric (0-5 or pass/fail)" },
];

const evaluationToolsComparison = [
  { tool: "DeepEval", llmJudge: "Yes (14+ metrics)", openSource: "Yes (MIT)", pricing: "Free / Enterprise", highlights: "Fastest growing, Pytest integration, red teaming, CI/CD native", bestFor: "Dev teams, CI pipelines, comprehensive eval" },
  { tool: "Confident AI", llmJudge: "Yes (via DeepEval)", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "Cloud platform, observability, dataset management, team collaboration", bestFor: "Teams wanting managed platform, analytics" },
  { tool: "Evidently AI", llmJudge: "Yes", openSource: "Yes (Apache 2.0)", pricing: "Free / Cloud", highlights: "ML monitoring focus, data drift detection, dashboards, reports", bestFor: "Production monitoring, drift detection" },
  { tool: "Ragas", llmJudge: "Yes (RAG-focused)", openSource: "Yes", pricing: "Free", highlights: "RAG-specific: faithfulness, relevancy, context precision", bestFor: "RAG pipeline evaluation" },
  { tool: "LangSmith", llmJudge: "Yes", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "LangChain integration, tracing, playground, datasets", bestFor: "LangChain users, debugging chains" },
  { tool: "MLflow", llmJudge: "Yes", openSource: "Yes", pricing: "Free (open source)", highlights: "Judge calibration guidance, experiment tracking, model registry", bestFor: "Teams already on MLflow" },
  { tool: "Weights & Biases", llmJudge: "Via integrations", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "Experiment tracking, prompts, model registry, team features", bestFor: "ML experiment tracking, prompt versioning" },
  { tool: "Langfuse", llmJudge: "Yes", openSource: "Yes (core)", pricing: "Self-host free / Cloud", highlights: "Tracing, prompt management, datasets and evaluations; self-hosting keeps PHI traces in your account", bestFor: "Teams that must keep traces in their own cloud" },
  { tool: "Arize Phoenix", llmJudge: "Yes", openSource: "Yes", pricing: "Free / Arize platform", highlights: "OpenTelemetry-based tracing, RAG and agent evaluation", bestFor: "OpenTelemetry-native observability" },
  { tool: "Managed cloud evaluation", llmJudge: "Yes", openSource: "No (cloud service)", pricing: "Consumption", highlights: "AgentCore Evaluations (GA 2026-03), Foundry evaluations (GA), agent evaluation on Gemini Enterprise Agent Platform", bestFor: "Running evals inside the BAA-covered cloud account" },
];

const benchmarkStatus = [
  { status: "Saturated or retired", benchmarks: "MMLU (excluded from scoring by mirrors), GPQA Diamond (low-to-mid 90s), ARC-AGI-1, SWE-bench Verified (OpenAI stopped reporting it in Feb 2026; frontier estimated 96-97%)", useIt: "Do not use to differentiate frontier models", source: "2026-08" },
  { status: "Replaced", benchmarks: "Humanity's Last Exam replaced by HLE-Diamond in AA Index v5; GDPval-AA, SciCode, AA-LCR removed from the index (single source)", useIt: "Check which version a vendor quotes", source: "2026-10-27" },
  { status: "Still informative", benchmarks: "Terminal-Bench 4.0, Terminal-Bench-Science, FrontierCode 2.0 (private, merge-worthiness), SWE-bench Pro, OSWorld 2.x, CritPt v2, AA-Omniscience, ARC-AGI-3 (scores disputed; do not quote)", useIt: "Agentic coding and computer use claims", source: "2026-10-27" },
];

const lifecycleExamples = [
  { model: "o3, o3-pro and GPT-5 family (deprecated)", event: "OpenAI shutdown", date: "2026-12-11", action: "Re-validate on GPT-6.2 Sol or GPT-6.1 Terra now" },
  { model: "Gemini 4 Argon (deprecated)", event: "Requests route to Gemini 4 Carbon", date: "after 2026-12-15", action: "Silent model swap: re-run evals before the date" },
  { model: "Claude Opus 4.5 (deprecated)", event: "Anthropic retirement; Bedrock EOL 2027-05-23", date: "2027-01-22", action: "Migrate to Claude Opus 5.5 and re-run the golden set; Bedrock users have until 2027-05-23" },
  { model: "Claude Sonnet 4.5", event: "Retired on Anthropic platforms; Bedrock EOL 2027-04-08 (GovCloud 2027-04-27)", date: "2026-11-30", action: "Calls to Anthropic's API fail; on Bedrock it is Legacy until EOL, so migrate before 2027-04-08" },
  { model: "Mistral Medium 3.5 (deprecated)", event: "Mistral retirement", date: "2027-04-30", action: "Plan the move to Mistral Large 4 or Small 4" },
];

type Item = { title: string; desc: string; updated?: boolean; isNew?: boolean };

const chapters: { num: number; title: string; icon: typeof BarChart3; topics: { name: string; items: Item[] }[] }[] = [
  {
    num: 16,
    title: "LLM Evaluation Metrics",
    icon: BarChart3,
    topics: [
      {
        name: "Traditional NLP Metrics",
        items: [
          { title: "BLEU Score (Bilingual Evaluation Understudy)", desc: "Measures n-gram overlap between generated and reference text. Originally developed for machine translation. BLEU-4 uses 1-4 grams. Range 0-1 (or 0-100%), higher is better. Example: 'The cat sat' vs 'A cat sits' scores low despite similar meaning." },
          { title: "ROUGE Scores (Recall-Oriented Understudy)", desc: "Recall-based metrics for summarization. ROUGE-1: unigram overlap (individual words). ROUGE-2: bigram overlap (word pairs). ROUGE-L: longest common subsequence. Measures how much reference content is captured, not fluency." },
          { title: "Perplexity", desc: "Measures how well the model predicts test data. Formula: 2^(cross-entropy). Lower is better. Perplexity of 10 means the model is 'as confused as if choosing between 10 options.' Useful for comparing language models, not for task evaluation." },
          { title: "F1 Score", desc: "Harmonic mean of precision and recall for classification. F1 = 2 * (precision * recall) / (precision + recall). Balances false positives and false negatives. Range 0-1, higher is better." },
          { title: "Metric Limitations", desc: "Traditional metrics don't capture semantic equivalence. 'The dog is happy' vs 'The canine appears joyful' would score poorly on n-gram overlap. Need embedding-based or LLM-as-judge evaluation for semantic similarity." }
        ]
      },
      {
        name: "LLM-Specific Metrics",
        items: [
          { title: "Factual Accuracy", desc: "Does the output contain true facts? Verify against ground truth. Critical for high-stakes applications." },
          { title: "Hallucination Rate", desc: "Percentage of statements that are false or unsupported. Lower is better. Hard to measure without ground truth." },
          { title: "Coherence", desc: "Logical flow and internal consistency. Does the response make sense? Can be evaluated by humans or LLM judges." },
          { title: "Instruction Following", desc: "Does the model do what was asked? Format compliance, constraint adherence, task completion." },
          { title: "Helpfulness", desc: "Does the response actually help the user? Subjective but critical. Often measured via user feedback." }
        ]
      },
      {
        name: "LLM-as-Judge",
        items: [
          { title: "Concept", desc: "Use a capable LLM to grade outputs against a rubric. A judge is a measuring instrument: it is not trusted until it is scored against human labels on your data.", updated: true },
          { title: "Calibration Protocol", desc: "Measure human-human agreement first; then judge-human agreement with Cohen's or Fleiss' kappa on an expert-labeled holdout, stratified by length, complexity and domain. Raw match rates overstate judge quality.", updated: true },
          { title: "Scoring Scale", desc: "Pass/fail is simplest to calibrate. One 2026 study found a 0-5 scale gave the strongest human-LLM agreement. Pick one and calibrate it; do not switch scales silently.", updated: true },
          { title: "Pairwise Comparison", desc: "Show judge two responses, ask which is better. More reliable than pointwise scoring. Essential for A/B testing and ranking." },
          { title: "Position Bias Mitigation", desc: "Judges can favor the first or last answer. Swap positions and average. High test-retest reliability does not rule out position bias (single source, 2026).", updated: true },
          { title: "Chain-of-Thought Judging", desc: "Ask judge to explain reasoning before scoring. Improves consistency. Helps identify edge cases. More interpretable results." },
          { title: "Pin the Judge", desc: "The judge model is a dependency. Pin its version; when the judge model changes, re-calibrate before trusting its scores.", updated: true }
        ]
      },
      {
        name: "Agent and Managed Evaluation",
        items: [
          { title: "Trajectory metrics", desc: "For multi-step agents, score the path, not just the answer: tool-call accuracy (right tool, right arguments), trajectory match against a reference path, and steps to completion.", isNew: true },
          { title: "Cost per successful task", desc: "Report dollars per task that passed, including retries and human review, alongside accuracy.", isNew: true },
          { title: "Time to task completion", desc: "Set per use case; multi-step agents with thinking run seconds to minutes, so a sub-second latency target does not apply.", isNew: true },
          { title: "Managed options", desc: "AgentCore Evaluations (GA 2026-03), Foundry evaluations (GA), and agent evaluation on Gemini Enterprise Agent Platform. Run offline on the golden set and online on sampled production traces.", isNew: true }
        ]
      },
      {
        name: "Human Evaluation",
        items: [
          { title: "When to Use Humans", desc: "Final validation, subjective quality, catching edge cases, and labeling the calibration set for any LLM judge.", updated: true },
          { title: "Annotation Guidelines", desc: "Clear, unambiguous criteria. Train annotators. Measure inter-annotator agreement." },
          { title: "A/B Testing", desc: "Show users two responses, collect preferences. Real-world validation of improvements." },
          { title: "CSAT (Customer Satisfaction Score)", desc: "Percent satisfied: responses of 4 or 5 on a 1-5 survey, divided by all responses, times 100. Use the same definition for AI and human interactions so the comparison holds.", updated: true },
          { title: "Crowdsourcing", desc: "Scale human evaluation with platforms like Scale AI, Surge. Quality control is critical." }
        ]
      }
    ]
  },
  {
    num: 17,
    title: "LLM Benchmarks and Leaderboards",
    icon: Trophy,
    topics: [
      {
        name: `Benchmarks That Still Differentiate (as of ${EVAL_AS_OF})`,
        items: [
          { title: "Terminal-Bench (4.0)", desc: "Agentic tasks in a real terminal. Now a headline benchmark in frontier launches, alongside FrontierCode and CursorBench.", updated: true },
          { title: "FrontierCode 2.0", desc: "Private benchmark that grades whether code changes are merge-worthy. Private sets resist contamination.", updated: true },
          { title: "SWE-bench Pro", desc: "Listed as still informative in Dec 2026, while SWE-bench Verified is saturated (frontier estimated 96-97%).", updated: true },
          { title: "OSWorld 2.x", desc: "Computer-use tasks. The OSWorld human baseline (about 72%) was passed early in 2026.", updated: true },
          { title: "HLE-Diamond", desc: "Replaced Humanity's Last Exam in the Artificial Analysis Intelligence Index v5 (single source).", updated: true },
          { title: "ARC-AGI-3", desc: "Still used, but reported top scores are disputed across sources; do not quote a single number.", updated: true }
        ]
      },
      {
        name: "Saturated Benchmarks (history, not differentiators)",
        items: [
          { title: "MMLU (Massive Multitask Language Understanding)", desc: "57 subjects from STEM to humanities. Saturated; mirrors now exclude it from scoring. Useful only as history.", updated: true },
          { title: "GPQA Diamond", desc: "Graduate-level science questions. Frontier models score in the low-to-mid 90s, so it no longer separates them.", updated: true },
          { title: "HumanEval", desc: "164 Python coding problems with unit tests. An early coding benchmark; replaced in practice by agentic coding suites.", updated: true },
          { title: "GSM8K (Grade School Math)", desc: "8,500 grade school math word problems requiring multi-step reasoning. Nearly saturated by frontier models." },
          { title: "ARC-AGI-1", desc: "Abstract reasoning puzzles. Saturated; ARC-AGI-3 is the current version.", updated: true },
          { title: "Older academic suites", desc: "BIG-Bench, BBH, TruthfulQA, HellaSwag, WinoGrande, MBPP, ToxiGen and BOLD (2019 to 2023) are history. They do not inform a 2026 model choice; test bias and safety on your own golden set instead.", updated: true }
        ]
      },
      {
        name: "Benchmark Limitations",
        items: [
          { title: "Data Contamination", desc: "Training data may include benchmark test sets. Inflates scores. The 2026 response: majority-private test sets (AA Index v5).", updated: true },
          { title: "Vendor-Reported Numbers", desc: "A score published only by the model's vendor is a claim, not a measurement. Look for an independent run.", updated: true },
          { title: "Narrow Scope", desc: "Benchmarks test specific skills. High scores don't guarantee real-world performance." },
          { title: "Saturation", desc: "MMLU, GPQA Diamond and SWE-bench Verified no longer separate frontier models. Need harder, private or agentic tests.", updated: true },
          { title: "Recommendation", desc: "Use public benchmarks to build a shortlist, then decide on your own golden set." , updated: true }
        ]
      },
      {
        name: "Leaderboards",
        items: [
          { title: "Artificial Analysis Intelligence Index v5", desc: "Composite index on majority-private test sets, published 2026-10-27. Its snapshot predates Fable 5.2, GPT-6.2 and Gemini 4 Neon.", updated: true },
          { title: "Human-preference arenas", desc: "Blind A/B votes turned into Elo-style ratings. Good signal for chat style; weak signal for enterprise tasks such as extraction or claims coding.", updated: true },
          { title: "Health-specific suites", desc: "HealthBench (OpenAI) and MedHELM (Stanford CRFM) test clinical and health tasks; check the current version before quoting a score. They are closer to payer work than general leaderboards but still no substitute for a golden set built from your claims, policies and appeals.", isNew: true },
          { title: "Legacy leaderboards", desc: "The Hugging Face Open LLM Leaderboard and MT-Bench (2023) rank on saturated or older tests; treat them as historical context, not a buying signal.", updated: true },
          { title: "How to read any leaderboard", desc: "Check the snapshot date against the latest releases, whether the test set is private, and whether scores are independent or vendor-reported.", updated: true }
        ]
      }
    ]
  }
];

function SectionTitle({ icon: Icon, children, kind = "new" }: { icon: typeof BarChart3; children: React.ReactNode; kind?: "new" | "updated" }) {
  return (
    <CardTitle className="text-lg flex flex-wrap items-center gap-2">
      <Icon className="w-5 h-5 text-violet-400" />
      {children}
      <NewBadge kind={kind} />
    </CardTitle>
  );
}

export default function GenAIEvaluation() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VII"
        title="Evaluation & Benchmarking"
        description="How to know an LLM system is good enough to ship: golden sets, eval-gated releases, calibrated LLM judges, version pinning, and how to read 2026 benchmarks."
        gradientColors="from-violet-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="not-prose flex flex-wrap items-center gap-3" data-testid="evaluation-refresh-strip">
            <NewBadge kind="updated" />
            <Badge variant="outline" className="border-violet-500/40 text-violet-300">Benchmark status as of {EVAL_AS_OF}</Badge>
            <Link href="/genai/whats-new" className="text-sm text-cyan-400 underline">What changed in 2026</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-violet-500/20 bg-violet-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-row items-start gap-3">
                      <Icon className={`w-5 h-5 ${tip.color} mt-0.5 shrink-0`} />
                      <div>
                        <p className="font-medium text-foreground text-sm">{tip.title}</p>
                        <p className="text-muted-foreground text-xs mt-1">{tip.desc}</p>
                        <NewBadge kind="updated" className="mt-2 text-[10px] px-1.5 py-0" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="section-golden-set">
            <CardHeader>
              <SectionTitle icon={ListChecks}>Golden Sets: Your Own Benchmark</SectionTitle>
              <CardDescription>The only evaluation that answers "is it good enough for our task" is one built from your task.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground mb-1">How to build one</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Sample real inputs with a written sampling rule (cover common cases, edge cases and known failures).</li>
                  <li>Have domain experts label expected outputs; record who labeled what.</li>
                  <li>Measure inter-annotator agreement; low agreement means the task definition is unclear, not the model.</li>
                  <li>Stratify by length, complexity and domain so averages cannot hide a weak segment. In a health plan, also stratify by line of business, claim type and provider specialty.</li>
                  <li>Keep a holdout that is never used for prompt tuning.</li>
                </ul>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground mb-1">What to measure</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Task accuracy per stratum, against a regression floor.</li>
                  <li>Cost and latency per item, at the effort level you will run in production.</li>
                  <li>For RAG: faithfulness to sources and retrieval hit rate.</li>
                  <li>For agents: task completion and steps taken, not just the final answer.</li>
                  <li>Accuracy by demographic subgroup where lawful (see Fairness below).</li>
                </ul>
              </div>
              <div className="md:col-span-2 p-3 rounded-md border border-violet-500/30 bg-background/50" data-testid="golden-set-payer-example">
                <p className="font-medium text-foreground mb-1 flex flex-wrap items-center gap-2">Worked example: denial reason and CARC extraction from EOBs <NewBadge /></p>
                <ul className="list-disc list-inside space-y-1">
                  <li><b className="text-foreground">Task:</b> from each EOB or remittance, extract the denial reason text and the Claim Adjustment Reason Code (CARC), plus any Remittance Advice Remark Code. The output schema restricts codes to the current CARC and RARC lists.</li>
                  <li><b className="text-foreground">Sample:</b> a written rule, for example 600 documents drawn across Commercial, Medicare Advantage and Medicaid; professional, institutional and pharmacy claims; and the top provider specialties by volume, with a fixed share of scanned faxes and known hard cases.</li>
                  <li><b className="text-foreground">Labels:</b> certified coders label every item; a second coder double-labels a sample, and Cohen's kappa is reported before any model is scored. Disagreements go to a senior coder and the rule is written down.</li>
                  <li><b className="text-foreground">Report:</b> exact-match code accuracy and reason-text accuracy per stratum, with a regression floor on each. A good overall average with a weak Medicaid institutional stratum is a failed release.</li>
                  <li><b className="text-foreground">Variant:</b> the same design works for matching prior-auth requests to medical policy criteria, labeled by clinical reviewers (nurses or physicians).</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="section-fairness">
            <CardHeader>
              <SectionTitle icon={Scale}>Fairness Stratification for Health Plans</SectionTitle>
              <CardDescription>Averages hide harm. Report accuracy by subgroup before deployment and keep monitoring it.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Why it applies</p>
                <p>The 2024 Section 1557 final rule includes obligations for patient-care decision support tools, including AI (single source; confirm scope with counsel). Coverage, care management and prior-auth tools are in the frame.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">What to report</p>
                <p>Accuracy and error type by age band, sex, race and ethnicity (or a documented proxy where data is missing), and preferred language, where collecting and using the data is lawful. Add these to the length and complexity strata, not instead of them.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Sample size</p>
                <p>Small subgroups need enough items for a stable estimate. Oversample them in the golden set and report confidence intervals, not just point values.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Gate and monitor</p>
                <p>Set a maximum allowed gap between subgroups as part of the release floor, and recheck it on sampled production data each quarter.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="section-eval-gates">
            <CardHeader>
              <SectionTitle icon={ShieldCheck}>Eval-Gated Releases</SectionTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>Treat every prompt, model, effort setting, retrieval or tool change as a release. It ships only if the golden set passes.</p>
              <ol className="list-decimal pl-5 space-y-1">
                <li><b className="text-foreground">Baseline:</b> record accuracy, cost and latency for the current version.</li>
                <li><b className="text-foreground">Floor:</b> set a regression floor per stratum that fails the build, not a dashboard warning.</li>
                <li><b className="text-foreground">Run in CI:</b> the eval runs automatically on every change; results are stored with the versions tested.</li>
                <li><b className="text-foreground">Canary:</b> after the gate, ship to a slice of traffic and watch online metrics before full rollout.</li>
                <li><b className="text-foreground">Record:</b> keep the model ID, prompt version and judge version next to each score so results can be reproduced.</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="section-judge-calibration">
            <CardHeader>
              <SectionTitle icon={Scale}>LLM-as-Judge Calibration</SectionTitle>
              <CardDescription>2026 guidance from MLflow, Microsoft Foundry and recent papers: an uncalibrated judge is an opinion, not a metric.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
              {[
                { t: "Humans first", d: "Measure human-human agreement on the same items. The judge cannot be held to a higher bar than your experts reach with each other." },
                { t: "Chance-corrected agreement", d: "Report Cohen's kappa (two raters) or Fleiss' kappa (several). Raw agreement overstates judge quality; kappa drops well below match rates (arXiv, 2026-06)." },
                { t: "Expert-labeled holdout", d: "Calibrate on items labeled by domain experts, stratified by length, complexity and domain, and kept out of prompt tuning." },
                { t: "Scale choice", d: "A 0-5 scale gave the strongest human-LLM agreement in one 2026 study (arXiv, 2026-01). Pass/fail is simpler to audit." },
                { t: "Bias checks", d: "Swap answer order in pairwise tests. High test-retest reliability does not rule out position bias (single source)." },
                { t: "Re-calibrate on change", d: "A new judge model, rubric or domain means a new calibration run before its scores gate anything." },
              ].map((x) => (
                <div key={x.t} className="p-3 rounded-md border border-border/40 bg-background/50">
                  <p className="font-medium text-foreground">{x.t}</p>
                  <p>{x.d}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="section-pinning">
            <CardHeader>
              <SectionTitle icon={Pin}>Model Version Pinning and Deprecation Re-validation</SectionTitle>
              <CardDescription>Vendors retire models on a calendar. A retirement is an unplanned release unless you plan it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <ul className="list-disc list-inside space-y-1">
                <li>Pin exact model IDs. Dateless Claude IDs from the 4.6 generation on are pinned snapshots, not moving aliases.</li>
                <li>Watch for silent swaps: a deprecated model that routes to a successor changes your outputs without a code change.</li>
                <li>Track every vendor's deprecation page; put retirement dates on the team calendar with an owner.</li>
                <li>Re-run the golden set on the replacement well before the date; check cost and latency too, since effort defaults differ.</li>
                <li>API changes count: Claude API version 2026-10-21 removed temperature, top_p and top_k, which breaks code that sets them.</li>
              </ul>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Legacy model</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lifecycleExamples.map((r) => (
                      <TableRow key={r.model}>
                        <TableCell className="font-medium">{r.model}</TableCell>
                        <TableCell>{r.event}</TableCell>
                        <TableCell className="font-mono text-xs">{r.date}</TableCell>
                        <TableCell className="text-muted-foreground">{r.action}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-benchmarks">
            <CardHeader>
              <SectionTitle icon={Trophy} kind="updated">Benchmarks: Saturated vs Still Informative (as of {EVAL_AS_OF})</SectionTitle>
              <CardDescription>Older per-vendor score tables on MMLU, GPQA and SWE-bench Verified were removed: those benchmarks no longer separate frontier models.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Benchmarks</TableHead>
                    <TableHead>How to use</TableHead>
                    <TableHead>Source date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {benchmarkStatus.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-benchmark-${idx}`}>
                      <TableCell className="font-medium">{row.status}</TableCell>
                      <TableCell className="text-sm">{row.benchmarks}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{row.useIt}</TableCell>
                      <TableCell className="font-mono text-xs">{row.source}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="frontier-model-summary">
            <CardHeader>
              <SectionTitle icon={BarChart3} kind="updated">Leaderboard Snapshot and How to Read It</SectionTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Artificial Analysis Intelligence Index v5 (published 2026-10-27): Claude Opus 5.5 58; GPT-6 Astra 57 (since superseded by GPT-6.2 Astra);
                GPT-6.1 Sol 55 (since superseded by GPT-6.2 Sol); Gemini 4 Argon 50 (deprecated). Google later reported Gemini 4 Carbon at 59
                <Badge variant="outline" className="ml-1 border-amber-500/50 px-1.5 py-0 text-[10px] font-normal text-amber-300">vendor-reported</Badge>.
              </p>
              <p>
                The snapshot predates Claude Fable 5.2, GPT-6.2 and Gemini 4 Neon, so the current overall ranking is
                <Badge variant="outline" className="ml-1 border-amber-500/50 px-1.5 py-0 text-[10px] font-normal text-amber-300">unverified</Badge>.
                Use leaderboards to shortlist two or three models; decide on your golden set.
              </p>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-metrics">
            <CardHeader>
              <CardTitle className="text-lg">Evaluation Metrics Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Measures</TableHead>
                    <TableHead>Best For</TableHead>
                    <TableHead>Limitations</TableHead>
                    <TableHead>Range</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metricComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-metric-${idx}`}>
                      <TableCell className="font-medium">{row.metric}</TableCell>
                      <TableCell>{row.measures}</TableCell>
                      <TableCell>{row.bestFor}</TableCell>
                      <TableCell className="text-muted-foreground">{row.limitations}</TableCell>
                      <TableCell>{row.range}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-evaluation-tools">
            <CardHeader>
              <CardTitle className="text-lg">LLM Evaluation Tools Comparison</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Pre-built LLM-as-Judge pipelines for automated evaluation. These tools handle prompt templates, position bias mitigation, and score aggregation; you still own the calibration.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tool</TableHead>
                      <TableHead>LLM-as-Judge</TableHead>
                      <TableHead>Open Source</TableHead>
                      <TableHead>Pricing</TableHead>
                      <TableHead>Key Features</TableHead>
                      <TableHead>Best For</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {evaluationToolsComparison.map((row, idx) => (
                      <TableRow key={idx} data-testid={`row-eval-tool-${idx}`}>
                        <TableCell className="font-medium">{row.tool}</TableCell>
                        <TableCell>{row.llmJudge}</TableCell>
                        <TableCell>{row.openSource}</TableCell>
                        <TableCell>{row.pricing}</TableCell>
                        <TableCell className="text-sm">{row.highlights}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400" />
                Explore Evaluation Methods
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-16"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem
                      key={chapter.num}
                      value={`chapter-${chapter.num}`}
                      className="border border-violet-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-violet-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-violet-500/10">Chapter {chapter.num}</Badge>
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
                                  <ChevronRight className="w-4 h-4 text-violet-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-violet-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
                                        {item.isNew && <NewBadge className="ml-2 text-[10px] px-1.5 py-0" />}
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
