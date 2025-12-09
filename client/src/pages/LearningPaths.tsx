import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { Zap, Code, Building2, Clock, Users, Target, Rocket } from "lucide-react";

export default function LearningPaths() {
  return (
    <PageLayout>
      <ContentPage
        title="Learning Paths"
        subtitle="Choose your path based on your role, experience level, and development goals."
        badge="Choose Your Journey"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/paths" },
          { label: "Learning Paths", href: "/platform/paths" },
        ]}
      >
        <section className="mb-12" id="rapid">
          <Card className="border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-amber-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The Rapid Path</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-orange-500/20 text-orange-300">
                      <Clock className="w-3 h-3 mr-1" />
                      Days to Weeks
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Business Users
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Use pre-built applications to get immediate value. Best for business users without technical teams, quick wins and immediate ROI, and departments wanting self-service AI.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">Key Services</h4>
                  <FeatureList features={[
                    "Amazon Quick Suite: All-in-one workspace for chat, research, BI, automation",
                    "Amazon Connect: Contact center AI",
                    "AWS Marketplace: Third-party agent solutions"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Best For</h4>
                  <FeatureList features={[
                    "Business users without technical teams",
                    "Quick wins and immediate ROI",
                    "Departments wanting self-service AI"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" id="developer">
          <Card className="border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The Developer Path</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-purple-500/20 text-purple-300">
                      <Clock className="w-3 h-3 mr-1" />
                      Weeks to Months
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Technical Teams
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Build custom agents with production-ready infrastructure. Best for organizations with development teams, custom use cases requiring tailored agents, and need for flexibility with production readiness.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">Key Services</h4>
                  <FeatureList features={[
                    "Strands Agents: Simple, code-first framework",
                    "AgentCore: Serverless runtime with security and observability",
                    "Bedrock Models: Choose from Nova or third-party models",
                    "Knowledge Bases: RAG for grounded responses"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Best For</h4>
                  <FeatureList features={[
                    "Organizations with development teams",
                    "Custom use cases requiring tailored agents",
                    "Need for flexibility with production readiness"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12" id="strategic">
          <Card className="border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-cyan-500/5">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">The Strategic Path</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-blue-500/20 text-blue-300">
                      <Clock className="w-3 h-3 mr-1" />
                      Months to Years
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground">
                      <Users className="w-3 h-3 mr-1" />
                      Enterprise Architects
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Build proprietary AI that becomes a competitive moat. Best for strategic AI initiatives, organizations with unique proprietary data, need for competitive differentiation, and long-term AI investments.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">Key Services</h4>
                  <FeatureList features={[
                    "Nova Forge: Custom frontier models ($100k/year)",
                    "SageMaker: Full control over model training",
                    "Custom Infrastructure: Trainium/Inferentia for cost optimization",
                    "Reinforcement Fine-tuning: 66% accuracy gains"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">Best For</h4>
                  <FeatureList features={[
                    "Strategic AI initiatives",
                    "Organizations with unique, proprietary data",
                    "Need for competitive differentiation",
                    "Long-term AI investments"
                  ]} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Comparison Table</h2>
          <Card className="border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 font-medium">Aspect</th>
                    <th className="text-left p-4 font-medium">Rapid Path</th>
                    <th className="text-left p-4 font-medium">Developer Path</th>
                    <th className="text-left p-4 font-medium">Strategic Path</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-4 font-medium">Time to Value</td>
                    <td className="p-4 text-muted-foreground">Days to Weeks</td>
                    <td className="p-4 text-muted-foreground">Weeks to Months</td>
                    <td className="p-4 text-muted-foreground">Months to Years</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Target Audience</td>
                    <td className="p-4 text-muted-foreground">Business Users</td>
                    <td className="p-4 text-muted-foreground">Technical Teams</td>
                    <td className="p-4 text-muted-foreground">Enterprise Architects</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Customization</td>
                    <td className="p-4 text-muted-foreground">Low</td>
                    <td className="p-4 text-muted-foreground">Medium-High</td>
                    <td className="p-4 text-muted-foreground">Maximum</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Primary Services</td>
                    <td className="p-4 text-muted-foreground">Quick Suite, Connect</td>
                    <td className="p-4 text-muted-foreground">Strands, AgentCore</td>
                    <td className="p-4 text-muted-foreground">Nova Forge, SageMaker</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Outcome</td>
                    <td className="p-4 text-muted-foreground">Quick Wins</td>
                    <td className="p-4 text-muted-foreground">Custom Agents</td>
                    <td className="p-4 text-muted-foreground">Competitive Moat</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
