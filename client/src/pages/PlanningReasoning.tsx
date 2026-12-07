import { NewBadge } from "@/components/NewBadge";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import ComparisonTable, { TableColumn, TableRow } from "@/components/ComparisonTable";
import FeatureList from "@/components/FeatureList";
import { Brain, GitBranch, Layers, Target, RefreshCw, Zap, CheckCircle, Lightbulb, AlertTriangle, Settings, Gauge } from "lucide-react";

const effortColumns: TableColumn[] = [
  { key: "task", label: "Task", sortable: true },
  { key: "effort", label: "Effort", type: "badge", sortable: true },
  { key: "why", label: "Why" },
];

const effortData: TableRow[] = [
  { task: "Classification, routing, extraction to a schema", effort: "Low", why: "Short answer; the schema and examples do the work" },
  { task: "Drafting, summarizing with citations", effort: "Medium", why: "Some synthesis; errors are caught in review" },
  { task: "Multi-step agent turns with tools", effort: "Medium to High", why: "Each step chooses the next tool; mistakes compound" },
  { task: "Matching evidence to policy criteria; complex code changes", effort: "High to Max", why: "Errors are costly; extra thinking is cheaper than rework" },
];

const patternColumns: TableColumn[] = [
  { key: "pattern", label: "Pattern", sortable: true },
  { key: "source", label: "Original paper" },
  { key: "cost", label: "Cost and latency", type: "badge", sortable: true },
  { key: "today", label: "Still useful in 2026 when" },
];

const patternData: TableRow[] = [
  { pattern: "Chain-of-Thought (CoT)", source: "Wei et al., 2022 (GSM8K and other benchmarks)", cost: "Low", today: "Small or open-weight models without built-in thinking" },
  { pattern: "Self-Consistency", source: "Wang et al., 2022", cost: "Medium", today: "High-stakes classification: sample several answers and flag disagreement for review" },
  { pattern: "ReAct", source: "Yao et al., 2022", cost: "Medium", today: "The idea lives on as the native tool-calling loop; text-parsed ReAct only for models without native tools" },
  { pattern: "Tree-of-Thought (ToT)", source: "Yao et al., 2023", cost: "High", today: "Rarely; current models explore alternatives inside their own thinking" },
  { pattern: "Reflexion", source: "Shinn et al., 2023", cost: "High", today: "Retry loops with a real checker (tests, a rule engine), not self-assessment alone" },
];

const planningData: TableRow[] = [
  { practice: "Plan-and-execute", how: "Agent writes a plan or todo list first, then works through it and updates it", useCase: "Any multi-step task; the plan is reviewable before work starts" },
  { practice: "Orchestrator plus subagents", how: "Lead agent splits the work and hands parts to subagents with their own context (Claude Agent SDK subagents, ADK 2.0 graphs, LangGraph)", useCase: "Broad research or reviews where parts are independent" },
  { practice: "Spec-driven plans", how: "Requirements, design and task list written and approved before execution (Kiro specs)", useCase: "Software and configuration work that needs traceability" },
  { practice: "Verify against a checker", how: "Each step is checked by tests, a schema, a rule engine or a reviewer before the next", useCase: "Anywhere a wrong step is expensive" },
  { practice: "Compaction, checkpoints, durable execution", how: "Summarize old context, save state at each step, resume after failure or a human pause (LangGraph checkpointers, Step Functions, Temporal)", useCase: "Long-horizon tasks that run for hours or wait days for approval" },
];

const planningColumns: TableColumn[] = [
  { key: "practice", label: "Practice", sortable: true },
  { key: "how", label: "How it works" },
  { key: "useCase", label: "Use when" },
];

const escalationStrategies = [
  { strategy: "Strategy Selection", description: "Choose workflow, single agent or orchestrator based on how well the steps are known", example: "Known steps: workflow. Path chosen at run time: agent" },
  { strategy: "Effort Allocation", description: "Spend thinking where errors are costly, not everywhere", example: "Low effort for intake; high effort only on criteria matching" },
  { strategy: "Observable Escalation", description: "Escalate on facts you can check, not on the model's self-reported confidence, which is not calibrated", example: "Missing required fields, conflicting sources, or a policy rule fails: escalate" },
  { strategy: "Error Detection", description: "Recognize when the run is failing and stop", example: "Repeated tool calls, contradictions, budget or hop limit reached" },
  { strategy: "Budget Control", description: "Cap tokens, tool calls and wall-clock time per task", example: "Track cost per successful task, not cost per call" },
  { strategy: "Delegation", description: "Route to specialists or humans when appropriate", example: "Any adverse determination goes to a licensed clinician" },
];

