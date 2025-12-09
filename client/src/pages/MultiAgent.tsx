import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Bot, Brain, Wrench, Database, FileText, Users, ArrowRight, Network, Lightbulb } from "lucide-react";

export default function MultiAgent() {
  return (
    <PageLayout>
      <ContentPage
        title="Multi-Agent Systems"
        subtitle="Building collaborative agent architectures where specialized agents work together to solve complex problems."
        badge="Session 3: Multi-Agent Systems in Practice"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture", href: "/architecture/multi-agent" },
          { label: "Multi-Agent Systems", href: "/architecture/multi-agent" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">What are AI Agents?</h2>
          <p className="text-muted-foreground mb-6">
            Autonomous software systems that leverage AI to reason, plan, and complete tasks on behalf of humans or systems.
          </p>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-8">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">Core Components of an AI Agent</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Agent "Brain" (LLM)</h5>
                    <p className="text-sm text-muted-foreground">The core reasoning engine for understanding requests, formulating plans, and making decisions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Network className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Agent Orchestrator</h5>
                    <p className="text-sm text-muted-foreground">The central processing unit that receives prompts, coordinates tasks, and manages lifecycle</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mb-4 text-foreground">Three Fundamental Capabilities</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-400" />
                  Plan & Reason
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Break down complex goals into manageable steps, handle dependencies, and adapt based on new information.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-blue-400" />
                  Interact with Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connect to external systems, APIs, and data sources to go beyond internal knowledge and affect the real world.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="w-5 h-5 text-green-400" />
                  Store Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Remember previous conversations and learned information to inform future interactions and personalize over time.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">AWS Partner Ecosystem</h2>
          <p className="text-muted-foreground mb-6">
            A rapidly expanding ecosystem of partners providing agent-related solutions on the AWS Marketplace.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Pre-built Agents", desc: "Ready-to-deploy agents for specific business functions", examples: "Anthropic, Automation Anywhere, Karini" },
              { title: "Agent Tools", desc: "Specialized tools for new capabilities like web search", examples: "Brave, Confluent, Saviynt" },
              { title: "Agent Dev Solutions", desc: "Platforms simplifying agent building and deployment", examples: "Accenture, Agentforce, Lyzr" },
              { title: "Professional Services", desc: "Consulting for complex agent system design", examples: "Deloitte, Genpact, IBM" },
              { title: "Software Solutions", desc: "Enterprise software with embedded agentic capabilities", examples: "ServiceNow, Snowflake" },
            ].map((category) => (
              <Card key={category.title} className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{category.desc}</p>
                  <Badge variant="outline" className="text-xs">{category.examples}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Use Case: Investment Research Agent</h2>
          <p className="text-muted-foreground mb-6">
            A detailed walkthrough of a multi-agent system designed for investment research at a fictional "ABC Bank."
          </p>
          
          <Card className="border-border/50 mb-8">
            <CardContent className="pt-6">
              <h4 className="font-semibold mb-4">Multi-Agent Architecture Components</h4>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Users className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Front-End Application</h5>
                    <p className="text-xs text-muted-foreground">User interface for analyst queries</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Network className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Gateway</h5>
                    <p className="text-xs text-muted-foreground">Routes requests to appropriate agents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Bot className="w-5 h-5 text-orange-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Orchestrator Agent</h5>
                    <p className="text-xs text-muted-foreground">Coordinates all specialized agents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <FileText className="w-5 h-5 text-green-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">News Agent</h5>
                    <p className="text-xs text-muted-foreground">Gathers real-time news and sentiment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Database className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Financial KB</h5>
                    <p className="text-xs text-muted-foreground">RAG with SEC filings and reports</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Brain className="w-5 h-5 text-pink-400 mt-0.5" />
                  <div>
                    <h5 className="font-medium">Quant Analysis Agent</h5>
                    <p className="text-xs text-muted-foreground">Financial calculations and modeling</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-xl font-semibold mb-4 text-foreground">The Workflow: A Collaborative Process</h3>
          <div className="space-y-4">
            {[
              { step: 1, title: "Query", desc: "Analyst asks: 'Generate a report on the financial health and market outlook for Company X.'" },
              { step: 2, title: "Orchestration", desc: "Orchestrator Agent creates a plan: Get news (News Agent), analyze earnings (Quant Agent), synthesize report (Report Writer)." },
              { step: 3, title: "Parallel Execution", desc: "News Agent searches for articles; Quant Agent retrieves financials and calculates P/E ratio, debt-to-equity, revenue growth." },
              { step: 4, title: "Synthesis", desc: "Orchestrator collects structured outputs from both specialized agents." },
              { step: 5, title: "Generation", desc: "Report Writer Agent generates a coherent, human-readable research report." },
              { step: 6, title: "Delivery", desc: "Final report delivered to analyst through the front-end application." },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-purple-400">{item.step}</span>
                </div>
                <div>
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Best Practices</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Embrace Multi-Agent</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  For complex problems, don't build a single monolithic "god agent." Build smaller, specialized agents that are experts in a single domain. This makes them easier to build, test, and maintain.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Invest in the Orchestrator</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The key to a successful multi-agent system is a powerful orchestrator that can understand complex requests, break them into plans, and coordinate specialists. This is where complex reasoning happens.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
