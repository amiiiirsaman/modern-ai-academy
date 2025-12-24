import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Zap, AlertTriangle, Image, CheckCircle2, Lightbulb, TrendingUp, ChevronRight, Sparkles } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "MoE Efficiency", desc: "Mixtral 8x7B uses 2 experts per token - 47B params but only 13B active", color: "text-amber-400" },
  { icon: TrendingUp, title: "Hallucination Fix", desc: "RAG grounding reduces hallucinations by 40-60% on factual queries", color: "text-orange-400" },
  { icon: AlertTriangle, title: "Memory Trade-off", desc: "MoE models need memory for ALL params even if only few are active", color: "text-red-400" },
  { icon: Zap, title: "Image Quality", desc: "Higher classifier-free guidance = stricter prompt following but less diversity", color: "text-yellow-400" },
];

const moeComparison = [
  { model: "GPT-5 (rumored)", experts: "MoE architecture", activeExperts: "2-4", totalParams: "~1T+", activeParams: "~200B", performance: "SOTA on all benchmarks" },
  { model: "DeepSeek-V3", experts: "256 experts", activeExperts: "8", totalParams: "671B", activeParams: "37B", performance: "Best open-source, rivals GPT-4o" },
  { model: "DeepSeek-R1", experts: "MoE-based", activeExperts: "Variable", totalParams: "671B", activeParams: "37B", performance: "Rivals o1 at 95%+ less cost" },
  { model: "Mixtral 8x22B", experts: "8 x 22B", activeExperts: "2", totalParams: "176B", activeParams: "44B", performance: "Strong open-source leader" },
  { model: "Mixtral 8x7B", experts: "8 x 7B", activeExperts: "2", totalParams: "47B", activeParams: "13B", performance: "Efficient, matches Llama 70B" },
];

const imageModels = [
  { model: "DALL-E 3", provider: "OpenAI", strength: "Prompt following, text", access: "API/ChatGPT", openSource: "No" },
  { model: "Midjourney V6", provider: "Midjourney", strength: "Artistic quality", access: "Discord", openSource: "No" },
  { model: "Stable Diffusion 3", provider: "Stability AI", strength: "Customizable, LoRAs", access: "Self-host/API", openSource: "Yes" },
  { model: "Imagen", provider: "Google", strength: "Photorealism", access: "Vertex AI", openSource: "No" },
  { model: "Flux", provider: "Black Forest", strength: "Quality + speed", access: "Self-host", openSource: "Yes" },
];

const hallucinationMethods = [
  { method: "Token Uncertainty", approach: "Analyze token probabilities", detection: "Low confidence = uncertain", effectiveness: "Moderate" },
  { method: "Self-Consistency", approach: "Generate 3-5 responses", detection: "Disagreement flags errors", effectiveness: "High" },
  { method: "Retrieval Verification", approach: "Cross-reference sources", detection: "Flag unsupported claims", effectiveness: "High" },
  { method: "RAG Grounding", approach: "Ground in documents", detection: "Limit to context", effectiveness: "Very High" },
  { method: "Chain-of-Verification", approach: "Ask model to verify claims", detection: "Self-correction loop", effectiveness: "High" },
  { method: "Span-Level Verification", approach: "Verify each claim separately", detection: "Granular fact-checking", effectiveness: "Very High" },
];

