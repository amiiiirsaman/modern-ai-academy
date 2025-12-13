import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, CheckCircle2 } from "lucide-react";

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
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-rose-500/20 bg-rose-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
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
                                <CheckCircle2 className="w-4 h-4 text-rose-400 mt-1 shrink-0" />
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
