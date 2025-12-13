import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import ContentSection from "@/components/ContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Play, Brain, Bot, Sparkles, Zap, Code, Building2,
  MessageSquare, Database, Shield, Layers, Settings, BarChart3,
  Cpu, Wand2, TrendingUp, Target, Users, GitBranch
} from "lucide-react";

const agenticTopics = [
  { title: "Amazon Bedrock", href: "/services/bedrock", icon: Layers },
  { title: "AgentCore", href: "/services/agentcore", icon: Cpu },
  { title: "Strands Agents", href: "/services/strands", icon: Bot },
  { title: "Services Catalog", href: "/services/catalog", icon: Database },
  { title: "Agent Playground", href: "/development/playground", icon: Wand2 },
  { title: "Agent Builder", href: "/development/builder", icon: Settings },
  { title: "RAG & Text-to-SQL", href: "/advanced/rag", icon: Database },
  { title: "Memory Systems", href: "/advanced/memory", icon: Brain },
  { title: "Multi-Agent Systems", href: "/architecture/multi-agent", icon: Users },
  { title: "Gateway Patterns", href: "/architecture/gateways", icon: GitBranch },
  { title: "Knowledge Base", href: "/advanced/knowledge-graphs", icon: Layers },
  { title: "Nova 2 Models", href: "/services/nova", icon: Sparkles },
];

const genaiTopics = [
  { title: "Fundamentals", href: "/genai/fundamentals", icon: Brain },
  { title: "Foundation Models", href: "/genai/models", icon: Layers },
  { title: "Working with LLMs", href: "/genai/working-with-llms", icon: Settings },
  { title: "Fine-Tuning", href: "/genai/fine-tuning", icon: Cpu },
  { title: "RAG Techniques", href: "/genai/rag", icon: Database },
  { title: "Chatbots & Voice", href: "/genai/chatbots", icon: MessageSquare },
  { title: "Evaluation", href: "/genai/evaluation", icon: BarChart3 },
  { title: "Advanced Topics", href: "/genai/advanced", icon: Zap },
  { title: "Safety & Ethics", href: "/genai/safety", icon: Shield },
  { title: "Production", href: "/genai/production", icon: Code },
  { title: "Implementation", href: "/genai/implementation", icon: Wand2 },
  { title: "Emerging Tech", href: "/genai/emerging", icon: TrendingUp },
];

const learningPaths = [
  {
    title: "Rapid Path",
    description: "For developers who want to build agents quickly using low-code tools and pre-built templates.",
    features: ["Amazon Bedrock Agents", "Quick Suite", "No infrastructure management"],
    href: "/platform/paths#rapid",
    icon: Zap,
    gradient: "bg-gradient-to-br from-orange-500 to-amber-500",
  },
  {
    title: "Developer Path",
    description: "For engineers building custom agentic workflows with code-first frameworks and granular control.",
    features: ["Strands Framework", "AgentCore Runtime", "Custom Orchestration"],
    href: "/platform/paths#developer",
    icon: Code,
    gradient: "bg-gradient-to-br from-purple-500 to-blue-500",
  },
  {
    title: "Strategic Path",
    description: "For architects and leaders designing enterprise-scale multi-agent systems and governance.",
    features: ["Multi-Agent Architecture", "Governance & Security", "Production Operations"],
    href: "/platform/paths#strategic",
    icon: Building2,
    gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
  },
];

function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-background to-blue-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <Badge variant="outline" className="mb-6 border-purple-500/30 bg-purple-500/10 text-purple-300" data-testid="badge-announcement">
          <Sparkles className="w-3 h-3 mr-1" />
          Updated for re:Invent 2025
        </Badge>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
          <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
            Modern AI
          </span>
          <br />
          <span className="text-white">Learning Academy</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10" data-testid="hero-description">
          Master Generative AI and Agentic AI development. Learn to build intelligent systems from foundation models to autonomous agents that think, plan, and act.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/platform/vision">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8" data-testid="button-start-learning-hero">
              Start Learning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/platform/portfolio">
            <Button size="lg" variant="outline" className="border-white/20 bg-white/5 backdrop-blur-sm" data-testid="button-explore-portfolio">
              Explore Portfolio
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <ContentSection title="Watch & Learn" className="bg-card/30">
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Get started with our introductory video explaining the AI learning journey.
      </p>
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 flex items-center justify-center relative group hover-elevate">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <p className="text-muted-foreground text-sm">Introduction to Modern AI Academy</p>
            </div>
          </div>
        </Card>
      </div>
    </ContentSection>
  );
}

