import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BarChart3, Trophy, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles, Code, Calculator, Brain, FileText, MessageSquare, Shield, Globe, Cpu } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "LLM-as-Judge", desc: "Use GPT-5 or Claude Opus 4.5 to evaluate outputs - correlates 85-95% with human judgment", color: "text-violet-400" },
  { icon: TrendingUp, title: "Multiple Metrics", desc: "Don't rely on single benchmarks - use MMLU + SWE-bench + human eval together", color: "text-purple-400" },
  { icon: AlertTriangle, title: "Data Contamination", desc: "Benchmarks may be in training data - validate with held-out tests", color: "text-amber-400" },
  { icon: Zap, title: "Arena Testing", desc: "LMSYS Chatbot Arena provides real user preferences via blind A/B testing", color: "text-cyan-400" },
];

const metricComparison = [
  { metric: "BLEU Score", measures: "N-gram overlap", bestFor: "Translation", limitations: "Ignores semantics", range: "0-1 (higher better)" },
  { metric: "ROUGE", measures: "Recall vs reference", bestFor: "Summarization", limitations: "Ignores fluency", range: "0-1 (higher better)" },
  { metric: "Perplexity", measures: "Prediction quality", bestFor: "Language modeling", limitations: "Not task-specific", range: "Lower is better" },
  { metric: "LLM-as-Judge", measures: "Overall quality", bestFor: "General evaluation", limitations: "Requires capable judge", range: "Custom rubric" },
];

const evaluationToolsComparison = [
  { tool: "DeepEval", llmJudge: "Yes (14+ metrics)", openSource: "Yes (MIT)", pricing: "Free / Enterprise", highlights: "Fastest growing, Pytest integration, red teaming, CI/CD native", bestFor: "Dev teams, CI pipelines, comprehensive eval" },
  { tool: "Confident AI", llmJudge: "Yes (via DeepEval)", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "Cloud platform, observability, dataset management, team collaboration", bestFor: "Teams wanting managed platform, analytics" },
  { tool: "Evidently AI", llmJudge: "Yes", openSource: "Yes (Apache 2.0)", pricing: "Free / Cloud", highlights: "ML monitoring focus, data drift detection, dashboards, reports", bestFor: "Production monitoring, drift detection" },
  { tool: "Ragas", llmJudge: "Yes (RAG-focused)", openSource: "Yes", pricing: "Free", highlights: "RAG-specific: faithfulness, relevancy, context precision", bestFor: "RAG pipeline evaluation" },
  { tool: "LangSmith", llmJudge: "Yes", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "LangChain integration, tracing, playground, datasets", bestFor: "LangChain users, debugging chains" },
  { tool: "Weights & Biases", llmJudge: "Via integrations", openSource: "No (SaaS)", pricing: "Free tier + paid", highlights: "Experiment tracking, prompts, model registry, team features", bestFor: "ML experiment tracking, prompt versioning" },
];

const benchmarkComparison = [
  { benchmark: "MMLU", tests: "57 subjects knowledge", gpt5Score: "91.4%", claudeOpus45Score: "~88-90%", gemini3Score: "~90%", difficulty: "Moderate", bestFor: "General knowledge - use for broad capability assessment" },
  { benchmark: "HumanEval", tests: "Python coding", gpt5Score: "~85%", claudeOpus45Score: "~88%", gemini3Score: "~82%", difficulty: "Moderate", bestFor: "Code generation - essential for dev tools" },
  { benchmark: "SWE-bench Verified", tests: "Real GitHub issues", gpt5Score: "~65%", claudeOpus45Score: "72.7%", gemini3Score: "~60%", difficulty: "Hard", bestFor: "Production coding - most realistic coding metric" },
  { benchmark: "GSM8K", tests: "Math word problems", gpt5Score: "~96%", claudeOpus45Score: "~95%", gemini3Score: "~95%", difficulty: "Easy", bestFor: "Basic reasoning - minimum bar for assistants" },
  { benchmark: "MATH", tests: "Competition math", gpt5Score: "~75%", claudeOpus45Score: "~70%", gemini3Score: "~72%", difficulty: "Hard", bestFor: "Advanced reasoning - R&D, tutoring apps" },
  { benchmark: "GPQA Diamond", tests: "Graduate science", gpt5Score: "~70%", claudeOpus45Score: "~68%", gemini3Score: "~75%", difficulty: "Very Hard", bestFor: "Expert knowledge - scientific applications" },
];

