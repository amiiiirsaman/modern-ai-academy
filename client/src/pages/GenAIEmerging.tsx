import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Beaker, RefreshCw, Cpu, Type, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles } from "lucide-react";

const chapters = [
  {
    num: 31,
    title: "Synthetic Data Generation",
    icon: Beaker,
    topics: [
      {
        name: "Why Synthetic Data",
        items: [
          { title: "Data Scarcity", desc: "Not enough real data for training. Rare events, edge cases, new domains. Synthetic data fills gaps." },
          { title: "Privacy Preservation", desc: "Generate data without privacy concerns. No PII in synthetic datasets. Enable sharing and collaboration." },
          { title: "Cost Reduction", desc: "Real data collection is expensive. Labeling costs, acquisition fees. Synthetic generation at scale is cheaper." },
          { title: "Bias Control", desc: "Deliberately balance synthetic datasets. Reduce bias from historical data. Create fair training sets." }
        ]
      },
      {
        name: "Generation Methods",
        items: [
          { title: "LLM-Based Generation", desc: "Use LLMs to generate training data. Self-instruct, Evol-Instruct. Scale training data with AI." },
          { title: "Data Augmentation", desc: "Transform existing data: paraphrase, translate, noise injection. Expand dataset with variations." },
          { title: "Simulation", desc: "Generate data from simulated environments. Robotics, autonomous driving, gaming. Physics-based realism." },
          { title: "Distillation Datasets", desc: "Use large model to generate training data for smaller model. Alpaca, Vicuna trained on GPT outputs." }
        ]
      },
      {
        name: "Quality Considerations",
        items: [
          { title: "Reality Gap", desc: "Synthetic data may not match real-world distribution. Models overfit to synthetic patterns. Validate on real data." },
          { title: "Quality Filtering", desc: "Not all generated data is useful. Filter by quality metrics. Human review for critical applications." },
          { title: "Diversity", desc: "Ensure synthetic data covers the distribution. Avoid mode collapse. Measure and enforce diversity." },
          { title: "Validation", desc: "Always validate on real data. Synthetic training → real evaluation. Don't fool yourself with synthetic metrics." }
        ]
      }
    ]
  },
  {
    num: 32,
    title: "Self-Adapting and Continual Learning",
    icon: RefreshCw,
    topics: [
      {
        name: "Continual Learning",
        items: [
          { title: "The Problem", desc: "Models are static after training. World changes, knowledge becomes stale. Retraining from scratch costs $1-10M+ for large models. Need ways to update knowledge incrementally without full retraining." },
          { title: "Catastrophic Forgetting", desc: "Training on new data overwrites old knowledge. The neural network adjusts weights to fit new data, 'forgetting' previous training. Fine-tuned models often lose base capabilities. This is the central challenge of continual learning." },
          { title: "Elastic Weight Consolidation (EWC)", desc: "Identifies which weights are important for previous tasks using Fisher information. Adds a penalty to prevent changing those critical weights during new learning. Allows learning new tasks while preserving old knowledge." },
          { title: "Progressive Networks", desc: "Freeze old network and add new capacity for new tasks. Lateral connections allow new modules to access old knowledge. Never overwrites—only adds. Downside: model grows with each new task." },
          { title: "Memory Replay", desc: "Store representative samples from old training data. Mix old samples with new data during training. Reminds the model of previous knowledge. Variants: exact replay, generative replay (generate fake old data), gradient episodic memory." },
          { title: "RAG Alternative", desc: "Instead of updating model weights, update the knowledge base. RAG enables dynamic knowledge without retraining. Often the most practical solution for knowledge freshness in production systems." }
        ]
      },
      {
        name: "Self-Improvement",
        items: [
          { title: "Self-Play", desc: "Model improves by playing against itself. AlphaGo used self-play to surpass all human players. Coding agents generate code, test it, and iterate. Generate and critique own outputs in feedback loops." },
          { title: "Reinforcement from AI Feedback (RLAIF)", desc: "Use AI instead of humans for feedback, enabling scalable alignment. RLAIF is essentially the technique behind Constitutional AI: the model critiques its own outputs against a set of principles, then uses that AI-generated feedback for training. Removes human labeling bottleneck while maintaining alignment quality." },
          { title: "Constitutional AI", desc: "Anthropic's approach where models follow explicit principles (a 'constitution') like 'be helpful, be honest, avoid harm'. The model generates responses, critiques them against the constitution using RLAIF, then revises. Self-improving alignment without extensive human annotation per example." },
          { title: "Automated Curriculum", desc: "AI selects its own training examples, focusing on areas of weakness. Identifies gaps in knowledge or capability, then generates or retrieves examples to fill those gaps. More efficient than uniform sampling." },
          { title: "Meta-Learning", desc: "Learn to learn—models trained on many tasks develop the ability to quickly adapt to new tasks. Few-shot adaptation becomes a learned skill. MAML (Model-Agnostic Meta-Learning) finds initialization points that adapt rapidly. Enables transfer learning across diverse tasks with minimal examples." }
        ]
      },
      {
        name: "Online Learning",
        items: [
          { title: "Real-Time Adaptation", desc: "Update model based on live feedback. User corrections, new information. Challenging for large models." },
          { title: "Context-Based Adaptation", desc: "Use in-context learning for task adaptation. No weight updates needed. Prompt-based personalization." },
          { title: "Retrieval Augmentation", desc: "Add new knowledge to retrieval index. Model accesses updated information. Practical approach." },
          { title: "Hybrid Systems", desc: "Combine static model with dynamic knowledge. Periodic fine-tuning + real-time RAG. Best of both worlds." }
        ]
      }
    ]
  },
  {
    num: 33,
    title: "Model Optimization, Efficiency, and Green AI",
    icon: Cpu,
    topics: [
      {
        name: "AI Hardware",
        items: [
          { title: "NVIDIA GPUs", desc: "Dominant in AI training and inference. H100: 3,958 TFLOPS FP8, 80GB HBM3. H200: 141GB HBM3e memory. Blackwell (B200): 20 petaFLOPS FP4. Command 70-90% market share due to CUDA ecosystem." },
          { title: "CUDA Ecosystem", desc: "NVIDIA's comprehensive platform for GPU computing. Includes hardware, software (CUDA Toolkit, cuDNN for deep learning, TensorRT for inference), tools (Nsight profiler), and programming models (C++, Python, Fortran). The ecosystem lock-in makes switching costly—virtually all AI frameworks are CUDA-optimized first." },
          { title: "Google TPUs", desc: "Tensor Processing Units purpose-built for Transformers. TPU v5p: 459 TFLOPS BF16. Systolic array architecture optimized for matrix multiply. Available via Google Cloud. Gemini and PaLM trained on TPUs." },
          { title: "Custom Silicon", desc: "AWS Trainium 2: 40% better price-performance than GPUs for training. AWS Inferentia 2: optimized for inference. Microsoft Maia: Azure-specific AI accelerator. Purpose-built for cloud providers' workloads." },
          { title: "Edge AI", desc: "Run models on devices for privacy and latency. Apple Neural Engine: 15.8 TOPS in M3. Qualcomm Hexagon NPU: 45 TOPS in Snapdragon 8 Gen 3. Google Edge TPU: 4 TOPS for IoT. Enables on-device inference without cloud calls." }
        ]
      },
      {
        name: "Model Quantization Techniques",
        items: [
          { title: "What is Quantization?", desc: "Quantization reduces the precision of model weights (e.g., from FP16 to INT4). Trade-off: smaller model size and faster inference vs. slight quality loss. Visual comparison: A 7B parameter model at FP16 (14GB) vs. INT4 (3.5GB)—75% memory reduction." },
          { title: "GGUF Format", desc: "GPT-Generated Unified Format—the standard for running models on CPU. Used with llama.cpp for local inference. Download from Hugging Face: TheBloke/Llama-2-7B-GGUF. Run locally without GPU. Q4_K_M variant offers best quality/size trade-off for most users." },
          { title: "GPTQ (Generative Pre-trained Transformer Quantization)", desc: "Popular post-training quantization method for GPUs. Preserves quality better than naive quantization by calibrating on sample data. Use auto-gptq library: model = AutoGPTQForCausalLM.from_quantized('model-GPTQ'). Typically 4-bit weights with minimal perplexity increase." },
          { title: "AWQ (Activation-aware Weight Quantization)", desc: "Advanced method that protects 'salient' weights—those most important for model quality. Often achieves better quality than GPTQ at the same bit level. Supported by vLLM and TGI for production inference. Use for deployment when quality matters." },
          { title: "bitsandbytes Library", desc: "Enables on-the-fly quantization during model loading. Code: model = AutoModelForCausalLM.from_pretrained('llama-7b', load_in_4bit=True, device_map='auto'). No pre-quantization needed. Supports both 4-bit and 8-bit modes. Ideal for experimentation and quick deployment." },
          { title: "Quantization Quality Benchmarks", desc: "INT8: typically loses only 0.5-1% quality vs FP16. INT4: loses 1-3% quality. GPTQ 4-bit: ~2% perplexity increase. AWQ 4-bit: ~1.5% perplexity increase. For most applications, INT4 quality loss is imperceptible to users." }
        ]
      },
      {
        name: "Parameter-Efficient Fine-Tuning (PEFT)",
        items: [
          { title: "LoRA (Low-Rank Adaptation)", desc: "Freezes original model weights and injects small, trainable 'adapter' layers. Key benefit: Fine-tune a 7B model with only ~10MB of adapter weights. Instead of updating all 7 billion parameters, LoRA updates only a few million. Training cost reduced by 90%+." },
          { title: "How LoRA Works", desc: "Decomposes weight updates into low-rank matrices. Original weight W (d×k) updated by W + BA where B is d×r and A is r×k. Rank r is typically 8-64 (much smaller than d or k). Mathematically equivalent to full fine-tuning but far more efficient. Adapters can be swapped at inference time." },
          { title: "QLoRA (Quantized LoRA)", desc: "The breakthrough technique: Combine a quantized 4-bit base model with LoRA adapters. Allows fine-tuning of 70B models on a single consumer GPU (24GB VRAM). Published by Dettmers et al. 2023. Democratizes fine-tuning of large models—previously required 8xA100 GPUs, now works on RTX 4090." },
          { title: "QLoRA Code Example", desc: "from peft import LoraConfig, get_peft_model. Config: LoraConfig(r=16, lora_alpha=32, target_modules=['q_proj', 'v_proj'], lora_dropout=0.05, bias='none', task_type='CAUSAL_LM'). Apply: model = get_peft_model(base_model, lora_config). Train normally—only LoRA weights update." },
          { title: "Adapter Selection", desc: "Target modules matter: q_proj, v_proj for attention (most common). Add k_proj, o_proj for more capacity. Include down_proj, up_proj, gate_proj for MLP layers. More modules = more capacity but larger adapters. Start with attention-only, add if needed." }
        ]
      },
      {
        name: "Efficiency Techniques",
        items: [
          { title: "Sparsity", desc: "Skip zero-valued or unimportant computations. Structured sparsity: remove entire neurons/heads. Unstructured: prune individual weights. Sparse attention (e.g., BigBird, Longformer): O(n) instead of O(n²). Hardware like H100 has native 2:4 sparsity support for 2x speedup." },
          { title: "Distillation", desc: "Train small 'student' model on large 'teacher' model outputs. Student learns soft probability distributions, not just labels. DistilBERT: 40% smaller, 60% faster, 97% of BERT performance. TinyLlama (1.1B) trained on Llama outputs. Compress frontier knowledge into deployable models." },
          { title: "Dynamic Inference", desc: "Early exit: simple queries exit at early layers, saving compute. Speculative decoding: small model drafts, large model verifies. Adaptive compute: route easy tokens through fewer experts. Match computational resources to input difficulty—2-3x speedup on average queries." },
          { title: "Pruning", desc: "Remove weights, neurons, or attention heads that contribute least to output quality. Magnitude pruning: remove smallest weights. Movement pruning: remove weights moving toward zero during training. Can achieve 50-90% sparsity with minimal quality loss." }
        ]
      },
      {
        name: "Edge Deployment Strategies",
        items: [
          { title: "Why Edge Deployment?", desc: "Run models on mobile devices and edge hardware for privacy (no data leaves device), latency (no network round-trip), and offline capability. Trade-off: limited compute/memory requires aggressive optimization." },
          { title: "Edge Frameworks", desc: "ONNX Runtime: Cross-platform inference, supports quantized models. TensorFlow Lite: Google's mobile/embedded framework, strong Android support. Core ML: Apple's framework for iOS/macOS, Neural Engine acceleration. llama.cpp: CPU-optimized inference for LLMs." },
          { title: "Cloud vs Edge Decision Tree", desc: "Use Cloud when: model > 3B params, accuracy is critical, device has network access, batch processing. Use Edge when: privacy required, latency < 100ms needed, offline capability required, simple tasks (classification, small LLMs)." },
          { title: "Model Selection for Edge", desc: "Phi-3 Mini (3.8B): Best small LLM for edge. Gemma 2B: Google's efficient model. Llama 3.2 1B/3B: Meta's mobile-optimized models. TinyLlama (1.1B): Community favorite. All fit in 4-8GB RAM when quantized to 4-bit." }
        ]
      },
      {
        name: "Sustainable AI",
        items: [
          { title: "Carbon Footprint", desc: "GPT-3 training: ~500 tons CO2. GPT-4 estimated: 5,000+ tons. Track and report AI energy usage. Carbon-aware training: schedule jobs during high renewable energy availability. Major labs publishing sustainability reports." },
          { title: "Efficient Model Design", desc: "Consider efficiency in architecture choices. MoE uses 10x fewer FLOPs than dense models of same capacity. Efficient attention mechanisms (Flash Attention, Multi-Query Attention). Quality per watt should be a design metric." },
          { title: "Reuse Over Retrain", desc: "Use pre-trained models—training cost already paid. Fine-tune instead of train from scratch: 1000x cheaper. Amortize training cost across many users. Open models (Llama, Mistral) democratize access without duplicate training." },
          { title: "Data Center Efficiency", desc: "PUE (Power Usage Effectiveness) improvements: Google data centers at 1.1 PUE. Renewable energy: Microsoft, Google, Amazon committed to 100% renewable. Water-efficient cooling: Microsoft testing underwater data centers. Location matters: Iceland, Nordic countries offer natural cooling + renewable power." }
        ]
      }
    ]
  },
  {
    num: 34,
    title: "Beyond Tokenizers",
    icon: Type,
    topics: [
      {
        name: "Tokenization Challenges",
        items: [
          { title: "Subword Limitations", desc: "BPE/WordPiece based on character statistics. May split meaningful units poorly. Numbers, URLs, code affected." },
          { title: "Multilingual Issues", desc: "English-centric vocabularies. Non-Latin scripts undertokenized. 2-3x more tokens for some languages." },
          { title: "Fixed Vocabulary", desc: "Vocabulary set at training time. Can't add new tokens easily. New terms poorly handled." },
          { title: "Loss of Information", desc: "Tokenization is lossy. Capitalization, spacing details lost. Matters for some applications." }
        ]
      },
      {
        name: "Alternative Approaches",
        items: [
          { title: "Byte-Level Models", desc: "ByT5, MegaByte work on raw bytes. No tokenizer needed. Handle any input, any language." },
          { title: "Character-Level", desc: "Process individual characters. Fully general, no OOV. Longer sequences, higher cost." },
          { title: "Patch-Based", desc: "Group bytes/characters into patches. MegaByte's approach. Balance granularity and efficiency." },
          { title: "Learned Tokenization", desc: "Learn tokenization as part of model. End-to-end optimization. Emerging research direction." }
        ]
      },
      {
        name: "Future Directions",
        items: [
          { title: "Adaptive Vocabularies", desc: "Expand vocabulary for new domains. Dynamic tokenization based on input. Flexible approaches." },
          { title: "Semantic Tokenization", desc: "Tokenize based on meaning, not characters. Concept-level units. Research area." },
          { title: "Multimodal Tokens", desc: "Unified tokenization across modalities. Text, image, audio in same vocabulary. Gemini's approach." },
          { title: "Efficiency Trade-offs", desc: "Finer tokenization = longer sequences = more compute. Balance granularity and cost." }
        ]
      }
    ]
  }
];

