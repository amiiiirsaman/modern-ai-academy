import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Brain, Cpu, Database, MessageSquare, Shield,
  Zap, Code, Layers, Settings, BarChart3, CheckCircle2, ArrowRight
} from "lucide-react";

/*
 * GenAI knowledge base index, rebuilt in the December 2026 refresh.
 * Each chapter is two or three decision bullets plus a link to the canonical page,
 * so facts live in one place. Sources: docs/investigations/industry-update-2026-12.md
 * and docs/investigations/cloud-services-2026-12.md.
 */

type Chapter = {
  title: string;
  bullets: string[];
  links: { label: string; href: string }[];
  isNew?: boolean;
};

type Part = {
  key: string;
  title: string;
  icon: typeof Brain;
  color: string;
  chapters: Chapter[];
};

const parts: Part[] = [
  {
    key: "foundations",
    title: "Part I: Foundations",
    icon: Brain,
    color: "purple",
    chapters: [
      {
        title: "What generative AI is, and where it pays",
        bullets: [
          "Models predict the next token; chat, code and agents are all built on that loop. Output is probabilistic, so every production use needs an evaluation and a human check where errors are costly.",
          "Coding is the lead commercial use case in 2026. For health plans, the first wins are summarizing claims, appeals and prior-authorization packets, policy Q&A with citations, and correspondence drafts.",
        ],
        links: [{ label: "Foundations", href: "/genai/fundamentals" }],
      },
      {
        title: "Transformers, scale and cost",
        bullets: [
          "Every frontier model is a Transformer. Open-weight leaders are mixture-of-experts: Muse Spark Open has 816B total parameters and runs 42B per token.",
          "Compute tracks active parameters and context length; self-hosting memory tracks total parameters. Vendors do not disclose closed-model sizes, so compare on your own tasks.",
        ],
        links: [{ label: "Foundations", href: "/genai/fundamentals" }],
      },
    ],
  },
  {
    key: "models",
    title: "Part II: Models and Platforms",
    icon: Layers,
    color: "blue",
    chapters: [
      {
        title: "The model landscape (Dec 2026)",
        bullets: [
          "Default pick: Claude Opus 5.5 ($4 / $20 per 1M tokens, Anthropic's recommendation). Hardest work: Claude Fable 5.2 or GPT-6.2 Astra ($8 / $40). High volume: Claude Haiku 5.5 or GPT-6 Luna (from $0.10 / $0.50).",
          "Open weights: Kimi K3.1 Pro leads, followed by Muse Spark Open, Mistral Large 4 (about 1.05T MoE, about 52B active, open weights, Oct 2026), Mistral Small 4 (Apache 2.0), DeepSeek V4, Qwen4 and Amazon Ergo. Check license terms before self-hosting.",
          "Route by step: use the cheapest model and effort that passes each step's eval.",
        ],
        links: [{ label: "Models and selection guide", href: "/genai/models" }],
      },
      {
        title: "Where models run",
        bullets: [
          "Claude runs on the Claude API, Amazon Bedrock, Google Cloud and Microsoft Foundry. Choose the platform the client already governs.",
          "For PHI, use only services covered by the BAA. Amazon Bedrock is on the AWS HIPAA Eligible Services list (updated 2026-11-16); preview features are generally out of scope.",
        ],
        links: [
          { label: "Cloud providers", href: "/genai/models" },
          { label: "Cloud services guide", href: "/executive/tech/cloud" },
        ],
      },
    ],
  },
  {
    key: "working",
    title: "Part III: Working with LLMs",
    icon: Settings,
    color: "cyan",
    chapters: [
      {
        title: "Effort and sampling knobs (open-weight and legacy models only)",
        bullets: [
          "Effort is the main dial: low to max on Claude and GPT-6.x. Opus 5.5 defaults to medium, Fable 5.2 to high.",
          "Current Claude rejects temperature, top_p and top_k (API 2026-10-21), and other vendors' reasoning models may ignore them. Use sampling knobs only on models you host.",
          "Thinking tokens count toward output; leave headroom (up to 128K on current Claude and GPT-6.x).",
        ],
        links: [{ label: "Working with LLMs", href: "/genai/working-with-llms" }],
      },
      {
        title: "Prompts, structured outputs and injection",
        bullets: [
          "Raise effort before adding reasoning scaffolding; clear system prompts and a few good examples still matter. Measure each change on your golden set.",
          "Use schema-constrained structured outputs for anything a system consumes (GA on Claude; JSON Schema with strict mode on OpenAI and Gemini). Validate anyway.",
          "Treat document and tool content as data, not instructions. Indirect prompt injection is ranked first (ASI01) in the OWASP Top 10 for Agentic Applications 2026.",
        ],
        links: [{ label: "Working with LLMs", href: "/genai/working-with-llms" }],
      },
    ],
  },
  {
    key: "adaptation",
    title: "Part IV: Adapting Models",
    icon: Cpu,
    color: "orange",
    chapters: [
      {
        title: "When to fine-tune",
        bullets: [
          "Order of operations: context engineering (prompts, retrieval, tools, caching), then distillation for cost at scale, then supervised fine-tuning, then reinforcement fine-tuning. This is practitioner consensus, not a cited standard.",
          "The Claude API offers no fine-tuning. Amazon Bedrock, Microsoft Foundry (preview) and open-weight models do.",
          "Payer training data with PHI stays on BAA-covered services and must be de-identified or covered by the data use agreement.",
        ],
        links: [
          { label: "Fine-tuning", href: "/genai/fine-tuning" },
          { label: "Reinforcement fine-tuning", href: "/genai/rft" },
        ],
      },
      {
        title: "Post-training methods",
        bullets: [
          "DPO remains a cheap default for preference tuning; reasoning-focused post-training now relies on RL with verifiable rewards (GRPO-style).",
          "Constitutional AI (Anthropic, 2022) uses a written set of principles and AI feedback (RLAIF) in place of most human preference labels.",
        ],
        links: [{ label: "Fine-tuning", href: "/genai/fine-tuning" }],
      },
    ],
  },
  {
    key: "rag",
    title: "Part V: Retrieval-Augmented Generation",
    icon: Database,
    color: "green",
    chapters: [
      {
        title: "RAG decisions",
        bullets: [
          "Baseline: hybrid retrieval (dense plus BM25) with a reranker. 1M-token context did not replace RAG for large, changing or permissioned corpora.",
          "Pick embeddings on your own Recall@k. Similarity scores are model-specific, so set any cutoff from your golden set.",
          "Treat retrieved text as untrusted: delimit it, never let it trigger tools, and log retrieved chunks for audit.",
        ],
        links: [{ label: "RAG", href: "/genai/rag" }],
      },
      {
        title: "Health plan example: medical policy and provider manual assistant",
        bullets: [
          "RAG over medical policies, clinical criteria and provider manuals, with every answer citing the policy in force on the date of service.",
          "Enforce role-based access before ranking, and keep PHI indexes on BAA-covered services.",
          "The assistant drafts and cites; a licensed clinician or human reviewer makes any adverse determination.",
        ],
        links: [
          { label: "Health plan RAG", href: "/genai/rag" },
          { label: "GenAI in healthcare", href: "/genai/healthcare" },
        ],
        isNew: true,
      },
    ],
  },
  {
    key: "chatbots",
    title: "Part VI: Assistants and Chatbots",
    icon: MessageSquare,
    color: "teal",
    chapters: [
      {
        title: "Building assistants",
        bullets: [
          "Decide memory scope (session or long-term), the handoff to a human, and what gets logged before you build.",
          "Member-facing assistants route clinical, appeal and grievance questions to staff, and check state AI disclosure rules.",
        ],
        links: [
          { label: "Chatbots", href: "/genai/chatbots" },
          { label: "Legal and compliance", href: "/operations/legal" },
        ],
      },
    ],
  },
  {
    key: "evaluation",
    title: "Part VII: Evaluation and Benchmarks",
    icon: BarChart3,
    color: "violet",
    chapters: [
      {
        title: "Evaluating your system",
        bullets: [
          "Build a golden set from real cases before choosing a model, and gate every model, prompt or effort change on it.",
          "Calibrate the judge against expert human labels with chance-corrected agreement (Cohen's or Fleiss' kappa) before trusting it.",
        ],
        links: [{ label: "Evaluation", href: "/genai/evaluation" }],
      },
      {
        title: "Reading benchmarks",
        bullets: [
          "Historical benchmarks (saturated): MMLU, HumanEval, GSM8K, AIME, GPQA Diamond and SWE-bench Verified no longer separate frontier models.",
          "Still informative (Dec 2026): Terminal-Bench 4.0, SWE-bench Pro, FrontierCode 2.0, OSWorld 2.x, HLE-Diamond and ARC-AGI-3 (scores disputed).",
          "Leaderboards are moving to private test sets to resist contamination. Your own eval decides.",
        ],
        links: [{ label: "Evaluation", href: "/genai/evaluation" }],
      },
    ],
  },
  {
    key: "advanced",
    title: "Part VIII: Advanced Topics",
    icon: Zap,
    color: "amber",
    chapters: [
      {
        title: "Mixture of experts and hallucination",
        bullets: [
          "A router sends each token to a few experts: Muse Spark Open runs 42B of its 816B parameters per token. Compute follows active parameters; memory follows total.",
          "Reduce hallucination with retrieval, quote-before-answering and required citations, plus human review where errors are costly. Measure the rate on your golden set.",
        ],
        links: [{ label: "Advanced topics", href: "/genai/advanced" }],
      },
    ],
  },
  {
    key: "safety",
    title: "Part IX: Safety and Governance",
    icon: Shield,
    color: "red",
    chapters: [
      {
        title: "Guardrails and governance",
        bullets: [
          "Model hardening alone does not stop prompt injection. Use least-privilege tools, policy outside the model, and human approval for high-risk actions.",
          "Guardrails on input and output: PII and PHI detection, topic filters and schema validation (for example Amazon Bedrock Guardrails or NeMo Guardrails).",
          "Governance per use case: inventory, pinned model versions, eval evidence and audit logs.",
        ],
        links: [
          { label: "Safety", href: "/genai/safety" },
          { label: "Legal and compliance", href: "/operations/legal" },
        ],
      },
    ],
  },
  {
    key: "production",
    title: "Part X: Production and Economics",
    icon: Code,
    color: "indigo",
    chapters: [
      {
        title: "Running and paying for it",
        bullets: [
          "Put the stable prefix first so it can be cached. Claude cache reads cost 0.1x input on most models, 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.2, a 90% to 97.5% discount.",
          "Move non-interactive work to batch APIs for a discount (confirm the current rate with each vendor), and route simple steps to small models.",
          "Monitor latency, cost per outcome, quality and drift. Pin model IDs, track retirement dates and re-run evals before every upgrade.",
        ],
        links: [
          { label: "Production", href: "/genai/production" },
          { label: "Economics", href: "/genai/economics" },
        ],
      },
    ],
  },
];