// Frontier Model Strengths Comparison
const frontierModelStrengths = [
  {
    category: "Coding & Software Engineering",
    icon: Code,
    leader: "Claude Opus 4.5",
    leaderColor: "text-orange-400",
    summary: "Claude leads in real-world coding tasks",
    details: [
      { model: "Claude Opus 4.5", score: "72.7%", benchmark: "SWE-bench Verified", notes: "Best at multi-file refactoring, agentic coding" },
      { model: "GPT-5", score: "~65%", benchmark: "SWE-bench Verified", notes: "Strong overall, good API integration" },
      { model: "Gemini 3", score: "~60%", benchmark: "SWE-bench Verified", notes: "Improving rapidly, good codebase understanding" },
    ],
    userReports: "Developers report Claude excels at understanding large codebases, following complex instructions, and producing production-ready code with fewer iterations."
  },
  {
    category: "Advanced Mathematics & Reasoning",
    icon: Calculator,
    leader: "GPT-5 / o1",
    leaderColor: "text-green-400",
    summary: "OpenAI reasoning models lead on competition math",
    details: [
      { model: "o1-preview", score: "83%", benchmark: "AIME", notes: "Chain-of-thought reasoning specialist" },
      { model: "GPT-5", score: "~75%", benchmark: "MATH", notes: "Strong competition-level math" },
      { model: "Gemini 3", score: "~72%", benchmark: "MATH", notes: "Good at step-by-step solutions" },
      { model: "Claude Opus 4.5", score: "~70%", benchmark: "MATH", notes: "Reliable but not specialized" },
    ],
    userReports: "For competition math, tutoring, and research applications, OpenAI's o1 reasoning model significantly outperforms general-purpose models. GPT-5 is best for everyday math tasks."
  },
  {
    category: "Scientific Knowledge & Research",
    icon: Brain,
    leader: "Gemini 3",
    leaderColor: "text-blue-400",
    summary: "Gemini leads on graduate-level science",
    details: [
      { model: "Gemini 3", score: "~75%", benchmark: "GPQA Diamond", notes: "PhD-level physics, chemistry, biology" },
      { model: "GPT-5", score: "~70%", benchmark: "GPQA Diamond", notes: "Strong general science" },
      { model: "Claude Opus 4.5", score: "~68%", benchmark: "GPQA Diamond", notes: "Good reasoning, less specialized" },
    ],
    userReports: "Researchers report Gemini excels at complex scientific reasoning, literature synthesis, and technical explanations. Best for R&D applications."
  },
  {
    category: "General Knowledge & MMLU",
    icon: Globe,
    leader: "GPT-5",
    leaderColor: "text-green-400",
    summary: "GPT-5 leads on broad knowledge benchmarks",
    details: [
      { model: "GPT-5", score: "91.4%", benchmark: "MMLU", notes: "Highest across 57 subjects" },
      { model: "Gemini 3", score: "~90%", benchmark: "MMLU", notes: "Close second, strong on technical subjects" },
      { model: "Claude Opus 4.5", score: "~88-90%", benchmark: "MMLU", notes: "Consistent across all domains" },
    ],
    userReports: "For general-purpose assistants and broad Q&A, all three models perform well. GPT-5 has slight edge in factual recall."
  },
  {
    category: "Long-Form Writing & Creative",
    icon: FileText,
    leader: "Claude Opus 4.5",
    leaderColor: "text-orange-400",
    summary: "Claude preferred for nuanced, long-form content",
    details: [
      { model: "Claude Opus 4.5", score: "1st", benchmark: "LMSYS Arena (Writing)", notes: "Best prose quality, maintains context" },
      { model: "GPT-5", score: "2nd", benchmark: "LMSYS Arena (Writing)", notes: "Good creativity, sometimes verbose" },
      { model: "Gemini 3", score: "3rd", benchmark: "LMSYS Arena (Writing)", notes: "Improving, good technical writing" },
    ],
    userReports: "Users consistently prefer Claude for essays, reports, and creative writing. Claude's 200K context helps maintain coherence in long documents."
  },
  {
    category: "Conversation & Instruction Following",
    icon: MessageSquare,
    leader: "Tie (Claude/GPT-5)",
    leaderColor: "text-purple-400",
    summary: "Both lead in LMSYS Arena for chat quality",
    details: [
      { model: "Claude Opus 4.5", score: "~1320", benchmark: "LMSYS Arena ELO", notes: "Nuanced, follows complex instructions" },
      { model: "GPT-5", score: "~1310", benchmark: "LMSYS Arena ELO", notes: "Reliable, good at formatting" },
      { model: "Gemini 3", score: "~1290", benchmark: "LMSYS Arena ELO", notes: "Fast, good for casual chat" },
    ],
    userReports: "For customer service and assistant applications, Claude and GPT-5 are both excellent. Gemini offers better latency for real-time applications."
  },
  {
    category: "Safety & Harmlessness",
    icon: Shield,
    leader: "Claude Opus 4.5",
    leaderColor: "text-orange-400",
    summary: "Claude most reliable for safety-critical applications",
    details: [
      { model: "Claude Opus 4.5", score: "Lowest", benchmark: "Jailbreak Rate", notes: "Constitutional AI, robust guardrails" },
      { model: "GPT-5", score: "Low", benchmark: "Jailbreak Rate", notes: "Strong moderation, occasional gaps" },
      { model: "Gemini 3", score: "Low", benchmark: "Jailbreak Rate", notes: "Conservative, sometimes over-refuses" },
    ],
    userReports: "For healthcare, legal, and enterprise applications, Claude is often preferred for predictable safety behavior and lower hallucination rates."
  },
  {
    category: "Multimodal & Vision",
    icon: Globe,
    leader: "Gemini 3",
    leaderColor: "text-blue-400",
    summary: "Gemini leads in native multimodal understanding",
    details: [
      { model: "Gemini 3", score: "Native", benchmark: "Multimodal Tasks", notes: "Built multimodal, video, audio, images" },
      { model: "GPT-5", score: "Strong", benchmark: "Vision Tasks", notes: "Excellent image understanding" },
      { model: "Claude Opus 4.5", score: "Good", benchmark: "Vision Tasks", notes: "Strong vision, no audio/video" },
    ],
    userReports: "For video understanding, complex image analysis, and multimodal workflows, Gemini has architectural advantages. GPT-5 vision is excellent for single images."
  },
];

