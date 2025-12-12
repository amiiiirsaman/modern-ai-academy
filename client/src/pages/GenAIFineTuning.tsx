import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Cpu, Brain, Target, CheckCircle2 } from "lucide-react";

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
          { title: "Use Cases", desc: "Mathematical proofs, scientific reasoning, complex code generation, multi-step analysis. Not cost-effective for simple tasks." },
          { title: "Integration Tips", desc: "Reasoning models need higher max_tokens (8K-16K). Don't use with simple tasks. Consider hybrid routing based on query complexity." }
        ]
      },
      {
        name: "Claude Extended Thinking",
        items: [
          { title: "Extended Thinking Mode", desc: "Claude 3.7+ can show its reasoning process explicitly. Configurable thinking budget allows cost control while enabling deep reasoning." },
          { title: "Visible Reasoning", desc: "Unlike o1's hidden reasoning tokens, Claude's thinking can be visible to users. Useful for debugging and building trust." },
          { title: "Budget Control", desc: "Set maximum thinking tokens to control cost. Start with 1024 for simple reasoning, 4096-8192 for complex problems." },
          { title: "Hybrid Routing", desc: "Use Claude Haiku for simple queries, route complex ones to extended thinking. Reduces average cost while maintaining quality ceiling." }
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
          { title: "Full Fine-Tuning", desc: "Update all model parameters on your dataset. Highest quality but most expensive. Requires significant compute (hundreds of GPU-hours for 7B models)." },
          { title: "LoRA (Low-Rank Adaptation)", desc: "Train small adapter matrices instead of full weights. 90% parameter reduction with minimal quality loss. Can fine-tune 70B models on single GPU." },
          { title: "QLoRA", desc: "Quantized LoRA combines 4-bit quantization with LoRA. Fine-tune 65B models on 48GB GPU. Slight quality trade-off for huge efficiency gains." },
          { title: "Prefix Tuning", desc: "Add learnable tokens to input, freeze base model. Very efficient but less flexible. Good for single-task specialization." },
          { title: "Adapter Layers", desc: "Insert small trainable layers between frozen layers. Modular approach allows swapping adapters for different tasks." }
        ]
      },
      {
        name: "Dataset Preparation",
        items: [
          { title: "Minimum Dataset Size", desc: "100-1,000 high-quality examples for most tasks. More complex tasks may need 5,000-10,000. Quality matters more than quantity." },
          { title: "Format: Instruction-Response", desc: "Structure data as instruction-response pairs. Include system prompts if using them. Match the format you'll use in production." },
          { title: "Data Quality", desc: "Curated, verified data beats large noisy datasets. Review examples manually. Remove duplicates, fix formatting issues, ensure accuracy." },
          { title: "Edge Cases", desc: "Include examples of edge cases, errors to avoid, and boundary conditions. Models learn as much from what not to do as what to do." },
          { title: "Validation Split", desc: "Hold out 10-20% of data for validation. Monitor validation loss to detect overfitting. Don't tune hyperparameters on training set." }
        ]
      },
      {
        name: "Training Best Practices",
        items: [
          { title: "Learning Rate", desc: "Start with small learning rate: 1e-5 to 5e-5 for most models. Too high causes catastrophic forgetting. Too low wastes compute." },
          { title: "Batch Size", desc: "Use gradient accumulation for larger effective batch sizes. Larger batches = smoother training but more memory. Start with 4-8." },
          { title: "Epochs", desc: "1-3 epochs usually sufficient. More epochs risk overfitting. Watch validation loss plateau or increase." },
          { title: "Checkpointing", desc: "Save checkpoints frequently. Evaluate on validation set at each checkpoint. Keep best checkpoint by validation loss." },
          { title: "Monitoring", desc: "Track training loss, validation loss, learning rate. Watch for divergence or plateaus. Use tools like Weights & Biases." }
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
          { title: "RLHF Overview", desc: "Train models to align with human preferences using reinforcement learning. The key technique behind ChatGPT's helpfulness and safety." },
          { title: "Reward Model Training", desc: "Collect human comparisons of model outputs (1K-10K pairs). Train a reward model to predict human preferences." },
          { title: "PPO Optimization", desc: "Use Proximal Policy Optimization to fine-tune the LLM against the reward model. Maximize reward while staying close to original model." },
          { title: "Results", desc: "RLHF reduces harmful outputs by 70-90%. Makes models more helpful, honest, and harmless. Essential for production deployment." },
          { title: "Cost", desc: "RLHF is expensive: $100K-$500K for comprehensive alignment. Requires ML expertise and careful data collection." }
        ]
      },
      {
        name: "DPO (Direct Preference Optimization)",
        items: [
          { title: "DPO Overview", desc: "Simpler alternative to RLHF that directly optimizes on preference pairs without a separate reward model." },
          { title: "How It Works", desc: "Given pairs of (preferred, rejected) responses, directly adjust model weights to increase preferred likelihood and decrease rejected." },
          { title: "Advantages", desc: "40-60% lower cost than traditional RLHF. Faster training. Fewer hyperparameters. More stable optimization." },
          { title: "Quality Comparison", desc: "DPO achieves comparable alignment quality to RLHF for most applications. May slightly underperform on edge cases." },
          { title: "When to Use", desc: "DPO is preferred for most new projects due to simplicity and cost. Use RLHF only if DPO quality is insufficient." }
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
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-orange-500/20 bg-orange-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-orange-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
