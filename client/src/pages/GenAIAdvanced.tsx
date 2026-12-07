import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Zap, AlertTriangle, Image, CheckCircle2, Lightbulb, TrendingUp, ChevronRight, Sparkles, ShieldCheck } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "MoE Is the Open-Weight Norm", desc: "Amazon Ergo (on Bedrock since 2026-12-01) is reported at about 1.1T total parameters with about 55B active per token", color: "text-amber-400" },
  { icon: TrendingUp, title: "Hallucination Control", desc: "Ground answers in retrieved sources, require citations, and measure the rate on your own golden set; published reduction figures are task-specific", color: "text-orange-400" },
  { icon: AlertTriangle, title: "Memory Trade-off", desc: "MoE models need memory for ALL params even if only few are active", color: "text-red-400" },
  { icon: Zap, title: "Constrain the Output", desc: "Structured outputs can restrict codes to valid code sets, which removes a whole class of invented values", color: "text-yellow-400" },
];

const moeComparison = [
  { model: "Amazon Ergo (Ergo-1.0)", experts: "MoE", activeExperts: "Not disclosed", totalParams: "about 1.1T (reported)", activeParams: "about 55B (reported)", performance: "Open weights; on Bedrock at $1 / $3 per M tokens; parameter counts from secondary sources, not yet confirmed by AWS" },
  { model: "Kimi K3.1 Pro (Moonshot)", experts: "MoE", activeExperts: "Not disclosed", totalParams: "2.8T", activeParams: "104B", performance: "Top open-weights model on AA Intelligence Index v5" },
  { model: "DeepSeek V4-Pro", experts: "MoE", activeExperts: "Not disclosed", totalParams: "1.6T", activeParams: "49B", performance: "Open weights (MIT), 1M context" },
  { model: "Mistral Large 4", experts: "MoE", activeExperts: "Not disclosed", totalParams: "about 1.05T", activeParams: "about 52B", performance: "Open weights (Oct 2026), multimodal" },
  { model: "Muse Spark Open (Meta)", experts: "MoE", activeExperts: "Not disclosed", totalParams: "816B", activeParams: "42B", performance: "Open weights, 1M context, multimodal" },
  { model: "Mixtral 8x7B (historical)", experts: "8 x 7B", activeExperts: "2", totalParams: "47B", activeParams: "13B", performance: "2023 reference that made top-2 routing familiar; Legacy on Bedrock, EOL 2027-03-30" },
];

const imageModels = [
  { model: "GPT-Image-2.6", provider: "OpenAI", strength: "OpenAI's current image model", access: "OpenAI API", openSource: "No" },
  { model: "Nano Banana 2.1", provider: "Google", strength: "Google's current image model", access: "Gemini API, Gemini Enterprise Agent Platform", openSource: "No" },
  { model: "Gemini Omni Flash", provider: "Google", strength: "Video generation and editing, clips up to 15 seconds", access: "Gemini API", openSource: "No" },
  { model: "MAI Image 2.7", provider: "Microsoft", strength: "Announced at Ignite, November 2026", access: "Microsoft (availability to confirm)", openSource: "No" },
  { model: "Sora (retired)", provider: "OpenAI", strength: "Shut down: app 2026-04-26, API 2026-09-24, no OpenAI replacement", access: "None", openSource: "No" },
];

const hallucinationMethods = [
  { method: "Retrieval Verification", approach: "Cross-reference each claim with the retrieved sources", detection: "Flags unsupported claims", effectiveness: "Default for grounded Q&A" },
  { method: "Span-Level Citation Check", approach: "Require a citation per claim and verify it", detection: "Claim cites the wrong clause or none", effectiveness: "Policy and claims answers" },
  { method: "Schema and Code-Set Validation", approach: "Structured outputs plus a lookup against valid codes", detection: "Invented or invalid codes", effectiveness: "Coding and extraction" },
  { method: "Self-Consistency", approach: "Generate several answers and compare", detection: "Disagreement flags risk", effectiveness: "Costly; use for high-stakes items" },
  { method: "Chain-of-Verification", approach: "Ask the model to check its own claims", detection: "Self-correction loop", effectiveness: "Helpful, not sufficient alone" },
  { method: "Token Uncertainty", approach: "Analyze token probabilities where exposed", detection: "Low confidence signals uncertainty", effectiveness: "Weak signal; many APIs do not expose it" },
];