const modelSummaryCards = [
  {
    model: "GPT-5",
    provider: "OpenAI",
    color: "green",
    strengths: ["General knowledge (MMLU 91.4%)", "Math reasoning with o1", "API ecosystem & tools", "Broad capability baseline"],
    bestFor: ["General-purpose assistants", "Math tutoring (with o1)", "Enterprise applications", "Function calling workflows"],
    considerations: ["Higher latency for complex tasks", "Rate limits at scale", "Pricing at volume"]
  },
  {
    model: "Claude Opus 4.5",
    provider: "Anthropic",
    color: "orange",
    strengths: ["Software engineering (SWE-bench 72.7%)", "Long-form writing", "200K context window", "Safety & reliability"],
    bestFor: ["Agentic coding", "Document analysis", "Enterprise with safety needs", "Creative writing"],
    considerations: ["Smaller API ecosystem", "Less specialized for math", "Higher cost per token"]
  },
  {
    model: "Gemini 3",
    provider: "Google",
    color: "blue",
    strengths: ["Scientific reasoning (GPQA 75%)", "Native multimodal", "2M context window", "Speed & efficiency"],
    bestFor: ["Scientific research", "Video/audio processing", "Ultra-long documents", "Real-time applications"],
    considerations: ["Newer ecosystem", "Writing quality behind leaders", "Regional availability"]
  },
];

