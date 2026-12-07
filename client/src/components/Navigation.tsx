import QuickSearch from "@/components/QuickSearch";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { AILogo } from "@/components/AILogo";
import { Menu, X, Home, ChevronDown, ChevronRight, Crown, Bot, Shield, LogIn, LogOut, User, Settings, Award, LayoutDashboard, Sparkles, Flag, ListChecks } from "lucide-react";
import { usePendingCount } from "@/components/admin/PendingApprovals";
import { useAuth } from "@/contexts/AuthContext";
import { useSidebar } from "@/contexts/SidebarContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

interface NavItem {
  href: string;
  label: string;
  subtitle?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const agenticNavGroups: NavGroup[] = [
  {
    title: "NEW · DEC 2026",
    items: [
      { href: "/agentic/whats-new", label: "What's New" },
    ],
  },
  {
    title: "STRATEGY & LEARNING",
    items: [
      { href: "/platform/vision", label: "Vision & Roadmap" },
      { href: "/platform/capabilities", label: "Capability Overview" },
      { href: "/platform/portfolio", label: "Stacks by Cloud" },
      { href: "/platform/paths", label: "Learning Paths" },
      { href: "/services/buy-vs-make", label: "Buy vs Make" },
    ],
  },
  {
    title: "CORE AGENT CONCEPTS",
    items: [
      { href: "/architecture/single-agent", label: "Single-Agent Design" },
      { href: "/architecture/multi-agent", label: "Multi-Agent Systems" },
      { href: "/services/agentcore", label: "Agent Runtime" },
      { href: "/services/strands", label: "Agent SDK" },
      { href: "/services/tools", label: "Agent Tools" },
      { href: "/advanced/planning", label: "Planning & Reasoning" },
      { href: "/advanced/memory", label: "Memory Systems" },
      { href: "/advanced/rag", label: "RAG" },
      { href: "/advanced/knowledge-graphs", label: "Knowledge Bases" },
      { href: "/architecture/foundation", label: "Reference Architecture" },
      { href: "/architecture/gateways", label: "Gateway Patterns" },
      { href: "/advanced/specialized-agents", label: "Specialized Agents" },
      { href: "/advanced/protocols", label: "Agent Protocols" },
    ],
  },
  {
    title: "FOUNDATION MODELS & ORCHESTRATION",
    items: [
      { href: "/services/bedrock", label: "Model Platforms" },
      { href: "/services/nova", label: "Multimodal Models" },
      { href: "/services/frameworks", label: "Orchestration" },
      { href: "/advanced/customization", label: "Model Customization" },
    ],
  },
  {
    title: "HANDS-ON TOOLS",
    items: [
      { href: "/development/playground", label: "Agent Playground" },
      { href: "/development/builder", label: "Agent Builder" },
      { href: "/development/kiro", label: "Kiro IDE" },
      { href: "/services/catalog", label: "Services Catalog" },
    ],
  },
  {
    title: "AGENTIC PRODUCTION & OPS",
    items: [
      { href: "/implementation/getting-started", label: "Getting Started" },
      { href: "/implementation/use-cases", label: "Industry Use Cases" },
      { href: "/implementation/best-practices", label: "Best Practices" },
      { href: "/implementation/evaluation", label: "Testing & Evaluation" },
      { href: "/implementation/security", label: "Security & Guardrails", subtitle: "Operational Security & Agent Safety" },
      { href: "/implementation/platforms", label: "Enterprise Deployment" },
      { href: "/advanced/trends", label: "Future Trends" },
    ],
  },
  {
    title: "ANALYTICS & BI",
    items: [
      { href: "/services/bi-tools", label: "BI Tools" },
    ],
  },
];

const genaiNavGroups: NavGroup[] = [
  {
    title: "GENAI OVERVIEW",
    items: [
      { href: "/genai", label: "GenAI Home" },
      { href: "/genai/whats-new", label: "What's New · Dec 2026" },
      { href: "/genai/content", label: "Full Curriculum" },
      { href: "/genai/playground", label: "GenAI Playground" },
      { href: "/genai/executives", label: "GenAI for Executives" },
    ],
  },
  {
    title: "FOUNDATIONS",
    items: [
      { href: "/genai/fundamentals", label: "GenAI Fundamentals" },
      { href: "/genai/models", label: "Foundation Models" },
      { href: "/genai/working-with-llms", label: "Working with LLMs" },
    ],
  },
  {
    title: "MODEL TRAINING TECHNIQUES",
    items: [
      { href: "/genai/fine-tuning", label: "Fine-Tuning" },
      { href: "/genai/rft", label: "RL Fine-tuning" },
      { href: "/genai/emerging", label: "Emerging Techniques" },
    ],
  },
  {
    title: "RAG & RETRIEVAL SYSTEMS",
    items: [
      { href: "/genai/rag", label: "RAG Fundamentals" },
      { href: "/genai/chatbots", label: "Chatbots & Assistants" },
      { href: "/genai/evaluation", label: "Evaluation Methods" },
    ],
  },
  {
    title: "ADVANCED TOPICS",
    items: [
      { href: "/genai/advanced", label: "Advanced GenAI" },
      { href: "/genai/safety", label: "Safety & Ethics", subtitle: "Technical Guardrails & Content Filtering" },
      { href: "/genai/nextgen", label: "Next-Gen AI" },
    ],
  },
  {
    title: "GENAI PRODUCTION & ENTERPRISE",
    items: [
      { href: "/genai/production", label: "Production Deployment" },
      { href: "/genai/implementation", label: "Implementation" },
      { href: "/genai/enterprise", label: "Enterprise Platforms" },
      { href: "/genai/economics", label: "AI Economics" },
    ],
  },
  {
    title: "APPLICATIONS",
    items: [
      { href: "/genai/applications", label: "Cutting-Edge Apps" },
      { href: "/genai/protocols", label: "Protocols" },
    ],
  },
];

const executiveNavGroups: NavGroup[] = [
  {
    title: "EXECUTIVE OVERVIEW",
    items: [
      { href: "/executive", label: "Executive Home" },
      { href: "/executive/frameworks", label: "Frameworks" },
    ],
  },
  {
    title: "TECH FOR LEADERS",
    items: [
      { href: "/executive/tech", label: "Tech Hub" },
      { href: "/executive/tech/architecture", label: "Architecture" },
      { href: "/executive/tech/security", label: "Security & Compliance" },
      { href: "/executive/tech/operations", label: "Ops & Cost" },
      { href: "/executive/tech/cloud", label: "Cloud Guide" },
      { href: "/executive/ai-playbook-health-plans", label: "Health Plan Playbook" },
    ],
  },
  {
    title: "DEEP DIVES",
    items: [
      { href: "/executive/book1/technical-literacy", label: "Tech Literacy" },
      { href: "/executive/book2/data-strategy", label: "Data Strategy" },
      { href: "/executive/book2/ai-product", label: "AI Product" },
      { href: "/executive/book4/network", label: "Executive Network" },
      { href: "/executive/book5/agentic-ai", label: "Agentic AI" },
    ],
  },
  {
    title: "BOOKS",
    items: [
      { href: "/executive/book1", label: "Foundations" },
      { href: "/executive/book2", label: "Strategy & Risk" },
      { href: "/executive/book3", label: "Consulting" },
      { href: "/executive/book4", label: "Finance & Org" },
      { href: "/executive/book5", label: "Future Leadership" },
    ],
  },
];

const mlNavGroups: NavGroup[] = [
  {
    title: "ML OVERVIEW",
    items: [
      { href: "/ml", label: "ML Home" },
    ],
  },
  {
    title: "FUNDAMENTALS",
    items: [
      { href: "/ml/intro", label: "Introduction to ML" },
      { href: "/ml/data-prep", label: "Data Prep & Features" },
      { href: "/ml/evaluation", label: "Cross-Validation" },
      { href: "/ml/imbalanced", label: "Imbalanced Data" },
    ],
  },
  {
    title: "REGRESSION",
    items: [
      { href: "/ml/linear-regression", label: "Linear Regression" },
      { href: "/ml/regularized-regression", label: "Regularized Regression" },
      { href: "/ml/advanced-regression", label: "Advanced Regression" },
    ],
  },
  {
    title: "CLASSIFICATION",
    items: [
      { href: "/ml/logistic-regression", label: "Logistic Regression" },
      { href: "/ml/svm", label: "SVMs" },
      { href: "/ml/tree-classifiers", label: "Tree-Based Classifiers" },
      { href: "/ml/ensemble-methods", label: "Ensemble Methods" },
      { href: "/ml/probabilistic-classifiers", label: "Probabilistic Models" },
      { href: "/ml/instance-based", label: "Instance-Based" },
    ],
  },
  {
    title: "UNSUPERVISED",
    items: [
      { href: "/ml/clustering", label: "Clustering Algorithms" },
      { href: "/ml/dimensionality", label: "Dim. Reduction" },
      { href: "/ml/anomaly", label: "Anomaly Detection" },
      { href: "/ml/association", label: "Association Rules" },
    ],
  },
  {
    title: "DEEP LEARNING",
    items: [
      { href: "/ml/neural-networks", label: "Neural Networks" },
      { href: "/ml/conv-nets", label: "CNNs" },
      { href: "/ml/recurrent-nets", label: "RNNs" },
    ],
  },
  {
    title: "REINFORCEMENT LEARNING",
    items: [
      { href: "/ml/reinforcement-learning", label: "Introduction to RL" },
      { href: "/ml/value-based", label: "Value-Based Methods" },
      { href: "/ml/policy-based", label: "Policy-Based Methods" },
      { href: "/ml/rl-applications", label: "RL Applications" },
    ],
  },
  {
    title: "SPECIALIZED TOPICS",
    items: [
      { href: "/ml/time-series", label: "Time Series" },
      { href: "/ml/recommenders", label: "Recommendation Systems" },
      { href: "/ml/nlp", label: "NLP" },
    ],
  },
  {
    title: "DEPLOYMENT & PRACTICES",
    items: [
      { href: "/ml/hyperparameter", label: "Hyperparameter Tuning" },
      { href: "/ml/deployment", label: "Model Deployment" },
      { href: "/ml/mlops", label: "MLOps & Production" },
      { href: "/ml/ethics", label: "Ethical AI" },
      { href: "/ml/explainability", label: "Explainable ML" },
      { href: "/ml/monitoring", label: "Monitoring & Drift" },
    ],
  },
];

type Track = "genai" | "agentic" | "executive" | "ml";

function AdminPortalButton() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || user?.role !== "super_admin") return null;

  return (
    <Link href="/admin">
      <Button 
        size="sm" 
        className="text-xs sm:text-sm px-2 sm:px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
        data-testid="button-nav-admin"
      >
        <Shield className="w-3 h-3 mr-1" />
        <span className="hidden sm:inline">Admin Portal</span>
      </Button>
    </Link>
  );
}

