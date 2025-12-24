import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BarChart3, Trophy, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap, ChevronRight, Sparkles } from "lucide-react";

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
