import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Link } from "wouter";
import { 
  Bot, Brain, Wrench, Database, FileText, Users, ArrowRight, Network, Code, 
  Zap, MessageSquare, Target, CheckCircle, AlertTriangle, Shield, BarChart3,
  GitBranch, Lightbulb, Route, Scale
} from "lucide-react";

const routingGuide = [
  { situation: "Single domain, few tools, simple flows", recommended: "Single agent (tool-using, maybe reflection)" },
  { situation: "One domain but complex reasoning", recommended: "Single agent with ReAct / planning" },
  { situation: "Multiple distinct domains (e.g., news, quant, legal)", recommended: "Multi-agent with coordinator + specialists" },
  { situation: "Need clear separation of duties (maker/checker, risk)", recommended: "Multi-agent with evaluator / overseer" },
  { situation: "Many tools, different owners, complex workflows", recommended: "Multi-agent with orchestrator and router" },
  { situation: "Need per-role governance and independent releases", recommended: "Multi-agent with separately deployed agents" }
];

const corePatterns = [
  {
    name: "Orchestrator / Supervisor",
    icon: Network,
    description: "One agent plans and delegates to specialists.",
    bestFor: "Complex workflows decomposable into steps. Problems that require distinct domain experts (e.g., news, quant, reporting).",
    antiPattern: "Very simple flows that could be solved by a single tool-using agent."
  },
  {
    name: "Router",
    icon: Route,
    description: "An agent routes each request to the best specialist.",
    bestFor: "Many independent specialists exist and you want a single entry point.",
    antiPattern: "Requests that need multiple specialists to collaborate."
  },
  {
    name: "Maker-Checker / Evaluator",
    icon: Scale,
    description: "One agent produces, another validates.",
    bestFor: "Legal, compliance, finance, and safety-critical domains.",
    antiPattern: "Low-stakes content where validation overhead isn't justified."
  },
  {
    name: "Message Bus",
    icon: MessageSquare,
    description: "Agents communicate via structured messages on a central bus.",
    bestFor: "Decoupled agents running in different services or clouds. Strong observability and replay needs.",
    antiPattern: "Simple, tightly-coupled agent pairs."
  }
];

const failureModes = [
  {
    mode: "Ping-pong loops between agents",
    mitigation: "Max hop counts, explicit termination rules, correlation checks."
  },
  {
    mode: "Conflicting outputs from agents",
    mitigation: "Evaluator/judge agent with tie-breaking rules; clear source precedence."
  },
  {
    mode: "Orchestrator becomes a new \"god agent\"",
    mitigation: "Keep orchestrator focused on coordination, push domain logic into specialists."
  },
  {
    mode: "Unbounded fan-out / cost explosions",
    mitigation: "Limits on parallel calls per request, cost budgets per task, caching."
  }
];

const bestPracticesChecklist = [
  "2-3 specialized agents, each with one responsibility",
  "One orchestrator with a well-specified system prompt for planning and delegation",
  "Clear, structured message formats (including correlation IDs)",
  "Parallel execution for independent tasks; sequential for dependent ones",
  "Per-agent and per-conversation logging, tracing, and metrics",
  "Role-based access to tools (who can read vs write; who can approve)",
  "Explicit criteria for when to fall back (e.g., escalate to human, retry, or change strategy)"
];

const useCaseArchitecture = [
  { name: "Front-End Application", desc: "User interface for analyst queries", icon: Users },
  { name: "Gateway", desc: "Authenticates and routes requests", icon: Shield },
  { name: "Orchestrator Agent", desc: "Coordinates specialized agents and overall workflow", icon: Network },
  { name: "News Agent", desc: "Gathers real-time news and sentiment", icon: FileText },
  { name: "Financial KB / RAG", desc: "Retrieves SEC filings and financial reports", icon: Database },
  { name: "Quant Analysis Agent", desc: "Performs financial calculations and modeling", icon: BarChart3 },
  { name: "Report Writer Agent", desc: "Generates the final research report", icon: FileText }
];

const workflowSteps = [
  { step: "Query", desc: "Analyst asks: \"Generate a report on the financial health and market outlook for Company X.\"" },
  { step: "Orchestration", desc: "Orchestrator creates a plan: Get news (News Agent), Analyze earnings (Quant Agent), Synthesize report (Report Writer)." },
  { step: "Parallel Execution", desc: "News Agent searches for articles and computes sentiment. Quant Agent retrieves financials and calculates P/E, debt-to-equity, etc." },
  { step: "Synthesis", desc: "Orchestrator collects structured outputs from both agents." },
  { step: "Generation", desc: "Report Writer Agent generates a coherent, human-readable research report." },
  { step: "Delivery", desc: "Final report is delivered to the analyst through the front-end application." }
];