const syntheticDataComparison = [
  { method: "LLM-Based Generation", cost: "Low", quality: "High", scalability: "Excellent", useCase: "NLP training data, instructions" },
  { method: "Data Augmentation", cost: "Very Low", quality: "Medium", scalability: "Good", useCase: "Expanding existing datasets" },
  { method: "Simulation", cost: "High", quality: "Very High", scalability: "Limited", useCase: "Robotics, autonomous systems" },
  { method: "Distillation", cost: "Medium", quality: "High", scalability: "Excellent", useCase: "Model compression, deployment" },
];

const hardwareComparison = [
  { hardware: "NVIDIA H100", provider: "NVIDIA", strength: "Universal AI", costPerHour: "$3-4", bestFor: "Training & inference" },
  { hardware: "Google TPU v5", provider: "Google Cloud", strength: "Transformers", costPerHour: "$1.5-3", bestFor: "Large model training" },
  { hardware: "AWS Trainium", provider: "AWS", strength: "Cost efficiency", costPerHour: "$1-2", bestFor: "Production inference" },
  { hardware: "Apple Neural Engine", provider: "Apple", strength: "On-device", costPerHour: "N/A", bestFor: "Edge AI, mobile" },
];

const efficiencyTechniques = [
  { technique: "FP16 Quantization", memoryReduction: "2x", qualityLoss: "Minimal", implementation: "Standard" },
  { technique: "INT8 Quantization", memoryReduction: "4x", qualityLoss: "Low", implementation: "Moderate" },
  { technique: "INT4 Quantization", memoryReduction: "8x", qualityLoss: "Medium", implementation: "Advanced" },
  { technique: "Pruning", memoryReduction: "2-10x", qualityLoss: "Varies", implementation: "Complex" },
  { technique: "Distillation", memoryReduction: "5-20x", qualityLoss: "Low-Medium", implementation: "Training required" },
];

