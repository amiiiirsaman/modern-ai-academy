import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import { Sparkles, CheckCircle2, ChevronRight, Zap, Brain } from "lucide-react";

// Next-Gen Architecture Comparison Data
const architectureData = [
  { architecture: "Transformer", type: "Attention", complexity: "O(n²)", contextLength: "4K-128K", inference: "Slow", training: "Parallel", maturity: "Production", examples: "GPT-4, Claude, Llama" },
  { architecture: "Mamba", type: "SSM", complexity: "O(n)", contextLength: "1M+", inference: "Fast", training: "Parallel", maturity: "Emerging", examples: "Mamba-2, Jamba" },
  { architecture: "RWKV", type: "Linear RNN", complexity: "O(n)", contextLength: "100K+", inference: "Fast", training: "Parallel", maturity: "Emerging", examples: "RWKV-5, RWKV-6" },
  { architecture: "Hyena", type: "Long Conv", complexity: "O(n log n)", contextLength: "100K+", inference: "Fast", training: "Parallel", maturity: "Research", examples: "Hyena, H3" },
  { architecture: "RetNet", type: "Retention", complexity: "O(n)", contextLength: "8K+", inference: "Fast", training: "Parallel", maturity: "Research", examples: "RetNet" },
  { architecture: "xLSTM", type: "Extended LSTM", complexity: "O(n)", contextLength: "1M+", inference: "Fast", training: "Parallel", maturity: "Research", examples: "xLSTM" },
  { architecture: "Jamba", type: "Hybrid", complexity: "O(n)", contextLength: "256K", inference: "Fast", training: "Parallel", maturity: "Production", examples: "Jamba 1.5" },
];

const architectureColumns = [
  { key: "architecture", label: "Architecture", sortable: true },
  { key: "type", label: "Type", type: "badge" as const },
  { key: "complexity", label: "Complexity" },
  { key: "contextLength", label: "Context" },
  { key: "inference", label: "Inference", type: "badge" as const },
  { key: "training", label: "Training" },
  { key: "maturity", label: "Maturity", type: "badge" as const },
  { key: "examples", label: "Examples" },
];

// Efficient Attention Techniques Comparison Data
const attentionData = [
  { technique: "Standard Attention", complexity: "O(n²)", memoryUsage: "High", speedup: "1x (baseline)", kvCache: "Full", contextLimit: "Limited", usedBy: "Original Transformer" },
  { technique: "Flash Attention", complexity: "O(n²)", memoryUsage: "Low", speedup: "2-4x", kvCache: "Full", contextLimit: "Extended", usedBy: "Llama 2/3, GPT-4, Claude" },
  { technique: "Flash Attention 2", complexity: "O(n²)", memoryUsage: "Very Low", speedup: "3-5x", kvCache: "Full", contextLimit: "Extended", usedBy: "Llama 3, Mistral, Qwen" },
  { technique: "Multi-Head Attention (MHA)", complexity: "O(n²)", memoryUsage: "High", speedup: "1x", kvCache: "Full (n heads)", contextLimit: "Limited", usedBy: "GPT-2, BERT, T5" },
  { technique: "Multi-Query Attention (MQA)", complexity: "O(n²)", memoryUsage: "Low", speedup: "1.5-2x", kvCache: "Minimal (1 KV)", contextLimit: "Extended", usedBy: "PaLM, Falcon" },
  { technique: "Grouped-Query Attention (GQA)", complexity: "O(n²)", memoryUsage: "Medium", speedup: "1.3-1.8x", kvCache: "Reduced (g groups)", contextLimit: "Extended", usedBy: "Llama 2/3, Mistral" },
  { technique: "Sliding Window Attention", complexity: "O(n × w)", memoryUsage: "Low", speedup: "2-3x", kvCache: "Window only", contextLimit: "Unlimited", usedBy: "Mistral, Mixtral" },
  { technique: "Ring Attention", complexity: "O(n²/devices)", memoryUsage: "Distributed", speedup: "Linear scale", kvCache: "Distributed", contextLimit: "1M+", usedBy: "Gemini 1.5" },
  { technique: "RoPE (Rotary Position)", complexity: "O(n)", memoryUsage: "Minimal", speedup: "N/A", kvCache: "N/A", contextLimit: "Extendable", usedBy: "Llama, Qwen, Mistral" },
  { technique: "ALiBi (Linear Bias)", complexity: "O(n)", memoryUsage: "Minimal", speedup: "N/A", kvCache: "N/A", contextLimit: "Extendable", usedBy: "BLOOM, MPT" },
];

