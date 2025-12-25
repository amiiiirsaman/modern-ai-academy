import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Cpu, Brain, Target, CheckCircle2, Sparkles, GitCompare, Zap, Settings } from "lucide-react";

const fineTuningMethods = [
  { method: "Full Fine-Tuning", params: "100%", memory: "Very High (28GB+ for 7B)", quality: "Highest", speed: "Slowest", useCase: "Large domain shift, ample GPUs, big clean dataset" },
  { method: "LoRA", params: "<1%", memory: "Low (24GB for 7B)", quality: "95-99%", speed: "Fast", useCase: "Default for production, multi-task, swappable adapters" },
  { method: "QLoRA", params: "<1%", memory: "Very Low (24GB for 30B)", quality: "93-97%", speed: "Fast", useCase: "Limited hardware, very large models, tight budget" },
  { method: "Prefix Tuning", params: "<0.1%", memory: "Minimal", quality: "85-95%", speed: "Fastest", useCase: "Single narrow task, severe storage constraints" },
  { method: "Adapter Layers", params: "1-5%", memory: "Low", quality: "90-97%", speed: "Fast", useCase: "Multi-task/multi-language, modular capabilities" }
];

const alignmentMethods = [
  { method: "SFT (Instruction)", params: "Standard supervised", data: "Instruction-response pairs", complexity: "Low", cost: "$", useCase: "First step, clear policies fit in examples" },
  { method: "RLHF (PPO)", params: "RL infra + reward model", data: "Preference pairs", complexity: "Very High", cost: "$$$$$", useCase: "Large platforms, max safety/quality control" },
  { method: "DPO", params: "Standard supervised", data: "Preference pairs", complexity: "Low", cost: "$$", useCase: "Default alignment, 80-90% of RLHF benefit at 40-60% cost" },
  { method: "IPO/KTO/ORPO", params: "Standard supervised", data: "Labels or pairs", complexity: "Low", cost: "$$", useCase: "Label noise, single-label data, combined SFT+align" },
  { method: "Constitutional AI", params: "AI feedback loop", data: "Principles/constitution", complexity: "Medium", cost: "$$$", useCase: "Clear policy docs, reduce human labeling dependency" }
];

const lifecycleComparison = [
  { stage: "Fine-Tuning", goal: "Improve task accuracy & domain knowledge", methods: "Full FT, LoRA, QLoRA, Prefix, Adapters", dataType: "Labeled input-output examples", when: "Model underperforms even with strong prompting/RAG" },
  { stage: "Post-Training", goal: "Improve behavior & safety alignment", methods: "SFT, RLHF, DPO, Constitutional AI", dataType: "Preference pairs, ratings, policies", when: "Need safe, predictable, policy-aligned behavior" }
];

const costComparison = [
  { aspect: "Infrastructure", fineTuning: "Standard supervised training", rlhf: "RL infra + reward model", dpo: "Standard supervised training" },
  { aspect: "Labeling Cost", fineTuning: "Lower (single target per prompt)", rlhf: "Highest (comparisons)", dpo: "Medium (preference pairs)" },
  { aspect: "Training Stability", fineTuning: "High if LR tuned", rlhf: "Tricky (reward hacking)", dpo: "Generally stable" },
  { aspect: "Hyperparameters", fineTuning: "Few (LR, epochs)", rlhf: "Many (KL coef, PPO params)", dpo: "Moderate" },
  { aspect: "Typical Choice", fineTuning: "Default for capability", rlhf: "Only at large scale", dpo: "Default for alignment" }
];