function ExploreSection({ 
  title, 
  description, 
  topics, 
  ctaText, 
  ctaHref, 
  icon: Icon, 
  gradient 
}: { 
  title: string; 
  description: string; 
  topics: typeof agenticTopics; 
  ctaText: string; 
  ctaHref: string; 
  icon: typeof Brain; 
  gradient: string;
}) {
  return (
    <Card className="overflow-hidden" data-testid={`card-explore-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader className={`${gradient} text-white`}>
        <div className="flex items-center gap-3">
          <Icon className="w-8 h-8" />
          <div>
            <CardTitle className="text-2xl">{title}</CardTitle>
            <CardDescription className="text-white/80">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          {topics.slice(0, 6).map((topic) => (
            <Link key={topic.title} href={topic.href}>
              <div className="flex items-center gap-2 p-3 rounded-md bg-muted/50 hover-elevate active-elevate-2 cursor-pointer" data-testid={`link-topic-${topic.title.toLowerCase().replace(/\s/g, '-')}`}>
                <topic.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium truncate">{topic.title}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link href={ctaHref}>
          <Button className="w-full" data-testid={`button-explore-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {ctaText}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function HomeTab() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <VideoSection />
      
      <ContentSection title="Explore Learning Tracks">
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Choose your focus area and dive into comprehensive learning materials.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <ExploreSection
            title="Generative AI"
            description="Master foundation models, fine-tuning, RAG, and LLM applications"
            topics={genaiTopics}
            ctaText="Explore GenAI Curriculum"
            ctaHref="/genai"
            icon={Brain}
            gradient="bg-gradient-to-r from-purple-600 to-pink-600"
          />
          <ExploreSection
            title="Agentic AI"
            description="Build autonomous agents that think, plan, and execute tasks"
            topics={agenticTopics}
            ctaText="Explore Agentic AI"
            ctaHref="/platform/vision"
            icon={Bot}
            gradient="bg-gradient-to-r from-blue-600 to-cyan-600"
          />
        </div>
      </ContentSection>
    </div>
  );
}

function AgenticTab() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-blue-500/30 bg-blue-500/10 text-blue-300">
            <Bot className="w-3 h-3 mr-1" />
            Agentic AI Track
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Build Autonomous AI Agents</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn to create intelligent agents that can think, plan, and take actions. From Amazon Bedrock to multi-agent orchestration.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6">Learning Paths</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {learningPaths.map((path) => (
              <Link key={path.title} href={path.href}>
                <Card className="h-full hover-elevate cursor-pointer" data-testid={`card-path-${path.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${path.gradient} flex items-center justify-center mb-2`}>
                      <path.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle>{path.title}</CardTitle>
                    <CardDescription>{path.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {path.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Target className="w-3 h-3 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6">Explore Topics</h3>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {agenticTopics.map((topic) => (
              <Link key={topic.title} href={topic.href}>
                <Card className="hover-elevate cursor-pointer" data-testid={`card-agentic-topic-${topic.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <topic.icon className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{topic.title}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GenAITab() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-purple-500/30 bg-purple-500/10 text-purple-300">
            <Brain className="w-3 h-3 mr-1" />
            Generative AI Track
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Master Generative AI</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From fundamentals to production. Learn transformer architectures, LLMs, RAG, fine-tuning, and building real-world GenAI applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          <Card className="col-span-full lg:col-span-1 bg-gradient-to-br from-purple-900/30 to-pink-900/20 border-purple-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Start Here
              </CardTitle>
              <CardDescription>Begin your GenAI journey with the fundamentals</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/genai/fundamentals">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600" data-testid="button-start-genai">
                  Start Fundamentals
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-2">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <CardTitle>Foundation Models</CardTitle>
              <CardDescription>Explore the landscape of modern AI models</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/genai/models">
                <Button variant="outline" className="w-full" data-testid="button-foundation-models">
                  Explore Models
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-2">
                <Database className="w-5 h-5 text-white" />
              </div>
              <CardTitle>RAG & Retrieval</CardTitle>
              <CardDescription>Build knowledge-augmented AI systems</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/genai/rag">
                <Button variant="outline" className="w-full" data-testid="button-rag">
                  Learn RAG
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6">All Topics</h3>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {genaiTopics.map((topic) => (
              <Link key={topic.title} href={topic.href}>
                <Card className="hover-elevate cursor-pointer" data-testid={`card-genai-topic-${topic.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <topic.icon className="w-5 h-5 text-purple-500" />
                    <span className="font-medium">{topic.title}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <PageLayout>
      <Tabs defaultValue="home" className="w-full">
        <div className="sticky top-16 z-[60] bg-background/95 backdrop-blur-md border-b">
          <div className="max-w-7xl mx-auto px-6">
            <TabsList className="h-12 bg-transparent gap-2">
              <TabsTrigger 
                value="home" 
                className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary px-6"
                data-testid="tab-home"
              >
                Home
              </TabsTrigger>
              <TabsTrigger 
                value="agentic" 
                className="data-[state=active]:bg-blue-500/10 data-[state=active]:text-blue-400 px-6"
                data-testid="tab-agentic-ai"
              >
                <Bot className="w-4 h-4 mr-2" />
                Agentic AI
              </TabsTrigger>
              <TabsTrigger 
                value="genai" 
                className="data-[state=active]:bg-purple-500/10 data-[state=active]:text-purple-400 px-6"
                data-testid="tab-genai"
              >
                <Brain className="w-4 h-4 mr-2" />
                GenAI
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="home" className="mt-0">
          <HomeTab />
        </TabsContent>

        <TabsContent value="agentic" className="mt-0">
          <AgenticTab />
        </TabsContent>

        <TabsContent value="genai" className="mt-0">
          <GenAITab />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
