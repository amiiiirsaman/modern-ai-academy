import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Cpu, Brain, Target, CheckCircle2, Sparkles, GitCompare, Settings, ArrowRight, Cloud, ShieldCheck } from "lucide-react";

const fineTuningMethods = [
  { method: "Full Fine-Tuning", params: "100%", memory: "Very high (about 16 bytes per parameter with mixed-precision Adam: about 112GB for 7B, before activations)", quality: "Reference", speed: "Slowest", useCase: "Large domain shift, ample GPUs, big clean dataset" },
  { method: "LoRA", params: "<1%", memory: "Low (a 7B model fits on one 24GB GPU)", quality: "Often close to full; measure on your golden set", speed: "Fast", useCase: "Default for production, multi-task, swappable adapters" },
  { method: "QLoRA", params: "<1%", memory: "Very low (4-bit base weights)", quality: "Small loss vs LoRA possible; measure", speed: "Fast", useCase: "Limited hardware, very large models, tight budget" },
  { method: "Prefix Tuning", params: "<0.1%", memory: "Minimal", quality: "Lower on complex tasks; measure", speed: "Fastest", useCase: "Single narrow task, severe storage constraints" },
  { method: "Adapter Layers", params: "1-5%", memory: "Low", quality: "Measure on your golden set", speed: "Fast", useCase: "Multi-task/multi-language, modular capabilities" }
];

const alignmentMethods = [
  { method: "SFT (Instruction)", params: "Standard supervised", data: "Instruction-response pairs", complexity: "Low", cost: "$", useCase: "First step, clear policies fit in examples" },
  { method: "RLHF (PPO)", params: "RL infra + reward model", data: "Preference pairs", complexity: "Very High", cost: "$$$$$", useCase: "Large platforms, max safety/quality control" },
  { method: "DPO", params: "Standard supervised", data: "Preference pairs", complexity: "Low", cost: "$$", useCase: "Cheap default for preference tuning" },
  { method: "IPO/KTO/ORPO", params: "Standard supervised", data: "Labels or pairs", complexity: "Low", cost: "$$", useCase: "Label noise, single-label data, combined SFT+align" },
  { method: "Constitutional AI", params: "AI feedback loop", data: "Principles/constitution", complexity: "Medium", cost: "$$$", useCase: "Clear policy docs, reduce human labeling dependency" },
  { method: "RL with verifiable rewards (RFT, GRPO-style)", params: "RL infra + programmatic graders", data: "Tasks with checkable answers", complexity: "High", cost: "$$$", useCase: "Measurable task skills: coding, extraction, rule application" }
];

const lifecycleComparison = [
  { stage: "Fine-Tuning", goal: "Improve task accuracy & domain knowledge", methods: "Full FT, LoRA, QLoRA, Prefix, Adapters", dataType: "Labeled input-output examples", when: "Model underperforms even with strong prompting/RAG" },
  { stage: "Post-Training", goal: "Improve behavior & safety alignment", methods: "SFT, DPO, RL with verifiable rewards, RLHF, Constitutional AI", dataType: "Preference pairs, ratings, policies", when: "Need safe, predictable, policy-aligned behavior" }
];

/** Rewritten in the December 2026 refresh (stale model names replaced). */
const UPDATED_TOPICS = new Set(["Fine-Tuning Methods", "When to Fine-Tune", "Fine-Tuning Costs (illustrative estimates, not benchmarks)", "RLHF (Reinforcement Learning from Human Feedback)", "DPO (Direct Preference Optimization)", "Constitutional AI (RLAIF)", "Dataset Preparation"]);
const NEW_TOPICS = new Set(["Health Plan (Payer) Fine-Tuning", "Training Discipline"]);

