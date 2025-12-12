import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Zap, AlertTriangle, Image, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 18,
    title: "Mixture of Experts (MoE)",
    icon: Zap,
    topics: [
      {
        name: "MoE Architecture",
        items: [
          { title: "Expert Networks", desc: "Multiple specialized sub-networks (experts) within the model. Each expert is a feed-forward network. Different experts handle different types of inputs." },
          { title: "Router/Gating Network", desc: "Learns to route each token to the most relevant experts. Typically selects top-k experts (k=1 or 2). Softmax over expert scores." },
          { title: "Sparse Activation", desc: "Only k experts active per token, not all. 10x more parameters with similar inference cost. Efficient scaling strategy." },
          { title: "Example: Mixtral 8x7B", desc: "8 experts of 7B each, uses 2 per token. Total 47B parameters, 13B active. Matches or beats Llama 2 70B at lower cost." },
          { title: "GPT-4 Speculation", desc: "Rumored to use 8 experts of ~220B each. Would explain massive capability jump from GPT-3.5." }
        ]
      },
      {
        name: "Benefits and Trade-offs",
        items: [
          { title: "Capacity Without Cost", desc: "More parameters = more knowledge storage. But sparse activation keeps compute manageable. Best of both worlds." },
          { title: "Specialization", desc: "Different experts can specialize in different domains: code, math, language, reasoning. Emergent specialization during training." },
          { title: "Memory Requirements", desc: "All experts must be in memory even if only few are active. 8x7B MoE needs memory for 47B params, not 13B." },
          { title: "Load Balancing", desc: "Training challenge: prevent experts from becoming unused. Auxiliary loss encourages balanced expert utilization." },
          { title: "Routing Overhead", desc: "Router computation adds latency. Marginal for large models but noticeable for small MoE variants." }
        ]
      },
      {
        name: "Training MoE Models",
        items: [
          { title: "Expert Initialization", desc: "Start from pre-trained dense model, split into experts. Or train from scratch with balanced initialization." },
          { title: "Load Balancing Loss", desc: "Additional training objective to ensure all experts are used. Prevents mode collapse to few experts." },
          { title: "Router Temperature", desc: "Control sharpness of expert selection. Lower temp = more specialized routing. Higher temp = more expert diversity." },
          { title: "Scaling Laws for MoE", desc: "MoE models scale differently than dense. Trade-off between expert count, size, and tokens per expert." }
        ]
      }
    ]
  },
  {
    num: 19,
    title: "Hallucination Detection and Mitigation",
    icon: AlertTriangle,
    topics: [
      {
        name: "Understanding Hallucinations",
        items: [
          { title: "Definition", desc: "Generating plausible-sounding but factually incorrect or unsupported information. The model 'makes things up' confidently." },
          { title: "Types", desc: "Factual errors (wrong dates, names), logical inconsistencies, fabricated citations, invented statistics." },
          { title: "Why It Happens", desc: "Models learn patterns, not facts. They generate likely-seeming text even without knowledge. Confident tone doesn't indicate accuracy." },
          { title: "Frequency", desc: "Varies by task and model. GPT-4 hallucinates less than GPT-3.5. RAG reduces hallucination 40-60% on factual queries." }
        ]
      },
      {
        name: "Detection Methods",
        items: [
          { title: "Self-Consistency", desc: "Generate multiple responses, check agreement. Inconsistent answers suggest hallucination. Majority vote for final answer." },
          { title: "Retrieval Verification", desc: "Cross-reference claims against trusted knowledge base. Flag statements not supported by sources." },
          { title: "Uncertainty Quantification", desc: "Analyze token-level probabilities. Low confidence may indicate uncertainty (but not always reliable)." },
          { title: "Entailment Checking", desc: "Use NLI model to verify if claims are entailed by source documents. Flag contradictions and unsupported claims." },
          { title: "LLM Fact-Checking", desc: "Use capable LLM to verify claims. Ask it to check each statement and cite sources. Meta-verification." }
        ]
      },
      {
        name: "Mitigation Strategies",
        items: [
          { title: "RAG Grounding", desc: "Ground responses in retrieved documents. Model can only use information from provided context. Most effective mitigation." },
          { title: "Chain-of-Verification", desc: "After generating, ask model to verify each claim. Then revise based on verification. Self-correction loop." },
          { title: "Constrained Decoding", desc: "Limit outputs to verified facts or structured schemas. Reduce creative latitude where accuracy matters." },
          { title: "Confidence Calibration", desc: "Train model to express uncertainty. 'I'm not sure, but...' is better than confident wrong answers." },
          { title: "Human-in-the-Loop", desc: "Flag uncertain responses for human review. Critical for high-stakes applications. Accept lower automation for higher accuracy." }
        ]
      },
      {
        name: "Production Best Practices",
        items: [
          { title: "Set Expectations", desc: "Don't claim AI is always accurate. Educate users about limitations. Provide verification tools." },
          { title: "Citation Requirements", desc: "Require AI to cite sources. Users can verify. Encourages grounded responses." },
          { title: "Domain Restriction", desc: "Limit AI to specific domains where you have verified knowledge. Out-of-scope queries get human handling." },
          { title: "Continuous Monitoring", desc: "Log and review AI outputs. Identify hallucination patterns. Improve prompts and guardrails." }
        ]
      }
    ]
  },
  {
    num: 20,
    title: "Diffusion Models for Image Generation",
    icon: Image,
    topics: [
      {
        name: "Diffusion Fundamentals",
        items: [
          { title: "Forward Process", desc: "Gradually add Gaussian noise to image over many steps until it becomes pure noise. Learn this noise schedule." },
          { title: "Reverse Process", desc: "Train neural network to reverse the noising: predict the noise added at each step. Iteratively denoise to generate images." },
          { title: "Why It Works", desc: "Easier to learn small denoising steps than generate images directly. Each step is a simpler prediction task." },
          { title: "Advantages", desc: "High quality output, stable training (vs. GANs), controllable generation, diverse outputs." }
        ]
      },
      {
        name: "Key Models",
        items: [
          { title: "DALL-E 3", desc: "OpenAI's latest. Exceptional prompt following. Integrated with ChatGPT. Strong at text in images." },
          { title: "Midjourney V6", desc: "Artistic quality leader. Discord-based interface. Strong aesthetics, creative styles." },
          { title: "Stable Diffusion 3", desc: "Open source leader. Can self-host. Active community with custom models (LoRAs)." },
          { title: "Imagen", desc: "Google's text-to-image. Strong photorealism. Available via Vertex AI." },
          { title: "Flux", desc: "Emerging open model with excellent quality. Growing community adoption." }
        ]
      },
      {
        name: "Guidance and Control",
        items: [
          { title: "Text Conditioning", desc: "CLIP or T5 text encoders convert prompts to embeddings. Model conditioned on text embeddings during denoising." },
          { title: "Classifier-Free Guidance", desc: "Amplify the influence of text conditioning. Higher guidance = stricter prompt following but less diversity." },
          { title: "ControlNet", desc: "Add control signals: pose, depth, edges, segmentation. Generate images matching specific structures." },
          { title: "Inpainting", desc: "Modify specific regions while keeping rest intact. Mask-based editing. Great for iterative refinement." },
          { title: "Image-to-Image", desc: "Start from existing image, add noise, denoise with new prompt. Style transfer and variations." }
        ]
      },
      {
        name: "Practical Considerations",
        items: [
          { title: "Prompt Engineering", desc: "Detailed prompts yield better results. Include style, lighting, composition. Learn what models respond to." },
          { title: "Negative Prompts", desc: "Specify what to avoid: 'blurry, low quality, watermark'. Improves output quality." },
          { title: "Resolution and Aspect Ratio", desc: "Models trained at specific resolutions. Upscalers for higher resolution. Match aspect ratio to output use." },
          { title: "Compute Requirements", desc: "Inference takes 10-30 seconds per image on consumer GPU. Cloud APIs remove infrastructure burden." }
        ]
      }
    ]
  }
];

export default function GenAIAdvanced() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VIII"
        title="Advanced GenAI Topics"
        description="Explore cutting-edge topics including Mixture of Experts architecture, hallucination detection and mitigation, and diffusion models for image generation."
        gradientColors="from-amber-500 to-orange-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-amber-500/20 bg-amber-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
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
                                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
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
