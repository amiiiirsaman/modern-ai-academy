import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import InfoCard from "@/components/InfoCard";
import FeatureList from "@/components/FeatureList";
import { Target, TrendingUp, Brain, Layers, Shield, Eye, Rocket, Users } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function Vision() {
  return (
    <PageLayout>
      <ContentPage
        title="From Vision to Victory"
        subtitle="Understanding the journey from AI prototype to production-ready agents delivering meaningful business value."
        badge="Strategic Overview"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Platform", href: "/platform/vision" },
          { label: "Vision", href: "/platform/vision" },
        ]}
      >
        <TLDRBox points={[
          "82% of organizations plan to integrate AI agents within 1-3 years",
          "AWS provides an end-to-end ecosystem for moving agents from prototype to production",
          "The architecture rests on three pillars: Security, Operations, and Observability",
          "Most teams get stuck at POC - this platform helps you reach production"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Agentic AI Revolution</h2>
          <p className="text-muted-foreground mb-6">
            The statistics are clear: agentic AI is not a futuristic concept; it is a present-day imperative for competitive advantage.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="border-purple-500/30 bg-purple-500/10">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-400 mb-2">82%</div>
                <p className="text-muted-foreground">of organizations plan to integrate AI agents within the next 1-3 years</p>
              </CardContent>
            </Card>
            <Card className="border-blue-500/30 bg-blue-500/10">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-blue-400 mb-2">15%</div>
                <p className="text-muted-foreground">of all day-to-day work decisions will be made autonomously by agentic AI by 2028</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Two-Act Narrative</h2>
          <p className="text-muted-foreground mb-6">
            At AWS re:Invent 2025, two slides emerged that tell the complete story of how AWS is positioning itself as the definitive platform for the agentic AI era.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <InfoCard
              title="Act 1: The Complete Portfolio"
              description="The 'What' - AWS's declaration that they provide not just tools, but a complete, end-to-end ecosystem for moving AI agents from experimental prototypes to production-grade systems."
              icon={Layers}
              gradient="from-purple-500 to-violet-500"
            />
            <InfoCard
              title="Act 2: The Foundation Architecture"
              description="The 'How' - The architectural blueprint for building production-ready, enterprise-grade agentic systems with Security, Operations, and Observability as foundational pillars."
              icon={Shield}
              gradient="from-blue-500 to-cyan-500"
            />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">The Challenge: POC to Production</h2>
          <p className="text-muted-foreground mb-6">
            The path from an initial AI prototype to production-ready agents involves navigating multiple technical and operational hurdles. Most organizations get stuck here, trapped in the "vision" phase, unable to achieve "victory" (production deployment with business impact).
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Latency: <2 seconds for interactive use cases",
                  "Throughput: Handle concurrent requests",
                  "Token Optimization: Manage costs while maintaining quality"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-purple-400" />
                  Scalability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "User Growth: Support increasing concurrent users",
                  "Agent Proliferation: Manage dozens of specialized agents",
                  "Tool Integration: Connect to growing API ecosystems"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Data Protection: Prevent sensitive information leaks",
                  "Access Control: Manage who can deploy and modify agents",
                  "Prompt Injection Prevention: Protect against attacks"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-green-400" />
                  Context Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Memory Systems: Maintain relevant conversation history",
                  "Knowledge Base Integration: Connect to authoritative sources",
                  "Multi-Agent Coordination: Share context between agents"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Policy Enforcement: Ensure agents comply with regulations",
                  "Audit Trails: Comprehensive logs of agent decisions",
                  "Cost Management: Track and control expenses"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-pink-400" />
                  Operations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "DevOps Integration: CI/CD for agent deployments",
                  "Lifecycle Management: Version control for agents",
                  "Continuous Improvement: Evaluation frameworks"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Three Paths to Victory</h2>
          <p className="text-muted-foreground mb-6">
            AWS recognizes that different organizations have different needs and capabilities. They offer three paths:
          </p>
          
          <div className="space-y-4">
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 1: The Rapid Path</CardTitle>
                  <Badge className="bg-orange-500/20 text-orange-300">Days to Weeks</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For business users without technical teams seeking quick wins and immediate ROI.</p>
                <FeatureList features={["Amazon Quick Suite", "Amazon Connect", "AWS Marketplace third-party solutions"]} />
              </CardContent>
            </Card>
            
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 2: The Developer Path</CardTitle>
                  <Badge className="bg-purple-500/20 text-purple-300">Weeks to Months</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For organizations with development teams building custom agents requiring flexibility with production readiness.</p>
                <FeatureList features={["Strands Agents framework", "AgentCore serverless runtime", "Bedrock Models and Knowledge Bases"]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg">Path 3: The Strategic Path</CardTitle>
                  <Badge className="bg-blue-500/20 text-blue-300">Months to Years</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">For strategic AI initiatives requiring competitive differentiation and long-term AI investments.</p>
                <FeatureList features={["Nova Forge custom frontier models", "SageMaker for full control over training", "Custom infrastructure with Trainium/Inferentia"]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
