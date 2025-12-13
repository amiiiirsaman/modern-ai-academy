import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TLDRBox from "@/components/TLDRBox";
import { Building, Cloud, Workflow, Bot, Clock, DollarSign, CheckCircle, AlertTriangle, Zap, Cog, Brain, FileCheck, Target, Layers, Settings } from "lucide-react";

const platforms = [
  {
    name: "AWS Bedrock",
    icon: "aws",
    category: "Cloud Platform",
    strengths: ["Foundation models (Claude, Titan, Llama)", "Knowledge Bases", "Guardrails", "AWS native integration"],
    limitations: ["AWS-specific", "Limited no-code options"],
    useCases: ["Enterprise chatbots", "Content generation", "Data analytics", "ITSM automation"],
    timeToFirst: "1-3 weeks",
    cost: "$$",
    learning: "2-4 weeks"
  },
  {
    name: "Azure AI",
    icon: "azure",
    category: "Cloud Platform",
    strengths: ["OpenAI integration", "M365/Dynamics integration", "AI Studio", "Prompt Flow"],
    limitations: ["Microsoft ecosystem focus", "Complex pricing"],
    useCases: ["Knowledge management", "Sales automation", "HR assistants", "Financial analysis"],
    timeToFirst: "1-3 weeks",
    cost: "$$",
    learning: "2-4 weeks"
  },
  {
    name: "Salesforce Agentforce",
    icon: "salesforce",
    category: "CRM Platform",
    strengths: ["CRM native", "Data Cloud integration", "Pre-built agents (Sales, Service, Marketing)", "Einstein AI"],
    limitations: ["Salesforce-only", "Premium pricing", "Limited customization outside CRM"],
    useCases: ["Sales agents", "Service agents", "Marketing agents"],
    timeToFirst: "1-3 weeks",
    cost: "$$$",
    learning: "2-4 weeks"
  },
  {
    name: "UiPath",
    icon: "uipath",
    category: "RPA Platform",
    strengths: ["Document Understanding (90%+ accuracy)", "Process Mining", "Action Center", "Specialized AI skills"],
    limitations: ["$5K-20K/robot/year", "Steeper learning curve (2-4 weeks basic, 3-6 months advanced)"],
    useCases: ["Invoice processing (70-90% STP)", "Customer onboarding (50-70% time reduction)", "IT support (40-60% ticket reduction)"],
    timeToFirst: "2-6 weeks",
    cost: "$$$",
    learning: "4-8 weeks"
  },
  {
    name: "n8n",
    icon: "n8n",
    category: "Workflow Platform",
    strengths: ["Self-hosted ($0 software)", "Visual + code builder", "500+ integrations", "Open source"],
    limitations: ["Limited enterprise features", "Manual scaling"],
    useCases: ["Customer support (50-70% deflection)", "Data pipelines (90%+ reliability)", "DevOps (40-60% incident response reduction)"],
    timeToFirst: "3-7 days",
    cost: "$",
    learning: "1-2 weeks"
  },
  {
    name: "Copilot Studio",
    icon: "copilot",
    category: "Low-Code Platform",
    strengths: ["Pure no-code", "M365 integration", "Fastest time to value", "Power Platform"],
    limitations: ["Microsoft ecosystem", "Limited for complex logic"],
    useCases: ["FAQ bots", "HR support", "IT helpdesk"],
    timeToFirst: "1-2 days",
    cost: "$$",
    learning: "1-2 days"
  },
  {
    name: "Pega",
    icon: "pega",
    category: "Enterprise Platform",
    strengths: ["Case Management", "Decisioning Engine", "Robotic Automation", "Low-code development"],
    limitations: ["High complexity", "12-24 week learning curve", "Enterprise pricing"],
    useCases: ["Claims processing", "Customer service", "Loan origination", "Healthcare workflows"],
    timeToFirst: "4-12 weeks",
    cost: "$$$$",
    learning: "12-24 weeks"
  }
];

