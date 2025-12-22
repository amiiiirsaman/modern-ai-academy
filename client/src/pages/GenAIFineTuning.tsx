import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Brain, Target, CheckCircle2, Sparkles } from "lucide-react";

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
        name: "Constitutional AI",
        items: [
          { title: "Concept", desc: "Train the model to follow a set of principles (a 'constitution') rather than specific examples. Used by Anthropic for Claude." },
          { title: "Self-Critique", desc: "Model generates responses, then critiques them against the constitution, then revises. Iterative improvement without human labels for each example." },
          { title: "Principles", desc: "Constitution includes rules like: be helpful, be honest, don't help with harmful activities, acknowledge uncertainty." },
          { title: "Benefits", desc: "Scales better than pure RLHF (less human labeling). More transparent (principles are explicit). Easier to update." }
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
        <div className="space-y-10">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <section key={chapter.num} data-testid={`section-chapter-${chapter.num}`}>
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <Badge variant="outline">Chapter {chapter.num}</Badge>
                  </div>
                  <h2 className="text-2xl font-bold">{chapter.title}</h2>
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
                            <div key={itemIdx} className="flex gap-2">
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