const chapters = [
  {
    num: 9,
    title: "Fine-Tuning Large Language Models",
    icon: Cpu,
    topics: [
      {
        name: "Fine-Tuning Methods",
        items: [
          { title: "Full Fine-Tuning", desc: "Update all model parameters on your dataset. Highest quality but most expensive. A 7B model needs 28GB for FP32 weights alone, and about 112GB with mixed-precision Adam optimizer state (about 16 bytes per parameter) before activations. Risk of catastrophic forgetting of base capabilities." },
          { title: "LoRA (Low-Rank Adaptation)", desc: "Train small adapter matrices (rank 8-64) instead of full weights. Adds <1% new parameters. A 7B model can be fine-tuned on a single 24GB GPU. Quality is often close to full fine-tuning; confirm on your golden set. Adapters can be swapped at runtime for different tasks." },
          { title: "QLoRA (Quantized LoRA)", desc: "Combines 4-bit quantization (NF4) with LoRA adapters. Fine-tune 65B models on 48GB GPU or 30B on 24GB. Uses double quantization and paged optimizers. Possible small quality loss for a large memory reduction; measure it." },
          { title: "Prefix Tuning", desc: "Prepend learnable 'soft prompts' (virtual tokens) to every layer's input. Base model frozen. Very parameter-efficient (<0.1% params). Good for single-task specialization. Less flexible than LoRA for complex adaptations." },
          { title: "Adapter Layers", desc: "Insert small bottleneck layers (down-project, nonlinearity, up-project) between frozen transformer layers. Modular: stack or swap adapters for different tasks. Popular in multi-task and multilingual settings." }
        ]
      },
      {
        name: "Dataset Preparation",
        items: [
          { title: "Dataset Size", desc: "Illustrative starting points, not benchmarks: hundreds of clean examples for format or style, thousands for domain behavior. Quality matters more than quantity; grow the set only while the golden-set score improves." },
          { title: "Instruction-Response Format", desc: "Structure data as consistent instruction-response pairs. Example format: {'instruction': 'Summarize this text', 'input': '[article]', 'output': '[summary]'}. Match the exact format you'll use in production. Include system prompts if your application uses them." },
          { title: "Data Quality Requirements", desc: "Curated, verified data beats large noisy datasets. Review examples manually for accuracy. Remove duplicates and near-duplicates. Fix formatting inconsistencies. Verify factual correctness. One wrong example can teach persistent bad habits." },
          { title: "Diversity and Edge Cases", desc: "Cover the full distribution of expected inputs. Include edge cases, boundary conditions, and examples of what NOT to do. Diverse examples prevent overfitting to narrow patterns. Balance across categories, lengths, and difficulty levels." },
          { title: "Held-Out Test Set", desc: "Keep a test set that reflects production inputs and that no one tunes against. Report results on it, not on training or validation loss." }
        ]
      },
      {
        name: "Training Discipline",
        items: [
          { title: "What to insist on", desc: "Insist on a held-out test set nobody tunes against, early stopping, and keeping the best checkpoint rather than the last; hyperparameters belong to the ML team or the managed service." }
        ]
      },
      {
        name: "When to Fine-Tune",
        items: [
          { title: "Good Use Cases", desc: "Specific domain language, consistent formatting requirements, proprietary knowledge, task-specific behavior that prompting can't achieve." },
          { title: "Consider Alternatives First", desc: "Exhaust context engineering (prompts, retrieval, tools, caching) before training. With 1M context and cache reads at 2.5% to 10% of input price on Claude, prompt-side fixes are usually cheaper." },
          { title: "RAG vs Fine-Tuning", desc: "For factual knowledge, RAG is often better than fine-tuning. Fine-tuning for behavior/style; RAG for knowledge retrieval." },
          { title: "Maintenance Burden", desc: "Fine-tuned models need retraining when the base model is retired. On Bedrock, Legacy-state models block new fine-tuning jobs, so check the base model's lifecycle before you start." }
        ]
      },
      {
        name: "Fine-Tuning Costs (illustrative estimates, not benchmarks)",
        items: [
          { title: "Cost Drivers", desc: "Fine-tuning costs are dominated by data quality and people, not compute. GPU costs ($50-$3,000) are typically dwarfed by labeling/curation ($2K-$200K) and engineering ($7K-$90K). This holds across LoRA and QLoRA for most use cases." },
          { title: "Internal Team Assistant", desc: "Use case: Domain-aware assistant for one team (support macros, sales drafting, Q&A). Data: 1K-3K instruction-response pairs. Labeling: $2K-$10K staff time. GPU: $50-$200. Engineering: 0.5-1 FTE-month ($7K-$15K). Total: $10K-$25K one-off." },
          { title: "Customer-Facing Product Bot", desc: "Use case: Public chatbot tuned to product docs, tone, policies. Data: 3K-10K pairs + negative examples. Labeling: $10K-$40K (auto-drafts + human edits). GPU: $100-$500. Engineering: 2-3 FTE-months ($30K-$45K). Total: $40K-$90K initial." },
          { title: "Org-Wide Code Assistant", desc: "Use case: Model specialized on your codebase, APIs, patterns. Data: 10K-50K code examples (completions, refactors, tests). Labeling: $30K-$150K (mining + engineer review). GPU: $300-$1,500. Engineering: 3-5 FTE-months ($45K-$75K). Total: $100K-$250K/year ongoing." },
          { title: "High-Stakes Decision Support", desc: "Use case: Finance, healthcare triage, compliance (humans-in-loop). Data: 5K-50K examples + preference data. SME labeling: $50K-$200K/year. GPU: $500-$3,000 (SFT + DPO). Engineering: 3-6 FTE-months ($45K-$90K). Eval/governance: $50K-$200K/year. Total: $150K-$500K/year." },
          { title: "Key Insight", desc: "LoRA and QLoRA cut GPU cost, but data curation and expert time remain the largest share of a fine-tuning budget. Price your own scenario before quoting a figure." }
        ]
      },
      {
        name: "Health Plan (Payer) Fine-Tuning",
        items: [
          { title: "Data rules", desc: "Training data containing PHI must stay on BAA-covered services, be de-identified or covered by the data use agreement, and carry provenance (source, date, consent basis)." },
          { title: "Memorization risk", desc: "Weights can memorize training records: treat a model tuned on PHI as PHI-bearing, prefer de-identified data, and test for regurgitation before release. Training-data extraction is documented (Carlini et al., USENIX Security 2021)." },
          { title: "Typical candidates", desc: "Denial-reason and CARC/RARC code assignment, medical-policy criteria extraction, and member or provider correspondence style." },
          { title: "Keep RAG for policy content", desc: "Medical policies and benefit rules change often. Retrieve them at run time with citations instead of training them into weights." },
          { title: "Human decision", desc: "A fine-tuned model can draft or route; a licensed clinician or human reviewer makes any adverse determination." }
        ]
      }
    ]
  },
  {
    num: 10,
    title: "Post-Training and Alignment",
    icon: Target,
    topics: [
      {
        name: "RLHF (Reinforcement Learning from Human Feedback)",
        items: [
          { title: "RLHF Overview", desc: "Train models to align with human preferences using reinforcement learning. Three-stage process: 1) Supervised fine-tuning (SFT), 2) Reward model training, 3) RL optimization. The key technique behind ChatGPT's helpfulness and safety." },
          { title: "Stage 1: Reward Model Training", desc: "Collect human comparisons: show 2 model outputs, human picks preferred one. Train reward model (often same architecture as LLM) to predict human preferences. Output: scalar reward score for any response." },
          { title: "Stage 2: PPO Optimization", desc: "Use Proximal Policy Optimization (PPO) to fine-tune the LLM against the reward model. Objective: maximize reward while staying close to original model (KL divergence penalty). Why PPO: clipped updates keep RL training stable. The KL penalty limits, but does not prevent, reward hacking, so audit outputs for exploits." },
          { title: "Why KL Penalty?", desc: "Without KL constraint, model exploits reward model weaknesses (reward hacking). KL divergence measures how far new model is from original. Balance: high reward + small deviation from base. Typical KL coefficient: 0.01-0.1." },
          { title: "RLHF Results", desc: "Labelers preferred InstructGPT (175B, with RLHF) outputs over GPT-3 175B outputs about 85% of the time (Ouyang et al., 2022). Measure harm reduction on your own red-team set." },
          { title: "RLHF Cost and Complexity", desc: "Needs ML expertise, RL infrastructure and careful human annotation; training instability is common. Few enterprises run it; DPO or RL with verifiable rewards is the usual choice." }
        ]
      },
      {
        name: "DPO (Direct Preference Optimization)",
        items: [
          { title: "DPO Overview", desc: "Simpler alternative to RLHF published in 2023. Key insight: you can derive an optimal policy directly from preference data without training a separate reward model. Same input data as RLHF (preference pairs), but simpler training pipeline." },
          { title: "How DPO Works", desc: "Given pairs of (preferred, rejected) responses for same prompt: directly adjust model weights to increase log-probability of preferred response and decrease rejected. Loss function derived mathematically from RL objective. No separate reward model, no PPO instability." },
          { title: "DPO vs RLHF Comparison", desc: "RLHF: train reward model to PPO optimization to careful tuning. DPO: single supervised learning step. DPO is cheaper, faster to train and has fewer hyperparameters. RLHF may slightly outperform on complex alignment, but DPO is 'good enough' for most cases." },
          { title: "DPO Data Requirements", desc: "Need preference pairs: (prompt, preferred_response, rejected_response). Sources: human annotations, AI feedback, model comparisons. Quality matters more than quantity." },
          { title: "DPO Variants", desc: "IPO (Identity Policy Optimization): more robust to label noise. KTO (Kahneman-Tversky Optimization): works with just good/bad labels, no pairs needed. ORPO: combines SFT and preference optimization. Choose based on data availability." },
          { title: "When to Use DPO", desc: "DPO remains a cheap default for preference tuning; reasoning-focused post-training now relies on RL with verifiable rewards (GRPO-style, introduced by DeepSeek). For measurable task skills, see reinforcement fine-tuning." }
        ]
      },
      {
        name: "Constitutional AI (RLAIF)",
        items: [
          { title: "Constitutional AI and RLAIF", desc: "Constitutional AI (Anthropic, 2022) uses a written set of principles and AI feedback (RLAIF) in place of most human preference labels. RLAIF is the broader technique; Constitutional AI is one method that uses it in its RL phase." },
          { title: "Self-Critique Process", desc: "Model generates responses, then critiques them against the constitution, then revises. Iterative improvement without human labels for each example. Process: 1) Generate initial response, 2) AI asks 'Does this violate principle X?', 3) If yes, revise, 4) Repeat for all principles." },
          { title: "Principles Examples", desc: "Constitution includes rules like: be helpful, be honest, don't help with harmful activities, acknowledge uncertainty, avoid deception, respect user privacy. Rules can be domain-specific: 'Never provide medical diagnoses' or 'Always cite sources for factual claims.'" },
          { title: "RLAIF vs RLHF", desc: "RLHF: humans rank outputs (slow, costly). RLAIF: a model ranks outputs against stated principles (fast, cheap per label). Validate AI labels against a sample of expert human labels before relying on them." },
          { title: "Benefits", desc: "Scales better than pure RLHF (less human labeling). More transparent (principles are explicit). Easier to update: change the principles, not the whole dataset. Consistent enforcement of rules across all outputs." }
        ]
      },
      {
        name: "Alignment Evaluation",
        items: [
          { title: "Safety Benchmarks", desc: "TruthfulQA (measures hallucination), HarmBench (measures refusal of harmful requests), AdvBench (adversarial attacks)." },
          { title: "Red Teaming", desc: "Human testers try to elicit harmful outputs. Essential before production deployment. Include diverse perspectives." },
          { title: "Ongoing Monitoring", desc: "Deploy with monitoring for harmful outputs. Log concerning interactions for review. Iterate on alignment." },
          { title: "Alignment Tax", desc: "Aligned models may be slightly less capable on some tasks. Trade-off is usually worth it for production safety." }
        ]
      }
    ]
  }
];