const attentionColumns = [
  { key: "technique", label: "Technique", sortable: true },
  { key: "complexity", label: "Complexity" },
  { key: "memoryUsage", label: "Memory", type: "badge" as const },
  { key: "speedup", label: "Speedup" },
  { key: "kvCache", label: "KV Cache" },
  { key: "contextLimit", label: "Context", type: "badge" as const },
  { key: "usedBy", label: "Used By" },
];

const chapters = [
  {
    num: 29,
    title: "NextGen Architectures",
    icon: Sparkles,
    topics: [
      {
        name: "Beyond Transformers",
        items: [
          { title: "Limitations of Transformers", desc: "Quadratic attention complexity limits context length. Sequential token generation is slow. Memory grows with sequence length." },
          { title: "State Space Models (SSM)", desc: "Linear complexity for sequence processing. Mamba architecture shows competitive performance. Better for very long sequences." },
          { title: "Mamba", desc: "Selective state spaces with input-dependent parameters. Matches Transformer quality with linear scaling. Exciting alternative architecture." },
          { title: "Mamba Advanced", desc: "Mamba-2 improves efficiency 2-8x over Mamba-1. Hardware-optimized SSM design. Used in Jamba (hybrid Mamba-Transformer)." },
          { title: "RWKV", desc: "Receptance Weighted Key Value. Combines RNN efficiency with Transformer training. Linear time inference. RWKV-5/6 competitive with Transformers." },
          { title: "Hyena & Long Convolutions", desc: "Replace attention with learnable long convolutions. O(N log N) complexity. Strong performance on long sequences without quadratic scaling." },
          { title: "Liquid Neural Networks", desc: "Inspired by biological neural circuits. Dynamic, time-varying neurons. Smaller models with better generalization. MIT research." },
          { title: "Speculative Decoding", desc: "Use small draft model to predict tokens, large model verifies. 2-3x faster inference without quality loss. Production-ready technique." },
          { title: "Hybrid Approaches", desc: "Combine Transformers with SSMs or linear attention. Jamba (Mamba+Attention). Best of both worlds. Active research area." }
        ]
      },
      {
        name: "Efficient Attention",
        items: [
          { title: "Flash Attention", desc: "Memory-efficient attention implementation. IO-aware algorithm. 2-4x speedup, enables longer contexts." },
          { title: "Multi-Query Attention (MQA)", desc: "Share key/value heads across query heads. Reduces KV cache size. Faster inference with minimal quality loss." },
          { title: "Grouped-Query Attention (GQA)", desc: "Middle ground between MHA and MQA. Group queries share K/V. Used by Llama 2, Mistral." },
          { title: "Sliding Window Attention", desc: "Attend to local window plus global tokens. Linear complexity. Used by Mistral for long contexts." }
        ]
      },
      {
        name: "Model Compression",
        items: [
          { title: "Knowledge Distillation", desc: "Train smaller student model to mimic larger teacher. 10x smaller with 90%+ capability. DistilBERT, TinyLlama." },
          { title: "Pruning", desc: "Remove unnecessary weights. Structured (layers) or unstructured (individual weights). Reduce size 50-90%." },
          { title: "Quantization", desc: "Reduce numerical precision. FP32 → FP16 → INT8 → INT4. GPTQ, GGML, AWQ methods. Run 70B on consumer GPU." },
          { title: "Neural Architecture Search", desc: "Automatically find efficient architectures. Optimize for latency, memory, accuracy. MobileBERT, EfficientNet." }
        ]
      },
      {
        name: "Multimodal Architectures",
        items: [
          { title: "Vision Transformers (ViT)", desc: "Apply Transformer to image patches. Foundation for image understanding. CLIP, BLIP, LLaVA." },
          { title: "Unified Multimodal Models", desc: "Single model for text, image, audio, video. Gemini, GPT-4o. Native cross-modal understanding." },
          { title: "Audio Models", desc: "Whisper for speech recognition. AudioLM for generation. Real-time voice with OpenAI's API." },
          { title: "Video Understanding", desc: "Process video as sequence of frames. Gemini's 1M context enables hour-long videos. Emerging capability." }
        ]
      }
    ]
  }
];

