import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import { Sparkles, CheckCircle2, ChevronRight, Zap, Brain } from "lucide-react";

/** 2026 architecture shifts, from docs/investigations/industry-update-2026-12.md section 2. */
const shifts2026 = [
  { title: "Reasoning is a dial", desc: "Thinking is built into every flagship and steered by an effort setting. Test-time compute is now a cost lever: higher effort costs more tokens and time per task." },
  { title: "Trillion-scale sparse MoE", desc: "Open-weight leaders are MoE models of about 0.8T to 2.8T total parameters with about 40B to 105B active (Kimi K3.1 Pro, DeepSeek V4-Pro, Mistral Large 4, Amazon Ergo, Muse Spark Open)." },
  { title: "1M context; 64K to 128K output", desc: "1M context is table stakes at Anthropic, OpenAI and Google flagships; max output is 128K on Claude and GPT-6.x and 64K on Gemini 4. Long context did not replace retrieval in enterprises." },
  { title: "Serving got cheaper", desc: "Price for a fixed capability level fell about 13x per year since 2023 (Epoch AI), and the rate is slowing. Speculative decoding, KV-cache compression and sparse MoE are the main engineering reasons." },
  { title: "Real-time speech-to-speech", desc: "GPT-Realtime-2.1, Gemini 4 Live, grok-voice-3.0, MAI Realtime 1 and Nova 2 Sonic listen and speak directly, without separate STT and TTS steps." },
  { title: "World models", desc: "Google's Genie 4 generates interactive environments. Research and simulation interest today, not a payer use case." },
];

// Next-Gen Architecture Comparison Data. Model names verified on model cards or papers unless marked "to confirm".
const architectureData = [
  { architecture: "Transformer", type: "Attention", complexity: "O(n²)", contextLength: "Up to 1M+", maturity: "Production", examples: "Most frontier LLMs (Claude, GPT, Gemini)" },
  { architecture: "Hybrid Mamba-Transformer", type: "Hybrid SSM", complexity: "Mostly O(n)", contextLength: "Long", maturity: "Production", examples: "NVIDIA Nemotron-H; IBM Granite 4.0 hybrid models" },
  // stale-ok: Qwen3-Next is named as an architecture reference, not as a current model recommendation.
  { architecture: "Linear-attention hybrid", type: "Hybrid linear attention", complexity: "Mostly O(n)", contextLength: "Long", maturity: "Production", examples: "Qwen3-Next (Gated DeltaNet plus attention); Qwen4 hybrid layers (to confirm)" },
  { architecture: "Latent and sparse attention", type: "Attention variant", complexity: "Below O(n²) in practice", contextLength: "1M", maturity: "Production", examples: "DeepSeek Multi-head Latent Attention (compressed KV cache) and DeepSeek Sparse Attention" },
  { architecture: "Mamba (pure SSM)", type: "SSM", complexity: "O(n)", contextLength: "Long", maturity: "Research and niche", examples: "Mamba-2" },
  { architecture: "RWKV", type: "Linear RNN", complexity: "O(n)", contextLength: "Long", maturity: "Research and niche", examples: "RWKV open models" },
  { architecture: "Hyena, RetNet, xLSTM", type: "Long conv / retention / LSTM", complexity: "O(n) to O(n log n)", contextLength: "Varies", maturity: "Research", examples: "Research papers; limited production use" },
];

const architectureColumns = [
  { key: "architecture", label: "Architecture", sortable: true },
  { key: "type", label: "Type", type: "badge" as const },
  { key: "complexity", label: "Complexity" },
  { key: "contextLength", label: "Context" },
  { key: "maturity", label: "Maturity", type: "badge" as const },
  { key: "examples", label: "Examples" },
];

// Efficient Attention Techniques Comparison Data
const attentionData = [
  { technique: "Standard Attention", complexity: "O(n²)", memoryUsage: "High", benefit: "Baseline", kvCache: "Full", contextLimit: "Limited", usedBy: "Original Transformer" },
  { technique: "FlashAttention (v1 to v3)", complexity: "O(n²)", memoryUsage: "Low", benefit: "IO-aware kernel; same math, less memory traffic", kvCache: "Full", contextLimit: "Extended", usedBy: "Most modern open and closed LLMs" },
  { technique: "Multi-Query Attention (MQA)", complexity: "O(n²)", memoryUsage: "Low", benefit: "One shared KV head", kvCache: "Minimal (1 KV)", contextLimit: "Extended", usedBy: "Some smaller and older models" },
  { technique: "Grouped-Query Attention (GQA)", complexity: "O(n²)", memoryUsage: "Medium", benefit: "Groups of query heads share KV", kvCache: "Reduced (g groups)", contextLimit: "Extended", usedBy: "Widely used in open-weight models" },
  { technique: "Multi-head Latent Attention (MLA)", complexity: "O(n²)", memoryUsage: "Low", benefit: "KV cache compressed into a latent vector", kvCache: "Compressed", contextLimit: "1M", usedBy: "DeepSeek models" },
  { technique: "Sliding Window Attention", complexity: "O(n × w)", memoryUsage: "Low", benefit: "Fixed memory per layer", kvCache: "Window only", contextLimit: "Bounded window", usedBy: "Mixed with full-attention layers in hybrids" },
  { technique: "Ring Attention", complexity: "O(n²/devices)", memoryUsage: "Distributed", benefit: "Splits long sequences across devices", kvCache: "Distributed", contextLimit: "1M+", usedBy: "Long-context research systems" },
  { technique: "RoPE (Rotary Position)", complexity: "O(n)", memoryUsage: "Minimal", benefit: "Position encoding that extends", kvCache: "N/A", contextLimit: "Extendable", usedBy: "Most open-weight models" },
];