const chapters = [
  {
    num: 8,
    title: "Extended Thinking and Reasoning Models",
    icon: Brain,
    topics: [
      {
        name: "OpenAI o1 Series",
        items: [
          { title: "o1 Model", desc: "Premier reasoning model: 83% AIME accuracy, $15/$60 per 1M input/output tokens. Uses internal chain-of-thought with reasoning tokens. 10-120s latency." },
          { title: "o1-mini", desc: "Faster, more affordable reasoning: 70% AIME accuracy, $3/$12 per 1M tokens. Better for simpler reasoning tasks where full o1 is overkill." },
          { title: "o1-pro", desc: "Most capable reasoning model. Uses additional compute per query. Best for highest-stakes reasoning where accuracy is paramount." },
          { title: "o3 (Latest)", desc: "Next-gen reasoning model with improved accuracy on complex tasks. Supports extended thinking up to 256K tokens. Best for research-grade problems." },
          { title: "Use Cases", desc: "Mathematical proofs, scientific reasoning, complex code generation, multi-step analysis. Not cost-effective for simple tasks." },
          { title: "Integration Tips", desc: "Reasoning models need higher max_tokens (8K-16K). Don't use with simple tasks. Consider hybrid routing based on query complexity." }
        ]
      },
      {
        name: "Claude Extended Thinking",
        items: [
          { title: "Claude 4.5 Sonnet", desc: "Latest Sonnet with native extended thinking. Best balance of speed, cost, and reasoning capability. $3/$15 per 1M tokens." },
          { title: "Extended Thinking Mode", desc: "Claude 3.7+ can show its reasoning process explicitly. Configurable thinking budget allows cost control while enabling deep reasoning." },
          { title: "Visible Reasoning", desc: "Unlike o1's hidden reasoning tokens, Claude's thinking can be visible to users. Useful for debugging and building trust." },
          { title: "Budget Control", desc: "Set maximum thinking tokens to control cost. Start with 1024 for simple reasoning, 4096-8192 for complex problems." },
          { title: "Hybrid Routing", desc: "Use Claude Haiku for simple queries, route complex ones to extended thinking. Reduces average cost while maintaining quality ceiling." }
        ]
      },
      {
        name: "Gemini Extended Thinking",
        items: [
          { title: "Gemini 2.5 Pro", desc: "Google's flagship reasoning model with 1M context and native thinking mode. Competitive with o1 on math benchmarks at lower cost." },
          { title: "Thinking Mode", desc: "Enable deep reasoning with budget control. Visible reasoning chain helps debug complex problem-solving steps." },
          { title: "Flash Thinking", desc: "Gemini 2.5 Flash supports thinking mode at much lower cost. Good for high-volume reasoning workloads." },
          { title: "Integration", desc: "Available via Google AI Studio and Vertex AI. Compatible with existing Gemini API clients." }
        ]
      },
      {
        name: "DeepSeek-R1",
        items: [
          { title: "Cost Advantage", desc: "60-70% AIME accuracy at $0.14-$0.55 per 1M tokens. 96-98% cheaper than o1 for reasoning tasks." },
          { title: "Open Weights", desc: "Model weights available for self-hosting. Run on your infrastructure for ultimate cost control and data privacy." },
          { title: "Performance Trade-offs", desc: "Slightly lower accuracy than o1 but dramatically lower cost. Sweet spot for high-volume reasoning at scale." },
          { title: "Distillation", desc: "DeepSeek-R1-Distill versions are smaller models trained on R1 outputs. Even more cost-effective for many applications." }
        ]
      },
      {
        name: "When to Use Reasoning Models",
        items: [
          { title: "Mathematical Problems", desc: "Multi-step math, proofs, symbolic reasoning. Reasoning models excel where step-by-step logic is required." },
          { title: "Complex Code", desc: "Algorithm design, debugging complex systems, architectural decisions. Standard models struggle with multi-file reasoning." },
          { title: "Scientific Analysis", desc: "Research synthesis, experimental design, causal reasoning. Benefits from systematic thinking approach." },
          { title: "Avoid for Simple Tasks", desc: "Classification, simple generation, FAQ responses. Reasoning models are overkill and expensive for straightforward queries." }
        ]
      }
    ]
  },
  {
    num: 9,
    title: "Fine-Tuning Large Language Models",
    icon: Cpu,
    topics: [
      {
        name: "Fine-Tuning Methods",
        items: [
          { title: "Full Fine-Tuning", desc: "Update all model parameters on your dataset. Highest quality but most expensive. A 7B model requires 28GB just for weights in FP32. Hundreds of GPU-hours for training. Risk of catastrophic forgetting of base capabilities." },
          { title: "LoRA (Low-Rank Adaptation)", desc: "Train small adapter matrices (rank 8-64) instead of full weights. Adds <1% new parameters. A 7B model can be fine-tuned on a single 24GB GPU. Quality within 95-99% of full fine-tuning. Adapters can be swapped at runtime for different tasks." },
          { title: "QLoRA (Quantized LoRA)", desc: "Combines 4-bit quantization (NF4) with LoRA adapters. Fine-tune 65B models on 48GB GPU or 30B on 24GB. Uses double quantization and paged optimizers. Slight quality trade-off (~1-2%) for huge memory reduction. The go-to method for consumer hardware." },
          { title: "Prefix Tuning", desc: "Prepend learnable 'soft prompts' (virtual tokens) to every layer's input. Base model frozen. Very parameter-efficient (<0.1% params). Good for single-task specialization. Less flexible than LoRA for complex adaptations." },
          { title: "Adapter Layers", desc: "Insert small bottleneck layers (down-project, nonlinearity, up-project) between frozen transformer layers. Modular: stack or swap adapters for different tasks. Popular in multi-task and multilingual settings." },
          { title: "Method Comparison", desc: "Full: best quality, highest cost, risk of forgetting. LoRA: excellent balance, production-ready. QLoRA: best for limited hardware. Prefix: most efficient, single-task only. Choose based on hardware, budget, and task complexity." }
        ]
      },
      {
        name: "Dataset Preparation",
        items: [
          { title: "Minimum Dataset Size", desc: "100-1,000 high-quality examples for most tasks. Style/tone changes: 50-100. Domain adaptation: 500-2,000. Complex reasoning: 5,000-10,000. Quality matters more than quantity—100 perfect examples beat 10,000 noisy ones." },
          { title: "Instruction-Response Format", desc: "Structure data as consistent instruction-response pairs. Example format: {'instruction': 'Summarize this text', 'input': '[article]', 'output': '[summary]'}. Match the exact format you'll use in production. Include system prompts if your application uses them." },
          { title: "Data Quality Requirements", desc: "Curated, verified data beats large noisy datasets. Review examples manually for accuracy. Remove duplicates and near-duplicates. Fix formatting inconsistencies. Verify factual correctness. One wrong example can teach persistent bad habits." },
          { title: "Diversity and Edge Cases", desc: "Cover the full distribution of expected inputs. Include edge cases, boundary conditions, and examples of what NOT to do. Diverse examples prevent overfitting to narrow patterns. Balance across categories, lengths, and difficulty levels." },
          { title: "Validation Strategy", desc: "Hold out 10-20% of data for validation (don't train on it). Monitor validation loss to detect overfitting. Stop training when validation loss starts increasing. Test on held-out examples that differ from training distribution." }
        ]
      },
      {
        name: "Training Best Practices",
        items: [
          { title: "Learning Rate Selection", desc: "Start with small learning rate: 1e-5 to 5e-5 for full fine-tuning, 1e-4 to 3e-4 for LoRA. Too high (>1e-4 full): catastrophic forgetting, model 'forgets' base knowledge. Too low (<1e-6): slow convergence, wasted compute. Use learning rate warmup for first 5-10% of steps." },
          { title: "Learning Rate Schedules", desc: "Cosine decay: smoothly decreases LR to near zero. Linear decay: steady reduction. Constant with warmup: simple baseline. Most fine-tuning uses cosine or linear. Example: start 2e-5, warmup 100 steps, cosine decay to 1e-6." },
          { title: "Batch Size & Gradient Accumulation", desc: "Effective batch = micro_batch * gradient_accumulation_steps. Example: micro_batch=4, accumulation=8, effective=32. Larger batches = smoother gradients but more memory. Start with effective batch 16-32. Increase if training is unstable." },
          { title: "Monitoring Validation Loss", desc: "Split data: 80% train, 10% validation, 10% test. Monitor validation loss every N steps. Overfitting signs: training loss drops but validation loss increases. Stop training when validation loss plateaus or rises for 2+ evaluations (early stopping)." },
          { title: "Epochs and Convergence", desc: "1-3 epochs usually sufficient for fine-tuning. More epochs risk overfitting, especially with small datasets. Monitor: if validation loss increases after epoch 1, stop. For LoRA with small data, even 0.5-1 epoch may suffice." },
          { title: "Checkpointing Strategy", desc: "Save checkpoints every N steps (e.g., every 500). Evaluate on validation set at each checkpoint. Keep top-3 by validation loss. Final model = best checkpoint, not last checkpoint. Resume from checkpoint if training crashes." }
        ]
      },
      {
        name: "When to Fine-Tune",
        items: [
          { title: "Good Use Cases", desc: "Specific domain language, consistent formatting requirements, proprietary knowledge, task-specific behavior that prompting can't achieve." },
          { title: "Consider Alternatives First", desc: "Try prompt engineering and few-shot learning before fine-tuning. Often cheaper and faster to iterate on prompts." },
          { title: "RAG vs Fine-Tuning", desc: "For factual knowledge, RAG is often better than fine-tuning. Fine-tuning for behavior/style; RAG for knowledge retrieval." },
          { title: "Maintenance Burden", desc: "Fine-tuned models need retraining when base model updates. Consider the ongoing cost of maintaining custom models." }
        ]
      },
      {
        name: "LoRA/QLoRA Fine-Tuning Costs",
        items: [
          { title: "Cost Drivers", desc: "Fine-tuning costs are dominated by data quality and people, not compute. GPU costs ($50-$3,000) are typically dwarfed by labeling/curation ($2K-$200K) and engineering ($7K-$90K). This holds across LoRA and QLoRA for most use cases." },
          { title: "Internal Team Assistant", desc: "Use case: Domain-aware assistant for one team (support macros, sales drafting, Q&A). Data: 1K-3K instruction-response pairs. Labeling: $2K-$10K staff time. GPU: $50-$200. Engineering: 0.5-1 FTE-month ($7K-$15K). Total: $10K-$25K one-off." },
          { title: "Customer-Facing Product Bot", desc: "Use case: Public chatbot tuned to product docs, tone, policies. Data: 3K-10K pairs + negative examples. Labeling: $10K-$40K (auto-drafts + human edits). GPU: $100-$500. Engineering: 2-3 FTE-months ($30K-$45K). Total: $40K-$90K initial." },
          { title: "Org-Wide Code Assistant", desc: "Use case: Model specialized on your codebase, APIs, patterns. Data: 10K-50K code examples (completions, refactors, tests). Labeling: $30K-$150K (mining + engineer review). GPU: $300-$1,500. Engineering: 3-5 FTE-months ($45K-$75K). Total: $100K-$250K/year ongoing." },
          { title: "High-Stakes Decision Support", desc: "Use case: Finance, healthcare triage, compliance (humans-in-loop). Data: 5K-50K examples + preference data. SME labeling: $50K-$200K/year. GPU: $500-$3,000 (SFT + DPO). Engineering: 3-6 FTE-months ($45K-$90K). Eval/governance: $50K-$200K/year. Total: $150K-$500K/year." },
          { title: "Cost Summary Table", desc: "Internal assistant: 1K-3K examples, $10K-$25K. Product bot: 3K-10K examples, $40K-$90K. Code assistant: 10K-50K examples, $100K-$250K/year. Decision support: 5K-50K + prefs, $150K-$500K/year. Labels + people dominate in all scenarios." },
          { title: "Key Insight", desc: "LoRA/QLoRA dramatically reduce GPU costs but don't change that data curation and expert time are 80-90% of total fine-tuning investment. Full fine-tuning increases compute but the data/people ratio remains similar." }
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
          { title: "Stage 1: Reward Model Training", desc: "Collect human comparisons: show 2 model outputs, human picks preferred one. Need 1K-10K comparison pairs for good reward model. Train reward model (often same architecture as LLM) to predict human preferences. Output: scalar reward score for any response." },
          { title: "Stage 2: PPO Optimization", desc: "Use Proximal Policy Optimization (PPO) to fine-tune the LLM against the reward model. Objective: maximize reward while staying close to original model (KL divergence penalty). Why PPO: stable training, prevents reward hacking, controls policy updates." },
          { title: "Why KL Penalty?", desc: "Without KL constraint, model exploits reward model weaknesses (reward hacking). KL divergence measures how far new model is from original. Balance: high reward + small deviation from base. Typical KL coefficient: 0.01-0.1." },
          { title: "RLHF Results", desc: "RLHF reduces harmful outputs by 70-90%. Makes models more helpful, honest, and harmless (Anthropic's 'HHH'). Essential for production deployment. InstructGPT (GPT-3 + RLHF) preferred over GPT-3 by humans 85% of time." },
          { title: "RLHF Cost and Complexity", desc: "Expensive: $100K-$500K for comprehensive alignment. Requires: ML expertise, RL infrastructure, careful human annotation. Training instability common. Alternative: DPO offers simpler, cheaper approach." }
        ]
      },
      {
        name: "DPO (Direct Preference Optimization)",
        items: [
          { title: "DPO Overview", desc: "Simpler alternative to RLHF published in 2023. Key insight: you can derive an optimal policy directly from preference data without training a separate reward model. Same input data as RLHF (preference pairs), but simpler training pipeline." },
          { title: "How DPO Works", desc: "Given pairs of (preferred, rejected) responses for same prompt: directly adjust model weights to increase log-probability of preferred response and decrease rejected. Loss function derived mathematically from RL objective. No separate reward model, no PPO instability." },
          { title: "DPO vs RLHF Comparison", desc: "RLHF: train reward model to PPO optimization to careful tuning. DPO: single supervised learning step. DPO is 40-60% cheaper, faster to train, fewer hyperparameters. RLHF may slightly outperform on complex alignment, but DPO is 'good enough' for most cases." },
          { title: "DPO Data Requirements", desc: "Need preference pairs: (prompt, preferred_response, rejected_response). Sources: human annotations, AI feedback (Constitutional AI), model comparisons. Typical dataset: 5K-50K pairs. Quality matters more than quantity." },
          { title: "DPO Variants", desc: "IPO (Identity Policy Optimization): more robust to label noise. KTO (Kahneman-Tversky Optimization): works with just good/bad labels, no pairs needed. ORPO: combines SFT and preference optimization. Choose based on data availability." },
          { title: "When to Use DPO", desc: "DPO is the default for new alignment projects due to simplicity. Use RLHF if: you need maximum alignment quality, you have RL expertise, or DPO results are insufficient. Most open-source aligned models now use DPO (Zephyr, OpenHermes, etc.)." }
        ]
      },
      {
        name: "Constitutional AI (RLAIF)",
        items: [
          { title: "RLAIF = Constitutional AI", desc: "Reinforcement Learning from AI Feedback (RLAIF) is the technical term for Constitutional AI. Instead of human labelers providing preference feedback, an AI model critiques and ranks outputs based on a written constitution (set of principles). This enables scalable alignment without expensive human annotation." },
          { title: "Concept", desc: "Train the model to follow a set of principles (a 'constitution') rather than specific examples. Used by Anthropic for Claude. The constitution is a document of ~10-50 rules that define acceptable behavior." },
          { title: "Self-Critique Process", desc: "Model generates responses, then critiques them against the constitution, then revises. Iterative improvement without human labels for each example. Process: 1) Generate initial response, 2) AI asks 'Does this violate principle X?', 3) If yes, revise, 4) Repeat for all principles." },
          { title: "Principles Examples", desc: "Constitution includes rules like: be helpful, be honest, don't help with harmful activities, acknowledge uncertainty, avoid deception, respect user privacy. Rules can be domain-specific: 'Never provide medical diagnoses' or 'Always cite sources for factual claims.'" },
          { title: "RLAIF vs RLHF", desc: "RLHF: humans rank outputs (expensive, slow, ~$10-50 per comparison). RLAIF: AI ranks outputs using constitution (cheap, fast, ~$0.01 per comparison). Quality: RLAIF achieves 90-95% of RLHF quality at 1% of the cost. Best practice: use RLAIF for bulk training, RLHF for final polish." },
          { title: "Benefits", desc: "Scales better than pure RLHF (less human labeling). More transparent (principles are explicit). Easier to update—change constitution, not retrain from scratch. Consistent enforcement of rules across all outputs." }
        ]
      },
      {
        name: "Meta-Learning",
        items: [
          { title: "Learn to Learn", desc: "Meta-learning trains models to rapidly adapt to new tasks with minimal examples. Instead of learning a single task, the model learns how to learn. This is the foundation of few-shot and zero-shot capabilities in modern LLMs." },
          { title: "Few-Shot Adaptation", desc: "With meta-learning, a model can adapt to new tasks from just 1-10 examples (few-shot). Traditional models need thousands of examples. GPT-3's famous few-shot learning emerges from its training on diverse task formats." },
          { title: "Transfer Learning", desc: "Meta-learning enables powerful transfer across tasks. A model trained on summarization, Q&A, and translation develops general 'task-solving' skills that transfer to unseen tasks like code review or legal analysis." },
          { title: "MAML (Model-Agnostic Meta-Learning)", desc: "Classic meta-learning algorithm: train initial weights that can be quickly fine-tuned to any task with few gradient steps. Used in robotics and vision; LLMs achieve similar effects through in-context learning." },
          { title: "In-Context Learning as Meta-Learning", desc: "LLMs perform meta-learning at inference time: examples in the prompt define the task, model 'learns' to perform it without weight updates. This is why few-shot prompting works—the model learned to learn during pretraining." }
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
        description="Learn about reasoning models like o1 and DeepSeek-R1, fine-tuning techniques including LoRA and QLoRA, and alignment methods like RLHF and DPO."
        gradientColors="from-orange-500 to-amber-500"
      >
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

        {/* Cost/Complexity Comparison */}
        <Card className="mb-8 border-orange-500/20 bg-orange-500/5" data-testid="card-cost-comparison">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-400" />
              Cost & Complexity: Fine-Tuning vs RLHF vs DPO
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Aspect</TableHead>
                    <TableHead>Fine-Tuning (LoRA/QLoRA)</TableHead>
                    <TableHead>RLHF</TableHead>
                    <TableHead>DPO & Variants</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.aspect}</TableCell>
                      <TableCell>{row.fineTuning}</TableCell>
                      <TableCell>{row.rlhf}</TableCell>
                      <TableCell>{row.dpo}</TableCell>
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
                  <li>You have 100-10,000+ high-quality supervised examples</li>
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
                  <strong>Method choice:</strong> SFT-only for small orgs with clear policies. DPO (default) with preference data. RLHF for high-stakes platforms. Constitutional AI for transparent, scalable alignment.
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
