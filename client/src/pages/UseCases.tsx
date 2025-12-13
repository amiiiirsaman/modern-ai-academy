import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FeatureList from "@/components/FeatureList";
import { CaseStudyGrid } from "@/components/CaseStudy";
import { Headphones, FileSearch, Code, Building2, Users, BookOpen, Rocket, TrendingUp, Clock } from "lucide-react";

const realWorldCaseStudies = [
  {
    company: "Global Telecom Co",
    industry: "Telecommunications",
    challenge: "Customer support agents spent 40% of time looking up account information and policy details, leading to long call times and customer frustration.",
    solution: "Deployed AI agents with RAG-powered knowledge bases that automatically surface relevant customer data and policy information during calls.",
    results: [
      "35% reduction in average call handling time",
      "28% improvement in first-call resolution",
      "Customer satisfaction score increased from 3.2 to 4.1"
    ],
    techStack: ["Amazon Bedrock", "Claude 3 Sonnet", "OpenSearch", "AgentCore"]
  },
  {
    company: "FinServ Analytics",
    industry: "Financial Services", 
    challenge: "Compliance teams manually reviewed thousands of documents monthly, creating bottlenecks and risking missed regulatory issues.",
    solution: "Built multi-agent system where specialist agents handle document classification, risk extraction, and compliance checking with human oversight.",
    results: [
      "85% reduction in document review time",
      "99.2% accuracy on compliance flag detection",
      "Freed 12 FTEs for higher-value strategic work"
    ],
    techStack: ["GPT-4", "Strands Agents", "PostgreSQL", "LangChain"]
  },
  {
    company: "E-Commerce Giant",
    industry: "Retail",
    challenge: "Product catalog had 50,000+ items with inconsistent descriptions, poor SEO, and missing specifications hindering customer discovery.",
    solution: "Deployed generative AI pipeline to enrich product descriptions, generate SEO-optimized content, and extract specifications from manufacturer data.",
    results: [
      "40% increase in organic search traffic",
      "22% improvement in product page conversion",
      "Processed entire catalog in 3 days vs. 6 months manually"
    ],
    techStack: ["GPT-4o", "Amazon Bedrock", "S3", "Batch Processing"]
  },
  {
    company: "Healthcare Network",
    industry: "Healthcare",
    challenge: "Physicians spent 2+ hours daily on clinical documentation, reducing patient face time and contributing to burnout.",
    solution: "Implemented AI-powered clinical documentation assistant that generates visit notes from audio recordings with physician review.",
    results: [
      "60% reduction in documentation time",
      "15% more patients seen per day",
      "Physician satisfaction scores improved 45%"
    ],
    techStack: ["Whisper", "Claude 3 Opus", "HIPAA-compliant infrastructure", "EHR integration"]
  }
];

export default function UseCases() {
  return (
    <PageLayout>
      <ContentPage
        title="Use Cases"
        subtitle="Real-world applications of Agentic AI across industries and business functions."
        badge="Implementation Examples"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Implementation", href: "/implementation/use-cases" },
          { label: "Use Cases", href: "/implementation/use-cases" },
        ]}
      >
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Enterprise Use Cases</h2>
          <p className="text-muted-foreground mb-6">
            Memory-enabled agents provide personalized and adaptive experiences across multiple sessions, transforming how businesses operate.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" />
                  Personal Assistants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AI assistants that remember preferences, understand context, and learn from interactions.
                </p>
                <FeatureList features={[
                  "Remember user preferences",
                  "Understand conversation flow",
                  "Learn from past processes"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-blue-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Headphones className="w-5 h-5 text-blue-400" />
                  Customer Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Intelligent support agents that resolve issues faster with context awareness.
                </p>
                <FeatureList features={[
                  "Recall previous interactions",
                  "Access knowledge bases via RAG",
                  "Escalate to humans intelligently"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-400" />
                  Code Assistants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AI-powered development tools that understand your codebase and coding style.
                </p>
                <FeatureList features={[
                  "Learn from team patterns",
                  "Context-aware suggestions",
                  "Autonomous task completion"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-orange-400" />
                  Content Creators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AI that helps create content while maintaining brand voice and style.
                </p>
                <FeatureList features={[
                  "Remember design preferences",
                  "Maintain consistent style",
                  "Learn from feedback"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  Learning Tutors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Personalized education agents that adapt to learning styles.
                </p>
                <FeatureList features={[
                  "Track progress over time",
                  "Adapt to learning pace",
                  "Personalized curriculum"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-pink-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-pink-400" />
                  Sales and CRM
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  AI that helps sales teams with prospect research and relationship management.
                </p>
                <FeatureList features={[
                  "Track customer history",
                  "Generate personalized outreach",
                  "Predict deal outcomes"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Featured: Investment Research Agent</h2>
          <p className="text-muted-foreground mb-6">
            A multi-agent system from Session 3 demonstrating collaborative AI for complex research tasks.
          </p>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-3">The Challenge</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Investment analysts need to quickly generate comprehensive reports combining real-time news, historical financials, and quantitative analysis.
                  </p>
                  <h4 className="font-medium mb-3">The Solution</h4>
                  <FeatureList features={[
                    "Orchestrator Agent coordinates all specialists",
                    "News Agent gathers real-time market sentiment",
                    "Quant Agent analyzes financials from RAG KB",
                    "Report Writer synthesizes final deliverable"
                  ]} />
                </div>
                <div>
                  <h4 className="font-medium mb-3">The Results</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-green-400" />
                      <span className="text-sm text-muted-foreground">Reports generated in minutes, not hours</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Rocket className="w-5 h-5 text-blue-400" />
                      <span className="text-sm text-muted-foreground">Analysts focus on insights, not data gathering</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-purple-400" />
                      <span className="text-sm text-muted-foreground">Consistent quality across all reports</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-400" />
            Digital Transformation: Windows Modernization
          </h2>
          <p className="text-muted-foreground mb-6">
            From Session 5: Using AWS Transform for full-stack modernization of legacy Windows applications.
          </p>
          
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <Card className="border-red-500/30 bg-red-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Legacy Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Application: .NET Framework 3.5+ (monolithic)",
                  "Database: SQL Server (expensive, lock-in)",
                  "Deployment: VMs on Windows Server"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-green-500/30 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Modern Cloud-Native Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Application: Cross-platform .NET 8 & 10",
                  "Database: Amazon Aurora PostgreSQL",
                  "Deployment: Amazon ECS or EC2 on Linux"
                ]} />
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <h4 className="font-medium mb-3">AWS Transform</h4>
              <p className="text-sm text-muted-foreground mb-4">
                A suite of tools including a web console and IDE extensions that uses AI to automate the modernization process. It analyzes legacy code and assists in transforming it into modern, cloud-native architecture.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <CaseStudyGrid
            title="Real-World Case Studies"
            caseStudies={realWorldCaseStudies}
          />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Getting Started</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "AWS Marketplace: AI Agents and Tools",
                  "Documentation: Agent deployment guides",
                  "Kiro IDE: AI-powered development at kiro.dev"
                ]} />
              </CardContent>
            </Card>
            
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList features={[
                  "Identify a high-value use case",
                  "Choose your learning path (Rapid/Developer/Strategic)",
                  "Start with AgentCore and Strands Agents"
                ]} />
              </CardContent>
            </Card>
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