const attentionColumns = [
  { key: "technique", label: "Technique", sortable: true },
  { key: "complexity", label: "Complexity" },
  { key: "memoryUsage", label: "Memory", type: "badge" as const },
  { key: "benefit", label: "What it changes" },
  { key: "kvCache", label: "KV Cache" },
  { key: "contextLimit", label: "Context", type: "badge" as const },
  { key: "usedBy", label: "Used By" },
];

/** Rewritten in the December 2026 refresh. */
const UPDATED_TOPICS = new Set(["Beyond Transformers", "Efficient Attention", "Model Compression", "Multimodal Architectures"]);

const chapters = [
  {
    num: 29,
    title: "NextGen Architectures",
    icon: Sparkles,
    topics: [
      {
        name: "Beyond Transformers",
        items: [
          { title: "Limitations of Transformers", desc: "Attention cost grows with the square of sequence length, and the KV cache grows with every token. Long contexts are expensive to serve." },
          { title: "State Space Models (SSM)", desc: "Linear-time sequence processing with a fixed-size state. Mamba and Mamba-2 are the reference designs." },
          { title: "Hybrids Won", desc: "Production designs mix a few full-attention layers with many SSM or linear-attention layers: NVIDIA Nemotron-H and IBM Granite 4.0 (Mamba-Transformer), Qwen3-Next (linear-attention hybrid; superseded as a model, still the reference design). Pure SSMs remain niche." },
          { title: "Attention Variants", desc: "DeepSeek's Multi-head Latent Attention compresses the KV cache; DeepSeek Sparse Attention attends to a selected subset of tokens. Both cut long-context serving cost." },
          { title: "Speculative Decoding", desc: "A small draft model proposes tokens and the large model verifies them in one pass, so output is unchanged and latency drops. Standard in production serving." },
          { title: "Other Research Lines", desc: "RWKV, Hyena, RetNet, xLSTM and liquid networks: useful to recognize, rarely a buying factor." }
        ]
      },
      {
        name: "Efficient Attention",
        items: [
          { title: "FlashAttention", desc: "IO-aware attention kernel: the same result with far less memory traffic. Enables longer contexts on the same hardware." },
          { title: "Multi-Query Attention (MQA)", desc: "Share key/value heads across query heads. Reduces KV cache size. Faster inference with minimal quality loss." },
          { title: "Grouped-Query Attention (GQA)", desc: "Middle ground between MHA and MQA: groups of query heads share K/V. Widely used in open-weight models." },
          { title: "Sliding Window Attention", desc: "Each layer attends only to a recent window: fixed memory per layer, but information beyond the window decays. Usually mixed with full-attention layers." }
        ]
      },
      {
        name: "Model Compression",
        items: [
          { title: "Distillation", desc: "Train a smaller student model on a larger teacher's outputs for a narrow task. Offered as a managed feature (Bedrock model distillation; Amazon Nova Forge for custom models). Measure the student on your golden set; capability retention varies by task." },
          { title: "Pruning", desc: "Remove weights or whole structures (layers, heads, experts). Gains depend on the model and task; validate quality after pruning." },
          { title: "Quantization", desc: "Lower numerical precision (FP16, FP8, INT8, INT4) to cut memory and cost. Lets mid-size open models run on a single GPU. Re-run the evaluation after quantizing." },
          { title: "Small Models", desc: "Gemma 4 E2B and E4B run in about 5 GB of RAM at 4-bit; the small API tier is $0.10 / $0.50 per million tokens (Haiku 5.5, GPT-6 Luna)." }
        ]
      },
      {
        name: "Multimodal Architectures",
        items: [
          { title: "Vision Transformers (ViT)", desc: "Apply Transformer to image patches. Foundation for image understanding in multimodal LLMs." },
          { title: "Unified Multimodal Models", desc: "Single model for text, image, audio, video. Gemini 4 takes all four as input. Native cross-modal understanding." },
          { title: "Speech Models", desc: "Real-time speech-to-speech models (GPT-Realtime-2.1, Gemini 4 Live, Nova 2 Sonic) replace STT plus TTS pipelines where latency matters." },
          { title: "Video Understanding", desc: "Video processed as frame sequences inside a long context window (Gemini 4: 1M tokens)." }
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
        description="The 2026 architecture shifts and what they mean for cost and latency, hybrid and linear-attention models, efficient attention, compression and multimodal design. As of December 2026."
        gradientColors="from-rose-500 to-pink-500"
      >
        <Tabs defaultValue="comparisons" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid" data-testid="nextgen-tabs">
            <TabsTrigger value="comparisons" data-testid="tab-comparisons">Comparison Tables</TabsTrigger>
            <TabsTrigger value="chapters" data-testid="tab-chapters">Chapter Details</TabsTrigger>
          </TabsList>

          <TabsContent value="comparisons" className="space-y-6">
            <Card className="border-rose-500/30 bg-rose-500/5" data-testid="card-2026-shifts">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">2026 Architecture Shifts and What They Mean for Cost and Latency <NewBadge /></CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {shifts2026.map((x) => (
                  <div key={x.title} className="p-3 rounded-md border border-border/40 bg-background/50">
                    <p className="text-sm font-medium text-foreground">{x.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{x.desc}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-sky-500/30 bg-sky-500/5" data-testid="card-payer-architecture">
              <CardHeader>
                <CardTitle className="text-lg flex flex-wrap items-center gap-2">Why Architecture Matters to a Payer Buyer <NewBadge /></CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><span className="text-foreground font-medium">Cost per claim:</span> MoE models price on active parameters and long-context pricing drives cost per claim or per prior-auth packet processed. Model the tokens per case, not the list price alone.</li>
                  <li><span className="text-foreground font-medium">Self-hosting:</span> size GPUs by total parameters, because every expert must be in memory. A trillion-scale open-weight model needs multi-GPU nodes.</li>
                  <li><span className="text-foreground font-medium">Long member histories:</span> hybrid and linear-attention models make very long inputs cheaper to serve, which matters for multi-year claims and clinical histories.</li>
                  <li><span className="text-foreground font-medium">Most decisions sit at the API tier:</span> you pick a model, effort level and context strategy, not an architecture. Let the golden set decide.</li>
                </ul>
              </CardContent>
            </Card>

            <ComparisonTable
              title={<>Next-Gen AI Architectures <NewBadge kind="updated" /></>}
              description="Architecture families in production and research as of December 2026. Hybrids now ship in production models; pure alternatives remain mostly research."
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
                  <p className="text-xs text-muted-foreground mb-2">O(n²) attention, highly optimized with FlashAttention, GQA or MLA. Still dominant at the frontier.</p>
                  <Badge className="bg-purple-500/20 text-purple-300">Best for: Quality-critical apps</Badge>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-mamba">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-400" />
                    Mamba / SSM
                    <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">O(n) with a fixed-size state. Pure SSMs trail Transformers on recall-heavy tasks, which is why production designs use hybrids.</p>
                  <Badge className="bg-green-500/20 text-green-300">Best for: Long context, efficiency</Badge>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-hybrid">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    Hybrid Models
                    <NewBadge kind="updated" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">A few attention layers plus many SSM or linear-attention layers: NVIDIA Nemotron-H, IBM Granite 4.0, Qwen3-Next (superseded model, reference design). In production.</p>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Balanced performance</Badge>
                </CardContent>
              </Card>
            </div>

            <ComparisonTable
              title={<>Efficient Attention Techniques <NewBadge kind="updated" /></>}
              description="Methods to reduce memory usage and speed up attention computation. These techniques enable longer contexts and faster inference."
              columns={attentionColumns}
              data={attentionData}
              highlightColumn="technique"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-cyan-500/20 bg-cyan-500/5" data-testid="card-attention-stack">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">Production Attention Stack <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Current open-weight models combine several techniques:</p>
                  <div className="space-y-2">
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">Typical dense or MoE open model</p>
                      <p className="text-xs text-muted-foreground">FlashAttention kernels + GQA + RoPE with context extension</p>
                    </div>
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">DeepSeek family</p>
                      <p className="text-xs text-muted-foreground">Multi-head Latent Attention + sparse attention + MoE, for 1M context at lower serving cost</p>
                    </div>
                    <div className="p-2 rounded-md bg-background/50 border border-border/50">
                      <p className="text-sm font-medium">Hybrid models</p>
                      <p className="text-xs text-muted-foreground">Mostly SSM or linear-attention layers plus a few full-attention layers, so memory grows slowly with length</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-attention-guide">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">When to Use What <NewBadge kind="updated" /></CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="p-2 rounded-md bg-green-500/10 border border-green-500/20">
                      <p className="text-sm font-medium text-green-400">FlashAttention</p>
                      <p className="text-xs text-muted-foreground">Default in modern serving stacks when the GPU supports it.</p>
                    </div>
                    <div className="p-2 rounded-md bg-blue-500/10 border border-blue-500/20">
                      <p className="text-sm font-medium text-blue-400">GQA over MQA</p>
                      <p className="text-xs text-muted-foreground">Better quality and speed trade-off than MQA; MLA compresses further.</p>
                    </div>
                    <div className="p-2 rounded-md bg-purple-500/10 border border-purple-500/20">
                      <p className="text-sm font-medium text-purple-400">Sliding Window</p>
                      <p className="text-xs text-muted-foreground">Fixed memory per layer; information beyond the window decays, so pair it with full-attention layers.</p>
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
                                  {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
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
