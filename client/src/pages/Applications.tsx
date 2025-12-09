import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Code, MessageSquare, Search, LineChart, Workflow, Headphones, Sparkles, Rocket, ExternalLink, Zap, RefreshCw } from "lucide-react";
import { SiGithub, SiJira, SiSlack } from "react-icons/si";

export default function Applications() {
  return (
    <PageLayout>
      <ContentPage
        title="AWS AI Applications"
        subtitle="Production-ready AI applications and services built on AWS's agentic AI platform."
        badge="Ready to Deploy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Applications", href: "/applications" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Flagship Applications</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="text-xl">Kiro IDE</CardTitle>
                    <Badge className="bg-purple-500/20 text-purple-300">Autonomous Agent</Badge>
                    <Badge variant="outline" className="text-xs">kiro.dev</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">The autonomous development agent that can work for days</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Kiro is AWS's flagship autonomous coding agent that can tackle complex multi-day development tasks with minimal human intervention. Unlike traditional copilots, Kiro can plan, execute, and iterate on entire features.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 mb-4">
                <div>
                  <h4 className="font-medium mb-3">Key Capabilities</h4>
                  <FeatureList features={[
                    "Autonomous multi-day task execution",
                    "Full project understanding and navigation",
                    "Automatic testing and debugging",
                    "Code review and refactoring",
                    "Documentation generation"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Integrations</h4>
                  <div className="flex flex-wrap gap-3 mb-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/50 border border-border/50">
                      <SiGithub className="w-4 h-4" />
                      <span className="text-sm">GitHub</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/50 border border-border/50">
                      <SiJira className="w-4 h-4 text-blue-400" />
                      <span className="text-sm">Jira</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/50 border border-border/50">
                      <SiSlack className="w-4 h-4 text-purple-400" />
                      <span className="text-sm">Slack</span>
                    </div>
                  </div>
                  <FeatureList features={[
                    "Pull request automation",
                    "Issue tracking sync",
                    "Team notifications"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Amazon Quick Suite</h2>
          <p className="text-muted-foreground mb-6">
            A comprehensive suite of AI-powered productivity tools for enterprise users.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                  Quick Chat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Enterprise conversational AI assistant with deep business context.
                </p>
                <FeatureList features={[
                  "Natural language Q&A",
                  "Document understanding",
                  "Multi-turn conversations"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="w-5 h-5 text-cyan-400" />
                  Quick Research
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  AI-powered research assistant for deep analysis and insights.
                </p>
                <FeatureList features={[
                  "Multi-source research",
                  "Automated summarization",
                  "Citation tracking"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <LineChart className="w-5 h-5 text-green-400" />
                  Quick Sight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  AI-enhanced business intelligence and data visualization.
                </p>
                <FeatureList features={[
                  "Natural language queries",
                  "Auto-generated dashboards",
                  "Insight recommendations"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-yellow-500/30 bg-yellow-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-yellow-400" />
                  Quick Flows
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Visual workflow builder for automated business processes.
                </p>
                <FeatureList features={[
                  "No-code automation",
                  "AI decision nodes",
                  "Integration connectors"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-400" />
                  Quick Automate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Task automation with intelligent scheduling and execution.
                </p>
                <FeatureList features={[
                  "Scheduled task runs",
                  "Event-triggered actions",
                  "Cross-app automation"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Enterprise Transformation Tools</h2>
          
          <div className="space-y-6">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">AWS Transform Custom</CardTitle>
                    <Badge className="mt-1 bg-emerald-500/20 text-emerald-300">10-100x Faster Migration</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Any code-to-code migration powered by AI. Transform legacy codebases to modern stacks 10-100x faster than manual refactoring.
                </p>
                
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <h4 className="font-medium mb-3">Supported Migrations</h4>
                    <FeatureList features={[
                      "Angular to React",
                      "VBA to Python",
                      "Bash to Rust",
                      "COBOL to Java",
                      "Legacy to Modern"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Features</h4>
                    <FeatureList features={[
                      "Automated code analysis",
                      "Semantic preservation",
                      "Test generation",
                      "Documentation sync"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Benefits</h4>
                    <FeatureList features={[
                      "Reduced migration risk",
                      "Consistent code quality",
                      "Faster time-to-value",
                      "Lower total cost"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-pink-500/30 bg-pink-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Amazon Connect</CardTitle>
                    <Badge className="mt-1 bg-pink-500/20 text-pink-300">AI Contact Center</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  AI-powered contact center with intelligent routing, real-time transcription, and agent assistance.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <FeatureList features={[
                    "Intelligent call routing",
                    "Real-time sentiment analysis",
                    "Automated call summaries",
                    "Agent coaching suggestions"
                  ]} />
                  <FeatureList features={[
                    "Multi-channel support",
                    "CRM integration",
                    "Quality monitoring",
                    "Workforce optimization"
                  ]} />
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-amber-500/30 bg-amber-500/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Nova Forge</CardTitle>
                    <Badge className="mt-1 bg-amber-500/20 text-amber-300">Custom Frontier Models</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Build custom frontier models tailored to your enterprise needs. Starting at $100K/year for dedicated model training and hosting.
                </p>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-3">What You Get</h4>
                    <FeatureList features={[
                      "Custom model training on your data",
                      "Dedicated inference infrastructure",
                      "Enterprise SLA guarantees",
                      "AWS engineering support"
                    ]} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Use Cases</h4>
                    <FeatureList features={[
                      "Domain-specific language models",
                      "Proprietary knowledge encoding",
                      "Specialized reasoning tasks",
                      "Competitive differentiation"
                    ]} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-purple-400 font-bold">1</span>
                  </div>
                  <h4 className="font-medium mb-2">Choose Your Tool</h4>
                  <p className="text-sm text-muted-foreground">Select the application that matches your use case</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-400 font-bold">2</span>
                  </div>
                  <h4 className="font-medium mb-2">Configure Access</h4>
                  <p className="text-sm text-muted-foreground">Set up SSO and permissions for your team</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-green-400 font-bold">3</span>
                  </div>
                  <h4 className="font-medium mb-2">Start Building</h4>
                  <p className="text-sm text-muted-foreground">Deploy and scale with AWS infrastructure</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