const colorClasses: Record<string, { border: string; bg: string }> = {
  purple: { border: "border-purple-500/30", bg: "bg-purple-500/10" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10" },
  cyan: { border: "border-cyan-500/30", bg: "bg-cyan-500/10" },
  orange: { border: "border-orange-500/30", bg: "bg-orange-500/10" },
  green: { border: "border-green-500/30", bg: "bg-green-500/10" },
  teal: { border: "border-teal-500/30", bg: "bg-teal-500/10" },
  violet: { border: "border-violet-500/30", bg: "bg-violet-500/10" },
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/10" },
  red: { border: "border-red-500/30", bg: "bg-red-500/10" },
  indigo: { border: "border-indigo-500/30", bg: "bg-indigo-500/10" },
};

const chapterCount = parts.reduce((n, p) => n + p.chapters.length, 0);

export default function GenAIContent() {
  let chapterNum = 0;
  return (
    <PageLayout>
      <ContentPage
        title="Generative AI Knowledge Base"
        subtitle={`The decisions that matter, in ${chapterCount} short chapters. Each links to the page that holds the detail.`}
        badge={`${chapterCount} Chapters`}
        breadcrumbs={[
          { label: "GenAI Home", href: "/genai" },
          { label: "Content", href: "/genai/content" }
        ]}
      >
        <div className="not-prose mb-8 flex flex-wrap items-center gap-3" data-testid="content-refresh-strip">
          <NewBadge kind="updated" />
          <span className="text-sm text-muted-foreground">Rebuilt as a decision index in Dec 2026. Facts live on the linked pages.</span>
        </div>

        <div className="space-y-12">
          {parts.map((section) => {
            const colors = colorClasses[section.color];
            const Icon = section.icon;

            return (
              <section key={section.key} className="mb-12" data-testid={`section-${section.key}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${section.color}-500 to-${section.color}-600 flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                </div>

                <Accordion type="multiple" className="space-y-4">
                  {section.chapters.map((chapter) => {
                    chapterNum += 1;
                    const num = chapterNum;
                    return (
                      <AccordionItem
                        key={num}
                        value={`ch-${num}`}
                        className={`${colors.border} ${colors.bg} rounded-lg overflow-hidden`}
                      >
                        <AccordionTrigger
                          className="px-6 py-4 hover:no-underline"
                          data-testid={`accordion-ch-${num}`}
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="outline" className="shrink-0">Ch {num}</Badge>
                            <span className="text-lg font-semibold text-left">{chapter.title}</span>
                            {chapter.isNew && <NewBadge />}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <ul className="space-y-2 mb-4">
                            {chapter.bullets.map((item, iidx) => (
                              <li key={iidx} className="flex flex-row items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-4">
                            {chapter.links.map((l) => (
                              <Link key={l.label} href={l.href} className="inline-flex items-center gap-1 text-sm text-cyan-400 underline">
                                {l.label} <ArrowRight className="h-4 w-4" />
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </section>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
