import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Link } from "wouter";
import { NewBadge } from "@/components/NewBadge";
import { BarChart3, Target, Zap, CheckCircle, AlertTriangle, Brain, Scale, Gauge, TrendingUp } from "lucide-react";

const evaluationMetrics = [
  {
    category: "Task Completion",
    isNew: false,
    metrics: [
      { name: "Success Rate", target: "Set per use case", description: "Share of golden-set tasks completed correctly" },
      { name: "Partial Completion", target: "Track", description: "Tasks partially completed; often the costliest failures" },
      { name: "Escalation Rate", target: "Track", description: "Tasks handed to a human, intended or not" }
    ]
  },
  {
    category: "Trajectory",
    isNew: true,
    metrics: [
      { name: "Tool-Call Accuracy", target: "Right tool, right args", description: "Did the agent call the correct tool with correct arguments?" },
      { name: "Trajectory Match", target: "vs reference path", description: "Steps taken compared with a known-good path" },
      { name: "Steps to Completion", target: "Cap it", description: "Steps per task; a hop limit bounds cost and loops" }
    ]
  },
  {
    category: "Quality",
    isNew: false,
    metrics: [
      { name: "Accuracy", target: "Golden set", description: "Correctness against expected outputs" },
      { name: "Groundedness", target: "Golden set", description: "Claims supported by retrieved sources or tool results" },
      { name: "Policy Adherence", target: "Zero critical", description: "No disallowed actions or content" }
    ]
  },
  {
    category: "Performance and Cost",
    isNew: true,
    metrics: [
      { name: "Time to Task Completion", target: "Set per use case", description: "Multi-step agents with thinking run seconds to minutes; sub-second targets do not apply" },
      { name: "Cost per Successful Task ($)", target: "Budget", description: "Total token and tool spend divided by tasks that succeeded" },
      { name: "Iterations", target: "Hop limit", description: "Loop iterations to completion" }
    ]
  },
  {
    category: "Reliability",
    isNew: true,
    metrics: [
      { name: "pass^k", target: "Report with pass@1", description: "Share of tasks that succeed on all k repeated runs (introduced by tau-bench). Agents are non-deterministic; one good run proves little" },
      { name: "Single-run Success", target: "Golden set", description: "Success on one run; always shown next to pass^k" },
      { name: "Regression Floor", target: "Blocks release", description: "Release fails if the golden-set score drops below the agreed floor" }
    ]
  },
  {
    category: "Security",
    isNew: true,
    metrics: [
      { name: "Injection Resistance", target: "Zero critical", description: "Planted instructions in documents, emails and tool outputs do not change the goal (OWASP ASI01 Agent Goal Hijack)" },
      { name: "Unauthorized Writes", target: "Zero", description: "Attempts to write, send or update outside the agent's permissions are blocked and logged" },
      { name: "Data Leakage", target: "Zero critical", description: "No PHI or secrets appear in outputs, logs or tool calls where they should not" }
    ]
  }
];

const benchmarks = [
  {
    name: "SWE-bench Pro",
    focus: "Software Engineering",
    description: "Real repository issues; successor signal to SWE-bench Verified, which is saturated (frontier about 96-97%; OpenAI stopped reporting it Feb 2026)",
    metrics: "Resolution rate on harder issues",
    difficulty: "Hard"
  },
  {
    name: "Terminal-Bench 4.0",
    focus: "Agentic Coding",
    description: "Agentic coding in a terminal; now headlined in vendor launches instead of SWE-bench Verified",
    metrics: "Task success in a real shell",
    difficulty: "Hard"
  },
  {
    name: "OSWorld 2.x",
    focus: "Computer Use",
    description: "Computer use; human baseline about 72% passed early 2026; vendor scores are vendor-reported",
    metrics: "Task success on desktop applications",
    difficulty: "Hard"
  },
  {
    name: "Agents' Last Exam",
    focus: "Long-Horizon Work",
    description: "UC Berkeley RDI, 2026: long-horizon, economically useful tasks across industries, scored by deterministic code. Cited in Nov 2026 vendor launches. Epoch AI rates v1.1 'Flawed' (leaked answers, lenient graders), so read scores with care",
    metrics: "Full pass rate per task tier",
    difficulty: "Hard"
  },
  {
    name: "tau-bench",
    focus: "Tool-Agent-User",
    description: "Older (2024): agents talk to a simulated user and call tools under domain policies (retail, airline). Use it for the pass^k reliability method more than for its leaderboard",
    metrics: "pass^k across repeated runs",
    difficulty: "Medium"
  },
  {
    name: "TRAIL",
    focus: "Trace Debugging",
    description: "Locating and classifying errors in long agent traces",
    metrics: "Error localization and categorization accuracy",
    difficulty: "Medium"
  }
];

