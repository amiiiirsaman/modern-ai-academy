import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import FeatureList from "@/components/FeatureList";
import { Brain, GitBranch, Layers, Target, RefreshCw, Zap, CheckCircle, ArrowRight, Lightbulb, AlertTriangle, Clock, Settings } from "lucide-react";

const reasoningColumns: TableColumn[] = [
  { key: "pattern", label: "Pattern", sortable: true },
  { key: "accuracy", label: "Accuracy Gain", type: "badge", sortable: true },
  { key: "latency", label: "Latency Impact", type: "badge", sortable: true },
  { key: "complexity", label: "Complexity", type: "badge", sortable: true },
  { key: "bestFor", label: "Best For" },
];

const reasoningData: TableRow[] = [
  { pattern: "Chain-of-Thought (CoT)", accuracy: "15-30%", latency: "Low", complexity: "Low", bestFor: "Complex reasoning, math, logic" },
  { pattern: "Tree-of-Thought (ToT)", accuracy: "20-40%", latency: "High", complexity: "High", bestFor: "Ambiguous problems, creative tasks" },
  { pattern: "Self-Consistency", accuracy: "10-20%", latency: "Medium", complexity: "Low", bestFor: "Math, factual Q&A, reliable outputs" },
  { pattern: "ReAct", accuracy: "25-35%", latency: "Medium", complexity: "Medium", bestFor: "Tool use, external knowledge" },
  { pattern: "Reflexion", accuracy: "20-30%", latency: "High", complexity: "High", bestFor: "Sequential tasks, learning from errors" },
  { pattern: "Graph-of-Thought (GoT)", accuracy: "15-25%", latency: "High", complexity: "High", bestFor: "Non-linear reasoning, aggregation" },
];

const planningColumns: TableColumn[] = [
  { key: "algorithm", label: "Algorithm", sortable: true },
  { key: "complexity", label: "Complexity", type: "badge", sortable: true },
  { key: "speed", label: "Speed", type: "badge", sortable: true },
  { key: "optimality", label: "Optimality", type: "badge", sortable: true },
  { key: "useCase", label: "Best Use Case" },
];

const planningData: TableRow[] = [
  { algorithm: "Hierarchical Planning", complexity: "High", speed: "Low", optimality: "High", useCase: "Complex projects with dependencies" },
  { algorithm: "Reactive Planning", complexity: "Low", speed: "High", optimality: "Low", useCase: "Real-time, dynamic environments" },
  { algorithm: "Temporal Planning", complexity: "Medium", speed: "Medium", optimality: "Medium", useCase: "Scheduling, deadlines, time-sensitive" },
  { algorithm: "Probabilistic Planning", complexity: "High", speed: "Low", optimality: "High", useCase: "Uncertainty, risk-sensitive decisions" },
  { algorithm: "HTN (Hierarchical Task Network)", complexity: "High", speed: "Medium", optimality: "High", useCase: "Domain-specific, expert workflows" },
  { algorithm: "MCTS (Monte Carlo Tree Search)", complexity: "Medium", speed: "Medium", optimality: "Medium", useCase: "Games, exploration vs exploitation" },
];

const metaReasoningStrategies = [
  { strategy: "Strategy Selection", description: "Choose between reasoning approaches based on problem type", example: "Use CoT for math, ReAct for tool-heavy tasks" },
  { strategy: "Resource Allocation", description: "Decide how much compute/time to spend on planning vs execution", example: "Spend 20% planning, 80% executing for well-defined tasks" },
  { strategy: "Confidence Monitoring", description: "Track confidence levels, seek help when uncertain", example: "If confidence < 70%, ask clarifying questions" },
  { strategy: "Error Detection", description: "Recognize when reasoning is failing, trigger recovery", example: "Detect loops, contradictions, timeout signals" },
  { strategy: "Depth Control", description: "Adjust reasoning depth based on task importance", example: "Shallow for FAQs, deep for legal/medical" },
  { strategy: "Delegation", description: "Route to specialists or humans when appropriate", example: "Escalate sensitive topics, edge cases" },
];