export default function PlanningReasoning() {
  return (
    <PageLayout>
      <ContentPage
        title="Planning and Reasoning"
        subtitle="How reasoning and planning work in 2026 agents: effort settings, written plans, verification, and long-running execution."
        badge="Chapter 14"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advanced", href: "/advanced" },
          { label: "Planning & Reasoning", href: "/advanced/planning" },
        ]}
      >
        <TLDRBox points={[
          "Reasoning is built into every flagship model and steered by an effort setting; it is a dial, not a prompt trick",
          "Manual thinking budgets are deprecated; Claude Fable 5.2 and Opus 5.5 do not allow thinking off",
          "Agents plan by writing a plan or todo list, splitting work across subagents, and checking each step against tests or rules",
          "Long tasks need compaction, checkpoints and durable execution so they resume after failures or human pauses",
          "Escalate on observable triggers (missing fields, conflicting sources, failed rules), never on self-reported model confidence"
        ]} />

        <section className="mb-12" data-testid="section-reasoning-dial">
          <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
            <Gauge className="w-6 h-6 text-purple-400" />
            Reasoning Is a Dial, Not a Prompt Trick <NewBadge />
          </h2>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardHeader className="pb-2"><CardTitle className="text-base">What changed</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Current flagships think before answering by default. You steer depth with effort: Anthropic offers low, medium,
                high, xhigh and max; OpenAI offers none or low up to max. Manual thinking budgets are deprecated, and Claude
                Fable 5.2 and Opus 5.5 do not allow thinking off.
              </CardContent>
            </Card>
            <Card className="border-cyan-500/20 bg-cyan-500/5">
              <CardHeader className="pb-2"><CardTitle className="text-base">What it costs</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Thinking tokens are billed as output tokens and add latency. Higher effort on every call multiplies cost; set it
                per task by the value of a correct answer.
              </CardContent>
            </Card>
            <Card className="border-green-500/20 bg-green-500/5">
              <CardHeader className="pb-2"><CardTitle className="text-base">Raise effort, or add something else?</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Raise effort when the model has the facts but reasons badly. Add retrieval when it lacks facts, and tools when it
                must calculate, look up or act. More thinking does not fix missing data.
              </CardContent>
            </Card>
          </div>
          <ComparisonTable
            title="Effort by Task"
            description="A starting point; confirm on your golden set"
            columns={effortColumns}
            data={effortData}
            highlightColumn="task"
          />
        </section>

        <Tabs defaultValue="planning" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 h-auto gap-1" data-testid="planning-tabs">
            <TabsTrigger value="planning" data-testid="tab-planning">How Agents Plan</TabsTrigger>
            <TabsTrigger value="reasoning" data-testid="tab-reasoning">Prompting Patterns</TabsTrigger>
            <TabsTrigger value="meta" data-testid="tab-meta">Escalation and Control</TabsTrigger>
            <TabsTrigger value="tips" data-testid="tab-tips">Practical Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="planning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Layers className="w-6 h-6 text-cyan-400" />
                How LLM Agents Plan in 2026 <NewBadge />
              </h2>
              <ComparisonTable
                title="Planning Practices"
                description="Current practice for agent planning and long-horizon work"
                columns={planningColumns}
                data={planningData}
                highlightColumn="practice"
              />
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400" />
                Plan Execution Controls <NewBadge kind="updated" />
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-cyan-500/30 bg-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Execution Controls</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Set a hop limit and a token and time budget per task",
                      "Checkpoint state after each step so a run can resume",
                      "Compact old context on long runs instead of letting it overflow",
                      "Stop cleanly on success, failure or budget exhaustion",
                      "Log every tool call, argument and result for audit"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Plan Revision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Re-plan when a checker fails or a tool returns something unexpected",
                      "Cap retries per step, then escalate",
                      "Keep completed steps; do not restart the whole plan",
                      "Record plan changes so reviewers see why the path changed"
                    ]} />
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-4 border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <p className="text-sm"><strong className="text-yellow-300">Tip:</strong> break complex tasks into phases, each phase into steps. This keeps each planning step small and checkable.</p>
                </CardContent>
              </Card>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Payer Example: Appeals and Prior Auth <NewBadge />
              </h3>
              <Card className="border-emerald-500/30 bg-emerald-500/5">
                <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
                  <p>
                    The agent writes an evidence plan: which medical policy applies, which claim lines and which clinical notes it needs.
                    It gathers them with read-only tools, then checks each policy criterion explicitly and cites the evidence for each.
                  </p>
                  <p>
                    Use higher effort only on the criteria-matching step, where errors are costly; keep intake and retrieval at low effort.
                    Missing documentation or a failed criterion triggers a request or escalation, and any adverse determination is
                    routed to a licensed clinician. The agent never issues a denial.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="reasoning" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Brain className="w-6 h-6 text-purple-400" />
                Prompting Patterns: Where They Came From <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                These patterns come from 2022-2023 research on models without built-in reasoning. Their reported gains were measured
                on those models and benchmarks and do not transfer to current flagships. Know them, because the ideas survive
                inside today&apos;s agent loops.
              </p>
              <ComparisonTable
                title="Reasoning Patterns, Then and Now"
                description="Original source and where each still earns its place"
                columns={patternColumns}
                data={patternData}
                highlightColumn="pattern"
              />
              <Card className="mt-4 border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  <GitBranch className="w-4 h-4 inline mr-2 text-yellow-300" />
                  Current models reason natively; set effort instead of writing &quot;think step by step&quot;. Explicit chain-of-thought
                  prompting matters only for small or open-weight models without built-in thinking.
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="meta" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Target className="w-6 h-6 text-green-400" />
                Escalation and Control <NewBadge kind="updated" />
              </h2>
              <p className="text-muted-foreground mb-6">
                Decisions about how much to think, when to stop and when to hand off belong in the system design, not in the model&apos;s judgment of itself.
              </p>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {escalationStrategies.map((item) => (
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
                      <p className="text-sm text-muted-foreground">Recognize failures via output validation, checker results, timeouts or contradictions</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">2</span>
                      </div>
                      <h4 className="font-semibold mb-2">Diagnose</h4>
                      <p className="text-sm text-muted-foreground">Classify: wrong strategy, missing information, capability gap, or edge case</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                        <span className="text-xl font-bold text-purple-400">3</span>
                      </div>
                      <h4 className="font-semibold mb-2">Adapt</h4>
                      <p className="text-sm text-muted-foreground">Add the failing case to the golden set, then fix the prompt, tool, retrieval or effort setting</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="tips" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex flex-wrap items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                Practical Tips and Common Pitfalls <NewBadge kind="updated" />
              </h2>

              <div className="grid gap-6 md:grid-cols-2 mb-6">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      Do&apos;s
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FeatureList features={[
                      "Set effort per task; start low and raise it where the golden set shows errors",
                      "Have the agent write its plan before acting on multi-step work",
                      "Check each step with a real verifier (tests, schema, rule engine)",
                      "Use structured outputs for plan steps and tool arguments",
                      "Cache the stable prompt prefix to cut cost on repeated runs",
                      "Measure cost and latency per successful task"
                    ]} />
                  </CardContent>
                </Card>

                <Card className="border-red-500/20 bg-red-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      Don&apos;ts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don&apos;t run max effort on every call</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don&apos;t skip hop limits and budgets</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don&apos;t treat thinking summaries as the audit record; log tool calls and policy decisions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Steer with effort and prompting; sampling knobs (temperature, top_p) only on open-weight or legacy models. Anthropic removed them in API version 2026-10-21</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">-</span>
                        <span>Don&apos;t escalate on model-reported confidence</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-cyan-500/20 bg-cyan-500/5 mb-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Latency and Accuracy Targets</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Set targets from your golden set and baseline, not from generic tiers. Multi-step agents with thinking take seconds
                  to minutes per task; decide per use case whether a person is waiting on the answer.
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
                      "Effort set per task type",
                      "Hop limit, budget and timeout in place",
                      "Checkpoints for long-running tasks",
                      "Tool calls and policy decisions logged"
                    ]} />
                    <FeatureList features={[
                      "Step outputs validated by a checker",
                      "Observable escalation triggers defined",
                      "Escalation path to humans",
                      "Metrics: success rate, cost per task, retries"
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