export default function GenAINextGen() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XIII"
        title="Next-Generation Architectures"
        description="Explore cutting-edge AI architectures beyond Transformers including State Space Models, efficient attention mechanisms, model compression, and unified multimodal systems."
        gradientColors="from-rose-500 to-pink-500"
      >
        <Tabs defaultValue="comparisons" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid" data-testid="nextgen-tabs">
            <TabsTrigger value="comparisons" data-testid="tab-comparisons">Comparison Tables</TabsTrigger>
            <TabsTrigger value="chapters" data-testid="tab-chapters">Chapter Details</TabsTrigger>
          </TabsList>

          <TabsContent value="comparisons" className="space-y-6">
            <ComparisonTable
              title="Next-Gen AI Architectures"
              description="Compare architecture types beyond standard Transformers: State Space Models (SSM), linear RNNs, and hybrid approaches for better efficiency and longer contexts."
              columns={architectureColumns}
              data={architectureData}
              highlightColumn="architecture"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-transformer">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-400" />
                    Transformer (Baseline)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">O(n²) attention but highly optimized with Flash Attention, GQA. Still dominant for quality.</p>
                  <Badge className="bg-purple-500/20 text-purple-300">Best for: Quality-critical apps</Badge>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-mamba">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-400" />
                    Mamba / SSM
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">O(n) linear complexity. Handles 1M+ tokens. Mamba-2 competitive with Transformers.</p>
                  <Badge className="bg-green-500/20 text-green-300">Best for: Long context, efficiency</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-hybrid">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    Hybrid (Jamba)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">Combines Mamba layers with Transformer attention. Best of both worlds. Production-ready.</p>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Balanced performance</Badge>
                </CardContent>
              </Card>
            </div>

            <ComparisonTable
              title="Efficient Attention Techniques"
              description="Methods to reduce memory usage and speed up attention computation. These techniques enable longer contexts and faster inference."
              columns={attentionColumns}
              data={attentionData}
              highlightColumn="technique"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-attention-stack">
                <CardHeader>
                  <CardTitle className="text-lg">Production Attention Stack</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Modern LLMs combine multiple techniques for maximum efficiency:</p>
                  <div className="space-y-2">
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">Llama 3 / Qwen 3</p>
                      <p className="text-xs text-muted-foreground">Flash Attention 2 + GQA + RoPE = 10x efficiency vs vanilla attention</p>
                    </div>
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">Mistral / Mixtral</p>
                      <p className="text-xs text-muted-foreground">Flash Attention 2 + Sliding Window + GQA = Unlimited context with fixed memory</p>
                    </div>
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">Gemini 1.5</p>
                      <p className="text-xs text-muted-foreground">Ring Attention + Mixture of Experts = 1M+ context across distributed devices</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-attention-guide">
                <CardHeader>
                  <CardTitle className="text-lg">When to Use What</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="p-2 rounded-md bg-green-500/10 border border-green-500/20">
                      <p className="text-sm font-medium text-green-400">Flash Attention</p>
                      <p className="text-xs text-muted-foreground">Always use if GPU supports it. No downsides, only benefits.</p>
                    </div>
                    <div className="p-2 rounded-md bg-blue-500/10 border border-blue-500/20">
                      <p className="text-sm font-medium text-blue-400">GQA over MQA</p>
                      <p className="text-xs text-muted-foreground">Better quality/speed tradeoff than MQA. Use 8 KV heads for 70B models.</p>
                    </div>
                    <div className="p-2 rounded-md bg-purple-500/10 border border-purple-500/20">
                      <p className="text-sm font-medium text-purple-400">Sliding Window</p>
                      <p className="text-xs text-muted-foreground">For truly unlimited context. Window size 4K-8K typical.</p>
                    </div>
                    <div className="p-2 rounded-md bg-orange-500/10 border border-orange-500/20">
                      <p className="text-sm font-medium text-orange-400">RoPE for Position</p>
                      <p className="text-xs text-muted-foreground">Industry standard. Extend with NTK-aware scaling or YaRN.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="chapters" className="space-y-8">
          <Card className="border-rose-500/20 bg-rose-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-400" />
                Explore Next-Gen Architectures
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-29"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-rose-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-rose-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-rose-500/10">Chapter {chapter.num}</Badge>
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
                                  <ChevronRight className="w-4 h-4 text-rose-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-rose-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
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
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