const moeUseCases = [
  { domain: "NLP/LLMs", useCase: "Coding, agents, multilingual work", whenToUse: "General-purpose open-weight model at lower serving cost", models: "Amazon Ergo, DeepSeek V4-Pro" },
  { domain: "Recommendations", useCase: "Engagement vs satisfaction optimization", whenToUse: "Multi-objective optimization", models: "Multi-gate MoE (MMoE) designs" },
  { domain: "Vision", useCase: "Medical imaging, autonomous driving", whenToUse: "Domain-specific experts needed", models: "Custom MoE" },
  { domain: "Scientific", useCase: "Chemistry, physics, reasoning tasks", whenToUse: "Expert knowledge requirements", models: "DeepSeek V4-Pro, Kimi K3.1 Pro" },
];

/** Topics rewritten in the December 2026 refresh. */
const UPDATED_TOPICS = new Set(["MoE Architecture", "Benefits and Trade-offs", "Understanding Hallucinations", "Mitigation Strategies", "Current Models"]);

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
          { title: "Router/Gating Network", desc: "Learns to route each token to the most relevant experts, usually a small top-k set. Softmax over expert scores." },
          { title: "Sparse Activation", desc: "Only a few experts run per token, so total parameters can be many times the active parameters at similar compute per token." },
          { title: "Example: Amazon Ergo", desc: "Amazon's first open-weight model (2026-12-01): reported at about 1.1T total and about 55B active parameters (secondary sources; AWS has not published the counts). Served on Bedrock on Trainium3 and downloadable for self-hosting." },
          { title: "Why It Matters to a Buyer", desc: "API price tracks active parameters, so MoE models are cheap per token. Self-hosting cost tracks total parameters, because every expert must sit in GPU memory." }
        ]
      },
      {
        name: "Benefits and Trade-offs",
        items: [
          { title: "Capacity at Lower Compute", desc: "More parameters store more knowledge, while sparse activation keeps compute per token near that of a much smaller dense model." },
          { title: "Specialization", desc: "Experts tend to specialize during training (code, math, languages), though the split is learned, not designed." },
          { title: "Memory Requirements", desc: "All experts must be in memory even if only a few are active. A model of about 1T total parameters needs multi-GPU nodes even when about 50B are active." },
          { title: "Load Balancing", desc: "Training challenge: prevent experts from going unused. An auxiliary loss encourages balanced use." },
          { title: "Routing Overhead", desc: "Router compute is small next to memory bandwidth, which is what limits serving speed. The practical latency cost of MoE is moving expert weights, not routing." }
        ]
      },
      {
        name: "Training MoE Models",
        items: [
          { title: "Expert Initialization", desc: "Start from a pre-trained dense model and split it into experts, or train from scratch with balanced initialization." },
          { title: "Load Balancing Loss", desc: "Additional training objective to ensure all experts are used. Prevents collapse onto a few experts." },
          { title: "Router Temperature", desc: "Controls the sharpness of expert selection. Lower temperature gives more specialized routing." },
          { title: "Scaling Laws for MoE", desc: "MoE models scale differently than dense models: trade-offs between expert count, expert size and tokens per expert." }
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
          { title: "Types", desc: "Factual errors (wrong dates, names), logical inconsistencies, fabricated citations, invented statistics, invented codes, entity confusion." },
          { title: "Why It Happens", desc: "Models learn patterns, not facts. They generate likely-seeming text even without knowledge. Confident tone doesn't indicate accuracy." },
          { title: "What the Evidence Supports", desc: "Grounding, citation checks and constrained outputs reduce hallucination, but published reduction figures vary widely by task and dataset. Vendor claims for new models are vendor-reported. Measure the rate on your own golden set before and after each change." },
          { title: "Frequency by Model", desc: "Rates vary by model and task: frontier models usually hallucinate less on grounded tasks than small open models. Only your own measurement tells you the rate for your use case." }
        ]
      },
      {
        name: "Detection Methods",
        items: [
          { title: "Self-Consistency", desc: "Generate multiple responses, check agreement. Inconsistent answers suggest hallucination. Majority vote for final answer." },
          { title: "Retrieval Verification", desc: "Cross-reference claims against trusted knowledge base. Flag statements not supported by sources." },
          { title: "Uncertainty Quantification", desc: "Analyze token-level probabilities where the API exposes them. Low confidence may indicate uncertainty (but not always reliable)." },
          { title: "Entailment Checking", desc: "Use an NLI model or a calibrated LLM judge to check that each claim is supported by the source documents." },
          { title: "LLM Fact-Checking", desc: "Use a capable model to verify claims and cite sources. Treat it as a measuring instrument that needs calibration against human labels." }
        ]
      },
      {
        name: "Mitigation Strategies",
        items: [
          { title: "RAG Grounding", desc: "Ground responses in retrieved documents and instruct the model to answer only from them, or say it cannot." },
          { title: "Chain-of-Verification", desc: "After generating, ask the model to verify each claim, then revise. Self-correction loop." },
          { title: "Structured Outputs", desc: "Schema-constrained decoding is standard across vendors (at Anthropic: output_config.format with json_schema, and strict tool use). Use enums or a lookup step to restrict codes to valid sets." },
          { title: "Abstain Instead of Guess", desc: "Instruct and reward 'I cannot find this in the source' over a confident wrong answer, and route those cases to people." },
          { title: "Human-in-the-Loop", desc: "Flag low-confidence responses for human review. Accept lower automation for higher accuracy where stakes are high." }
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
    title: "Image and Video Generation (Creative AI)",
    icon: Image,
    topics: [
      {
        name: "Diffusion in Brief",
        items: [
          { title: "How It Works", desc: "Training adds noise to images step by step; the model learns to reverse it. Generation starts from noise and denoises, guided by the text prompt." },
          { title: "Control", desc: "Guidance strength trades prompt fidelity for diversity. Structure controls (pose, depth, edges), inpainting and image-to-image editing are standard features." },
          { title: "Where It Fits a Health Plan", desc: "Marketing and member-education drafts at most. Generated images of people or documents need labeling: EU AI Act Article 50 marking rules apply from 2026-08-02." }
        ]
      },
      {
        name: "Current Models",
        items: [
          { title: "GPT-Image-2.6", desc: "OpenAI's current image model, available through the OpenAI API. It replaced DALL-E 3, which was retired in 2026." },
          { title: "Nano Banana 2.1", desc: "Google's image model, available through the Gemini API and Gemini Enterprise Agent Platform. It replaced Imagen 4 (shut down, legacy)." },
          { title: "Gemini Omni Flash", desc: "Google's video generation and editing model (clips up to 15 seconds). OpenAI's Sora was retired (API shut down 2026-09-24) with no replacement." },
          { title: "Third-Party and Open Models", desc: "Midjourney, Stability AI and Black Forest Labs (FLUX) ship new versions often; check current versions and licenses on vendor pages. Bedrock offers Stability and Luma models under the AWS account." }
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
        description="Mixture of Experts and what it means for cost, hallucination control for regulated work, and a short view of image and video generation. As of December 2026."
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
              <CardTitle className="text-lg">Mixture of Experts Model Comparison <NewBadge kind="updated" /></CardTitle>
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
              <CardTitle className="text-lg">MoE Practical Use Cases <NewBadge kind="updated" /></CardTitle>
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
                  <li>Small self-hosted footprints: a dense model of similar active size needs far less GPU memory</li>
                  <li>Note: routing overhead is small; serving speed is bound by memory bandwidth</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-hallucination">
            <CardHeader>
              <CardTitle className="text-lg">Hallucination Detection Methods <NewBadge kind="updated" /></CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Approach</TableHead>
                    <TableHead>Detection</TableHead>
                    <TableHead>Best use</TableHead>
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

          <Card className="border-rose-500/30 bg-rose-500/5" data-testid="card-health-plan-hallucination">
            <CardHeader>
              <CardTitle className="text-lg flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-400" />
                In a Health Plan: Hallucination Is the Core Risk <NewBadge />
              </CardTitle>
              <p className="text-sm text-muted-foreground">Medical policy Q&amp;A, claims rationale and appeal letters all fail badly if the model invents a criterion, a code or a fact.</p>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Cite the exact source</p>
                <p>Every statement cites the specific medical policy clause, plan document section or claim line it relies on. No citation, no answer.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Constrain codes</p>
                <p>Use structured outputs so CPT, HCPCS, ICD-10, CARC and RARC values come from the valid code sets, then check them against a lookup table.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Route low confidence to people</p>
                <p>Missing citations, failed checks or disagreement between runs send the case to a qualified reviewer. Adverse coverage decisions always go to a licensed clinician.</p>
              </div>
              <div className="p-3 rounded-md border border-border/40 bg-background/50">
                <p className="font-medium text-foreground">Log the review for audit</p>
                <p>Store the model version, prompt version, sources cited, reviewer and outcome for each case, in BAA-covered storage, so any decision can be reconstructed.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/20 bg-amber-500/5" data-testid="table-image-models">
            <CardHeader>
              <CardTitle className="text-lg">Image and Video Generation Models <NewBadge kind="updated" /></CardTitle>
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
                                  {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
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
