import { Link } from "wouter";
import LandingLayout from "@/components/LandingLayout";
import ContentSection from "@/components/ContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  ArrowRight, Brain, Bot,
  Database, Shield, Layers, Settings, BarChart3,
  Cpu, Wand2, Users, GitBranch
} from "lucide-react";

const agenticTopics = [
  { title: "Amazon Bedrock", href: "/services/bedrock", icon: Layers },
  { title: "AgentCore", href: "/services/agentcore", icon: Cpu },
  { title: "Strands Agents", href: "/services/strands", icon: Bot },
  { title: "Agent Playground", href: "/development/playground", icon: Wand2 },
  { title: "Multi-Agent Systems", href: "/architecture/multi-agent", icon: Users },
  { title: "Gateway Patterns", href: "/architecture/gateways", icon: GitBranch },
];

const genaiTopics = [
  { title: "Fundamentals", href: "/genai/fundamentals", icon: Brain },
  { title: "Foundation Models", href: "/genai/models", icon: Layers },
  { title: "Fine-Tuning", href: "/genai/fine-tuning", icon: Cpu },
  { title: "RAG Techniques", href: "/genai/rag", icon: Database },
  { title: "Evaluation", href: "/genai/evaluation", icon: BarChart3 },
  { title: "Production", href: "/genai/production", icon: Settings },
];

function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-background to-blue-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
          <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
            Modern AI
          </span>
          <br />
          <span className="text-white">Learning Academy</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-6" data-testid="hero-description">
          Master the two pillars of modern AI that are revolutionizing the data industry.
        </p>
        
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mb-10 text-left">
          <Card className="bg-purple-500/10 border-purple-500/30 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Generative AI</h3>
                <p className="text-sm text-purple-200/80">AI that creates new content - text, images, code, and more. Powers chatbots, content generation, and creative tools transforming how businesses operate.</p>
              </div>
            </div>
          </Card>
          <Card className="bg-blue-500/10 border-blue-500/30 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Agentic AI</h3>
                <p className="text-sm text-blue-200/80">Autonomous AI systems that think, plan, and execute tasks independently. Enables intelligent automation, decision-making, and complex workflow orchestration.</p>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/genai/fundamentals">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8" data-testid="button-start-genai">
              <Brain className="w-4 h-4 mr-2" />
              Start GenAI
            </Button>
          </Link>
          <Link href="/platform/vision">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8" data-testid="button-start-agentic">
              <Bot className="w-4 h-4 mr-2" />
              Start Agentic AI
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function AIVisualSection() {
  return (
    <ContentSection title="AI is Transforming Data" className="bg-card/30">
      <p className="text-muted-foreground mb-8 max-w-2xl">
        From automated analytics to intelligent agents, AI is reshaping how we work with data.
      </p>
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-purple-900/30 to-blue-900/30 flex items-center justify-center relative">
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHE1cWJ2a2I1ZnJwNHJwMW1wOGpyZXE0cXRxMjVxMHQ0dWRmY3h4MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oKIPnAiaMCws8nOsE/giphy.gif"
              alt="AI Neural Network Animation"
              className="w-full h-full object-cover"
              data-testid="gif-ai-visual"
            />
          </div>
        </Card>
      </div>
    </ContentSection>
  );
}

function ExploreCard({ 
  title, 
  description, 
  topics, 
  ctaText, 
  ctaHref, 
  icon: Icon, 
  gradient,
  accentColor
}: { 
  title: string; 
  description: string; 
  topics: typeof agenticTopics; 
  ctaText: string; 
  ctaHref: string; 
  icon: typeof Brain; 
  gradient: string;
  accentColor: string;
}) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-explore-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader className={`${gradient} text-white`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <CardTitle className="text-2xl">{title}</CardTitle>
            <CardDescription className="text-white/80">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-3 mb-6">
          {topics.map((topic) => (
            <Link key={topic.title} href={topic.href}>
              <div className={`flex items-center gap-2 p-3 rounded-md bg-muted/50 hover-elevate active-elevate-2 cursor-pointer`} data-testid={`link-topic-${topic.title.toLowerCase().replace(/\s/g, '-')}`}>
                <topic.icon className={`w-4 h-4 ${accentColor}`} />
                <span className="text-sm font-medium">{topic.title}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link href={ctaHref}>
          <Button className={`w-full ${gradient} text-white`} data-testid={`button-explore-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {ctaText}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <LandingLayout>
      <HeroSection />
      <AIVisualSection />
      
      <ContentSection title="Choose Your Learning Track">
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Two comprehensive learning paths covering the full spectrum of modern AI development.
        </p>
        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          <ExploreCard
            title="Generative AI"
            description="Foundation models, fine-tuning, RAG, and LLM applications"
            topics={genaiTopics}
            ctaText="Explore GenAI Curriculum"
            ctaHref="/genai"
            icon={Brain}
            gradient="bg-gradient-to-r from-purple-600 to-pink-600"
            accentColor="text-purple-500"
          />
          <ExploreCard
            title="Agentic AI"
            description="Build autonomous agents that think, plan, and execute"
            topics={agenticTopics}
            ctaText="Explore Agentic AI"
            ctaHref="/platform/vision"
            icon={Bot}
            gradient="bg-gradient-to-r from-blue-600 to-cyan-600"
            accentColor="text-blue-500"
          />
        </div>
      </ContentSection>

      <ContentSection title="Why Learn Here?" className="bg-card/30">
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          <Card className="text-center p-6">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <Brain className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="font-semibold mb-2">Comprehensive Coverage</h3>
            <p className="text-sm text-muted-foreground">From fundamentals to production-ready systems</p>
          </Card>
          <Card className="text-center p-6">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-2">Hands-On Learning</h3>
            <p className="text-sm text-muted-foreground">Interactive playgrounds and builders</p>
          </Card>
          <Card className="text-center p-6">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="font-semibold mb-2">Enterprise Ready</h3>
            <p className="text-sm text-muted-foreground">Security, governance, and production patterns</p>
          </Card>
        </div>
      </ContentSection>
    </LandingLayout>
  );
}
