import { Link } from "wouter";
import LandingLayout from "@/components/LandingLayout";
import ContentSection from "@/components/ContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import heroVideo from "@assets/minimal_genai_agentic_video_1765666555382.mp4";
import { 
  ArrowRight, Brain, Bot,
  Database, Shield, Layers, Settings, BarChart3,
  Cpu, Wand2, Users, GitBranch, Zap, Globe, Target,
  BookOpen, Lightbulb, Award, Crown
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

const executiveTopics = [
  { title: "Executive Presence", href: "/executive/book1", icon: Crown },
  { title: "Strategic Implementation", href: "/executive/book2", icon: Target },
  { title: "Consulting Excellence", href: "/executive/book3", icon: Users },
  { title: "Financial Leadership", href: "/executive/book4", icon: BarChart3 },
  { title: "Future Leadership", href: "/executive/book5", icon: Globe },
  { title: "AI Governance", href: "/executive/book2", icon: Shield },
];

const mlTopics = [
  { title: "ML Fundamentals", href: "/ml/intro", icon: Brain },
  { title: "Supervised Learning", href: "/ml/supervised", icon: Target },
  { title: "Unsupervised Learning", href: "/ml/unsupervised", icon: Layers },
  { title: "Deep Learning", href: "/ml/deep-learning", icon: Cpu },
  { title: "Reinforcement Learning", href: "/ml/reinforcement", icon: Zap },
  { title: "MLOps & Deployment", href: "/ml/mlops", icon: Settings },
];

function HeroSection({ selectedTracks }: { selectedTracks: string[] }) {
  const isTrackVisible = (trackId: string) => selectedTracks.includes(trackId);
  
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-background to-blue-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
          <span className="bg-gradient-to-r from-purple-700 via-purple-600 to-blue-600 dark:from-white dark:via-purple-200 dark:to-blue-200 bg-clip-text text-transparent">
            Modern AI
          </span>
          <br />
          <span className="text-gray-800 dark:text-white">Learning Academy</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-6" data-testid="hero-description">
          Master the four pillars of modern AI that are revolutionizing the data industry.
        </p>
        
        <div className={`grid gap-4 ${
          selectedTracks.length === 1 ? 'grid-cols-1 max-w-md' :
          selectedTracks.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl' :
          selectedTracks.length === 3 ? 'grid-cols-1 md:grid-cols-3 max-w-5xl' :
          'md:grid-cols-2 lg:grid-cols-4 max-w-6xl'
        } mx-auto mb-10 text-left`}>
          {isTrackVisible("genai") && (
          <Card className="bg-purple-500/10 border-purple-500/30 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                <Brain className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">Generative AI</h3>
                <p className="text-xs text-purple-700 dark:text-purple-200/80">AI that creates content - text, images, code.</p>
              </div>
            </div>
            <Link href="/genai/fundamentals">
              <Button className="w-full bg-purple-600 text-white" size="sm" data-testid="button-start-genai">
                <Brain className="w-3 h-3 mr-2" />
                Start GenAI
              </Button>
            </Link>
          </Card>
          )}
          {isTrackVisible("agentic") && (
          <Card className="bg-blue-500/10 border-blue-500/30 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">Agentic AI</h3>
                <p className="text-xs text-blue-700 dark:text-blue-200/80">Autonomous AI that thinks, plans, and acts.</p>
              </div>
            </div>
            <Link href="/platform/vision">
              <Button className="w-full bg-blue-600 text-white" size="sm" data-testid="button-start-agentic">
                <Bot className="w-3 h-3 mr-2" />
                Start Agentic
              </Button>
            </Link>
          </Card>
          )}
          {isTrackVisible("ml") && (
          <Card className="bg-emerald-500/10 border-emerald-500/30 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">Machine Learning</h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-200/80">Supervised, unsupervised, deep & RL.</p>
              </div>
            </div>
            <Link href="/ml">
              <Button className="w-full bg-emerald-600 text-white" size="sm" data-testid="button-start-ml">
                <BarChart3 className="w-3 h-3 mr-2" />
                Start ML
              </Button>
            </Link>
          </Card>
          )}
          {isTrackVisible("executive") && (
          <Card className="bg-amber-500/10 border-amber-500/30 p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                <Crown className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">Executive AI</h3>
                <p className="text-xs text-amber-700 dark:text-amber-200/80">75 chapters on AI leadership & strategy.</p>
              </div>
            </div>
            <Link href="/executive">
              <Button className="w-full bg-amber-600 text-white" size="sm" data-testid="button-start-executive">
                <Crown className="w-3 h-3 mr-2" />
                Start Executive
              </Button>
            </Link>
          </Card>
          )}
        </div>
      </div>
    </section>
  );
}