const pegaCapabilities = {
  caseManagement: [
    { name: "Case Lifecycle", desc: "End-to-end process orchestration with stages, steps, and assignments", benefit: "40-60% process efficiency" },
    { name: "Dynamic Case Types", desc: "Templates for reusable case patterns across the enterprise", benefit: "Faster deployment" },
    { name: "SLA Management", desc: "Built-in service level tracking with escalation and alerts", benefit: "99%+ SLA compliance" },
    { name: "Work Queues", desc: "Intelligent work distribution based on skills, availability, urgency", benefit: "30% productivity gain" }
  ],
  decisioning: [
    { name: "Decision Hub", desc: "Centralized business rules management with AI augmentation", benefit: "Real-time decisions" },
    { name: "Predictive Models", desc: "Machine learning models for next-best-action and propensity", benefit: "20-40% conversion lift" },
    { name: "Adaptive Learning", desc: "Self-learning models that improve from outcomes", benefit: "Continuous optimization" },
    { name: "Decisioning Strategies", desc: "Visual strategy designer combining rules + AI + constraints", benefit: "Business user control" }
  ],
  roboticAutomation: [
    { name: "Attended RPA", desc: "Desktop robots assisting human workers in real-time", benefit: "50% task acceleration" },
    { name: "Unattended RPA", desc: "Autonomous robots handling high-volume repetitive tasks", benefit: "24/7 processing" },
    { name: "Email Bot", desc: "Intelligent email classification and routing with NLP", benefit: "70% email automation" },
    { name: "X-ray Vision", desc: "Screen data extraction from legacy applications", benefit: "Legacy integration" }
  ]
};

const quantitativeMetrics = [
  {
    category: "Development Time",
    metrics: [
      { platform: "Copilot Studio", value: "1-2 days" },
      { platform: "n8n", value: "3-7 days" },
      { platform: "AWS/Azure", value: "1-3 weeks" },
      { platform: "UiPath", value: "2-6 weeks" },
      { platform: "Pega", value: "4-12 weeks" },
      { platform: "Code Frameworks", value: "4-12 weeks" }
    ]
  },
  {
    category: "Learning Curve",
    metrics: [
      { platform: "Copilot Studio", value: "1-2 days" },
      { platform: "n8n", value: "1-2 weeks" },
      { platform: "AWS/Azure", value: "2-4 weeks" },
      { platform: "UiPath", value: "4-8 weeks" },
      { platform: "Pega", value: "12-24 weeks" }
    ]
  },
  {
    category: "Response Latency",
    metrics: [
      { platform: "n8n", value: "200ms-1s" },
      { platform: "AWS Bedrock", value: "300ms-1.5s" },
      { platform: "Azure AI", value: "400ms-2s" },
      { platform: "Copilot Studio", value: "500ms-2s" },
      { platform: "UiPath", value: "1-5s (document)" }
    ]
  }
];

const automationRates = [
  { useCase: "Customer Service", rate: "60-80%", desc: "Ticket deflection" },
  { useCase: "HR Queries", rate: "70-90%", desc: "Self-service resolution" },
  { useCase: "IT Support", rate: "50-70%", desc: "Automated resolution" },
  { useCase: "Invoice Processing", rate: "70-90%", desc: "Straight-through processing" },
  { useCase: "Claims Processing", rate: "50-70%", desc: "Automated handling" },
  { useCase: "Loan Processing", rate: "40-60%", desc: "End-to-end automation" }
];