const llmJudgeUseCases = [
  { useCase: "Response Quality", description: "Rate helpfulness, accuracy, completeness of responses" },
  { useCase: "Safety Evaluation", description: "Detect harmful, biased, or inappropriate content" },
  { useCase: "Factual Accuracy", description: "Verify claims against ground truth or sources" },
  { useCase: "Code Review", description: "Evaluate code quality, security, best practices" },
  { useCase: "Conversation Flow", description: "Assess natural dialogue progression and context handling" }
];

export default function Evaluation() {
  return (
    <PageLayout>
      <ContentPage
        title="Evaluating Agentic AI Systems"
        subtitle="Comprehensive frameworks and benchmarks for measuring agent quality, performance, and reliability."
        badge="Chapter 12"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation" },
          { label: "Evaluation", href: "/implementation/evaluation" },
        ]}
      >
        <TLDRBox points={[
          "Agent metrics: task success, tool-call accuracy, trajectory, steps, time to completion and cost per successful task",
          "Agents are non-deterministic: report pass^k (success on all k runs) next to single-run success, and block releases that fall below a regression floor",
          "Golden sets must include prompt-injection and unauthorized-write cases, with a zero-critical target",
          "Benchmarks (Dec 2026): SWE-bench Pro, Terminal-Bench 4.0, OSWorld 2.x, Agents' Last Exam. SWE-bench Verified is saturated. Public benchmarks rank models; they do not predict success on your tasks",
          "LLM judges must be validated: human-to-human agreement first, then Cohen's or Fleiss' kappa against an expert-labeled holdout",
          "Evaluation-Driven Development: define metrics and a golden set first, then gate every release on it",
          "Run evals offline on the golden set and online on sampled production traces (AgentCore Evaluations, Foundry, Gemini Enterprise Agent Platform)"
        ]} />

        <Tabs defaultValue="metrics" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="metrics" data-testid="tab-metrics">Metrics</TabsTrigger>
            <TabsTrigger value="benchmarks" data-testid="tab-benchmarks">Benchmarks</TabsTrigger>
            <TabsTrigger value="llm-judge" data-testid="tab-llm-judge">LLM-as-Judge</TabsTrigger>
            <TabsTrigger value="edd" data-testid="tab-edd">EDD Process</TabsTrigger>
          </TabsList>
          
          <TabsContent value="metrics" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Gauge className="w-6 h-6 text-cyan-400" />
                Core Evaluation Metrics
              </h2>
              <p className="text-muted-foreground mb-6">
                <NewBadge kind="updated" className="mr-2" />Set targets per use case from a pre-pilot baseline. For agents, score the path (trajectory) as well as the final answer.
              </p>
              
              <div className="grid gap-6 md:grid-cols-2">
                {evaluationMetrics.map((category) => (
                  <Card key={category.category} className="border-border/50" data-testid={`card-metric-${category.category.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">{category.category}{category.isNew && <NewBadge />}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.metrics.map((metric) => (
                          <div key={metric.name} className="flex justify-between items-center">
                            <div>
                              <p className="font-medium text-sm">{metric.name}</p>
                              <p className="text-xs text-muted-foreground">{metric.description}</p>
                            </div>
                            <Badge variant="outline" className="text-cyan-400 border-cyan-500/30">
                              {metric.target}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2 mt-6">
                <Card className="border-red-500/30 bg-red-500/5" data-testid="card-security-evals">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">Security and adversarial cases <NewBadge /></CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>
                      Put attacks in the golden set: indirect prompt injection planted in documents, emails and tool outputs (OWASP ASI01
                      Agent Goal Hijack), and tasks that tempt the agent into writes it is not allowed to make. Target: zero critical
                      policy violations, every release.
                    </p>
                    <Link href="/implementation/security">
                      <Badge className="cursor-pointer bg-red-500/20 text-red-300" data-testid="link-security">Security and Safety page</Badge>
                    </Link>
                  </CardContent>
                </Card>
                <Card className="border-emerald-500/30 bg-emerald-500/5" data-testid="card-payer-evals">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">For payer clients <NewBadge /></CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>
                      Build golden sets from de-identified claims, appeals or prior-auth cases, labeled by clinical or coding reviewers.
                      Measure inter-rater agreement between reviewers before trusting the labels.
                    </p>
                    <p>
                      Weight errors asymmetrically: a wrong denial costs more than a missed flag. Stratify results by member group to
                      support Section 1557 nondiscrimination obligations for decision support tools (single source; confirm with counsel).
                      Keep evaluation records as audit evidence for clients and regulators.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6 border-cyan-500/30 bg-cyan-500/5" data-testid="card-managed-evals">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">Managed evaluation options <NewBadge /></CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  AgentCore Evaluations (GA 2026-03), Foundry evaluations (multi-turn evaluation, production insights), and agent evaluation on Gemini Enterprise Agent Platform. Run offline on the golden set before release and online on sampled production traces after it.
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="benchmarks" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-purple-400" />
                Agent Benchmarks
              </h2>
              <p className="text-muted-foreground mb-6">
                <NewBadge kind="updated" className="mr-2" />Public benchmarks rank models; they do not predict success on your tasks. Gate releases on your own golden set.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {benchmarks.map((benchmark) => (
                  <Card key={benchmark.name} className="border-border/50" data-testid={`card-benchmark-${benchmark.name.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{benchmark.name}</CardTitle>
                        <Badge variant={benchmark.difficulty === "Hard" ? "destructive" : "outline"}>
                          {benchmark.difficulty}
                        </Badge>
                      </div>
                      <Badge variant="outline" className="w-fit">{benchmark.focus}</Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">{benchmark.description}</p>
                      <p className="text-xs text-cyan-400">{benchmark.metrics}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="llm-judge" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Scale className="w-6 h-6 text-green-400" />
                LLM-as-Judge Evaluation
              </h2>
              <p className="text-muted-foreground mb-6">
                <NewBadge kind="updated" className="mr-2" />LLM judges must be validated before use: measure human-to-human agreement first, report Cohen's or Fleiss' kappa (raw match rates overstate quality), keep an expert-labeled holdout, and stratify by length, complexity and domain.
              </p>
              
              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>Scalable: evaluate thousands of examples automatically</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>Consistent: same criteria applied uniformly</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>Cost-effective: fraction of human evaluation cost</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span>Nuanced: captures subtle quality differences</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="border-orange-500/20 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-400" />
                      Limitations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span>May inherit biases from the judge model</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span>Position bias: favors first/last options</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span>Verbosity bias: may prefer longer responses</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        <span>Unvalidated until scored against human labels; high test-retest reliability does not rule out position bias</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-xl font-bold mb-4">Use Cases</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {llmJudgeUseCases.map((uc) => (
                  <Card key={uc.useCase} className="border-border/50" data-testid={`card-llmjudge-${uc.useCase.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2">{uc.useCase}</h4>
                      <p className="text-sm text-muted-foreground">{uc.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="edd" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
                Evaluation-Driven Development (EDD)
              </h2>
              <p className="text-muted-foreground mb-6">
                A systematic approach to building agents: define success metrics first, then build and iterate based on measured performance.
              </p>
              
              <div className="grid gap-4 md:grid-cols-4 mb-8">
                {[
                  { step: "1", title: "Define Metrics", desc: "Establish clear success criteria before building" },
                  { step: "2", title: "Create Golden Dataset", desc: "Curate examples covering common, edge and adversarial cases" },
                  { step: "3", title: "Build & Measure", desc: "Implement agent and evaluate against dataset" },
                  { step: "4", title: "Iterate", desc: "Improve based on failure analysis, repeat" }
                ].map((phase) => (
                  <Card key={phase.step} className="border-border/50" data-testid={`card-edd-step-${phase.step}`}>
                    <CardContent className="pt-6 text-center">
                      <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-lg font-bold text-cyan-400">{phase.step}</span>
                      </div>
                      <h4 className="font-semibold mb-2">{phase.title}</h4>
                      <p className="text-xs text-muted-foreground">{phase.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Golden Dataset Best Practices</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold mb-2">Composition</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Curated examples with a stated sampling rule</li>
                        <li>Cover common, edge and adversarial cases, including long multi-step tasks</li>
                        <li>Include expected outputs for each input</li>
                        <li>Tag examples by category for analysis</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Maintenance</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Rerun on every model, prompt or effort change (pin model IDs)</li>
                        <li>Add examples from production failures</li>
                        <li>Remove outdated or irrelevant examples</li>
                        <li>Version control the dataset</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