const chapters = [
  {
    num: 16,
    title: "LLM Evaluation Metrics",
    icon: BarChart3,
    topics: [
      {
        name: "Traditional NLP Metrics",
        items: [
          { title: "BLEU Score (Bilingual Evaluation Understudy)", desc: "Measures n-gram overlap between generated and reference text. Originally developed for machine translation. BLEU-4 uses 1-4 grams. Range 0-1 (or 0-100%), higher is better. Example: 'The cat sat' vs 'A cat sits' scores low despite similar meaning." },
          { title: "ROUGE Scores (Recall-Oriented Understudy)", desc: "Recall-based metrics for summarization. ROUGE-1: unigram overlap (individual words). ROUGE-2: bigram overlap (word pairs). ROUGE-L: longest common subsequence. Measures how much reference content is captured, not fluency." },
          { title: "Perplexity", desc: "Measures how well the model predicts test data. Formula: 2^(cross-entropy). Lower is better. Perplexity of 10 means the model is 'as confused as if choosing between 10 options.' GPT-2: ~35 perplexity on WikiText. Useful for comparing language models, not for task evaluation." },
          { title: "F1 Score", desc: "Harmonic mean of precision and recall for classification. F1 = 2 * (precision * recall) / (precision + recall). Balances false positives and false negatives. Range 0-1, higher is better." },
          { title: "Metric Limitations", desc: "Traditional metrics don't capture semantic equivalence. 'The dog is happy' vs 'The canine appears joyful' would score poorly on n-gram overlap. Need embedding-based or LLM-as-judge evaluation for semantic similarity." }
        ]
      },
      {
        name: "LLM-Specific Metrics",
        items: [
          { title: "Factual Accuracy", desc: "Does the output contain true facts? Verify against ground truth. Critical for high-stakes applications." },
          { title: "Hallucination Rate", desc: "Percentage of statements that are false or unsupported. Lower is better. Hard to measure without ground truth." },
          { title: "Coherence", desc: "Logical flow and internal consistency. Does the response make sense? Can be evaluated by humans or LLM judges." },
          { title: "Instruction Following", desc: "Does the model do what was asked? Format compliance, constraint adherence, task completion." },
          { title: "Helpfulness", desc: "Does the response actually help the user? Subjective but critical. Often measured via user feedback." }
        ]
      },
      {
        name: "LLM-as-Judge",
        items: [
          { title: "Concept", desc: "Use a capable LLM (GPT-5, Claude Opus 4.5) to evaluate outputs from other models. Correlates 85-95% with human judgments when properly configured." },
          { title: "Binary vs Scaled Scoring", desc: "Binary scoring (pass/fail) is more reliable than 1-10 scales. Reduces judge variance. Use for high-volume automated evaluation." },
          { title: "Pairwise Comparison", desc: "Show judge two responses, ask which is better. More reliable than pointwise scoring. Essential for A/B testing and ranking." },
          { title: "Position Bias Mitigation", desc: "LLMs favor first or last position. Swap positions and average scores. Critical for fair comparison. Reduces bias by 15-20%." },
          { title: "Chain-of-Thought Judging", desc: "Ask judge to explain reasoning before scoring. Improves consistency. Helps identify edge cases. More interpretable results." },
          { title: "Multi-Judge Ensembles", desc: "Use 3+ judges and aggregate scores. Reduces individual model biases. More robust than single judge. Higher cost but higher quality." },
          { title: "Evaluation Tools", desc: "Evidently, DeepEval, Confident AI provide pre-built LLM-as-Judge pipelines. Handle prompt templates, position swapping, score aggregation." }
        ]
      },
      {
        name: "Human Evaluation",
        items: [
          { title: "When to Use Humans", desc: "Final validation, subjective quality, catching edge cases. Gold standard but expensive and slow." },
          { title: "Annotation Guidelines", desc: "Clear, unambiguous criteria. Train annotators. Measure inter-annotator agreement." },
          { title: "A/B Testing", desc: "Show users two responses, collect preferences. Real-world validation of improvements." },
          { title: "CSAT (Customer Satisfaction Score)", desc: "Survey metric asking users to rate satisfaction (typically 1-5 scale). Formula: (Satisfied responses / Total responses) x 100. Industry benchmark: 75-85% for good products. Track CSAT for AI-generated responses vs human responses. Use post-interaction surveys: 'How satisfied were you with this response?' Correlate with retention and NPS. Low CSAT signals quality issues requiring investigation." },
          { title: "Crowdsourcing", desc: "Scale human evaluation with platforms like Scale AI, Surge. Quality control is critical." }
        ]
      }
    ]
  },
  {
    num: 17,
    title: "LLM Benchmarks and Leaderboards",
    icon: Trophy,
    topics: [
      {
        name: "Key Benchmarks (Dec 2025)",
        items: [
          { title: "MMLU (Massive Multitask Language Understanding)", desc: "57 subjects from STEM to humanities, law, medicine, and more. Tests knowledge breadth across domains. GPT-4: 86%, GPT-5: 91.4%, Claude Opus 4.5: ~88-90%. Gold standard for general capability. Example subjects: abstract algebra, anatomy, astronomy, business ethics." },
          { title: "HumanEval", desc: "164 Python coding problems with unit tests for verification. Measures code generation capability. GPT-4: 67%, GPT-5: ~85%, Claude Opus 4.5: ~88%. Tests function implementation from docstrings. Essential benchmark for coding assistants." },
          { title: "GSM8K (Grade School Math)", desc: "8,500 grade school math word problems requiring multi-step reasoning. Tests basic mathematical reasoning. o1: 95%, GPT-4: ~92%. Example: 'Janet has 3 apples. She buys 5 more, then gives half to her friend. How many does she have?' Nearly saturated by frontier models." },
          { title: "AIME (American Invitational Mathematics Examination)", desc: "Competition-level math problems requiring deep mathematical reasoning. Much harder than GSM8K. o1: 83%, GPT-4: ~15%. Tests advanced problem-solving. Only used for evaluating reasoning models." },
          { title: "SWE-bench Verified", desc: "Real GitHub issues requiring multi-file code fixes. Most realistic coding benchmark. Claude Opus 4.5: 72.7%. Tests ability to understand codebases and implement solutions. Critical for evaluating AI coding agents." },
          { title: "GPQA Diamond", desc: "Graduate-level science questions (physics, chemistry, biology) written by PhD students. Expert-level difficulty. Gemini 3: ~75%. Tests deep scientific understanding beyond typical benchmarks." }
        ]
      },
      {
        name: "Specialized Benchmarks",
        items: [
          { title: "BIG-Bench", desc: "200+ diverse tasks testing model capabilities. Identifies emergent abilities at scale." },
          { title: "BBH (BIG-Bench Hard)", desc: "23 challenging tasks where LLMs previously lagged humans. Tests complex reasoning, algorithmic thinking, and multi-step logic." },
          { title: "TruthfulQA", desc: "Tests factual accuracy and hallucination resistance. Many models score poorly on adversarial questions." },
          { title: "HellaSwag", desc: "Commonsense reasoning about everyday situations. Tests intuitive understanding." },
          { title: "WinoGrande", desc: "Pronoun resolution requiring world knowledge. Tests nuanced understanding." },
          { title: "ARC", desc: "AI2 Reasoning Challenge. Science questions from standardized tests. ARC-Easy and ARC-Challenge variants." },
          { title: "MBPP", desc: "Mostly Basic Python Problems. 974 crowd-sourced Python programming problems. Simpler than HumanEval, tests fundamental coding." },
          { title: "ToxiGen", desc: "Measures implicit toxic language generation. 274K toxic and benign statements. Critical for safety evaluation." },
          { title: "BOLD", desc: "Bias in Open-Ended Language Generation. Tests bias across professions, gender, race, religion. Measures fairness." }
        ]
      },
      {
        name: "Benchmark Limitations",
        items: [
          { title: "Data Contamination", desc: "Training data may include benchmark test sets. Inflates scores. Hard to detect." },
          { title: "Gaming", desc: "Models may be optimized specifically for benchmarks without genuine capability improvement." },
          { title: "Narrow Scope", desc: "Benchmarks test specific skills. High scores don't guarantee real-world performance." },
          { title: "Saturation", desc: "Some benchmarks are nearly 'solved'. Need harder tests to differentiate frontier models." },
          { title: "Recommendation", desc: "Use multiple benchmarks plus real-world evaluation. Don't rely on any single number." }
        ]
      },
      {
        name: "Leaderboards",
        items: [
          { title: "Hugging Face Open LLM Leaderboard", desc: "Tracks open-source models on standard benchmarks. Updated regularly. Great for model selection." },
          { title: "LMSYS Chatbot Arena", desc: "Human preferences via blind A/B testing. ELO ratings. Closest to real user preferences." },
          { title: "AlpacaEval", desc: "Automated evaluation for instruction-following. Fast to compute. Correlates with human judgments." },
          { title: "MT-Bench", desc: "Multi-turn conversation evaluation. Tests conversation quality beyond single responses." }
        ]
      }
    ]
  }
];

