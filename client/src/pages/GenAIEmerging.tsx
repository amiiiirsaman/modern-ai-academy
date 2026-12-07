import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Beaker, RefreshCw, Cpu, Type, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles } from "lucide-react";

// Sources: docs/investigations/industry-update-2026-12.md sections 1.3 to 1.10, 2, 3.2;
// docs/investigations/cloud-services-2026-12.md section 1 (Trainium3, Trainium4, P7 Vera Rubin);
// Google Cloud blog, Ironwood TPU announcement (2025-11-06); Dettmers et al., QLoRA (2023).

/** Rewritten in the December 2026 refresh. */
const UPDATED_TOPICS = new Set([
  "Synthetic Data for Health Plans",
  "Privacy Is Not Automatic",
  "Methods and Their Limits",
  "Keeping Models Current",
  "Self-Improvement",
  "The 2026 Efficiency Story",
  "Accelerators: the Leader's View",
  "Running Open Weights Yourself",
  "Edge Deployment Strategies",
  "Why Tokens Still Matter",
]);

const chapters = [
  {
    num: 31,
    title: "Synthetic Data Generation",
    icon: Beaker,
    topics: [
      {
        name: "Synthetic Data for Health Plans",
        items: [
          { title: "Test environments", desc: "Realistic synthetic claims, members, providers and authorizations let teams build and test without PHI in lower environments. This is the most common payer need and the easiest to justify." },
          { title: "Model development", desc: "Generate rare cases (unusual coding patterns, edge-case policies, fraud scenarios) to round out training and evaluation sets. Always evaluate on real, labeled cases before go-live." },
          { title: "Vendor and partner sharing", desc: "Synthetic data can let a vendor demo or tune against the plan's data shape before a BAA and data agreement are in place. It does not replace those agreements for real data." },
        ],
      },
      {
        name: "Privacy Is Not Automatic",
        items: [
          { title: "Generators can leak", desc: "A model trained on PHI can memorize and reproduce real records. Synthetic output derived from PHI is not de-identified just because it was generated." },
          { title: "Test before release", desc: "Run a privacy evaluation (membership-inference tests and nearest-record distance checks) and get a HIPAA de-identification determination (Safe Harbor or Expert Determination) before treating the data as de-identified." },
          { title: "Rule-based generators are safer", desc: "Generators driven by published statistics and rules (for example the open-source Synthea patient simulator) carry far less leakage risk than models trained on the plan's records, at the cost of realism." },
        ],
      },
      {
        name: "Methods and Their Limits",
        items: [
          { title: "LLM-generated data", desc: "Fast for text: synthetic appeal letters, call transcripts, policy variants. Watch for repetitive phrasing and missing real-world messiness." },
          { title: "Tabular generators", desc: "Statistical and deep generative models for claims and member tables. Check that joint distributions (diagnosis by age, procedure by provider type) survive, not just column averages." },
          { title: "Distillation datasets", desc: "Using a frontier model's outputs to train a smaller model. Read the vendor's terms first: major providers restrict using outputs to build competing models. Distilling into the plan's own task model is usually allowed; check the contract." },
          { title: "Validation", desc: "Judge synthetic data on three axes: fidelity (looks like real data), utility (models trained on it work on real data) and privacy (no record can be traced back)." },
        ],
      },
    ],
  },
  {
    num: 32,
    title: "Self-Adapting and Continual Learning",
    icon: RefreshCw,
    topics: [
      {
        name: "Keeping Models Current",
        items: [
          { title: "The problem", desc: "Model weights are frozen at training time, while policies, codes and regulations change every quarter. Retraining a frontier model is out of reach for any enterprise." },
          { title: "Retrieval and memory first", desc: "Update the knowledge base, not the weights. RAG over current policies plus managed agent memory (for example AgentCore Memory) is the practical answer for freshness." },
          { title: "Catastrophic forgetting", desc: "Fine-tuning on new data can erase what the model knew. Research mitigations exist (replay, weight-importance penalties), but the enterprise answer is to fine-tune narrowly and re-run the full eval suite after every training run." },
          { title: "Model upgrades are the real update cycle", desc: "Vendors ship new model versions every few months. Pin model versions, keep a golden set, and re-test before switching. Plan for retirements on the vendor's published schedule." },
        ],
      },
      {
        name: "Self-Improvement",
        items: [
          { title: "AI feedback (RLAIF, Constitutional AI)", desc: "Models critique outputs against written principles and the critiques become training signal. This is how labs reduce human labeling for alignment." },
          { title: "Verifier-driven RL", desc: "Models improve on tasks where answers can be checked automatically (code that passes tests, math, extractions scored against labels). Enterprises access this through reinforcement fine-tuning services; see the RFT page." },
          { title: "Self-correcting agents", desc: "Coding agents write code, run tests and fix failures in a loop. The same pattern (draft, check against a rule or tool, revise) applies to claim and policy work." },
        ],
      },
    ],
  },
  {
    num: 33,
    title: "Model Efficiency and Infrastructure",
    icon: Cpu,
    topics: [
      {
        name: "The 2026 Efficiency Story",
        items: [
          { title: "Reasoning is a dial", desc: "Thinking is built into flagship models and steered by an effort setting. Lower effort on easy steps is now the first efficiency lever, because thinking tokens bill as output." },
          { title: "Distillation to a cheap small tier", desc: "Small API models from Anthropic (Haiku 5.5) and OpenAI (GPT-6 Luna) list at $0.10 / $0.50 per million tokens. Route high-volume, well-evaluated steps there." },
          { title: "Mixture of experts at trillion scale", desc: "Leading open-weight models are trillion-parameter MoE models that activate only a fraction per token: Muse Spark Open (816B total, 42B active), Mistral Large 4 (about 1.05T, about 52B active), Amazon Ergo (about 1.1T, about 55B active), Kimi K3.1 Pro (2.8T, 104B active)." },
          { title: "Small and sparse", desc: "Qwen4-35B-A3B activates about 3B parameters; Gemma 4 E2B and E4B run in about 5 GB of RAM at 4-bit. Good candidates for private, high-volume classification." },
          { title: "Caching", desc: "Cache reads on current Claude models cost 2.5% to 10% of the input price, so stable prompt structure is an efficiency decision, not just a cost one." },
        ],
      },
      {
        name: "Accelerators: the Leader's View",
        items: [
          { title: "The decision that matters", desc: "Accelerator choice is a cloud-contract and portability decision. Most consulting and payer work consumes models through Amazon Bedrock, Microsoft Foundry or Google's Agent Platform, not raw GPUs." },
          { title: "Current generations (Dec 2026)", desc: "AWS: Trainium3 (Trn3 UltraServers GA Dec 2025), Trainium3SR for inference, Trainium4 announced for 2027, and NVIDIA Vera Rubin instances (P7) launching. Google: TPU v7 Ironwood (GA announced Nov 2025). NVIDIA: Blackwell Ultra shipping, Rubin ramping (exact availability by cloud to confirm)." },
          { title: "When it matters to you", desc: "Self-hosting open weights at steady high volume, reserved capacity commitments, and data-residency or on-premises requirements. Ask for price per million tokens served, not price per chip hour." },
        ],
      },
      {
        name: "Running Open Weights Yourself",
        items: [
          { title: "Why", desc: "Data control, predictable cost at steady volume, and freedom to fine-tune. Bedrock and SageMaker also host many open models, which keeps the BAA and operations simpler than running your own cluster." },
          { title: "Licenses differ", desc: "Gemma 4 and Qwen4-35B-A3B are Apache 2.0. Muse Spark Open, Amazon Ergo and Kimi K3.1 Pro use custom licenses with conditions. Legal review before client use." },
          { title: "Quantization", desc: "Serving at 4-bit or 8-bit cuts memory sharply. Quality loss depends on the model and task, so measure it on your own eval set rather than trusting a published percentage. Common serving stacks: vLLM, SGLang, llama.cpp." },
          { title: "Parameter-efficient fine-tuning", desc: "LoRA trains small adapter weights instead of the full model. QLoRA (Dettmers et al., 2023) combined a 4-bit base with LoRA and fine-tuned a 65B model on a single 48GB GPU. Today, managed fine-tuning on Bedrock, SageMaker or Foundry is usually the faster path." },
        ],
      },
      {
        name: "Edge Deployment Strategies",
        items: [
          { title: "Why edge", desc: "Privacy (data stays on the device), latency and offline use. For payers, relevant mainly to field staff and member apps, rarely to core operations." },
          { title: "Frameworks", desc: "ONNX Runtime, Core ML, LiteRT (formerly TensorFlow Lite) and llama.cpp." },
          { title: "Models", desc: "Gemma 4 E2B and E4B (Apache 2.0) are Google's current small open models and fit in about 5 GB of RAM at 4-bit." },
          { title: "Cloud vs edge", desc: "Use cloud when accuracy matters most or the model is large; use edge when data cannot leave the device, latency must be very low, or the task is simple classification." },
        ],
      },
    ],
  },
  {
    num: 34,
    title: "Beyond Tokenizers",
    icon: Type,
    topics: [
      {
        name: "Why Tokens Still Matter",
        items: [
          { title: "Token counts change between models", desc: "Each model family has its own tokenizer, so the same document can cost a different number of tokens on a new model. Re-measure cost per document when you switch." },
          { title: "Languages and formats", desc: "Non-English text, codes and tables can need noticeably more tokens than English prose. Budget member-communication work in Spanish and other languages separately." },
          { title: "Research direction", desc: "Byte-level and learned-tokenization models remove the fixed vocabulary. Watch only; no decision needed today." },
        ],
      },
    ],
  },
];