export default function MultiAgent() {
  return (
    <PageLayout>
      <ContentPage
        title="Multi-Agent Systems"
        subtitle="Building collaborative agent architectures where specialized agents work together to solve complex problems."
        badge="Core Agent Concepts"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/multi-agent" },
          { label: "Multi-Agent Systems", href: "/architecture/multi-agent" },
        ]}
      >
        <p className="text-muted-foreground mb-8">
          Multi-agent systems are architectures where multiple specialized agents collaborate under coordination to solve problems that are too complex, risky, or cross-domain for a single agent.
        </p>

        <TLDRBox points={[
          "Multi-agent systems use specialized agents that collaborate on complex problems",
          "Start with 2-3 agents with clear, single responsibilities before adding complexity",
          "The orchestrator's system prompt is critical; invest time crafting coordination instructions",
          "Use parallel workflows for independent tasks, sequential for dependent tasks or approvals"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-400" />
            When to Choose Multi-Agent vs Single-Agent
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this table to decide whether to stay with a single agent or move to a multi-agent design.
          </p>

          <Card className="border-border/50 mb-6">
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-routing-guide">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Situation / Requirement</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Recommended Pattern</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routingGuide.map((row, idx) => (
                      <tr key={idx} className="border-b border-border/30 last:border-0">
                        <td className="py-3 px-4 text-muted-foreground">{row.situation}</td>
                        <td className="py-3 px-4">
                          <Badge variant={row.recommended.includes("Multi-agent") ? "default" : "secondary"} className="text-xs">
                            {row.recommended}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-purple-400 mt-1" />
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Principle:</strong> Start with a single agent; move to multi-agent when complexity, specialization, or governance requirements justify the additional overhead.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Network className="w-6 h-6 text-blue-400" />
            Core Multi-Agent Patterns
          </h2>
          <p className="text-muted-foreground mb-6">
            These patterns reflect how real-world multi-agent systems are commonly structured.
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-8">
            {corePatterns.map((pattern) => (
              <Card key={pattern.name} className="border-border/50" data-testid={`card-pattern-${pattern.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                      <pattern.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    {pattern.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{pattern.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground"><strong className="text-foreground">Best for:</strong> {pattern.bestFor}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-3 h-3 text-orange-400 mt-1 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground"><strong className="text-foreground">Anti-pattern:</strong> {pattern.antiPattern}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Tabs defaultValue="usecase" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 mb-6" data-testid="multi-agent-tabs">
            <TabsTrigger value="usecase" data-testid="tab-usecase">Use Case Example</TabsTrigger>
            <TabsTrigger value="implementation" data-testid="tab-implementation">Implementation</TabsTrigger>
            <TabsTrigger value="messagebus" data-testid="tab-messagebus">Message Bus</TabsTrigger>
            <TabsTrigger value="other" data-testid="tab-other">Other Patterns</TabsTrigger>
          </TabsList>

          <TabsContent value="usecase">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Use Case: Investment Research Agent (ABC Bank)</h3>
              <p className="text-muted-foreground mb-6">
                A multi-agent system for investment research at a fictional "ABC Bank."
              </p>

              <h4 className="font-medium mb-4">Architecture Components</h4>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {useCaseArchitecture.map((comp) => (
                  <Card key={comp.name} className="border-border/50">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <comp.icon className="w-4 h-4 text-purple-400" />
                        <span className="font-medium text-sm">{comp.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{comp.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h4 className="font-medium mb-4">Workflow: Collaborative Process</h4>
              <div className="space-y-3">
                {workflowSteps.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-lg border border-border/50 bg-muted/30">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{item.step}</h5>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="implementation">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Specialist Agents (Implementation)</h3>
              <p className="text-muted-foreground mb-6">
                Define specialized agents with focused capabilities and custom tools.
              </p>

              <Card className="border-border/50 mb-6">
                <CardContent className="pt-6">
                  <pre className="text-xs overflow-x-auto bg-muted/50 p-4 rounded-lg">
{`from strands import Agent, tool
from strands.models import BedrockModel

# News Agent - Gathers market news and sentiment
@tool
def search_news(company: str, days: int = 7) -> dict:
    """Search recent news articles for a company."""
    return {
        "articles": [...],
        "sentiment_score": 0.72,
        "key_events": ["earnings_beat", "new_product_launch"]
    }

news_agent = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are a financial news analyst.
    Gather and summarize relevant news for investment research.
    Focus on market-moving events and sentiment analysis.""",
    tools=[search_news]
)

# Quant Analysis Agent - Financial calculations
@tool
def get_financials(ticker: str) -> dict:
    """Retrieve financial data from SEC filings."""
    return {
        "pe_ratio": 25.4,
        "debt_to_equity": 0.45,
        "revenue_growth": 0.18,
        "eps": 4.52
    }

quant_agent = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are a quantitative financial analyst.
    Analyze financial data and calculate valuation metrics.
    Provide data-driven investment recommendations.""",
    tools=[get_financials]
)`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/30 bg-yellow-500/5 mb-8">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Implementation tip:</strong> Start with 2-3 specialized agents before adding more; each should have a clear, single responsibility.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold mb-4 text-foreground">Orchestrator Agent as Coordinator</h3>
              <p className="text-muted-foreground mb-6">
                Wrap specialist agents as tools that the orchestrator can call.
              </p>

              <Card className="border-border/50 mb-6">
                <CardContent className="pt-6">
                  <pre className="text-xs overflow-x-auto bg-muted/50 p-4 rounded-lg">
{`@tool
def delegate_to_news_agent(company: str, query: str) -> str:
    """Delegate news gathering to the News Agent."""
    result = news_agent(f"Research news for {company}: {query}")
    return result.message

@tool
def delegate_to_quant_agent(ticker: str, analysis_type: str) -> str:
    """Delegate financial analysis to the Quant Agent."""
    result = quant_agent(f"Analyze {ticker}: {analysis_type}")
    return result.message

# Orchestrator Agent
orchestrator = Agent(
    model=BedrockModel("anthropic.claude-sonnet-4-20250514"),
    system_prompt="""You are an investment research orchestrator.
    
    When asked to research a company:
    1. First delegate to the news agent for market sentiment.
    2. Then delegate to the quant agent for financial analysis.
    3. Finally delegate to the report agent to synthesize findings.
    
    Coordinate the workflow efficiently and ensure quality output.""",
    tools=[
        delegate_to_news_agent,
        delegate_to_quant_agent,
        delegate_to_report_agent
    ]
)`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/30 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-1" />
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Implementation tip:</strong> Treat specialists as tools from the orchestrator's perspective.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Invest heavily in the orchestrator system prompt; this is where complex reasoning and coordination instructions live.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="messagebus">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Message Bus & Agent Messaging Pattern</h3>
              <p className="text-muted-foreground mb-6">
                For larger systems, agents often communicate via a message bus using structured messages.
              </p>

              <div className="grid gap-4 md:grid-cols-2 mb-6">
                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Best For</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                        <span>Decoupled agents running in different services or clouds</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-blue-400 mt-1 flex-shrink-0" />
                        <span>Strong observability and replay needs (compliance, debugging)</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Key Concepts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentMessage</strong> - Structured requests between agents</li>
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentResponse</strong> - Standardized responses</li>
                      <li className="text-sm text-muted-foreground"><strong className="text-foreground">AgentMessageBus</strong> - Central coordinator for messages and responses</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground">
                    The message bus pattern illustrates registration of agent handlers, sending messages with correlation_id, and retrieving the full conversation for a given correlation_id. This can later be backed by Kafka, EventBridge, or other event systems for production.
                  </p>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          <TabsContent value="other">
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Other Multi-Agent Patterns (Conceptual)</h3>
              <p className="text-muted-foreground mb-6">
                Additional patterns for specific use cases:
              </p>

              <div className="space-y-4">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Route className="w-5 h-5 text-blue-400" />
                      Router Pattern
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A router agent chooses which specialist to call based on intent/domain (e.g., billing vs tech support). Useful when many independent specialists exist and you want a single entry point.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Scale className="w-5 h-5 text-green-400" />
                      Maker-Checker / Evaluator Pattern
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Maker agent produces output; checker agent validates against policy or quality criteria before finalization. Common in legal, compliance, finance, and safety-critical domains.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-400" />
                      Debate / Swarm Pattern
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Multiple agents propose answers or plans; a judge agent selects or synthesizes the final result. Suitable for complex, ambiguous reasoning tasks where diverse perspectives are helpful.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-400" />
            Common Failure Modes & Mitigations
          </h2>
          <p className="text-muted-foreground mb-6">
            Multi-agent systems introduce new ways to fail; call them out explicitly.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {failureModes.map((item, idx) => (
              <Card key={idx} className="border-orange-500/20 bg-orange-500/5">
                <CardContent className="pt-6">
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    {item.mode}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Mitigation:</strong> {item.mitigation}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Best Practices Checklist
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this as a design checklist when building multi-agent systems.
          </p>

          <Card className="border-green-500/30 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="grid gap-3 md:grid-cols-2">
                {bestPracticesChecklist.map((practice, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{practice}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <ArrowRight className="w-6 h-6 text-purple-400" />
            Where to Go Next
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/architecture/single-agent">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Single-Agent Design</h4>
                  <p className="text-sm text-muted-foreground">
                    If your use case is simpler or early-stage, review single-agent patterns and start there.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/architecture/gateways">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Gateway Patterns</h4>
                  <p className="text-sm text-muted-foreground">
                    For integration and front-door concerns, explore gateway patterns.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/implementation/security">
              <Card className="border-border/50 hover-elevate cursor-pointer h-full">
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-2">Security & Guardrails</h4>
                  <p className="text-sm text-muted-foreground">
                    For safety and reliability, move into security and testing.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