function AIVisualSection() {
  return (
    <ContentSection title="AI is Transforming Data" className="bg-card/30">
      <p className="text-lg font-medium text-foreground mb-8 max-w-2xl">
        The future of data isn't just analyzed. It's generated, understood, and acted upon.
      </p>
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-purple-900/30 to-blue-900/30 flex items-center justify-center relative">
            <video 
              src={heroVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              data-testid="video-ai-visual"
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
  const { user, isAuthenticated } = useAuth();
  
  // Default to all tracks visible if not logged in or no tracks selected
  const selectedTracks = (isAuthenticated && user?.selectedTracks?.length) 
    ? user.selectedTracks 
    : ["genai", "agentic", "ml", "executive"];
  
  const isTrackVisible = (trackId: string) => selectedTracks.includes(trackId);
  
  // Count visible tracks for dynamic grid sizing
  const visibleTrackCount = selectedTracks.length;
  const gridClass = visibleTrackCount === 1 ? 'grid-cols-1 max-w-xl' :
                    visibleTrackCount === 2 ? 'md:grid-cols-2 max-w-4xl' :
                    visibleTrackCount === 3 ? 'md:grid-cols-2 lg:grid-cols-3 max-w-5xl' :
                    'md:grid-cols-2 max-w-6xl';
  
  return (
    <LandingLayout>
      <HeroSection selectedTracks={selectedTracks} />
      <AIVisualSection />
      
      <ContentSection title="Choose Your Learning Track">
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Four comprehensive learning paths covering the full spectrum of modern AI development and leadership.
        </p>
        <div className={`grid gap-6 ${gridClass} mx-auto`}>
          {isTrackVisible("genai") && (
          <ExploreCard
            title="Generative AI"
            description="Foundation models, fine-tuning, RAG, and LLM applications for modern enterprises."
            topics={genaiTopics}
            ctaText="Explore GenAI Curriculum"
            ctaHref="/genai"
            icon={Brain}
            gradient="bg-gradient-to-r from-purple-600 to-pink-600"
            accentColor="text-purple-500"
          />
          )}
          {isTrackVisible("agentic") && (
          <ExploreCard
            title="Agentic AI"
            description="Build autonomous agents that think, plan, and execute complex workflows."
            topics={agenticTopics}
            ctaText="Explore Agentic AI"
            ctaHref="/platform/vision"
            icon={Bot}
            gradient="bg-gradient-to-r from-blue-600 to-cyan-600"
            accentColor="text-blue-500"
          />
          )}
          {isTrackVisible("ml") && (
          <ExploreCard
            title="Machine Learning"
            description="Master supervised, unsupervised, deep learning, and reinforcement learning."
            topics={mlTopics}
            ctaText="Explore ML Academy"
            ctaHref="/ml"
            icon={BarChart3}
            gradient="bg-gradient-to-r from-emerald-600 to-teal-600"
            accentColor="text-emerald-500"
          />
          )}
          {isTrackVisible("executive") && (
          <ExploreCard
            title="Executive Leadership"
            description="75 chapters across 5 books mastering AI strategy, governance, and leadership."
            topics={executiveTopics}
            ctaText="Explore Executive Track"
            ctaHref="/executive"
            icon={Crown}
            gradient="bg-gradient-to-r from-amber-600 to-orange-600"
            accentColor="text-amber-500"
          />
          )}
        </div>
      </ContentSection>

      <ContentSection title="Why Learn Here?" className="bg-card/30">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
              <Brain className="w-5 h-5 text-purple-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Comprehensive Coverage</h3>
            <p className="text-xs text-muted-foreground">From fundamentals to production-ready systems</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
              <Wand2 className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Hands-On Learning</h3>
            <p className="text-xs text-muted-foreground">Interactive playgrounds and builders</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Enterprise Ready</h3>
            <p className="text-xs text-muted-foreground">Security, governance, and production patterns</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-3">
              <Zap className="w-5 h-5 text-cyan-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Latest Technologies</h3>
            <p className="text-xs text-muted-foreground">GPT 5.2, Opus 4.5, Nova 2, AgentCore, RFT</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
              <Globe className="w-5 h-5 text-orange-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Real-World Use Cases</h3>
            <p className="text-xs text-muted-foreground">Industry examples and proven patterns</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center mx-auto mb-3">
              <Target className="w-5 h-5 text-pink-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Career Growth</h3>
            <p className="text-xs text-muted-foreground">Skills for AI engineering roles</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-5 h-5 text-yellow-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Structured Learning</h3>
            <p className="text-xs text-muted-foreground">Clear paths from beginner to expert</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mx-auto mb-3">
              <Lightbulb className="w-5 h-5 text-indigo-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Practical Insights</h3>
            <p className="text-xs text-muted-foreground">Cost optimization and best practices</p>
          </Card>
          <Card className="text-center p-5">
            <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center mx-auto mb-3">
              <Award className="w-5 h-5 text-teal-500" />
            </div>
            <h3 className="font-semibold mb-1 text-sm">Expert Content</h3>
            <p className="text-xs text-muted-foreground">Created by AI practitioners</p>
          </Card>
        </div>
      </ContentSection>
    </LandingLayout>
  );
}