const moeUseCases = [
  { domain: "NLP/LLMs", useCase: "Multilingual, coding, conversation specialists", whenToUse: "Diverse task requirements", models: "DeepSeek-V3, Mixtral" },
  { domain: "Recommendations", useCase: "Engagement vs satisfaction optimization", whenToUse: "Multi-objective optimization", models: "YouTube MMoE" },
  { domain: "Vision", useCase: "Medical imaging, autonomous driving", whenToUse: "Domain-specific experts needed", models: "Custom MoE" },
  { domain: "Scientific", useCase: "Chemistry, physics, reasoning tasks", whenToUse: "Expert knowledge requirements", models: "DeepSeek-R1" },
];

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
          { title: "Types", desc: "Factual errors (wrong dates, names), logical inconsistencies, fabricated citations, invented statistics, entity confusion." },
          { title: "Why It Happens", desc: "Models learn patterns, not facts. They generate likely-seeming text even without knowledge. Confident tone doesn't indicate accuracy." },
          { title: "2025 Research", desc: "Simple prompting techniques reduce hallucinations by 50%+ on factual queries. Hybrid approaches (prompting + RAG + training) most effective. GPT-5 and Claude Opus 4.5 show significant improvements." },
          { title: "Frequency by Model", desc: "Claude Opus 4.5: ~5% on grounded tasks. GPT-5: ~8%. Open models: 15-25%. RAG grounding reduces all models by 40-60%." }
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-amber-500/20 bg-amber-500/5" data-testid={`tip-card-${idx}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-row items-start gap-3">
                      <Icon className={`w-5 h-5 ${tip.color} mt-0.5 shrink-0`} />
                      <div>
                        <p className="font-medium text-foreground text-sm">{tip.title}</p>
                        <p className="text-muted-foreground text-xs mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-moe">
            <CardHeader>
              <CardTitle className="text-lg">Mixture of Experts Model Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Experts</TableHead>
                    <TableHead>Active/Token</TableHead>
                    <TableHead>Total Params</TableHead>
                    <TableHead>Active Params</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {moeComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-moe-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.experts}</TableCell>
                      <TableCell>{row.activeExperts}</TableCell>
                      <TableCell>{row.totalParams}</TableCell>
                      <TableCell>{row.activeParams}</TableCell>
                      <TableCell className="text-muted-foreground">{row.performance}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-moe-use-cases">
            <CardHeader>
              <CardTitle className="text-lg">MoE Practical Use Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Domain</TableHead>
                    <TableHead>Use Case</TableHead>
                    <TableHead>When to Use</TableHead>
                    <TableHead>Example Models</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {moeUseCases.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-moe-use-case-${idx}`}>
                      <TableCell className="font-medium">{row.domain}</TableCell>
                      <TableCell>{row.useCase}</TableCell>
                      <TableCell>{row.whenToUse}</TableCell>
                      <TableCell className="text-muted-foreground">{row.models}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 p-3 rounded-lg bg-background/50 text-sm">
                <p className="font-medium text-foreground mb-2">When to Use MoE:</p>
                <ul className="text-muted-foreground space-y-1">
                  <li>100B+ parameters with diverse task requirements</li>
                  <li>Cost-sensitive deployments (fewer active params = lower cost)</li>
                  <li>Multi-domain applications needing specialist experts</li>
                </ul>
                <p className="font-medium text-foreground mt-3 mb-2">When NOT to Use MoE:</p>
                <ul className="text-muted-foreground space-y-1">
                  <li>Memory-constrained environments (all experts must fit in memory)</li>
                  <li>Ultra-low latency requirements (router adds overhead)</li>
                  <li>Single-domain tasks (dense models more efficient)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-hallucination">
            <CardHeader>
              <CardTitle className="text-lg">Hallucination Detection Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Approach</TableHead>
                    <TableHead>Detection</TableHead>
                    <TableHead>Effectiveness</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hallucinationMethods.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-hallucination-${idx}`}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell>{row.approach}</TableCell>
                      <TableCell>{row.detection}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.effectiveness}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-image-models">
            <CardHeader>
              <CardTitle className="text-lg">Image Generation Models</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Strength</TableHead>
                    <TableHead>Access</TableHead>
                    <TableHead>Open Source</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {imageModels.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-image-model-${idx}`}>
                      <TableCell className="font-medium">{row.model}</TableCell>
                      <TableCell>{row.provider}</TableCell>
                      <TableCell>{row.strength}</TableCell>
                      <TableCell>{row.access}</TableCell>
                      <TableCell>
                        <Badge variant={row.openSource === "Yes" ? "default" : "outline"} className="text-xs">
                          {row.openSource}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                Explore Advanced Topics
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-18"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-amber-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-amber-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-amber-500/10">Chapter {chapter.num}</Badge>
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
                                  <ChevronRight className="w-4 h-4 text-amber-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-amber-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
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
