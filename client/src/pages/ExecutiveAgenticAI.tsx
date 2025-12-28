import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Bot, CheckCircle2, ArrowLeft, Lightbulb, AlertTriangle, 
  Brain, Target, Workflow, Zap, Shield, Eye, Users,
  ArrowRight, Calculator, Briefcase, Factory, Server, TrendingUp
} from "lucide-react";

const agentVsToolComparison = [
  { aspect: "Input", tool: "You provide specific data or request", agent: "You describe a goal or outcome" },
  { aspect: "Process", tool: "Fixed algorithm, single operation", agent: "Dynamic planning, multi-step execution" },
  { aspect: "Decision Making", tool: "None - follows exact instructions", agent: "Reasons about options, chooses approach" },
  { aspect: "Adaptability", tool: "None - same input = same output", agent: "Adjusts strategy based on intermediate results" },
  { aspect: "Tool Use", tool: "Is the tool", agent: "Uses multiple tools as needed" },
  { aspect: "Example", tool: "Calculator: 2+2 = 4", agent: "Accountant: 'Minimize my tax liability'" }
];

const businessTransformations = [
  {
    domain: "Supply Chain Management",
    before: "Manual demand forecasting, reactive inventory management, human coordination across suppliers",
    after: "Autonomous agents monitor global signals, predict demand shifts, negotiate with suppliers, and rebalance inventory in real-time",
    impact: "40% reduction in stockouts, 25% lower inventory costs, 24/7 optimization",
    icon: Factory
  },
  {
    domain: "IT Operations (AIOps)",
    before: "Alert fatigue, manual incident response, reactive problem-solving, weekend on-call rotations",
    after: "Self-healing systems detect anomalies, diagnose root causes, implement fixes, and learn from past incidents autonomously",
    impact: "70% faster incident resolution, 50% fewer human escalations, predictive prevention",
    icon: Server
  },
  {
    domain: "Customer Service",
    before: "Scripted chatbots, human escalation for complex issues, siloed customer data",
    after: "Agents understand context, access all systems, take actions (refunds, changes), and handle 80% of inquiries end-to-end",
    impact: "60% cost reduction, 24/7 availability, consistent quality, higher CSAT",
    icon: Users
  },
  {
    domain: "Financial Operations",
    before: "Monthly close takes weeks, manual reconciliation, spreadsheet-based analysis",
    after: "Agents reconcile transactions continuously, flag anomalies, generate reports, and prepare audit documentation",
    impact: "80% faster month-end close, real-time financial visibility, reduced errors",
    icon: TrendingUp
  },
  {
    domain: "Research & Analysis",
    before: "Analysts spend days gathering data, reading reports, synthesizing findings",
    after: "Research agents scan thousands of sources, extract insights, synthesize findings, and generate reports with citations",
    impact: "10x faster research, broader coverage, consistent methodology",
    icon: Brain
  }
];

const governanceRisks = [
  {
    risk: "Emergent Behavior",
    description: "Agents may develop unexpected strategies to achieve goals. An agent optimizing for customer satisfaction might offer unauthorized discounts. An agent minimizing costs might cut corners on quality.",
    mitigation: "Define explicit constraints and boundaries. Monitor for goal-specification gaming. Regular audits of agent decision patterns.",
    severity: "High"
  },
  {
    risk: "Lack of Direct Control",
    description: "Unlike traditional software, you can't predict exactly what an agent will do. Each situation may produce different actions. Debugging is harder—you're debugging reasoning, not code.",
    mitigation: "Implement action logging and audit trails. Set up approval gates for high-stakes decisions. Maintain human override capabilities.",
    severity: "High"
  },
  {
    risk: "Accountability Gaps",
    description: "When an agent makes a mistake, who is responsible? The agent designer? The deploying company? The supervisor who approved? Traditional liability frameworks weren't built for autonomous systems.",
    mitigation: "Establish clear accountability frameworks. Document decision authority and escalation paths. Work with legal to define liability.",
    severity: "Critical"
  },
  {
    risk: "Cascading Failures",
    description: "Agents often work together in multi-agent systems. One agent's error can propagate. A supply chain agent's bad prediction → inventory agent overorders → finance agent approves payment → cash flow crisis.",
    mitigation: "Implement circuit breakers between agents. Set thresholds for human review. Design graceful degradation paths.",
    severity: "High"
  },
  {
    risk: "Security Vulnerabilities",
    description: "Agents with access to systems and tools create new attack surfaces. Prompt injection attacks can hijack agent behavior. Malicious actors may try to manipulate agent reasoning.",
    mitigation: "Apply security controls to agent permissions. Monitor for anomalous behavior. Regular security audits of agent systems.",
    severity: "Critical"
  }
];