export default function EnterprisePlatforms() {
  return (
    <PageLayout>
      <ContentPage
        title="Enterprise Agent Platforms"
        subtitle="Comprehensive comparison of enterprise platforms for building and deploying AI agents."
        badge="Chapter 21"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation" },
          { label: "Enterprise Platforms", href: "/implementation/platforms" },
        ]}
      >
        <TLDRBox points={[
          "Time to first agent: Copilot Studio (1-2 days), n8n (3-7 days), AWS/Azure (1-3 weeks), Pega (4-12 weeks)",
          "Cost: n8n self-hosted ($0 + infrastructure), Cloud platforms ($500-5K/month), Enterprise (UiPath/Pega $$$$)",
          "Pega excels at: Case Management, AI Decisioning (20-40% conversion lift), Robotic Automation (70% email automation)",
          "Platform selection: AWS → Bedrock, Microsoft → Azure/Copilot, CRM → Agentforce, Complex processes → Pega",
          "Hybrid approach: Start with one platform, prove value, expand based on use case requirements"
        ]} />

        <Tabs defaultValue="platforms" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="platforms" data-testid="tab-platforms">Platforms</TabsTrigger>
            <TabsTrigger value="pega" data-testid="tab-pega">Pega Deep Dive</TabsTrigger>
            <TabsTrigger value="metrics" data-testid="tab-metrics">Metrics</TabsTrigger>
            <TabsTrigger value="selection" data-testid="tab-selection">Selection Guide</TabsTrigger>
          </TabsList>
          
          <TabsContent value="platforms" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Building className="w-6 h-6 text-cyan-400" />
                Platform Comparison
              </h2>
              
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {platforms.map((platform) => (
                  <Card key={platform.name} className="border-border/50" data-testid={`card-platform-${platform.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <CardTitle className="text-lg">{platform.name}</CardTitle>
                        <Badge variant="outline">{platform.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold text-green-400 mb-1">Strengths</h4>
                          <div className="flex flex-wrap gap-1">
                            {platform.strengths.slice(0, 3).map((s) => (
                              <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-orange-400 mb-1">Limitations</h4>
                          <p className="text-xs text-muted-foreground">{platform.limitations.join(", ")}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50">
                          <div className="text-center">
                            <Clock className="w-4 h-4 mx-auto text-muted-foreground" />
                            <p className="text-xs font-medium">{platform.timeToFirst}</p>
                          </div>
                          <div className="text-center">
                            <DollarSign className="w-4 h-4 mx-auto text-muted-foreground" />
                            <p className="text-xs font-medium">{platform.cost}</p>
                          </div>
                          <div className="text-center">
                            <Bot className="w-4 h-4 mx-auto text-muted-foreground" />
                            <p className="text-xs font-medium">{platform.learning}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="pega" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Cog className="w-6 h-6 text-blue-400" />
                Pega Platform Deep Dive
              </h2>
              <p className="text-muted-foreground mb-6">
                Pega is a comprehensive enterprise platform combining Case Management, AI-powered Decisioning, and Robotic Process Automation for complex business workflows.
              </p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-green-400" />
                    Case Management
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Pega Case Management enables organizations to orchestrate complex, multi-step processes with full visibility and control.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {pegaCapabilities.caseManagement.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-pega-case-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-green-400">{item.benefit}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-400" />
                    Decisioning Engine
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Pega Decisioning Hub combines business rules with machine learning for intelligent, context-aware decisions at scale.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {pegaCapabilities.decisioning.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-pega-decision-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-purple-400">{item.benefit}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-cyan-400" />
                    Robotic Automation
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Pega Robotic Process Automation seamlessly integrates with case management to automate tasks across desktop and server environments.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {pegaCapabilities.roboticAutomation.map((item) => (
                      <Card key={item.name} className="border-border/50" data-testid={`card-pega-rpa-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <CardTitle className="text-base">{item.name}</CardTitle>
                            <Badge variant="outline" className="text-cyan-400">{item.benefit}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-blue-500/30 bg-blue-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-blue-400" />
                      When to Choose Pega
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-semibold text-sm text-green-400 mb-2">Ideal For</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />
                            Complex, long-running business processes
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />
                            Enterprises needing unified case + decision + RPA
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />
                            Financial services, insurance, healthcare
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 shrink-0 mt-1" />
                            Organizations with dedicated Pega teams
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-orange-400 mb-2">Consider Alternatives When</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />
                            Quick time-to-value is critical
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />
                            Limited budget for licensing and training
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />
                            Simple automation use cases
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-3 h-3 text-orange-400 shrink-0 mt-1" />
                            No existing Pega expertise in-house
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="metrics" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-purple-400" />
                Quantitative Comparison
              </h2>
              
              <div className="grid gap-6 md:grid-cols-3 mb-8">
                {quantitativeMetrics.map((cat) => (
                  <Card key={cat.category} className="border-border/50" data-testid={`card-metric-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{cat.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {cat.metrics.map((m) => (
                          <div key={m.platform} className="flex justify-between items-center">
                            <span className="text-sm">{m.platform}</span>
                            <Badge variant="outline">{m.value}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-4">Automation Rates by Use Case</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {automationRates.map((item) => (
                  <Card key={item.useCase} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-automation-${item.useCase.toLowerCase().replace(/\s+/g, '-')}`}>
                    <CardContent className="pt-6 text-center">
                      <p className="text-3xl font-bold text-cyan-400">{item.rate}</p>
                      <p className="font-medium">{item.useCase}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="selection" className="mt-6">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Workflow className="w-6 h-6 text-green-400" />
                Platform Selection Guide
              </h2>
              
              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Decision Factors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Existing Ecosystem:</strong> AWS → Bedrock, Microsoft → Azure/Copilot</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Technical Resources:</strong> No devs → Copilot Studio, Low-code → n8n</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Use Case:</strong> Documents → UiPath, CRM → Agentforce, General → AWS/Azure</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span><strong>Budget:</strong> Low → n8n, Medium → Cloud platforms, High → Enterprise suites</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Strategic Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Start small and scale: pilot one platform, prove value</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Standardize on 1-3 platforms to manage complexity</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Establish governance: standards, guidelines, cost management</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>Plan for hybrid: different platforms for different use cases</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-purple-500/30 bg-purple-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Future Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                      { trend: "Unified Marketplaces", desc: "Cross-vendor agent discovery via MCP/ACP" },
                      { trend: "AI-Powered Development", desc: "Meta-agents that build agents" },
                      { trend: "Vertical Platforms", desc: "Industry-specific solutions (healthcare, finance)" },
                      { trend: "Agentic Process Mining", desc: "Auto-discover and optimize processes" }
                    ].map((item) => (
                      <div key={item.trend} className="text-center">
                        <p className="font-semibold text-sm">{item.trend}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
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
