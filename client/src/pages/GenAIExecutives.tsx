import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComparisonTable from "@/components/ComparisonTable";
import TLDRBox from "@/components/TLDRBox";
import { 
  Brain, TrendingUp, DollarSign, Shield, Users, 
  Target, Briefcase, CheckCircle2, AlertTriangle, Zap 
} from "lucide-react";

const roiComparisonData = [
  { useCase: "Customer Service", implementation: "3-6 months", costSavings: "30-50%", riskLevel: "Low", timeToValue: "Fast" },
  { useCase: "Content Generation", implementation: "1-3 months", costSavings: "40-60%", riskLevel: "Low", timeToValue: "Fast" },
  { useCase: "Code Assistance", implementation: "1-2 months", costSavings: "20-40%", riskLevel: "Low", timeToValue: "Fast" },
  { useCase: "Document Processing", implementation: "3-6 months", costSavings: "50-70%", riskLevel: "Medium", timeToValue: "Medium" },
  { useCase: "Knowledge Management", implementation: "6-12 months", costSavings: "25-40%", riskLevel: "Medium", timeToValue: "Medium" },
  { useCase: "Product Development", implementation: "6-12 months", costSavings: "15-30%", riskLevel: "Medium", timeToValue: "Slow" },
  { useCase: "R&D Acceleration", implementation: "12+ months", costSavings: "10-25%", riskLevel: "High", timeToValue: "Slow" },
];

const roiColumns = [
  { key: "useCase", label: "Use Case", sortable: true },
  { key: "implementation", label: "Implementation" },
  { key: "costSavings", label: "Cost Savings" },
  { key: "riskLevel", label: "Risk", type: "badge" as const },
  { key: "timeToValue", label: "Time to Value", type: "badge" as const },
];

const vendorComparisonData = [
  { vendor: "OpenAI", flagship: "GPT-5", enterprise: true, compliance: "SOC2, GDPR", pricing: "Per token", strength: "Versatility" },
  { vendor: "Anthropic", flagship: "Claude 4.5", enterprise: true, compliance: "SOC2, HIPAA", pricing: "Per token", strength: "Safety" },
  { vendor: "Google", flagship: "Gemini 3", enterprise: true, compliance: "Full suite", pricing: "Per token", strength: "Scale" },
  { vendor: "Microsoft", flagship: "Azure OpenAI", enterprise: true, compliance: "Full suite", pricing: "Per token", strength: "Integration" },
  { vendor: "AWS", flagship: "Bedrock", enterprise: true, compliance: "Full suite", pricing: "Per token", strength: "Flexibility" },
];

const vendorColumns = [
  { key: "vendor", label: "Vendor", sortable: true },
  { key: "flagship", label: "Flagship Product" },
  { key: "enterprise", label: "Enterprise Ready", type: "boolean" as const },
  { key: "compliance", label: "Compliance" },
  { key: "pricing", label: "Pricing Model" },
  { key: "strength", label: "Key Strength", type: "badge" as const },
];