const governanceFramework = [
  {
    pillar: "Real-Time Monitoring",
    description: "Continuous observation of agent actions, decisions, and outcomes",
    practices: [
      "Dashboard showing all agent actions in real-time",
      "Anomaly detection for unusual patterns",
      "Performance metrics tracking (accuracy, cost, speed)",
      "Alert system for policy violations"
    ]
  },
  {
    pillar: "Human-in-the-Loop (HITL)",
    description: "Strategic insertion of human judgment for critical decisions",
    practices: [
      "Define decision categories requiring human approval",
      "Set dollar thresholds for autonomous action",
      "Require human confirmation for irreversible actions",
      "Enable human override at any point"
    ]
  },
  {
    pillar: "Guardrails & Boundaries",
    description: "Hard limits on agent behavior regardless of goal",
    practices: [
      "Maximum transaction amounts per action",
      "Prohibited action categories (e.g., no customer data deletion)",
      "Rate limits on external communications",
      "Sandbox testing before production deployment"
    ]
  },
  {
    pillar: "Audit & Accountability",
    description: "Complete traceability of agent decisions",
    practices: [
      "Immutable logs of all agent reasoning",
      "Decision attribution to specific agents",
      "Regular review of agent decision patterns",
      "Post-incident analysis capability"
    ]
  }
];