const tips = [
  { icon: Lightbulb, title: "Start with Real Data Validation", desc: "Always measure synthetic data quality against real-world test sets" },
  { icon: TrendingUp, title: "Hybrid Learning Works Best", desc: "Combine static models with RAG for practical continual learning" },
  { icon: AlertTriangle, title: "Watch for Catastrophic Forgetting", desc: "Monitor base capabilities when fine-tuning on new data" },
  { icon: Zap, title: "Quantize for Production", desc: "FP16 is safe default; INT8 for cost-sensitive deployments" },
];

export default function GenAIEmerging() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XV"
        title="Emerging Techniques"
        description="Explore cutting-edge research in synthetic data generation, continual learning, AI hardware efficiency, and the future of tokenization in language models."
        gradientColors="from-fuchsia-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-fuchsia-500/20 bg-fuchsia-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="pt-4">
                    <div className="flex flex-row items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-fuchsia-500/20 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-fuchsia-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-foreground">{tip.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-fuchsia-500/20" data-testid="table-synthetic-data">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Beaker className="w-5 h-5 text-fuchsia-400" />
                Synthetic Data Generation Methods Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Scalability</TableHead>
                    <TableHead>Best Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {syntheticDataComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell>{row.cost}</TableCell>
                      <TableCell>{row.quality}</TableCell>
                      <TableCell>{row.scalability}</TableCell>
                      <TableCell className="text-muted-foreground">{row.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-fuchsia-500/20" data-testid="table-hardware">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Cpu className="w-5 h-5 text-fuchsia-400" />
                AI Hardware Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hardware</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Key Strength</TableHead>
                    <TableHead>Cost/Hour</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hardwareComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.hardware}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell>{row.strength}</TableCell>
                      <TableCell>{row.costPerHour}</TableCell>
                      <TableCell className="text-muted-foreground">{row.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-fuchsia-500/20" data-testid="table-efficiency">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-fuchsia-400" />
                Efficiency Techniques Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Technique</TableHead>
                    <TableHead>Memory Reduction</TableHead>
                    <TableHead>Quality Loss</TableHead>
                    <TableHead>Implementation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {efficiencyTechniques.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.memoryReduction}</TableCell>
                      <TableCell>{row.qualityLoss}</TableCell>
                      <TableCell className="text-muted-foreground">{row.implementation}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-fuchsia-500/20 bg-fuchsia-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-fuchsia-400" />
                Explore Emerging Techniques
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-31"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-fuchsia-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-fuchsia-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-fuchsia-500/10">Chapter {chapter.num}</Badge>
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
                                  <ChevronRight className="w-4 h-4 text-fuchsia-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-fuchsia-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-fuchsia-400 mt-0.5 shrink-0" />
                                      <div>
                                        <span className="font-medium text-foreground text-sm">{item.title}</span>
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
