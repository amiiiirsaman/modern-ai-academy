import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles, Home, ChevronDown, ChevronRight, Crown, Bot } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    title: "STRATEGY & LEARNING",
    items: [
      { href: "/platform/vision", label: "Vision & Roadmap" },
      { href: "/platform/capabilities", label: "Capability Overview" },
      { href: "/platform/portfolio", label: "Technology Stacks by Cloud" },
      { href: "/platform/paths", label: "Learning Paths & Skill Tracks" },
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
      { href: "/services/frameworks", label: "Orchestration Frameworks" },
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
];

const genaiNavGroups: NavGroup[] = [
  {
    title: "GENAI OVERVIEW",
    items: [
      { href: "/genai", label: "GenAI Home" },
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
      { href: "/genai/rft", label: "Reinforcement Fine-tuning" },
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
      { href: "/genai/protocols", label: "Communication Protocols" },
    ],
  },
];

const executiveNavGroups: NavGroup[] = [
  {
    title: "EXECUTIVE OVERVIEW",
    items: [
      { href: "/executive", label: "Executive Home" },
      { href: "/executive/frameworks", label: "Framework Comparison" },
    ],
  },
  {
    title: "BOOKS",
    items: [
      { href: "/executive/book1", label: "Foundation & Presence" },
      { href: "/executive/book2", label: "Strategy & Risk" },
      { href: "/executive/book3", label: "Consulting & Architecture" },
      { href: "/executive/book4", label: "Finance & Organization" },
      { href: "/executive/book5", label: "Future Leadership" },
    ],
  },
];

const mlNavGroups: NavGroup[] = [
  {
    title: "ML OVERVIEW",
    items: [
      { href: "/ml", label: "ML Home" },
      { href: "/ml/curriculum", label: "Full Curriculum" },
      { href: "/ml/paths", label: "Learning Paths" },
      { href: "/ml/playground", label: "ML Playground" },
    ],
  },
  {
    title: "PART I: FUNDAMENTALS",
    items: [
      { href: "/ml/intro", label: "Ch 1: Introduction to ML" },
      { href: "/ml/data-prep", label: "Ch 2: Data Prep & Features" },
      { href: "/ml/evaluation", label: "Ch 3: Cross-Validation" },
      { href: "/ml/imbalanced", label: "Ch 4: Imbalanced Data" },
    ],
  },
  {
    title: "PART II-A: REGRESSION",
    items: [
      { href: "/ml/linear-regression", label: "Ch 5: Linear Regression" },
      { href: "/ml/regularized-regression", label: "Ch 6: Regularized Regression" },
      { href: "/ml/advanced-regression", label: "Ch 7: Advanced Regression" },
    ],
  },
  {
    title: "PART II-B: CLASSIFICATION",
    items: [
      { href: "/ml/logistic-regression", label: "Ch 8: Logistic Regression" },
      { href: "/ml/svm", label: "Ch 9: Support Vector Machines" },
      { href: "/ml/tree-classifiers", label: "Ch 10: Tree-Based Classifiers" },
      { href: "/ml/ensemble-methods", label: "Ch 11: Ensemble Methods" },
      { href: "/ml/probabilistic-classifiers", label: "Ch 12: Probabilistic Classifiers" },
      { href: "/ml/instance-based", label: "Ch 13: Instance-Based Learning" },
    ],
  },
  {
    title: "PART III: UNSUPERVISED",
    items: [
      { href: "/ml/clustering", label: "Ch 14: Clustering Algorithms" },
      { href: "/ml/dimensionality", label: "Ch 15: Dimensionality Reduction" },
      { href: "/ml/anomaly", label: "Ch 16: Anomaly Detection" },
      { href: "/ml/association", label: "Ch 17: Association Rules" },
    ],
  },
  {
    title: "PART IV: DEEP LEARNING",
    items: [
      { href: "/ml/neural-networks", label: "Ch 18: Neural Networks" },
      { href: "/ml/cnn", label: "Ch 19: CNNs" },
      { href: "/ml/rnn", label: "Ch 20: RNNs" },
      { href: "/ml/advanced-dl", label: "Ch 21: Advanced Deep Learning" },
    ],
  },
  {
    title: "PART V: REINFORCEMENT LEARNING",
    items: [
      { href: "/ml/rl-intro", label: "Ch 22: Introduction to RL" },
      { href: "/ml/value-methods", label: "Ch 23: Value-Based Methods" },
      { href: "/ml/policy-methods", label: "Ch 24: Policy-Based Methods" },
      { href: "/ml/rl-applications", label: "Ch 25: RL Applications" },
    ],
  },
  {
    title: "SPECIALIZED TOPICS",
    items: [
      { href: "/ml/time-series", label: "Ch 26: Time Series" },
      { href: "/ml/recommenders", label: "Ch 27: Recommendation Systems" },
      { href: "/ml/nlp", label: "Ch 28: NLP" },
    ],
  },
  {
    title: "DEPLOYMENT & PRACTICES",
    items: [
      { href: "/ml/hyperparameter", label: "Ch 29: Hyperparameter Optimization" },
      { href: "/ml/deployment", label: "Ch 30: Model Deployment" },
      { href: "/ml/mlops", label: "Ch 31: MLOps & Production" },
      { href: "/ml/ethics", label: "Ch 32: Ethical AI" },
      { href: "/ml/explainability", label: "Ch 33: Explainable ML" },
      { href: "/ml/monitoring", label: "Ch 34: Monitoring & Drift" },
    ],
  },
];