function AuthNavButtons() {
  const { isAuthenticated, user, logout } = useAuth();
  const [, navigate] = useLocation();
  const pendingCount = usePendingCount();
  const isAdmin = !!user && ["admin", "super_admin"].includes(user.role);

  if (!isAuthenticated) {
    return (
      <Link href="/login">
        <Button size="sm" variant="outline" className="text-xs sm:text-sm px-2 sm:px-3">
          <LogIn className="w-3 h-3 mr-1" />
          <span className="hidden sm:inline">Login</span>
        </Button>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline" className="text-xs sm:text-sm px-2 sm:px-3 gap-1">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-[10px] font-bold">
            {(user?.nickname || user?.name || "U")[0].toUpperCase()}
          </div>
          <span className="hidden sm:inline max-w-[80px] truncate">{user?.nickname || user?.name?.split(" ")[0] || "User"}</span>
          {pendingCount > 0 && (
            <span className="rounded-full bg-red-600 px-1.5 text-[10px] font-bold leading-4 text-white" title={`${pendingCount} waiting for approval`} data-testid="badge-pending-count">
              {pendingCount}
            </span>
          )}
          <ChevronDown className="w-3 h-3 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium">{user?.name || "User"}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate("/dashboard")}>
          <LayoutDashboard className="w-4 h-4 mr-2" />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/profile")}>
          <User className="w-4 h-4 mr-2" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/settings")}>
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/certificates")}>
          <Award className="w-4 h-4 mr-2" />
          Certificates
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/my-flags")} data-testid="menu-my-flags">
          <Flag className="w-4 h-4 mr-2" />
          My flagged pages
        </DropdownMenuItem>
        {isAdmin && (
          <>
            <DropdownMenuSeparator />
            {user?.role === "super_admin" && (
              <DropdownMenuItem onClick={() => navigate("/admin/users")} data-testid="menu-pending-approvals">
                <Shield className="w-4 h-4 mr-2" />
                <span className="flex-1">Users and approvals</span>
                {pendingCount > 0 && <span className="rounded-full bg-red-600 px-1.5 text-[10px] font-bold leading-4 text-white">{pendingCount}</span>}
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => navigate("/admin/page-review")}>
              <ListChecks className="w-4 h-4 mr-2" />
              Page review
            </DropdownMenuItem>
            {user?.role === "super_admin" && (
              <DropdownMenuItem onClick={() => navigate("/admin")}>
                <Crown className="w-4 h-4 mr-2" />
                Admin Portal
              </DropdownMenuItem>
            )}
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => { logout(); navigate("/login"); }} className="text-red-600 focus:text-red-600">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getTrackFromLocation(location: string): Track {
  if (location.startsWith("/genai")) return "genai";
  if (location.startsWith("/executive")) return "executive";
  if (location.startsWith("/ml")) return "ml";
  return "agentic";
}

function getNavGroups(track: Track): NavGroup[] {
  switch (track) {
    case "genai": return genaiNavGroups;
    case "executive": return executiveNavGroups;
    case "ml": return mlNavGroups;
    default: return agenticNavGroups;
  }
}

interface NavigationProps {
  hideSidebar?: boolean;
}

/** Routes of the four learning sections (GenAI, Agentic, ML, Executive). The review bar shows only on these. */
export const LEARNING_ROUTES: ReadonlySet<string> = new Set(
  [...agenticNavGroups, ...genaiNavGroups, ...executiveNavGroups, ...mlNavGroups].flatMap((g) => g.items.map((i) => i.href)),
);

// The four learning sections as the menu shows them, for screens that list every page.
export const LEARNING_SECTIONS: ReadonlyArray<{ key: string; label: string; pages: ReadonlyArray<{ route: string; label: string; group: string }> }> = [
  { key: "agentic", label: "Agentic AI", groups: agenticNavGroups },
  { key: "genai", label: "Generative AI", groups: genaiNavGroups },
  { key: "executive", label: "Executive", groups: executiveNavGroups },
  { key: "ml", label: "Machine Learning", groups: mlNavGroups },
].map(({ key, label, groups }) => ({
  key,
  label,
  pages: groups.flatMap((g) => g.items.map((i) => ({ route: i.href, label: i.label, group: g.title }))),
}));

export default function Navigation({ hideSidebar = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();
  
  // Get user's selected tracks - only show all tracks for unauthenticated users
  // For authenticated users, use their saved selectedTracks (or empty array if none saved yet)
  const userTracks = isAuthenticated && user?.selectedTracks 
    ? (user.selectedTracks.length > 0 ? user.selectedTracks : ["genai", "agentic", "ml", "executive"])
    : ["genai", "agentic", "ml", "executive"];
  const isTrackVisible = (track: string) => userTracks.includes(track);
  
  const currentTrack = getTrackFromLocation(location);
  const navGroups = getNavGroups(currentTrack);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(navGroups.map(g => g.title));

  // Keep the current page's group open and its menu entry in view.
  useEffect(() => {
    const group = navGroups.find((g) => g.items.some((i) => i.href === location));
    if (group) setExpandedGroups((prev) => (prev.includes(group.title) ? prev : [...prev, group.title]));
    // Scroll only the page list (the logo, track picker and Dashboard stay pinned), never the window.
    const t = setTimeout(() => {
      const list = document.querySelector<HTMLElement>("[data-sidebar-scroller]");
      const item = list?.querySelector<HTMLElement>("[data-sidebar-current]");
      if (!list || !item) return;
      const top = item.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
      if (top < list.scrollTop || top + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top - list.clientHeight / 3;
    }, 50);
    return () => clearTimeout(t);
  }, [location]);

  const handleTrackChange = (track: Track) => {
    switch (track) {
      case "genai":
        setLocation("/genai");
        break;
      case "executive":
        setLocation("/executive");
        break;
      case "ml":
        setLocation("/ml");
        break;
      default:
        setLocation("/platform/vision");
    }
  };

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  const topNavLinks = [
    { href: "/home", label: "Home" },
  ];

  return (
    <>
      {/* Fixed Sidebar - Desktop (hidden when hideSidebar is true) */}
      {!hideSidebar && (
      <aside 
        className={`fixed top-0 left-0 h-full bg-background border-r border-border z-40 transition-all duration-300 hidden lg:block ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}
        data-testid="sidebar"
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="p-4 border-b border-border">
            <Link href="/home" className="flex items-center gap-2" data-testid="sidebar-link-home">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                currentTrack === "genai" ? "bg-gradient-to-br from-cyan-500 to-blue-500" : 
                currentTrack === "executive" ? "bg-gradient-to-br from-amber-500 to-orange-500" :
                currentTrack === "ml" ? "bg-gradient-to-br from-emerald-500 to-teal-500" :
                "bg-gradient-to-br from-purple-500 to-blue-500"
              }`}>
                {currentTrack === "executive" ? <Crown className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <span className="font-semibold text-lg">
                {currentTrack === "genai" ? "GenAI" : currentTrack === "executive" ? "Executive" : currentTrack === "ml" ? "Machine Learning" : "Agentic AI"}
              </span>
            </Link>
          </div>

          {/* Track Selector Dropdown */}
          <div className="p-3 border-b border-border">
            <Select value={currentTrack} onValueChange={(value) => handleTrackChange(value as Track)}>
              <SelectTrigger className="w-full" data-testid="select-track">
                <SelectValue placeholder="Select Track" />
              </SelectTrigger>
              <SelectContent>
                {isTrackVisible("genai") && <SelectItem value="genai" data-testid="select-item-genai">Generative AI</SelectItem>}
                {isTrackVisible("agentic") && <SelectItem value="agentic" data-testid="select-item-agentic">Agentic AI</SelectItem>}
                {isTrackVisible("ml") && <SelectItem value="ml" data-testid="select-item-ml">Machine Learning</SelectItem>}
                {isTrackVisible("executive") && <SelectItem value="executive" data-testid="select-item-executive">Executive Leadership</SelectItem>}
              </SelectContent>
            </Select>
          </div>

          {/* Dashboard Link */}
          <div className="p-2">
            <Link href={currentTrack === "genai" ? "/genai" : currentTrack === "executive" ? "/executive" : "/home"} data-testid="sidebar-link-dashboard">
              <Button
                variant="ghost"
                className={`w-full justify-start gap-2 ${location === "/" || location === "/genai" ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}
              >
                <Home className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
          </div>

          {/* Nav Groups */}
          <nav className="min-h-0 flex-1 overflow-y-auto px-2 pb-4" data-sidebar-scroller>
            {navGroups.map((group) => (
              <div key={group.title} className="mb-2">
                <button
                  onClick={() => toggleGroup(group.title)}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-cyan-400 tracking-wider text-left"
                  data-testid={`sidebar-group-${group.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <span className="text-left">{group.title}</span>
                  {expandedGroups.includes(group.title) ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                </button>
                {expandedGroups.includes(group.title) && (
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} aria-current={location === item.href ? "page" : undefined} data-sidebar-current={location === item.href ? "" : undefined} data-testid={`sidebar-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`w-full justify-start text-sm font-normal pl-4 h-auto py-1.5 text-left ${
                            location === item.href 
                              ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-cyan-400" 
                              : "text-muted-foreground"
                          }`}
                        >
                          <div className="flex flex-col items-start text-left">
                            <span className="text-left">{item.label}</span>
                            {item.subtitle && (
                              <span className="text-[10px] text-muted-foreground font-normal text-left">({item.subtitle})</span>
                            )}
                          </div>
                        </Button>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>
      )}

      {/* Top Navigation Bar */}
      <nav className={`fixed top-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 ${!hideSidebar && isSidebarOpen ? 'lg:left-64' : 'lg:left-0'} left-0`} data-testid="navigation">
        <div className="px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Left side: Sidebar toggle + Logo */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Sidebar Toggle - Desktop (hidden when hideSidebar is true) */}
              {!hideSidebar && (
              <Button
                variant="ghost"
                size="icon"
                className="hidden lg:flex"
                onClick={toggleSidebar}
                data-testid="button-toggle-sidebar"
              >
                <Menu className="w-5 h-5" />
              </Button>
              )}

              {/* Logo - Always visible */}
              <Link href="/home" className="flex items-center gap-2" data-testid="link-home">
                <AILogo size={32} />
                <span className="font-semibold text-sm sm:text-base whitespace-nowrap">Modern AI Academy</span>
              </Link>
            </div>

            <div className="flex-1" />

            {/* Right side: Admin Portal + Track buttons + Auth + mobile menu */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <QuickSearch />
              <div className="hidden xl:flex items-center gap-1 sm:gap-2" data-testid="track-buttons">
              {isTrackVisible("genai") && (
                <Link href="/genai">
                  <Button 
                    size="sm" 
                    className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "genai" ? "bg-purple-600/80 text-white" : "bg-purple-600/20 text-purple-300 border border-purple-500/30"}`}
                    data-testid="button-nav-genai"
                  >
                    GenAI
                  </Button>
                </Link>
              )}
              {isTrackVisible("agentic") && (
                <Link href="/platform/vision">
                  <Button 
                    size="sm" 
                    className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "agentic" ? "bg-blue-600/80 text-white" : "bg-blue-600/20 text-blue-300 border border-blue-500/30"}`}
                    data-testid="button-nav-agentic"
                  >
                    Agentic AI
                  </Button>
                </Link>
              )}
              {isTrackVisible("ml") && (
                <Link href="/ml">
                  <Button 
                    size="sm" 
                    className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "ml" ? "bg-emerald-600/80 text-white" : "bg-emerald-600/20 text-emerald-300 border border-emerald-500/30"}`}
                    data-testid="button-nav-ml"
                  >
                    ML
                  </Button>
                </Link>
              )}
              {isTrackVisible("executive") && (
                <Link href="/executive">
                  <Button 
                    size="sm" 
                    className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "executive" ? "bg-amber-600/80 text-white" : "bg-amber-600/20 text-amber-300 border border-amber-500/30"}`}
                    data-testid="button-nav-executive"
                  >
                    Executive Leadership
                  </Button>
                </Link>
              )}
              </div>
              <AuthNavButtons />
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsOpen(!isOpen)}
                data-testid="button-mobile-menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md max-h-[80vh] overflow-y-auto">
            <div className="px-6 py-4">
              <Link href="/home" onClick={() => setIsOpen(false)}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-2 mb-2"
                  data-testid="mobile-link-dashboard"
                >
                  <Home className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
              {navGroups.map((group) => (
                <div key={group.title} className="mb-4">
                  <div className="text-xs font-semibold text-cyan-400 tracking-wider px-3 py-2 text-left">
                    {group.title}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`w-full justify-start pl-4 h-auto py-1.5 text-left ${
                            location === item.href ? "bg-sidebar-accent" : ""
                          }`}
                          data-testid={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <div className="flex flex-col items-start text-left">
                            <span className="text-left">{item.label}</span>
                            {item.subtitle && (
                              <span className="text-[10px] text-muted-foreground font-normal text-left">({item.subtitle})</span>
                            )}
                          </div>
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link href={currentTrack === "genai" ? "/genai/fundamentals" : currentTrack === "executive" ? "/executive/book1" : "/platform/vision"} onClick={() => setIsOpen(false)}>
                <Button className={`w-full bg-gradient-to-r ${
                  currentTrack === "genai" ? "from-cyan-600 to-blue-600" : 
                  currentTrack === "executive" ? "from-amber-600 to-orange-600" : 
                  "from-purple-600 to-blue-600"
                } mt-4`} data-testid="mobile-button-start">
                  Start Learning
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
