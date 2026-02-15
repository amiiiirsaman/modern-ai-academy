import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { 
  Brain, Bot, BookOpen, CheckCircle2, Circle, ArrowRight, 
  Trophy, Target, Clock, Sparkles, Flame, BarChart3, 
  GraduationCap, Briefcase, Cpu, Loader2
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useProgressStats, useTrackSummaries } from "@/hooks/useProgress";

const TRACK_CONFIG: Record<string, {
  title: string;
  description: string;
  icon: typeof Brain;
  gradient: string;
  accentColor: string;
  homeRoute: string;
}> = {
  genai: {
    title: "Generative AI",
    description: "Master LLMs, RAG, fine-tuning, and production deployment",
    icon: Sparkles,
    gradient: "bg-gradient-to-r from-purple-600 to-pink-600",
    accentColor: "text-purple-600",
    homeRoute: "/genai",
  },
  agentic: {
    title: "Agentic AI",
    description: "Build autonomous AI agents with Bedrock, Strands, and multi-agent systems",
    icon: Bot,
    gradient: "bg-gradient-to-r from-blue-600 to-cyan-600",
    accentColor: "text-blue-600",
    homeRoute: "/platform/vision",
  },
  ml: {
    title: "Machine Learning",
    description: "From regression to deep learning, MLOps, and deployment",
    icon: Cpu,
    gradient: "bg-gradient-to-r from-green-600 to-emerald-600",
    accentColor: "text-green-600",
    homeRoute: "/ml",
  },
  executive: {
    title: "Executive Leadership",
    description: "AI strategy, governance, and transformation for business leaders",
    icon: Briefcase,
    gradient: "bg-gradient-to-r from-amber-600 to-orange-600",
    accentColor: "text-amber-600",
    homeRoute: "/executive",
  },
};