const syntheticDataComparison = [
  { method: "Rule-based simulators (e.g. Synthea)", privacy: "Low (no real records used)", realism: "Medium", useCase: "Test environments, demos" },
  { method: "Tabular generators trained on claims", privacy: "Medium to high: needs privacy evaluation", realism: "High", useCase: "Model development, analytics sandboxes" },
  { method: "LLM-generated text", privacy: "Depends on prompts: never seed with PHI outside a BAA", realism: "Medium to high", useCase: "Synthetic letters, transcripts, policy variants" },
  { method: "Distillation from a frontier model", privacy: "Low if inputs are de-identified", realism: "High for the target task", useCase: "Training a cheaper task model (check vendor terms)" },
];

const hardwareComparison = [
  { option: "Managed model APIs (Bedrock, Foundry, Agent Platform)", buy: "Tokens", when: "Default for almost all consulting and payer work", watch: "Model retirements; regional availability" },
  { option: "Provisioned throughput", buy: "Reserved model capacity", when: "Steady high volume or strict latency targets", watch: "Paying for idle capacity; model superseded mid-term" },
  { option: "Self-hosted open weights on cloud GPUs or Trainium", buy: "Instance hours", when: "Data control, fine-tuning, very high steady volume", watch: "Operations burden; license terms" },
  { option: "On-premises or in-facility inference", buy: "Hardware or a managed private deployment", when: "Strict residency or contractual requirements", watch: "Capacity planning; HIPAA scope to confirm" },
];