export default function PlanningReasoning() {
  return (
    <PageLayout>
      <ContentPage
        title="Planning and Reasoning"
        subtitle="Advanced techniques for agent reasoning, planning, and decision-making."
        badge="Chapter 14"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Planning & Reasoning", href: "/advanced/planning" },
        ]}
      >
        <TLDRBox points={[
          "Chain-of-Thought (CoT): 15-30% accuracy improvement on complex reasoning tasks",
          "Tree-of-Thought (ToT): 20-40% improvement by exploring multiple reasoning paths",
          "ReAct pattern: 25-35% improvement by interleaving reasoning with actions",
          "Hierarchical planning for complex projects, reactive planning for real-time systems",
          "Meta-reasoning: agents that reason about how to reason - strategy selection, confidence monitoring"
        ]} />

        <section className="mb-12">
          <ComparisonTable
            title="Reasoning Pattern Comparison"
            description="Choose the right reasoning technique based on accuracy needs and latency budget"
            columns={reasoningColumns}
            data={reasoningData}
            highlightColumn="pattern"
          />
        </section>

        <Tabs defaultValue="reasoning" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 h-auto gap-1" data-testid="planning-tabs">
            <TabsTrigger value="reasoning" data-testid="tab-reasoning">Reasoning Deep Dive</TabsTrigger>
            <TabsTrigger value="planning" data-testid="tab-planning">Planning Algorithms</TabsTrigger>
            <TabsTrigger value="meta" data-testid="tab-meta">Meta-Reasoning</TabsTrigger>
            <TabsTrigger value="tips" data-testid="tab-tips">Practical Tips</TabsTrigger>
          </TabsList>
          
          <TabsContent value="reasoning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-400" />
                Reasoning Patterns Deep Dive
              </h2>
              
              <div className="grid gap-6 md:grid-cols-2 mb-6">
                <Card className="border-purple-500/20 bg-purple-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-purple-400" />
                      Chain-of-Thought (CoT)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Step-by-step reasoning that verbalizes intermediate steps before reaching conclusion.
                    </p>
                    <div className="space-y-2">
                      <Badge className="bg-green-500/20 text-green-300 mr-2">15-30% accuracy gain</Badge>
                      <p className="text-xs text-cyan-400">Trigger: "Let's think step by step" or provide few-shot examples</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-cyan-500/20 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-cyan-400" />
                      Tree-of-Thought (ToT)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Explores multiple reasoning paths in parallel, evaluates branches, selects best path.
                    </p>
                    <div className="space-y-2">
                      <Badge className="bg-green-500/20 text-green-300 mr-2">20-40% accuracy gain</Badge>
                      <p className="text-xs text-cyan-400">Best for: ambiguous problems, creative tasks, puzzles</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="w-5 h-5 text-green-400" />
                      ReAct (Reason + Act)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Interleaves reasoning traces with actions - think, act, observe, repeat.
                    </p>
                    <div className="space-y-2">
                      <Badge className="bg-green-500/20 text-green-300 mr-2">25-35% accuracy gain</Badge>
                      <p className="text-xs text-cyan-400">Loop: Thought → Action → Observation → Thought...</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-orange-500/20 bg-orange-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <RefreshCw className="w-5 h-5 text-orange-400" />
                      Reflexion
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Self-reflection on failures, storing lessons in episodic memory for future attempts.
                    </p>
                    <div className="space-y-2">
                      <Badge className="bg-green-500/20 text-green-300 mr-2">20-30% accuracy gain</Badge>
                      <p className="text-xs text-cyan-400">Key: explicit failure analysis and memory persistence</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-yellow-300 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Reasoning Pattern Selection Guide
                  </h4>
                  <div className="grid gap-3 md:grid-cols-2 text-sm">
                    <div>
                      <p className="text-muted-foreground"><strong className="text-foreground">Math/Logic:</strong> Self-Consistency (3-5 samples, majority vote)</p>
                      <p className="text-muted-foreground"><strong className="text-foreground">Tool Use:</strong> ReAct with clear action space</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground"><strong className="text-foreground">Creative:</strong> Tree-of-Thought with evaluation</p>
                      <p className="text-muted-foreground"><strong className="text-foreground">Learning:</strong> Reflexion with memory</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="planning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Layers className="w-6 h-6 text-cyan-400" />
                Planning Algorithms
              </h2>
              
              <ComparisonTable
                title="Planning Algorithm Comparison"
                description="Match algorithm to problem characteristics and constraints"
                columns={planningColumns}
                data={planningData}
                highlightColumn="algorithm"
              />
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Plan Execution Best Practices
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Execution Controls</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Set max iterations (3-10 typical for agents)",
                      "Implement checkpoints for long-running plans",
                      "Track state across steps for coherence",
                      "Enable graceful termination on success/failure",
                      "Log each step for debugging and audit"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Plan Revision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Re-plan when deviation exceeds threshold",
                      "Backtrack on failure (max 3 attempts)",
                      "Adapt goals to runtime constraints",
                      "Preserve successful sub-plans",
                      "Version control plan states for rollback"
                    ]} />
                  </CardContent>
                </Card>
              </div>
              
              <Card className="mt-4 border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <p className="text-sm"><strong className="text-yellow-300">Pro Tip:</strong> Use hierarchical planning for complex tasks: break into phases, each phase into steps, each step into actions. This reduces planning complexity from exponential to linear.</p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="meta" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-6 h-6 text-green-400" />
                Meta-Reasoning Strategies
              </h2>
              <p className="text-muted-foreground mb-6">
                Agents that reason about how to reason - essential for handling novel situations and optimizing performance.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {metaReasoningStrategies.map((item) => (
                  <Card key={item.strategy} className="border-border/50" data-testid={`card-meta-${item.strategy.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-400" />
                        {item.strategy}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                      <p className="text-xs text-cyan-400">{item.example}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-purple-400" />
                Learning from Failures
              </h3>
              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardContent className="pt-6">
                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">1</span>
                      </div>
                      <h4 className="font-semibold mb-2">Detect</h4>
                      <p className="text-sm text-muted-foreground">Recognize failures via output validation, timeout, or contradiction detection</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">2</span>
                      </div>
                      <h4 className="font-semibold mb-2">Diagnose</h4>
                      <p className="text-sm text-muted-foreground">Classify: wrong strategy, insufficient info, capability gap, or edge case</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">3</span>
                      </div>
                      <h4 className="font-semibold mb-2">Adapt</h4>
                      <p className="text-sm text-muted-foreground">Switch strategies, gather info, retry with modifications, or escalate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="tips" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                Practical Tips & Common Pitfalls
              </h2>
              
              <div className="grid gap-6 md:grid-cols-2 mb-6">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      Do's
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Start with CoT - it's low cost, high impact",
                      "Use Self-Consistency for high-stakes outputs (3-5 samples)",
                      "Set explicit iteration limits (max 10 for most agents)",
                      "Log reasoning traces for debugging",
                      "Implement graceful degradation (fallback strategies)",
                      "Test reasoning on edge cases and ambiguous inputs",
                      "Use structured output formats (JSON) for plan steps",
                      "Cache reasoning patterns for repeated queries"
                    ]} />
                  </CardContent>
                </Card>
                
                <Card className="border-red-500/20 bg-red-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      Don'ts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't use ToT for simple tasks (overkill)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't skip iteration limits (infinite loops)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't trust reasoning without validation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't use high temp for CoT (reduces accuracy)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't ignore failed reasoning attempts (log them)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don't mix reasoning patterns randomly</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-cyan-500/20 bg-cyan-500/5 mb-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    Latency vs. Accuracy Trade-offs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3 text-sm">
                    <div>
                      <h5 className="font-medium mb-2 text-green-400">Fast (&lt;500ms)</h5>
                      <p className="text-muted-foreground">Zero-shot or simple CoT. Single model call. Accept ~85% accuracy.</p>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2 text-yellow-400">Balanced (500ms-2s)</h5>
                      <p className="text-muted-foreground">CoT + Self-Consistency (3 samples). ReAct with 2-3 tools. ~92% accuracy.</p>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2 text-purple-400">Thorough (2s+)</h5>
                      <p className="text-muted-foreground">ToT or Reflexion. Multi-step planning. Worth it for high-stakes. ~97% accuracy.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-yellow-300 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Production Checklist
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2 text-sm">
                    <FeatureList features={[
                      "Iteration limits configured",
                      "Timeout handling in place",
                      "Reasoning traces logged",
                      "Fallback strategy defined"
                    ]} />
                    <FeatureList features={[
                      "Output validation enabled",
                      "Error classification logic",
                      "Escalation path to humans",
                      "Metrics: latency, success rate, retries"
                    ]} />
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