// Route mapping: module slug → frontend route
const SLUG_TO_ROUTE: Record<string, string> = {
  // Agentic
  "platform-vision": "/platform/vision",
  "platform-capabilities": "/platform/capabilities",
  "platform-portfolio": "/platform/portfolio",
  "platform-eli5": "/platform/eli5",
  "services-bedrock": "/services/bedrock",
  "services-agentcore": "/services/agentcore",
  "services-nova": "/services/nova",
  "services-strands": "/services/strands",
  "services-tools": "/services/tools",
  "services-buy-vs-make": "/services/buy-vs-make",
  "services-catalog": "/services/catalog",
  "services-bi-tools": "/services/bi-tools",
  "services-frameworks": "/services/frameworks",
  "architecture-gateways": "/architecture/gateways",
  "architecture-multi-agent": "/architecture/multi-agent",
  "architecture-foundation": "/architecture/foundation",
  "architecture-single-agent": "/architecture/single-agent",
  "operations-observability": "/operations/observability",
  "operations-hitl": "/operations/hitl",
  "operations-legal": "/operations/legal",
  "advanced-memory": "/advanced/memory",
  "advanced-knowledge-graphs": "/advanced/knowledge-graphs",
  "advanced-rag": "/advanced/rag",
  "advanced-customization": "/advanced/customization",
  "advanced-specialized-agents": "/advanced/specialized-agents",
  "advanced-planning": "/advanced/planning",
  "advanced-trends": "/advanced/trends",
  "advanced-protocols": "/advanced/protocols",
  "implementation-use-cases": "/implementation/use-cases",
  "implementation-getting-started": "/implementation/getting-started",
  "implementation-best-practices": "/implementation/best-practices",
  "implementation-evaluation": "/implementation/evaluation",
  "implementation-security": "/implementation/security",
  "implementation-platforms": "/implementation/platforms",
  "development-playground": "/development/playground",
  "development-builder": "/development/builder",
  "development-kiro": "/development/kiro",
  // GenAI
  "genai-home": "/genai",
  "genai-content": "/genai/content",
  "genai-fundamentals": "/genai/fundamentals",
  "genai-models": "/genai/models",
  "genai-working-with-llms": "/genai/working-with-llms",
  "genai-fine-tuning": "/genai/fine-tuning",
  "genai-rag": "/genai/rag",
  "genai-chatbots": "/genai/chatbots",
  "genai-evaluation": "/genai/evaluation",
  "genai-advanced": "/genai/advanced",
  "genai-safety": "/genai/safety",
  "genai-production": "/genai/production",
  "genai-implementation": "/genai/implementation",
  "genai-enterprise": "/genai/enterprise",
  "genai-nextgen": "/genai/nextgen",
  "genai-economics": "/genai/economics",
  "genai-emerging": "/genai/emerging",
  "genai-applications": "/genai/applications",
  "genai-playground": "/genai/playground",
  "genai-executives": "/genai/executives",
  "genai-protocols": "/genai/protocols",
  "genai-rft": "/genai/rft",
  "genai-healthcare": "/genai/healthcare",
  // Executive
  "executive-home": "/executive",
  "executive-frameworks": "/executive/frameworks",
  "executive-book1": "/executive/book1",
  "executive-book1-cases": "/executive/book1/cases",
  "executive-book1-technical-literacy": "/executive/book1/technical-literacy",
  "executive-book2": "/executive/book2",
  "executive-book2-cases": "/executive/book2/cases",
  "executive-book2-data-strategy": "/executive/book2/data-strategy",
  "executive-book2-ai-product": "/executive/book2/ai-product",
  "executive-book3": "/executive/book3",
  "executive-book3-cases": "/executive/book3/cases",
  "executive-book4": "/executive/book4",
  "executive-book4-cases": "/executive/book4/cases",
  "executive-book4-network": "/executive/book4/network",
  "executive-book5": "/executive/book5",
  "executive-book5-cases": "/executive/book5/cases",
  "executive-book5-agentic-ai": "/executive/book5/agentic-ai",
  // ML
  "ml-home": "/ml",
  "ml-intro": "/ml/intro",
  "ml-data-prep": "/ml/data-prep",
  "ml-evaluation": "/ml/evaluation",
  "ml-imbalanced": "/ml/imbalanced",
  "ml-linear-regression": "/ml/linear-regression",
  "ml-regularized-regression": "/ml/regularized-regression",
  "ml-advanced-regression": "/ml/advanced-regression",
  "ml-logistic-regression": "/ml/logistic-regression",
  "ml-svm": "/ml/svm",
  "ml-tree-classifiers": "/ml/tree-classifiers",
  "ml-ensemble-methods": "/ml/ensemble-methods",
  "ml-probabilistic-classifiers": "/ml/probabilistic-classifiers",
  "ml-instance-based": "/ml/instance-based",
  "ml-clustering": "/ml/clustering",
  "ml-dimensionality": "/ml/dimensionality",
  "ml-anomaly": "/ml/anomaly",
  "ml-association": "/ml/association",
  "ml-neural-networks": "/ml/neural-networks",
  "ml-conv-nets": "/ml/conv-nets",
  "ml-recurrent-nets": "/ml/recurrent-nets",
  "ml-reinforcement-learning": "/ml/reinforcement-learning",
  "ml-value-based": "/ml/value-based",
  "ml-policy-based": "/ml/policy-based",
  "ml-rl-applications": "/ml/rl-applications",
  "ml-time-series": "/ml/time-series",
  "ml-recommenders": "/ml/recommenders",
  "ml-nlp": "/ml/nlp",
  "ml-hyperparameter": "/ml/hyperparameter",
  "ml-deployment": "/ml/deployment",
  "ml-mlops": "/ml/mlops",
  "ml-ethics": "/ml/ethics",
  "ml-explainability": "/ml/explainability",
  "ml-monitoring": "/ml/monitoring",
};

export function getModuleRoute(slug: string): string {
  return SLUG_TO_ROUTE[slug] || `/modules/${slug}`;
}

