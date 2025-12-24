import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, CheckCircle2, ChevronRight } from "lucide-react";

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
        <div className="space-y-8">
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
        </div>
      </ContentPage>
    </PageLayout>
  );
}