export default function GenAIFineTuning() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part IV"
        title="Fine-Tuning & Model Training"
        description="When to adapt a model and how: the adaptation ladder, managed fine-tuning options in December 2026, LoRA and QLoRA, and post-training methods (DPO, RL with verifiable rewards, RLHF, Constitutional AI)."
        gradientColors="from-orange-500 to-amber-500"
      >
        {/* Decide first */}
        <Card className="mb-8 border-emerald-500/30 bg-emerald-500/5" data-testid="card-decide-first">
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              <ArrowRight className="w-5 h-5 text-emerald-400" />
              Decide first: the adaptation ladder <NewBadge />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <ol className="list-decimal pl-5 space-y-1">
              <li><b className="text-foreground">Context engineering:</b> prompts, retrieval, tools and prompt caching. Cheapest to change and to roll back.</li>
              <li><b className="text-foreground">Distillation:</b> train a smaller model on a larger model's outputs to cut cost at scale once the task is stable.</li>
              <li><b className="text-foreground">Supervised fine-tuning:</b> for format, style or a narrow domain that prompting cannot hold.</li>
              <li><b className="text-foreground">Reinforcement fine-tuning:</b> RL against verifiable graders for measurable task skills. See <Link href="/genai/rft" className="text-cyan-400 underline">Reinforcement Fine-Tuning</Link>.</li>
            </ol>
            <p className="text-xs">This order is practitioner consensus, not a cited standard. Move down a rung only when the golden set shows the rung above has stopped improving.</p>
          </CardContent>
        </Card>

        {/* Managed options */}
        <Card className="mb-8 border-sky-500/30 bg-sky-500/5" data-testid="card-managed-options">
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              <Cloud className="w-5 h-5 text-sky-400" />
              Managed options (Dec 2026) <NewBadge />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li><b className="text-foreground">Claude API:</b> no fine-tuning. Adapt Claude with context engineering.</li>
              <li><b className="text-foreground">Amazon Bedrock:</b> fine-tuning, distillation and Custom Model Import (per-model support to confirm). Legacy-state models block new fine-tuning jobs. Amazon Nova Forge builds custom models on Nova; SageMaker AI covers full training.</li>
              <li><b className="text-foreground">Microsoft Foundry:</b> Managed Training and Programmed Training (SFT and RL on supported open-weight models, preview).</li>
              <li><b className="text-foreground">Gemini Enterprise Agent Platform:</b> training and tuning in the platform (per-model support to confirm).</li>
              <li><b className="text-foreground">Self-hosted:</b> open weights (Amazon Ergo, Muse Spark Open, Qwen4, Gemma 4) make LoRA practical on your own GPUs. Check each license first.</li>
            </ul>
          </CardContent>
        </Card>

        {/* Reasoning summary */}
        <Card className="mb-8 border-orange-500/20 bg-orange-500/5" data-testid="card-reasoning-summary">
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-400" />
              Reasoning models: a dial, not a separate class <NewBadge kind="updated" />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Every 2026 flagship thinks internally and is steered by effort; use low or none effort for classification and FAQ steps, and raise it only where the golden set shows a gain.</p>
            <Link href="/genai/models#thinking" className="inline-flex items-center gap-1 text-cyan-400 underline">Models, prices and effort defaults <ArrowRight className="h-4 w-4" /></Link>
          </CardContent>
        </Card>

        {/* Lifecycle Comparison */}
        <Card className="mb-8 border-orange-500/20 bg-orange-500/5" data-testid="card-lifecycle-comparison">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitCompare className="w-5 h-5 text-orange-400" />
              Fine-Tuning vs Post-Training: Lifecycle Roles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              <strong>Fine-tuning</strong> specializes a model on domain/task by minimizing supervised loss on labeled examples. 
              <strong> Post-training/alignment</strong> optimizes preferences and behavior (helpfulness, safety, tone) using preference comparisons or rewards.
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stage</TableHead>
                    <TableHead>Main Goal</TableHead>
                    <TableHead>Typical Methods</TableHead>
                    <TableHead>Data Type</TableHead>
                    <TableHead>When to Prioritize</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lifecycleComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.stage}</TableCell>
                      <TableCell>{row.goal}</TableCell>
                      <TableCell>{row.methods}</TableCell>
                      <TableCell>{row.dataType}</TableCell>
                      <TableCell>{row.when}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Fine-Tuning Methods Comparison */}
        <Card className="mb-8 border-orange-500/20 bg-orange-500/5" data-testid="card-finetuning-methods">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-orange-400" />
              Fine-Tuning Methods Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Choose based on hardware, dataset size, and how much you need to modify the base model. LoRA/QLoRA is the default for most production use cases.
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Params Trained</TableHead>
                    <TableHead>Memory</TableHead>
                    <TableHead>Quality vs Full</TableHead>
                    <TableHead>Speed</TableHead>
                    <TableHead>Best Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fineTuningMethods.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell>{row.params}</TableCell>
                      <TableCell>{row.memory}</TableCell>
                      <TableCell>{row.quality}</TableCell>
                      <TableCell>{row.speed}</TableCell>
                      <TableCell>{row.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Alignment Methods Comparison */}
        <Card className="mb-8 border-orange-500/20 bg-orange-500/5" data-testid="card-alignment-methods">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-400" />
              Post-Training / Alignment Methods Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              These operate after you have a solid base/SFT model and focus on preferences, safety, and interaction style. DPO is the default choice for most teams.
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Infrastructure</TableHead>
                    <TableHead>Data Required</TableHead>
                    <TableHead>Complexity</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Best Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alignmentMethods.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell>{row.params}</TableCell>
                      <TableCell>{row.data}</TableCell>
                      <TableCell>{row.complexity}</TableCell>
                      <TableCell>{row.cost}</TableCell>
                      <TableCell>{row.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Decision Heuristics */}
        <Card className="mb-10 border-orange-500/20 bg-orange-500/5" data-testid="card-decision-heuristics">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-orange-400" />
              Decision Heuristics: When to Do What
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="font-semibold text-sm mb-2">When to Fine-Tune (vs RAG/Prompting)</h4>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Domain-specific jargon, ontology, or formats prompting can't enforce</li>
                  <li>Specialized tasks (complex reasoning, proprietary workflows)</li>
                  <li>Non-English domains where base model underperforms</li>
                  <li>You have hundreds to thousands of clean, labeled examples with provenance</li>
                </ul>
                <div className="mt-3 text-xs text-muted-foreground">
                  <strong>Method choice:</strong> Full FT for large domain shift + big dataset. LoRA/QLoRA (default) for SaaS/enterprise. Prefix/adapters for many small tenants.
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">When to Add Alignment</h4>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Model exposed to end-users or regulators</li>
                  <li>Need to reduce harmful outputs, leaks, policy violations</li>
                  <li>Standardize tone, refusals, and escalation behavior</li>
                  <li>You have preference/rating data or can generate it</li>
                </ul>
                <div className="mt-3 text-xs text-muted-foreground">
                  <strong>Method choice:</strong> SFT-only for clear policies. DPO with preference data. RL with verifiable rewards when outputs can be checked by a program. RLHF only at platform scale.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6 flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline" className="shrink-0">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">{chapter.title}</h2>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.topics.map((topic, topicIdx) => (
                    <Card key={topicIdx} className="border-orange-500/20 bg-orange-500/5" data-testid={`card-topic-${chapter.num}-${topicIdx}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-orange-400" />
                          {topic.name}
                          {NEW_TOPICS.has(topic.name) && <NewBadge />}
                          {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex flex-row items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-sm text-foreground">{item.title}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