function TrackProgress({ trackData }: { trackData: any }) {
  const config = TRACK_CONFIG[trackData.track];
  if (!config) return null;

  const Icon = config.icon;
  const completedCount = trackData.completedModules;
  const totalCount = trackData.totalModules;
  const progressPercent = trackData.progressPercent;
  const trackModules = trackData.modules || [];

  // Find the next uncompleted module
  const completedSlugs = new Set(
    trackModules
      .filter((m: any) => m.userProgress?.completed || false)
      .map((m: any) => m.slug)
  );
  const nextModule = trackModules.find((m: any) => !completedSlugs.has(m.slug));

  // Show at most 10 modules
  const displayModules = trackModules.slice(0, 10);
  const hiddenCount = trackModules.length - displayModules.length;

  return (
    <Card className="overflow-hidden">
      <CardHeader className={`${config.gradient} text-white`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl">{config.title}</CardTitle>
            <CardDescription className="text-white/80">{config.description}</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{progressPercent}%</div>
            <div className="text-xs text-white/70">{completedCount}/{totalCount} modules</div>
          </div>
        </div>
        <Progress value={progressPercent} className="mt-4 bg-white/20" />
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-2 mb-6">
          {displayModules.map((module: any) => {
            const isCompleted = completedSlugs.has(module.slug);
            const isNext = nextModule && module.id === nextModule.id;
            const route = getModuleRoute(module.slug);

            return (
              <Link key={module.id} href={route}>
                <div 
                  className={`flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 cursor-pointer ${
                    isCompleted ? 'bg-muted/30' : 'bg-muted/50'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className={`w-5 h-5 ${config.accentColor}`} />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                  <span className={`text-sm font-medium flex-1 ${
                    isCompleted ? 'text-muted-foreground line-through' : ''
                  }`}>
                    {module.title}
                  </span>
                  {module.isPremium && (
                    <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">Premium</Badge>
                  )}
                  {!isCompleted && isNext && (
                    <Badge variant="outline" className="text-xs">Up Next</Badge>
                  )}
                </div>
              </Link>
            );
          })}
          {hiddenCount > 0 && (
            <Link href={config.homeRoute}>
              <div className="text-center text-sm text-muted-foreground py-2 hover:text-foreground cursor-pointer">
                + {hiddenCount} more modules →
              </div>
            </Link>
          )}
        </div>
        {nextModule ? (
          <Link href={getModuleRoute(nextModule.slug)}>
            <Button className={`w-full ${config.gradient} text-white`}>
              Continue Learning: {nextModule.title}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        ) : progressPercent === 100 ? (
          <div className="flex items-center justify-center gap-2 p-4 bg-muted/30 rounded-md">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium">Track Completed! 🎉</span>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function StatsCard({ icon: Icon, label, value, color }: { icon: typeof Trophy; label: string; value: string; color: string }) {
  return (
    <Card className="p-4">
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
  const { isAuthenticated, user } = useAuth();
  const { data: statsData, isLoading: statsLoading } = useProgressStats();
  const { data: tracksData, isLoading: tracksLoading } = useTrackSummaries();

  const isLoading = statsLoading || tracksLoading;

  // Pull stats from API or use defaults
  const stats = statsData?.stats || {
    totalModules: 0,
    completedModules: 0,
    overallPercent: 0,
    totalTimeSpentMinutes: 0,
    streak: 0,
    trackStats: [],
  };

  const tracks = tracksData?.tracks || [];

  // Format time
  const hours = Math.floor(stats.totalTimeSpentMinutes / 60);
  const mins = stats.totalTimeSpentMinutes % 60;
  const timeDisplay = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  return (
    <PageLayout>
      <ContentPage
        title="Learning Dashboard"
        subtitle={isAuthenticated
          ? `Welcome back, ${user?.name || user?.username || "Learner"}! Track your progress across all learning tracks.`
          : "Track your progress across Generative AI, Agentic AI, Machine Learning, and Executive AI learning paths."}
        badge="Your Progress"
        breadcrumbs={[
          { label: "Home", href: "/home" },
          { label: "Dashboard" }
        ]}
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            <span className="ml-3 text-muted-foreground">Loading your progress...</span>
          </div>
        ) : (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <StatsCard icon={Target} label="Modules Completed" value={`${stats.completedModules}/${stats.totalModules}`} color="bg-blue-100 text-blue-600" />
              <StatsCard icon={BarChart3} label="Overall Progress" value={`${stats.overallPercent}%`} color="bg-green-100 text-green-600" />
              <StatsCard icon={Clock} label="Time Invested" value={timeDisplay} color="bg-purple-100 text-purple-600" />
              <StatsCard icon={Flame} label="Day Streak" value={`${stats.streak}`} color="bg-orange-100 text-orange-600" />
            </div>

            {/* Track Progress Cards */}
            {!isAuthenticated && (
              <div className="mb-8 p-6 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-lg">Sign in to track your progress</h3>
                    <p className="text-sm text-muted-foreground">Create an account or log in to save your progress across all learning tracks.</p>
                  </div>
                  <Link href="/login">
                    <Button className="ml-auto">Sign In</Button>
                  </Link>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {tracks.map((trackData: any) => (
                <TrackProgress key={trackData.track} trackData={trackData} />
              ))}
            </div>

            {tracks.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">No modules found</p>
                <p className="text-sm">Content modules haven't been loaded yet. Please run the seed script.</p>
              </div>
            )}
          </>
        )}
      </ContentPage>
    </PageLayout>
  );
}
