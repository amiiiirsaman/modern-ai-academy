import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart3, Trophy, CheckCircle2, Lightbulb, TrendingUp, AlertTriangle, Zap } from "lucide-react";

const tips = [
  { icon: Lightbulb, title: "LLM-as-Judge", desc: "Use GPT-4 or Claude to evaluate outputs - correlates 85-95% with human judgment", color: "text-violet-400" },
  { icon: TrendingUp, title: "Multiple Metrics", desc: "Don't rely on single benchmarks - use MMLU + HumanEval + human eval together", color: "text-purple-400" },
  { icon: AlertTriangle, title: "Data Contamination", desc: "Benchmarks may be in training data - validate with held-out tests", color: "text-amber-400" },
  { icon: Zap, title: "Arena Testing", desc: "LMSYS Chatbot Arena provides real user preferences via blind A/B testing", color: "text-cyan-400" },
];

const metricComparison = [
  { metric: "BLEU Score", measures: "N-gram overlap", bestFor: "Translation", limitations: "Ignores semantics", range: "0-1 (higher better)" },
  { metric: "ROUGE", measures: "Recall vs reference", bestFor: "Summarization", limitations: "Ignores fluency", range: "0-1 (higher better)" },
  { metric: "Perplexity", measures: "Prediction quality", bestFor: "Language modeling", limitations: "Not task-specific", range: "Lower is better" },
  { metric: "LLM-as-Judge", measures: "Overall quality", bestFor: "General evaluation", limitations: "Requires capable judge", range: "Custom rubric" },
];

const benchmarkComparison = [
  { benchmark: "MMLU", tests: "57 subjects knowledge", gpt4Score: "86%", claudeScore: "86.8%", difficulty: "Moderate" },
  { benchmark: "HumanEval", tests: "Python coding", gpt4Score: "67%", claudeScore: "84.9%", difficulty: "Moderate" },
  { benchmark: "GSM8K", tests: "Math word problems", gpt4Score: "92%", claudeScore: "95%", difficulty: "Easy" },
  { benchmark: "MATH", tests: "Competition math", gpt4Score: "52%", claudeScore: "60%", difficulty: "Hard" },
  { benchmark: "AIME", tests: "Advanced math", gpt4Score: "N/A", claudeScore: "N/A", difficulty: "Very Hard" },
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
          { title: "BLEU Score", desc: "Measures n-gram overlap between generated and reference text. Originally for translation. Range 0-1, higher is better. Limitations: ignores semantics." },
          { title: "ROUGE Scores", desc: "Recall-oriented metrics for summarization. ROUGE-1 (unigrams), ROUGE-2 (bigrams), ROUGE-L (longest common subsequence)." },
          { title: "Perplexity", desc: "How well model predicts test data. Lower is better. Measures language modeling quality but not task performance." },
          { title: "F1 Score", desc: "Balance of precision and recall for classification tasks. Harmonic mean avoids gaming by one metric." },
          { title: "Limitations", desc: "Traditional metrics don't capture semantic equivalence. Two sentences with same meaning may score low. Need semantic evaluation." }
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
          { title: "Concept", desc: "Use a capable LLM (GPT-4, Claude) to evaluate outputs from other models. Correlates 85-95% with human judgments." },
          { title: "Rubric-Based Scoring", desc: "Define clear criteria and scoring rubric. Ask judge to score each criterion. Aggregate for final score." },
          { title: "Pairwise Comparison", desc: "Show judge two responses, ask which is better. More reliable than absolute scoring. Use for A/B testing." },
          { title: "Self-Evaluation", desc: "Model evaluates its own output. Useful for detecting hallucinations. May have blind spots." },
          { title: "Judge Selection", desc: "Use most capable model as judge. GPT-4 and Claude 3 Opus are common choices. Consider cost for high-volume evaluation." }
        ]
      },
      {
        name: "Human Evaluation",
        items: [
          { title: "When to Use Humans", desc: "Final validation, subjective quality, catching edge cases. Gold standard but expensive and slow." },
          { title: "Annotation Guidelines", desc: "Clear, unambiguous criteria. Train annotators. Measure inter-annotator agreement." },
          { title: "A/B Testing", desc: "Show users two responses, collect preferences. Real-world validation of improvements." },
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
        name: "Key Benchmarks",
        items: [
          { title: "MMLU", desc: "57 subjects from STEM to humanities. Tests broad knowledge. GPT-4: 86%, Claude 3 Opus: 86.8%. Gold standard for general capability." },
          { title: "HumanEval", desc: "Python coding problems with test cases. Measures code generation. GPT-4: 67%, Claude 3: 84.9%." },
          { title: "GSM8K", desc: "Grade school math word problems. Tests reasoning. o1: 95%, GPT-4: 92%." },
          { title: "MATH", desc: "Competition-level math. Much harder than GSM8K. o1: 94%, GPT-4: 52%." },
          { title: "AIME", desc: "American Invitational Mathematics Examination. Very hard. o1: 83%, average human: ~6%." }
        ]
      },
      {
        name: "Specialized Benchmarks",
        items: [
          { title: "BIG-Bench", desc: "200+ diverse tasks testing model capabilities. Identifies emergent abilities at scale." },
          { title: "TruthfulQA", desc: "Tests factual accuracy and hallucination resistance. Many models score poorly on adversarial questions." },
          { title: "HellaSwag", desc: "Commonsense reasoning about everyday situations. Tests intuitive understanding." },
          { title: "WinoGrande", desc: "Pronoun resolution requiring world knowledge. Tests nuanced understanding." },
          { title: "ARC", desc: "AI2 Reasoning Challenge. Science questions from standardized tests." }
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
                    <div className="flex items-start gap-3">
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
              <CardTitle className="text-lg">Major Benchmark Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Benchmark</TableHead>
                    <TableHead>Tests</TableHead>
                    <TableHead>GPT-4 Score</TableHead>
                    <TableHead>Claude Score</TableHead>
                    <TableHead>Difficulty</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {benchmarkComparison.map((row, idx) => (
                    <TableRow key={idx} data-testid={`row-benchmark-${idx}`}>
                      <TableCell className="font-medium">{row.benchmark}</TableCell>
                      <TableCell>{row.tests}</TableCell>
                      <TableCell>{row.gpt4Score}</TableCell>
                      <TableCell>{row.claudeScore}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{row.difficulty}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-violet-500/20 bg-violet-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {chapter.topics.map((topic, topicIdx) => (
                      <div key={topicIdx} className="space-y-3" data-testid={`topic-${chapter.num}-${topicIdx}`}>
                        <h3 className="font-semibold text-lg text-foreground border-b border-border/50 pb-2">{topic.name}</h3>
                        <div className="grid gap-3">
                          {topic.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex gap-3 p-3 rounded-lg bg-background/50">
                              <CheckCircle2 className="w-4 h-4 text-violet-400 mt-1 shrink-0" />
                              <div>
                                <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                <span className="text-muted-foreground">{item.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