export default function ExecutiveAgenticAI() {
  return (
    <PageLayout>
      <ContentPage
        badge="Book 5 - Chapter 70.5"
        title="Agentic AI & Autonomous Systems for Executives"
        description="Understand AI agents that reason, plan, and act autonomously—and the new governance challenges they create."
        gradientColors="from-rose-500 to-pink-500"
      >
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Link href="/executive/book5">
              <Button variant="outline" size="sm" data-testid="button-back-book5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Book 5
              </Button>
            </Link>
          </div>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-rose-400" />
                Section 1: What are AI Agents?
              </CardTitle>
              <CardDescription>Understanding the leap from AI tools to autonomous AI agents</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-rose-500/20" data-testid="card-agent-definition">
            <CardContent className="pt-6 space-y-6">
              <div className="p-6 rounded-lg bg-gradient-to-r from-rose-500/10 to-pink-500/10 border border-rose-500/20">
                <h3 className="text-lg font-semibold text-foreground mb-4">The Calculator vs. Accountant Analogy</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg bg-background/50 border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Calculator className="w-5 h-5 text-blue-400" />
                      <h4 className="font-medium text-foreground">Traditional AI: The Calculator</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      You give it specific inputs, it performs a specific operation, it returns a specific output. 
                      It does exactly what you ask, nothing more.
                    </p>
                    <p className="text-sm text-muted-foreground italic">
                      "Calculate 2 + 2" → "4"
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="w-5 h-5 text-rose-400" />
                      <h4 className="font-medium text-foreground">Agentic AI: The Accountant</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      You describe a goal, they figure out how to achieve it. They gather information, 
                      make decisions, use tools, and adapt their approach based on what they find.
                    </p>
                    <p className="text-sm text-muted-foreground italic">
                      "Minimize my tax liability" → researches deductions, analyzes finances, prepares strategy, files returns
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Key Differences: Tool vs. Agent</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-4 font-medium text-foreground">Aspect</th>
                        <th className="text-left py-2 px-4 font-medium text-blue-400">Tool (Calculator)</th>
                        <th className="text-left py-2 px-4 font-medium text-rose-400">Agent (Accountant)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agentVsToolComparison.map((row, idx) => (
                        <tr key={idx} className="border-b border-border/50">
                          <td className="py-2 px-4 font-medium text-foreground">{row.aspect}</td>
                          <td className="py-2 px-4 text-muted-foreground">{row.tool}</td>
                          <td className="py-2 px-4 text-muted-foreground">{row.agent}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background/50 border border-border">
                <h4 className="font-medium text-foreground mb-3">The Technical Definition</h4>
                <p className="text-sm text-muted-foreground">
                  <strong>AI Agents</strong> are systems that can <span className="text-rose-400 font-medium">perceive</span> their environment, 
                  <span className="text-rose-400 font-medium"> reason</span> about goals and constraints, 
                  <span className="text-rose-400 font-medium"> plan</span> multi-step sequences of actions, 
                  <span className="text-rose-400 font-medium"> execute</span> those actions using tools, and 
                  <span className="text-rose-400 font-medium"> learn</span> from the results to improve future performance—all with 
                  <span className="text-rose-400 font-medium"> minimal human intervention</span>.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20 bg-gradient-to-r from-green-500/10 to-emerald-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-green-400" />
                Section 2: The Opportunity—From Automation to Autonomy
              </CardTitle>
              <CardDescription>How agents transform business processes beyond traditional automation</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {businessTransformations.map((transform, idx) => {
              const Icon = transform.icon;
              return (
                <Card key={idx} className="border-green-500/20" data-testid={`transform-card-${idx}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-lg">{transform.domain}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <h4 className="font-medium text-muted-foreground mb-2 text-sm">Before (Traditional Automation)</h4>
                        <p className="text-sm text-foreground">{transform.before}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                        <h4 className="font-medium text-green-400 mb-2 text-sm">After (Agentic AI)</h4>
                        <p className="text-sm text-foreground">{transform.after}</p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-background/50 border border-border flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-400 shrink-0" />
                      <span className="text-sm"><span className="font-medium text-foreground">Business Impact:</span> <span className="text-muted-foreground">{transform.impact}</span></span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Section 3: The Risk—New Governance Challenges
              </CardTitle>
              <CardDescription>Autonomous systems create risks that traditional IT governance wasn't designed to handle</CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4">
            {governanceRisks.map((risk, idx) => (
              <Card key={idx} className="border-amber-500/20" data-testid={`risk-card-${idx}`}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                      {risk.risk}
                    </CardTitle>
                    <Badge className={
                      risk.severity === "Critical" ? "bg-red-500/20 text-red-300" : "bg-amber-500/20 text-amber-300"
                    }>{risk.severity}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <h4 className="font-medium text-amber-400 mb-2 text-sm">The Challenge</h4>
                    <p className="text-sm text-muted-foreground">{risk.description}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <h4 className="font-medium text-green-400 mb-2 text-sm">Mitigation Strategy</h4>
                    <p className="text-sm text-muted-foreground">{risk.mitigation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-purple-500/20" data-testid="card-governance-framework">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" />
                The Agentic AI Governance Framework
              </CardTitle>
              <CardDescription>Four pillars for governing autonomous AI systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {governanceFramework.map((pillar, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/50 border border-border">
                    <h4 className="font-medium text-purple-400 mb-2 flex items-center gap-2">
                      {idx === 0 && <Eye className="w-4 h-4" />}
                      {idx === 1 && <Users className="w-4 h-4" />}
                      {idx === 2 && <Shield className="w-4 h-4" />}
                      {idx === 3 && <Target className="w-4 h-4" />}
                      {pillar.pillar}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">{pillar.description}</p>
                    <ul className="space-y-1">
                      {pillar.practices.map((practice, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-1 shrink-0" />
                          {practice}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 to-violet-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Workflow className="w-5 h-5 text-indigo-400" />
                Section 4: Deep Dive into Agentic AI
              </CardTitle>
              <CardDescription>Ready to go deeper? Explore our comprehensive Agentic AI curriculum</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                This chapter provides an executive overview of agentic AI systems. For a comprehensive deep dive into 
                building, deploying, and governing agentic systems, explore our dedicated <strong>Agentic AI Track</strong>.
              </p>
              
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Agent Architectures</h4>
                  <p className="text-sm text-muted-foreground">ReAct, Plan-and-Execute, Multi-Agent systems, and when to use each.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Tool Integration</h4>
                  <p className="text-sm text-muted-foreground">How agents use APIs, databases, code execution, and external services.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Memory Systems</h4>
                  <p className="text-sm text-muted-foreground">Short-term, long-term, and episodic memory for persistent agents.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Production Deployment</h4>
                  <p className="text-sm text-muted-foreground">Observability, testing, and operating agents at scale.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Human-in-the-Loop</h4>
                  <p className="text-sm text-muted-foreground">Design patterns for human oversight and intervention.</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <h4 className="font-medium text-foreground mb-2">Enterprise Frameworks</h4>
                  <p className="text-sm text-muted-foreground">LangChain, CrewAI, AutoGen, and enterprise-grade solutions.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/agentic">
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-violet-500" data-testid="button-agentic-track">
                    <Bot className="w-4 h-4 mr-2" />
                    Explore the Full Agentic AI Track
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/operations/hitl">
                  <Button variant="outline" className="w-full sm:w-auto" data-testid="button-hitl">
                    <Users className="w-4 h-4 mr-2" />
                    Human-in-the-Loop Workflows
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-500/20 bg-gradient-to-r from-rose-500/10 to-pink-500/10">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0" />
                <div>
                  <h4 className="font-medium text-foreground mb-2">Executive Takeaway</h4>
                  <p className="text-sm text-muted-foreground">
                    Agentic AI represents a fundamental shift from tools that assist to systems that act. The opportunity 
                    is transformational—agents can handle complex, multi-step processes that previously required significant 
                    human coordination. But this autonomy creates new risks: emergent behavior, accountability gaps, and 
                    cascading failures. Success requires new governance frameworks built on real-time monitoring, strategic 
                    human-in-the-loop intervention, explicit guardrails, and comprehensive audit capabilities. Start with 
                    well-bounded use cases, build governance muscle, then expand autonomy as trust is established.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ContentPage>
    </PageLayout>
  );
}
