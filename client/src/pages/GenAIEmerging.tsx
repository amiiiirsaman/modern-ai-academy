import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Beaker, RefreshCw, Cpu, Type, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap } from "lucide-react";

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
          { title: "The Problem", desc: "Models are static after training. World changes, knowledge becomes stale. Retraining is expensive." },
          { title: "Catastrophic Forgetting", desc: "Training on new data overwrites old knowledge. Fine-tuning forgets base capabilities." },
          { title: "Solutions", desc: "Elastic Weight Consolidation, progressive networks, memory replay. Active research area." },
          { title: "RAG Alternative", desc: "Instead of updating model, update knowledge base. RAG enables dynamic knowledge without retraining." }
        ]
      },
      {
        name: "Self-Improvement",
        items: [
          { title: "Self-Play", desc: "Model improves by playing against itself. AlphaGo, coding agents. Generate and critique own outputs." },
          { title: "Reinforcement from AI Feedback (RLAIF)", desc: "Use AI instead of humans for feedback. Constitutional AI, self-critique. Scalable alignment." },
          { title: "Automated Curriculum", desc: "AI selects its own training examples. Focus on areas of weakness. Efficient learning." },
          { title: "Meta-Learning", desc: "Learn to learn. Few-shot adaptation. Transfer learning across tasks." }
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
    title: "Hardware, Efficiency, and Green AI",
    icon: Cpu,
    topics: [
      {
        name: "AI Hardware",
        items: [
          { title: "NVIDIA GPUs", desc: "Dominant in AI training and inference. H100, H200, Blackwell. CUDA ecosystem lock-in." },
          { title: "Google TPUs", desc: "Tensor Processing Units for Google Cloud. Competitive for Transformer training. Available via Cloud TPU." },
          { title: "Custom Silicon", desc: "AWS Trainium/Inferentia, Microsoft Maia. Purpose-built for AI workloads. Cost optimization play." },
          { title: "Edge AI", desc: "Run models on devices. Apple Neural Engine, Qualcomm NPU. Privacy and latency benefits." }
        ]
      },
      {
        name: "Efficiency Techniques",
        items: [
          { title: "Quantization", desc: "Lower precision arithmetic. FP16 standard, INT8/INT4 emerging. 2-4x memory reduction." },
          { title: "Sparsity", desc: "Skip zero-valued computations. Sparse attention, pruned weights. Hardware support improving." },
          { title: "Distillation", desc: "Train small model from large model outputs. Maintain quality, reduce size. DistilBERT, TinyLlama." },
          { title: "Dynamic Inference", desc: "Early exit for easy queries. Adaptive compute based on difficulty. Match resources to task." }
        ]
      },
      {
        name: "Sustainable AI",
        items: [
          { title: "Carbon Footprint", desc: "Track and report AI energy usage. Carbon-aware training scheduling. Offset programs." },
          { title: "Efficient Model Design", desc: "Consider efficiency in architecture choices. MoE, efficient attention. Quality per watt." },
          { title: "Reuse Over Retrain", desc: "Use pre-trained models. Fine-tune instead of train from scratch. Amortize training cost." },
          { title: "Data Center Efficiency", desc: "PUE improvements, renewable energy, water-efficient cooling. Cloud providers leading." }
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
                    <div className="flex items-start gap-3">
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

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-fuchsia-500/20 bg-fuchsia-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3" data-testid={`topic-${chapter.num}-${topicIdx}`}>
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-fuchsia-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