export default function GenAIExecutives() {
  return (
    <PageLayout>
      <ContentPage
        badge="Executive Briefing"
        title="GenAI for Executives"
        subtitle="Strategic insights and decision frameworks for enterprise Generative AI adoption. Business-focused guidance for C-suite and leadership teams."
      >
        <TLDRBox points={[
          "Start with high-value, low-risk use cases: customer service, content generation, code assistance",
          "Expect 6-12 month ROI horizon for most enterprise deployments",
          "Data governance and security must be addressed before scaling",
          "Build internal AI literacy across all levels of the organization"
        ]} />

        <Tabs defaultValue="strategy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid" data-testid="executive-tabs">
            <TabsTrigger value="strategy" data-testid="tab-strategy">Strategy</TabsTrigger>
            <TabsTrigger value="roi" data-testid="tab-roi">ROI Analysis</TabsTrigger>
            <TabsTrigger value="vendors" data-testid="tab-vendors">Vendor Landscape</TabsTrigger>
            <TabsTrigger value="governance" data-testid="tab-governance">Governance</TabsTrigger>
          </TabsList>

          <TabsContent value="strategy" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-why-now">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Why Generative AI Now?</CardTitle>
                      <CardDescription>The business case for action</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Competitive Pressure</p>
                        <p className="text-xs text-muted-foreground">70% of enterprises are piloting GenAI. Non-adopters risk falling behind.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Productivity Gains</p>
                        <p className="text-xs text-muted-foreground">Early adopters report 20-40% productivity improvements in knowledge work.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Technology Maturity</p>
                        <p className="text-xs text-muted-foreground">Enterprise-grade security, compliance, and reliability now available.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-quick-wins">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Quick Wins</CardTitle>
                      <CardDescription>Start here for fast impact</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Developer Productivity</p>
                        <p className="text-xs text-muted-foreground">Code assistants show 30-55% faster task completion with high acceptance.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Customer Service Automation</p>
                        <p className="text-xs text-muted-foreground">50-70% of tier-1 queries can be automated with proper guardrails.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Content Creation</p>
                        <p className="text-xs text-muted-foreground">Marketing, documentation, and training content with human oversight.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-green-500/20 bg-green-500/5" data-testid="card-roadmap">
              <CardHeader>
                <CardTitle className="text-xl">Strategic Roadmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-green-500/20 text-green-300">Phase 1: 0-6 months</Badge>
                    <h4 className="font-semibold mb-2">Foundation</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Establish AI governance framework</li>
                      <li>Pilot 2-3 low-risk use cases</li>
                      <li>Build internal AI literacy</li>
                      <li>Define success metrics</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-blue-500/20 text-blue-300">Phase 2: 6-18 months</Badge>
                    <h4 className="font-semibold mb-2">Scale</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Expand successful pilots</li>
                      <li>Build platform capabilities</li>
                      <li>Develop Center of Excellence</li>
                      <li>Integrate with core systems</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border/50 bg-background/50">
                    <Badge className="mb-2 bg-purple-500/20 text-purple-300">Phase 3: 18+ months</Badge>
                    <h4 className="font-semibold mb-2">Transform</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>AI-native product development</li>
                      <li>Competitive differentiation</li>
                      <li>New business models</li>
                      <li>Industry leadership</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roi" className="space-y-6">
            <ComparisonTable
              title="Use Case ROI Analysis"
              description="Compare implementation complexity, expected savings, and risk levels for common GenAI use cases."
              columns={roiColumns}
              data={roiComparisonData}
              highlightColumn="useCase"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-costs">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    Cost Considerations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">API Costs</h4>
                      <p className="text-xs text-muted-foreground">$5-15/million tokens for frontier models. Plan for 10x growth as usage scales.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">Infrastructure</h4>
                      <p className="text-xs text-muted-foreground">Vector databases, compute, storage. Typically 20-40% of API costs.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/50 bg-background/50">
                      <h4 className="font-semibold text-sm mb-1">People & Process</h4>
                      <p className="text-xs text-muted-foreground">AI/ML engineers, change management, training. Often the largest investment.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-amber-500/20 bg-amber-500/5" data-testid="card-key-metrics">
                <CardHeader>
                  <CardTitle className="text-lg">Key Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 grid-cols-2">
                    <div className="text-center p-4">
                      <div className="text-3xl font-bold text-green-400 mb-2">40%</div>
                      <p className="text-sm text-muted-foreground">Avg productivity gain for knowledge workers</p>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-3xl font-bold text-blue-400 mb-2">12mo</div>
                      <p className="text-sm text-muted-foreground">Typical ROI payback period</p>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-3xl font-bold text-purple-400 mb-2">3-5x</div>
                      <p className="text-sm text-muted-foreground">Return on AI investment for leaders</p>
                    </div>
                    <div className="text-center p-4">
                      <div className="text-3xl font-bold text-orange-400 mb-2">70%</div>
                      <p className="text-sm text-muted-foreground">Pilots that scale to production</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vendors" className="space-y-6">
            <ComparisonTable
              title="Enterprise AI Vendor Comparison"
              description="Compare major AI providers for enterprise deployments with compliance and integration capabilities."
              columns={vendorColumns}
              data={vendorComparisonData}
              highlightColumn="vendor"
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-openai">
                <CardHeader>
                  <CardTitle className="text-lg">OpenAI / Microsoft</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Market leader with most advanced models. Strong Microsoft integration.</p>
                  <Badge className="bg-green-500/20 text-green-300">Best for: M365 enterprises</Badge>
                </CardContent>
              </Card>
              <Card className="border-orange-500/20 bg-orange-500/5" data-testid="card-anthropic">
                <CardHeader>
                  <CardTitle className="text-lg">Anthropic</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Safety-focused with Constitutional AI. Strong coding and analysis.</p>
                  <Badge className="bg-orange-500/20 text-orange-300">Best for: Regulated industries</Badge>
                </CardContent>
              </Card>
              <Card className="border-blue-500/20 bg-blue-500/5" data-testid="card-google-aws">
                <CardHeader>
                  <CardTitle className="text-lg">Google / AWS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Cloud-native with deep platform integration. Multi-model flexibility.</p>
                  <Badge className="bg-blue-500/20 text-blue-300">Best for: Existing cloud customers</Badge>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="governance" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-red-500/20 bg-red-500/5" data-testid="card-risks">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Key Risks</CardTitle>
                      <CardDescription>What boards should know</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Data Privacy</p>
                        <p className="text-xs text-muted-foreground">Training data exposure, customer data in prompts, regulatory compliance.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Accuracy & Hallucination</p>
                        <p className="text-xs text-muted-foreground">AI can generate plausible but incorrect information. Human oversight required.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Vendor Lock-in</p>
                        <p className="text-xs text-muted-foreground">Dependency on single provider. Plan for portability and multi-vendor strategy.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5" data-testid="card-framework">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Governance Framework</CardTitle>
                      <CardDescription>Essential controls</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">AI Ethics Board</p>
                        <p className="text-xs text-muted-foreground">Cross-functional oversight for AI initiatives and risk management.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Data Classification</p>
                        <p className="text-xs text-muted-foreground">Clear policies on what data can be used with AI systems.</p>
                      </div>
                    </div>
                    <div className="flex flex-row items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Human-in-the-Loop</p>
                        <p className="text-xs text-muted-foreground">Required human review for high-stakes decisions and content.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-purple-500/20 bg-purple-500/5" data-testid="card-board-questions">
              <CardHeader>
                <CardTitle className="text-xl">Board-Level Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-purple-400" />
                      Strategy
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>What is our AI strategy vs. competitors?</li>
                      <li>How does AI align with business objectives?</li>
                      <li>What's our timeline for AI transformation?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-400" />
                      Organization
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Do we have the right AI talent?</li>
                      <li>How are we building AI literacy?</li>
                      <li>Who owns AI governance?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Shield className="w-4 h-4 text-red-400" />
                      Risk
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>What are our AI-specific risks?</li>
                      <li>Are we compliant with AI regulations?</li>
                      <li>How do we handle AI incidents?</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      Investment
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>What's our AI budget vs. industry?</li>
                      <li>How are we measuring AI ROI?</li>
                      <li>Build vs. buy strategy?</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ContentPage>
    </PageLayout>
  );
}
