import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { 
  Brain, Bot, BookOpen, CheckCircle2, Circle, ArrowRight, 
  Trophy, Target, Clock, Sparkles
} from "lucide-react";

const genaiModules = [
  { title: "Fundamentals", href: "/genai/fundamentals", completed: true },
  { title: "Foundation Models", href: "/genai/models", completed: true },
  { title: "Working with LLMs", href: "/genai/working-with-llms", completed: true },
  { title: "Fine-Tuning", href: "/genai/fine-tuning", completed: false },
  { title: "RAG Techniques", href: "/genai/rag", completed: false },
  { title: "Chatbots", href: "/genai/chatbots", completed: false },
  { title: "Evaluation", href: "/genai/evaluation", completed: false },
  { title: "Production", href: "/genai/production", completed: false },
];

const agenticModules = [
  { title: "Platform Vision", href: "/platform/vision", completed: true },
  { title: "Amazon Bedrock", href: "/services/bedrock", completed: true },
  { title: "AgentCore", href: "/services/agentcore", completed: false },
  { title: "Strands Agents", href: "/services/strands", completed: false },
  { title: "Gateway Patterns", href: "/architecture/gateways", completed: false },
  { title: "Multi-Agent Systems", href: "/architecture/multi-agent", completed: false },
  { title: "Memory Systems", href: "/advanced/memory", completed: false },
  { title: "Knowledge Graphs", href: "/advanced/knowledge-graphs", completed: false },
];

function TrackProgress({ 
  title, 
  description, 
  modules, 
  icon: Icon, 
  gradient,
  accentColor,
  continueHref,
  testIdPrefix
}: { 
  title: string;
  description: string;
  modules: typeof genaiModules;
  icon: typeof Brain;
  gradient: string;
  accentColor: string;
  continueHref: string;
  testIdPrefix: string;
}) {
  const completedCount = modules.filter(m => m.completed).length;
  const progress = Math.round((completedCount / modules.length) * 100);
  const nextModule = modules.find(m => !m.completed);

  return (
    <Card className="overflow-hidden" data-testid={`card-track-${testIdPrefix}`}>
      <CardHeader className={`${gradient} text-white`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl">{title}</CardTitle>
            <CardDescription className="text-white/80">{description}</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{progress}%</div>
            <div className="text-xs text-white/70">{completedCount}/{modules.length} modules</div>
          </div>
        </div>
        <Progress value={progress} className="mt-4 bg-white/20" />
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-2 mb-6">
          {modules.map((module) => (
            <Link key={module.title} href={module.href}>
              <div 
                className={`flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 cursor-pointer ${
                  module.completed ? 'bg-muted/30' : 'bg-muted/50'
                }`}
                data-testid={`link-module-${module.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {module.completed ? (
                  <CheckCircle2 className={`w-5 h-5 ${accentColor}`} />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                )}
                <span className={`text-sm font-medium flex-1 ${
                  module.completed ? 'text-muted-foreground line-through' : ''
                }`}>
                  {module.title}
                </span>
                {!module.completed && module === nextModule && (
                  <Badge variant="outline" className="text-xs">Up Next</Badge>
                )}
              </div>
            </Link>
          ))}
        </div>
        {nextModule && (
          <Link href={nextModule.href}>
            <Button className={`w-full ${gradient} text-white`} data-testid={`button-continue-${testIdPrefix}`}>
              Continue Learning: {nextModule.title}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        )}
        {!nextModule && (
          <div className="flex items-center justify-center gap-2 p-4 bg-muted/30 rounded-md">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium">Track Completed!</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StatsCard({ icon: Icon, label, value, color }: { icon: typeof Trophy; label: string; value: string; color: string }) {
  return (
    <Card className="p-4" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const totalModules = genaiModules.length + agenticModules.length;
  const completedModules = genaiModules.filter(m => m.completed).length + agenticModules.filter(m => m.completed).length;
  const overallProgress = Math.round((completedModules / totalModules) * 100);

  return (
    <PageLayout>
      <ContentPage
        title="Learning Dashboard"
        subtitle="Track your progress across Generative AI and Agentic AI learning paths."
        badge="Your Progress"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard", href: "/dashboard" },
        ]}
      >
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-8">
          <StatsCard 
            icon={Target} 
            label="Overall Progress" 
            value={`${overallProgress}%`} 
            color="bg-purple-500/20 text-purple-500" 
          />
          <StatsCard 
            icon={BookOpen} 
            label="Modules Completed" 
            value={`${completedModules}/${totalModules}`} 
            color="bg-blue-500/20 text-blue-500" 
          />
          <StatsCard 
            icon={Clock} 
            label="Est. Time Left" 
            value="~12 hrs" 
            color="bg-emerald-500/20 text-emerald-500" 
          />
          <StatsCard 
            icon={Sparkles} 
            label="Streak" 
            value="3 days" 
            color="bg-orange-500/20 text-orange-500" 
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <TrackProgress
            title="Generative AI"
            description="Foundation models, fine-tuning, RAG, and LLM applications"
            modules={genaiModules}
            icon={Brain}
            gradient="bg-gradient-to-r from-purple-600 to-pink-600"
            accentColor="text-purple-500"
            continueHref="/genai/fine-tuning"
            testIdPrefix="genai"
          />
          <TrackProgress
            title="Agentic AI"
            description="Autonomous agents that think, plan, and execute"
            modules={agenticModules}
            icon={Bot}
            gradient="bg-gradient-to-r from-blue-600 to-cyan-600"
            accentColor="text-blue-500"
            continueHref="/services/agentcore"
            testIdPrefix="agentic"
          />
        </div>

        <Card className="mt-8 p-6" data-testid="card-quick-actions">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/development/playground">
              <Button variant="outline" data-testid="button-agent-playground">
                <Bot className="w-4 h-4 mr-2" />
                Agent Playground
              </Button>
            </Link>
            <Link href="/genai/playground">
              <Button variant="outline" data-testid="button-genai-playground">
                <Brain className="w-4 h-4 mr-2" />
                GenAI Playground
              </Button>
            </Link>
            <Link href="/platform/learning-tracks">
              <Button variant="outline" data-testid="button-learning-tracks">
                <BookOpen className="w-4 h-4 mr-2" />
                View All Tracks
              </Button>
            </Link>
            <Link href="/tools-comparison">
              <Button variant="outline" data-testid="button-tools-comparison">
                <Target className="w-4 h-4 mr-2" />
                Tools Comparison
              </Button>
            </Link>
          </div>
        </Card>
      </ContentPage>
    </PageLayout>
  );
}
