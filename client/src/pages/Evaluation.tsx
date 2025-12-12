import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { BarChart3, Target, Zap, CheckCircle, AlertTriangle, Brain, Scale, Gauge, TrendingUp } from "lucide-react";

const evaluationMetrics = [
  {
    category: "Task Completion",
    metrics: [
      { name: "Success Rate", target: ">90%", description: "Percentage of tasks completed correctly" },
      { name: "Partial Completion", target: "<10%", description: "Tasks partially completed" },
      { name: "Failure Rate", target: "<5%", description: "Tasks that failed entirely" }
    ]
  },
  {
    category: "Quality",
    metrics: [
      { name: "Accuracy", target: ">85%", description: "Correctness of agent outputs" },
      { name: "Relevance", target: ">90%", description: "Output matches user intent" },
      { name: "Coherence", target: ">95%", description: "Logical consistency of responses" }
    ]
  },
  {
    category: "Performance",
    metrics: [
      { name: "Latency P50", target: "<1s", description: "Median response time" },
      { name: "Latency P95", target: "<3s", description: "95th percentile response time" },
      { name: "Latency P99", target: "<5s", description: "99th percentile response time" }
    ]
  },
  {
    category: "Efficiency",
    metrics: [
      { name: "Token Usage", target: "Optimized", description: "Tokens per successful task" },
      { name: "Tool Calls", target: "Minimal", description: "Average tool calls per task" },
      { name: "Iterations", target: "<5", description: "Loop iterations to completion" }
    ]
  }
];

const benchmarks = [
  {
    name: "SWE-bench",
    focus: "Software Engineering",
    description: "Evaluates agents on real GitHub issues - code understanding, debugging, patch generation",
    metrics: "Resolution rate, code quality, test pass rate",
    difficulty: "Hard"
  },
  {
    name: "GAIA",
    focus: "General AI Assistants",
    description: "Multi-step reasoning tasks requiring real-world knowledge and tool use",
    metrics: "Task completion, reasoning accuracy, efficiency",
    difficulty: "Medium-Hard"
  },
  {
    name: "WebArena",
    focus: "Web Navigation",
    description: "Agents navigate and complete tasks on realistic web environments",
    metrics: "Success rate, steps to completion, accuracy",
    difficulty: "Medium"
  },
  {
    name: "AgentBench",
    focus: "Multi-Domain",
    description: "Comprehensive benchmark covering 8 environments: OS, database, web, etc.",
    metrics: "Cross-domain performance, generalization",
    difficulty: "Hard"
  },
  {
    name: "TRAIL",
    focus: "Tool Reasoning",
    description: "Evaluates tool selection, chaining, and reasoning capabilities",
    metrics: "Tool accuracy, chain efficiency, error recovery",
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
          "Key metrics: Success rate (>90%), Accuracy (>85%), Latency P50 (<1s), P95 (<3s), P99 (<5s)",
          "Benchmarks: SWE-bench (code), GAIA (general), WebArena (web), AgentBench (multi-domain)",
          "LLM-as-Judge: Use stronger models to evaluate weaker ones, 80-90% correlation with human judgment",
          "Evaluation-Driven Development (EDD): Define metrics first, build to targets, iterate on feedback",
          "Golden datasets: Curate 100-500 examples covering edge cases, update quarterly"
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
                Establish clear, measurable targets for agent performance across multiple dimensions.
              </p>
              
              <div className="grid gap-6 md:grid-cols-2">
                {evaluationMetrics.map((category) => (
                  <Card key={category.category} className="border-border/50" data-testid={`card-metric-${category.category.toLowerCase()}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{category.category}</CardTitle>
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
            </section>
          </TabsContent>
          
          <TabsContent value="benchmarks" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-purple-400" />
                Agent Benchmarks
              </h2>
              <p className="text-muted-foreground mb-6">
                Industry-standard benchmarks for comparing agent capabilities across different domains.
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
                Use stronger LLMs to evaluate agent outputs - achieves 80-90% correlation with human judgment at scale.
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
                        <span>Requires calibration against human judgment</span>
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
                  { step: "2", title: "Create Golden Dataset", desc: "Curate 100-500 examples covering edge cases" },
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
                        <li>100-500 carefully curated examples</li>
                        <li>Cover common cases (60%), edge cases (30%), adversarial (10%)</li>
                        <li>Include expected outputs for each input</li>
                        <li>Tag examples by category for analysis</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Maintenance</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Update quarterly with new failure cases</li>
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
