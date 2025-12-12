import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Brain, GitBranch, Layers, Target, RefreshCw, Zap, CheckCircle, ArrowRight } from "lucide-react";

const reasoningPatterns = [
  {
    name: "Chain-of-Thought (CoT)",
    description: "Step-by-step reasoning that verbalizes intermediate steps before reaching conclusion",
    benefits: ["Improved accuracy on complex tasks", "Transparent reasoning process", "Easier debugging"],
    implementation: "Prompt with 'Let's think step by step' or provide examples with reasoning chains",
    accuracy: "15-30% improvement on complex reasoning tasks"
  },
  {
    name: "Tree-of-Thought (ToT)",
    description: "Explores multiple reasoning paths in parallel, evaluates branches, selects best path",
    benefits: ["Handles ambiguity", "Self-correction capability", "Better exploration"],
    implementation: "Generate multiple solutions, evaluate each, backtrack if needed",
    accuracy: "20-40% improvement on problems with multiple valid approaches"
  },
  {
    name: "Self-Consistency",
    description: "Generate multiple solutions, select the most common answer (majority voting)",
    benefits: ["Reduces variance", "More reliable outputs", "Simple to implement"],
    implementation: "Sample 3-5 responses at temperature 0.7, take majority answer",
    accuracy: "10-20% improvement, especially on math and logic"
  },
  {
    name: "ReAct (Reason + Act)",
    description: "Interleaves reasoning traces with actions - think, act, observe, repeat",
    benefits: ["Grounded reasoning", "Dynamic adaptation", "Transparent decisions"],
    implementation: "Structure prompts to require Thought → Action → Observation loops",
    accuracy: "25-35% improvement on tasks requiring external knowledge"
  }
];

const planningAlgorithms = [
  {
    name: "Hierarchical Planning",
    description: "Break high-level goals into sub-goals, sub-goals into tasks, tasks into actions",
    useCase: "Complex multi-step projects with dependencies",
    complexity: "High"
  },
  {
    name: "Reactive Planning",
    description: "React to current state without deep lookahead - fast but less optimal",
    useCase: "Real-time systems, dynamic environments",
    complexity: "Low"
  },
  {
    name: "Temporal Planning",
    description: "Plan with time constraints, deadlines, and duration estimates",
    useCase: "Scheduling, project management, time-sensitive tasks",
    complexity: "Medium"
  },
  {
    name: "Probabilistic Planning",
    description: "Account for uncertainty with probability distributions over outcomes",
    useCase: "Uncertain environments, risk-sensitive decisions",
    complexity: "High"
  }
];

const metaReasoningStrategies = [
  { strategy: "Strategy Selection", description: "Choose between reasoning approaches based on problem type" },
  { strategy: "Resource Allocation", description: "Decide how much compute/time to spend on planning vs execution" },
  { strategy: "Confidence Monitoring", description: "Track confidence levels, seek help when uncertain" },
  { strategy: "Error Detection", description: "Recognize when reasoning is failing, trigger recovery" }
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

        <Tabs defaultValue="reasoning" className="mb-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="reasoning" data-testid="tab-reasoning">Reasoning Patterns</TabsTrigger>
            <TabsTrigger value="planning" data-testid="tab-planning">Planning Algorithms</TabsTrigger>
            <TabsTrigger value="meta" data-testid="tab-meta">Meta-Reasoning</TabsTrigger>
          </TabsList>
          
          <TabsContent value="reasoning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-400" />
                Reasoning Patterns
              </h2>
              <p className="text-muted-foreground mb-6">
                Advanced prompting techniques that improve agent reasoning accuracy and transparency.
              </p>
              
              <div className="grid gap-6">
                {reasoningPatterns.map((pattern) => (
                  <Card key={pattern.name} className="border-border/50" data-testid={`card-reasoning-${pattern.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg">{pattern.name}</CardTitle>
                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                          {pattern.accuracy}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{pattern.description}</p>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Benefits</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {pattern.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Implementation</h4>
                          <p className="text-sm text-cyan-400">{pattern.implementation}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="planning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Layers className="w-6 h-6 text-cyan-400" />
                Planning Algorithms
              </h2>
              <p className="text-muted-foreground mb-6">
                Different planning approaches for different problem characteristics and constraints.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {planningAlgorithms.map((algo) => (
                  <Card key={algo.name} className="border-border/50" data-testid={`card-planning-${algo.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg">{algo.name}</CardTitle>
                        <Badge variant={algo.complexity === "High" ? "destructive" : algo.complexity === "Medium" ? "outline" : "secondary"}>
                          {algo.complexity} Complexity
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-2">{algo.description}</p>
                      <p className="text-sm text-cyan-400">Best for: {algo.useCase}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4">Plan Execution Best Practices</h3>
              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-semibold mb-2">Execution</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Set maximum iteration limits (3-10 typical)</li>
                        <li>Implement checkpoints for long-running plans</li>
                        <li>Track state across steps for coherence</li>
                        <li>Enable graceful termination conditions</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Revision</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Re-plan when significant deviations occur</li>
                        <li>Backtrack when paths fail (3 attempts max)</li>
                        <li>Adapt goals based on runtime constraints</li>
                        <li>Log plan changes for debugging</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
          
          <TabsContent value="meta" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-6 h-6 text-green-400" />
                Meta-Reasoning
              </h2>
              <p className="text-muted-foreground mb-6">
                Agents that reason about how to reason - a key capability for handling novel situations.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {metaReasoningStrategies.map((item) => (
                  <Card key={item.strategy} className="border-border/50" data-testid={`card-meta-${item.strategy.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-green-400" />
                        {item.strategy}
                      </h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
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
                      <p className="text-sm text-muted-foreground">Recognize when reasoning has failed through output validation</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">2</span>
                      </div>
                      <h4 className="font-semibold mb-2">Diagnose</h4>
                      <p className="text-sm text-muted-foreground">Analyze failure mode: wrong strategy, insufficient info, or capability gap</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">3</span>
                      </div>
                      <h4 className="font-semibold mb-2">Adapt</h4>
                      <p className="text-sm text-muted-foreground">Switch strategies, gather more info, or escalate to human</p>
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