export default function GenAIEvaluation() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part VII"
        title="Evaluation & Benchmarking"
        description="Learn how to evaluate LLM outputs with traditional metrics, LLM-as-Judge techniques, and industry benchmarks. Understand leaderboard limitations and best practices."
        gradientColors="from-violet-500 to-purple-500"
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <Card key={idx} className="border-violet-500/20 bg-violet-500/5" data-testid={`tip-card-${idx}`}>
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

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-metrics">
            <CardHeader>
              <CardTitle className="text-lg">Evaluation Metrics Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Measures</TableHead>
                    <TableHead>Best For</TableHead>
                    <TableHead>Limitations</TableHead>
                    <TableHead>Range</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metricComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-metric-${idx}`}>
                      <TableCell className="font-medium">{row.metric}</TableCell>
                      <TableCell>{row.measures}</TableCell>
                      <TableCell>{row.bestFor}</TableCell>
                      <TableCell className="text-muted-foreground">{row.limitations}</TableCell>
                      <TableCell>{row.range}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-benchmarks">
            <CardHeader>
              <CardTitle className="text-lg">Major Benchmark Comparison (Dec 2025)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Benchmark</TableHead>
                    <TableHead>Tests</TableHead>
                    <TableHead>GPT-5</TableHead>
                    <TableHead>Claude Opus 4.5</TableHead>
                    <TableHead>Gemini 3</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead>Best For</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {benchmarkComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-benchmark-${idx}`}>
                      <TableCell className="font-medium">{row.benchmark}</TableCell>
                      <TableCell>{row.tests}</TableCell>
                      <TableCell>{row.gpt5Score}</TableCell>
                      <TableCell>{row.claudeOpus45Score}</TableCell>
                      <TableCell>{row.gemini3Score}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.difficulty}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="frontier-model-summary">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Frontier Model Comparison: Which Model for Which Task?
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Based on benchmarks and user reports (Dec 2025). Each model has distinct strengths - choose based on your use case.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                {modelSummaryCards.map((card, idx) => (
                  <div 
                    key={idx} 
                    className={`p-4 rounded-lg border border-${card.color}-500/30 bg-${card.color}-500/5`}
                    data-testid={`card-model-summary-${idx}`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Cpu className={`w-5 h-5 text-${card.color}-400`} />
                      <div>
                        <h4 className="font-semibold">{card.model}</h4>
                        <p className="text-xs text-muted-foreground">{card.provider}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className={`text-xs font-medium text-${card.color}-400 mb-1`}>Strengths</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {card.strengths.map((s, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <CheckCircle2 className="w-3 h-3 mt-0.5 text-green-400 shrink-0" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className={`text-xs font-medium text-${card.color}-400 mb-1`}>Best For</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {card.bestFor.map((b, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <Zap className="w-3 h-3 mt-0.5 text-yellow-400 shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1">Considerations</p>
                        <ul className="text-xs text-muted-foreground/70 space-y-1">
                          {card.considerations.map((c, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <AlertTriangle className="w-3 h-3 mt-0.5 text-amber-400/70 shrink-0" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-violet-400" />
                  Category-by-Category Breakdown
                </h4>
                <div className="grid gap-3">
                  {frontierModelStrengths.map((category, idx) => {
                    const Icon = category.icon;
                    return (
                      <div 
                        key={idx} 
                        className="p-4 rounded-lg border border-border/50 bg-background/50"
                        data-testid={`category-${idx}`}
                      >
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          <div className="flex items-center gap-3 md:w-1/4 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{category.category}</p>
                              <p className={`text-xs ${category.leaderColor}`}>Leader: {category.leader}</p>
                            </div>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-muted-foreground mb-2">{category.summary}</p>
                            <div className="grid gap-1 text-xs">
                              {category.details.map((detail, i) => (
                                <div key={i} className="flex flex-wrap items-center gap-2">
                                  <Badge 
                                    className={`text-xs ${
                                      detail.model.includes("Claude") ? "bg-orange-500/20 text-orange-300" :
                                      detail.model.includes("GPT") || detail.model.includes("o1") ? "bg-green-500/20 text-green-300" :
                                      "bg-blue-500/20 text-blue-300"
                                    }`}
                                  >
                                    {detail.model}
                                  </Badge>
                                  <span className="font-mono text-muted-foreground">{detail.score}</span>
                                  <span className="text-muted-foreground/70">({detail.benchmark})</span>
                                  <span className="text-muted-foreground hidden md:inline">- {detail.notes}</span>
                                </div>
                              ))}
                            </div>
                            <p className="text-xs text-muted-foreground/70 mt-2 italic">
                              User reports: {category.userReports}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-md bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                <p className="text-sm font-medium mb-2">Quick Decision Guide</p>
                <div className="grid gap-2 md:grid-cols-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <Badge className="bg-orange-500/20 text-orange-300 shrink-0">Claude</Badge>
                    <span>Coding, writing, safety-critical, agentic tasks</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Badge className="bg-green-500/20 text-green-300 shrink-0">GPT-5</Badge>
                    <span>General assistant, math (o1), broad knowledge, tools</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Badge className="bg-blue-500/20 text-blue-300 shrink-0">Gemini</Badge>
                    <span>Science, multimodal, long context, speed</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="table-evaluation-tools">
            <CardHeader>
              <CardTitle className="text-lg">LLM Evaluation Tools Comparison</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Pre-built LLM-as-Judge pipelines for automated evaluation. These tools handle prompt templates, position bias mitigation, and score aggregation.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tool</TableHead>
                      <TableHead>LLM-as-Judge</TableHead>
                      <TableHead>Open Source</TableHead>
                      <TableHead>Pricing</TableHead>
                      <TableHead>Key Features</TableHead>
                      <TableHead>Best For</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {evaluationToolsComparison.map((row, idx) => (
                      <TableRow key={idx} data-testid={`row-eval-tool-${idx}`}>
                        <TableCell className="font-medium">{row.tool}</TableCell>
                        <TableCell>{row.llmJudge}</TableCell>
                        <TableCell>{row.openSource}</TableCell>
                        <TableCell>{row.pricing}</TableCell>
                        <TableCell className="text-sm">{row.highlights}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{row.bestFor}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-violet-500/20 bg-violet-500/5" data-testid="chapters-accordion">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400" />
                Explore Evaluation Methods
              </CardTitle>
              <p className="text-sm text-muted-foreground">Click on each chapter to expand and explore the topics. Each topic reveals detailed concepts.</p>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="space-y-3" defaultValue={["chapter-16"]}>
                {chapters.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <AccordionItem 
                      key={chapter.num} 
                      value={`chapter-${chapter.num}`}
                      className="border border-violet-500/20 rounded-lg px-4 bg-background/50 data-[state=open]:bg-violet-500/5"
                      data-testid={`accordion-chapter-${chapter.num}`}
                    >
                      <AccordionTrigger className="hover:no-underline py-4" data-testid={`trigger-chapter-${chapter.num}`}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <Badge variant="outline" className="shrink-0 bg-violet-500/10">Chapter {chapter.num}</Badge>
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
                                  <ChevronRight className="w-4 h-4 text-violet-400" />
                                  <span className="font-medium">{topic.name}</span>
                                  <Badge variant="outline" className="ml-2 text-xs">
                                    {topic.items.length} concepts
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <div className="grid gap-2 mt-1">
                                  {topic.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex flex-row items-start gap-3 p-3 rounded-md bg-background/80 border border-border/30 hover:border-violet-500/30 transition-colors">
                                      <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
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