const efficiencyTechniques = [
  { technique: "Effort tuning", what: "Lower thinking on easy steps", owner: "Application team", note: "First lever; test quality on hard cases" },
  { technique: "Model routing to the small tier", what: "Send simple steps to $0.10 / $0.50 models", owner: "Application team", note: "Needs a per-step eval" },
  { technique: "Prompt caching", what: "Reuse a stable prefix at 2.5% to 10% of input price", owner: "Application team", note: "Track cache hit rate" },
  { technique: "Distillation", what: "Train a smaller model on a larger model's outputs", owner: "ML team", note: "Check vendor output-use terms" },
  { technique: "Quantization (self-hosted)", what: "Serve weights at 8-bit or 4-bit", owner: "Platform team", note: "Measure quality loss on your own eval" },
];

const tips = [
  { icon: Lightbulb, title: "Effort Before Hardware", desc: "Effort settings, routing and caching cut cost faster than any infrastructure change." },
  { icon: TrendingUp, title: "Retrieval Beats Retraining", desc: "Keep models current by updating knowledge, not weights." },
  { icon: AlertTriangle, title: "Synthetic Is Not De-identified", desc: "Synthetic data derived from PHI needs a privacy evaluation before release." },
  { icon: Zap, title: "Buy Tokens, Not Chips", desc: "Accelerator choice is a contract and portability decision for most firms." },
];

export default function GenAIEmerging() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XV"
        title="Emerging Techniques"
        description="What a leader needs from the efficiency and data frontier in 2026: synthetic data for health plans, keeping models current, the effort and mixture-of-experts efficiency story, and when infrastructure choices matter."
        gradientColors="from-fuchsia-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-2"><NewBadge kind="updated" /><span className="text-xs text-muted-foreground">Rewritten at executive altitude in the December 2026 refresh.</span></div>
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
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Beaker className="w-5 h-5 text-fuchsia-400" />
                Synthetic Data Options for a Health Plan <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Method</TableHead>
                    <TableHead>Privacy risk</TableHead>
                    <TableHead>Realism</TableHead>
                    <TableHead>Best Use Case</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {syntheticDataComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.method}</TableCell>
                      <TableCell>{row.privacy}</TableCell>
                      <TableCell>{row.realism}</TableCell>
                      <TableCell className="text-muted-foreground">{row.useCase}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-fuchsia-500/20" data-testid="table-hardware">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Cpu className="w-5 h-5 text-fuchsia-400" />
                How Compute Is Bought <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Option</TableHead>
                    <TableHead>What you buy</TableHead>
                    <TableHead>Use when</TableHead>
                    <TableHead>Watch out</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hardwareComparison.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.option}</TableCell>
                      <TableCell>{row.buy}</TableCell>
                      <TableCell>{row.when}</TableCell>
                      <TableCell className="text-muted-foreground">{row.watch}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-fuchsia-500/20" data-testid="table-efficiency">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
                <Zap className="w-5 h-5 text-fuchsia-400" />
                Efficiency Levers in Priority Order <NewBadge kind="updated" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lever</TableHead>
                    <TableHead>What it does</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {efficiencyTechniques.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{row.technique}</TableCell>
                      <TableCell>{row.what}</TableCell>
                      <TableCell>{row.owner}</TableCell>
                      <TableCell className="text-muted-foreground">{row.note}</TableCell>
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
                                  {UPDATED_TOPICS.has(topic.name) && <NewBadge kind="updated" />}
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