type Track = "genai" | "agentic" | "executive" | "ml";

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

export default function Navigation({ hideSidebar = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const [location, setLocation] = useLocation();
  
  const currentTrack = getTrackFromLocation(location);
  const navGroups = getNavGroups(currentTrack);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(navGroups.map(g => g.title));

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
    { href: "/", label: "Home" },
  ];

  return (
    <>
      {/* Fixed Sidebar - Desktop (hidden when hideSidebar is true) */}
      {!hideSidebar && (
      <aside 
        className={`fixed top-0 left-0 h-full bg-background border-r border-border z-40 transition-all duration-300 hidden lg:block ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}
        data-testid="sidebar"
      >
        <div className="h-full overflow-y-auto">
          {/* Logo */}
          <div className="p-4 border-b border-border">
            <Link href="/" className="flex items-center gap-2" data-testid="sidebar-link-home">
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
                <SelectItem value="genai" data-testid="select-item-genai">Generative AI</SelectItem>
                <SelectItem value="agentic" data-testid="select-item-agentic">Agentic AI</SelectItem>
                <SelectItem value="ml" data-testid="select-item-ml">Machine Learning</SelectItem>
                <SelectItem value="executive" data-testid="select-item-executive">Executive Leadership</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Dashboard Link */}
          <div className="p-2">
            <Link href={currentTrack === "genai" ? "/genai" : currentTrack === "executive" ? "/executive" : "/"} data-testid="sidebar-link-dashboard">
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
          <nav className="px-2 pb-4">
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
                      <Link key={item.href} href={item.href} data-testid={`sidebar-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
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
                              <span className="text-[10px] text-muted-foreground/60 font-normal text-left">({item.subtitle})</span>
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
              <Link href="/" className="flex items-center gap-2" data-testid="link-home">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-sm sm:text-base whitespace-nowrap">Modern AI Academy</span>
              </Link>
            </div>

            <div className="flex-1" />

            {/* Right side: GenAI/Agentic/Executive buttons + mobile menu */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <Link href="/genai">
                <Button 
                  size="sm" 
                  className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "genai" ? "bg-purple-600/80 text-white" : "bg-purple-600/20 text-purple-300 border border-purple-500/30"}`}
                  data-testid="button-nav-genai"
                >
                  GenAI
                </Button>
              </Link>
              <Link href="/platform/vision">
                <Button 
                  size="sm" 
                  className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "agentic" ? "bg-blue-600/80 text-white" : "bg-blue-600/20 text-blue-300 border border-blue-500/30"}`}
                  data-testid="button-nav-agentic"
                >
                  Agentic AI
                </Button>
              </Link>
              <Link href="/ml">
                <Button 
                  size="sm" 
                  className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "ml" ? "bg-emerald-600/80 text-white" : "bg-emerald-600/20 text-emerald-300 border border-emerald-500/30"}`}
                  data-testid="button-nav-ml"
                >
                  ML
                </Button>
              </Link>
              <Link href="/executive">
                <Button 
                  size="sm" 
                  className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "executive" ? "bg-amber-600/80 text-white" : "bg-amber-600/20 text-amber-300 border border-amber-500/30"}`}
                  data-testid="button-nav-executive"
                >
                  Executive Leadership
                </Button>
              </Link>
              <Link href="/assistant">
                <Button 
                  size="sm" 
                  className="text-xs sm:text-sm px-2 sm:px-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
                  data-testid="button-nav-assistant"
                >
                  <Bot className="w-3 h-3 mr-1" />
                  <span className="hidden sm:inline">AI Assistant</span>
                </Button>
              </Link>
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
              <Link href="/" onClick={() => setIsOpen(false)}>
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
                              <span className="text-[10px] text-muted-foreground/60 font-normal text-left">({item.subtitle})</span>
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
