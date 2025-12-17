import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles, Home, ChevronDown, ChevronRight, Crown } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface NavGroup {
  title: string;
  items: { href: string; label: string }[];
}

const agenticNavGroups: NavGroup[] = [
  {
    title: "STRATEGY & LEARNING",
    items: [
      { href: "/platform/vision", label: "Vision & Roadmap" },
      { href: "/platform/portfolio", label: "Capability Overview" },
      { href: "/platform/paths", label: "Learning Paths" },
      { href: "/platform/learning-tracks", label: "Skill Tracks" },
    ],
  },
  {
    title: "HANDS-ON TOOLS",
    items: [
      { href: "/development/playground", label: "Agent Playground" },
      { href: "/development/builder", label: "Agent Builder" },
      { href: "/development/kiro", label: "Kiro IDE" },
      { href: "/services/catalog", label: "Services Catalog" },
      { href: "/services/bi-tools", label: "BI & Analytics" },
      { href: "/tools-comparison", label: "Framework Comparison" },
    ],
  },
  {
    title: "FOUNDATION MODELS",
    items: [
      { href: "/services/bedrock", label: "Model Platforms" },
      { href: "/services/nova", label: "Multimodal Models" },
      { href: "/services/frameworks", label: "Orchestration Frameworks" },
      { href: "/advanced/customization", label: "Model Customization" },
    ],
  },
  {
    title: "AGENT FRAMEWORKS",
    items: [
      { href: "/services/agentcore", label: "Agent Runtime" },
      { href: "/services/strands", label: "Agent SDK" },
      { href: "/advanced/specialized-agents", label: "Specialized Agents" },
      { href: "/advanced/protocols", label: "Agent Protocols" },
    ],
  },
  {
    title: "ARCHITECTURE PATTERNS",
    items: [
      { href: "/architecture/foundation", label: "Reference Architecture" },
      { href: "/architecture/gateways", label: "Gateway Patterns" },
      { href: "/architecture/single-agent", label: "Single-Agent Design" },
      { href: "/architecture/multi-agent", label: "Multi-Agent Systems" },
    ],
  },
  {
    title: "KNOWLEDGE & MEMORY",
    items: [
      { href: "/advanced/memory", label: "Memory Systems" },
      { href: "/advanced/knowledge-graphs", label: "Knowledge Base" },
      { href: "/advanced/rag", label: "RAG & Retrieval" },
      { href: "/advanced/planning", label: "Planning & Reasoning" },
    ],
  },
  {
    title: "PRODUCTION & OPS",
    items: [
      { href: "/implementation/getting-started", label: "Getting Started" },
      { href: "/implementation/use-cases", label: "Industry Use Cases" },
      { href: "/implementation/evaluation", label: "Testing & Evaluation" },
      { href: "/implementation/security", label: "Security & Guardrails" },
      { href: "/implementation/platforms", label: "Enterprise Deployment" },
      { href: "/implementation/best-practices", label: "Best Practices" },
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
    title: "MODEL TRAINING",
    items: [
      { href: "/genai/fine-tuning", label: "Fine-Tuning" },
      { href: "/genai/rft", label: "Reinforcement Fine-tuning" },
      { href: "/genai/emerging", label: "Emerging Techniques" },
    ],
  },
  {
    title: "RAG & RETRIEVAL",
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
      { href: "/genai/safety", label: "Safety & Ethics" },
      { href: "/genai/nextgen", label: "Next-Gen AI" },
    ],
  },
  {
    title: "ENTERPRISE",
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
    title: "BOOK 1: FOUNDATION (Ch 1-15)",
    items: [
      { href: "/executive/book1", label: "Overview" },
      { href: "/executive/book1#ch1", label: "Ch 1: Executive Presence" },
      { href: "/executive/book1#ch2", label: "Ch 2: Business Acumen" },
      { href: "/executive/book1#ch3", label: "Ch 3: Strategic Thinking" },
      { href: "/executive/book1#ch4", label: "Ch 4: Financial Services" },
      { href: "/executive/book1#ch5", label: "Ch 5: Healthcare AI" },
      { href: "/executive/book1#ch6", label: "Ch 6: Manufacturing" },
      { href: "/executive/book1#ch7", label: "Ch 7: Human-AI Collab" },
      { href: "/executive/book1#ch8", label: "Ch 8: AI Maturity" },
      { href: "/executive/book1#ch9", label: "Ch 9: Decision Making" },
      { href: "/executive/book1#ch10", label: "Ch 10: Team Leadership" },
      { href: "/executive/book1#ch11", label: "Ch 11: Stakeholders" },
      { href: "/executive/book1#ch12", label: "Ch 12: Communication" },
      { href: "/executive/book1#ch13", label: "Ch 13: AI Governance" },
      { href: "/executive/book1#ch14", label: "Ch 14: Regulatory" },
      { href: "/executive/book1#ch15", label: "Ch 15: Ethical AI" },
    ],
  },
  {
    title: "BOOK 2: GOVERNANCE (Ch 16-30)",
    items: [
      { href: "/executive/book2", label: "Overview" },
      { href: "/executive/book2#ch16", label: "Ch 16: Sustainable AI" },
      { href: "/executive/book2#ch17", label: "Ch 17: Risk Management" },
      { href: "/executive/book2#ch18", label: "Ch 18: Crisis Response" },
      { href: "/executive/book2#ch19", label: "Ch 19: AI Privacy" },
      { href: "/executive/book2#ch20", label: "Ch 20: Board Oversight" },
      { href: "/executive/book2#ch21", label: "Ch 21: Implementation" },
      { href: "/executive/book2#ch22", label: "Ch 22: Business Models" },
      { href: "/executive/book2#ch23", label: "Ch 23: AI Scalability" },
      { href: "/executive/book2#ch24", label: "Ch 24: Vendor Ecosystem" },
      { href: "/executive/book2#ch25", label: "Ch 25: Procurement" },
      { href: "/executive/book2#ch26", label: "Ch 26: AI Investment" },
      { href: "/executive/book2#ch27", label: "Ch 27: Change Mgmt" },
      { href: "/executive/book2#ch28", label: "Ch 28: Adoption" },
      { href: "/executive/book2#ch29", label: "Ch 29: Impact Metrics" },
      { href: "/executive/book2#ch30", label: "Ch 30: KPIs" },
    ],
  },
  {
    title: "BOOK 3: CONSULTING (Ch 31-45)",
    items: [
      { href: "/executive/book3", label: "Overview" },
      { href: "/executive/book3#ch31", label: "Ch 31: Enterprise Arch" },
      { href: "/executive/book3#ch32", label: "Ch 32: Multi-Cloud" },
      { href: "/executive/book3#ch33", label: "Ch 33: Methodology" },
      { href: "/executive/book3#ch34", label: "Ch 34: MECE Principle" },
      { href: "/executive/book3#ch35", label: "Ch 35: Case Interviews" },
      { href: "/executive/book3#ch36", label: "Ch 36: AI Consulting" },
      { href: "/executive/book3#ch37", label: "Ch 37: Biz Dev" },
      { href: "/executive/book3#ch38", label: "Ch 38: Proposals" },
      { href: "/executive/book3#ch39", label: "Ch 39: Digital Transf" },
      { href: "/executive/book3#ch40", label: "Ch 40: Board Advisory" },
      { href: "/executive/book3#ch41", label: "Ch 41: Analyst Relations" },
      { href: "/executive/book3#ch42", label: "Ch 42: Speaking" },
      { href: "/executive/book3#ch43", label: "Ch 43: Publishing" },
      { href: "/executive/book3#ch44", label: "Ch 44: Media Training" },
      { href: "/executive/book3#ch45", label: "Ch 45: Executive Brand" },
    ],
  },
  {
    title: "BOOK 4: FINANCE (Ch 46-60)",
    items: [
      { href: "/executive/book4", label: "Overview" },
      { href: "/executive/book4#ch46", label: "Ch 46: Crisis Mgmt" },
      { href: "/executive/book4#ch47", label: "Ch 47: Interviews" },
      { href: "/executive/book4#ch48", label: "Ch 48: Presentations" },
      { href: "/executive/book4#ch49", label: "Ch 49: Negotiation" },
      { href: "/executive/book4#ch50", label: "Ch 50: Uncertainty" },
      { href: "/executive/book4#ch51", label: "Ch 51: Political Savvy" },
      { href: "/executive/book4#ch52", label: "Ch 52: Resilience" },
      { href: "/executive/book4#ch53", label: "Ch 53: Financials" },
      { href: "/executive/book4#ch54", label: "Ch 54: Business Case" },
      { href: "/executive/book4#ch55", label: "Ch 55: M&A Strategy" },
      { href: "/executive/book4#ch56", label: "Ch 56: Fundraising" },
      { href: "/executive/book4#ch57", label: "Ch 57: P&L Mgmt" },
      { href: "/executive/book4#ch58", label: "Ch 58: Process Optim" },
      { href: "/executive/book4#ch59", label: "Ch 59: Global Teams" },
      { href: "/executive/book4#ch60", label: "Ch 60: Org Design" },
    ],
  },
  {
    title: "BOOK 5: FUTURE (Ch 61-75)",
    items: [
      { href: "/executive/book5", label: "Overview" },
      { href: "/executive/book5#ch61", label: "Ch 61: Talent Strategy" },
      { href: "/executive/book5#ch62", label: "Ch 62: Performance" },
      { href: "/executive/book5#ch63", label: "Ch 63: Compensation" },
      { href: "/executive/book5#ch64", label: "Ch 64: Succession" },
      { href: "/executive/book5#ch65", label: "Ch 65: Culture" },
      { href: "/executive/book5#ch66", label: "Ch 66: DEIB" },
      { href: "/executive/book5#ch67", label: "Ch 67: Employee Exp" },
      { href: "/executive/book5#ch68", label: "Ch 68: Knowledge Mgmt" },
      { href: "/executive/book5#ch69", label: "Ch 69: Future of Work" },
      { href: "/executive/book5#ch70", label: "Ch 70: Emerging Tech" },
      { href: "/executive/book5#ch71", label: "Ch 71: Quantum AI" },
      { href: "/executive/book5#ch72", label: "Ch 72: Societal Impact" },
      { href: "/executive/book5#ch73", label: "Ch 73: Responsible AI" },
      { href: "/executive/book5#ch74", label: "Ch 74: Legacy" },
      { href: "/executive/book5#ch75", label: "Ch 75: Integration" },
    ],
  },
];

type Track = "genai" | "agentic" | "executive";

function getTrackFromLocation(location: string): Track {
  if (location.startsWith("/genai")) return "genai";
  if (location.startsWith("/executive")) return "executive";
  return "agentic";
}

function getNavGroups(track: Track): NavGroup[] {
  switch (track) {
    case "genai": return genaiNavGroups;
    case "executive": return executiveNavGroups;
    default: return agenticNavGroups;
  }
}

export default function Navigation() {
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
      {/* Fixed Sidebar - Desktop */}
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
                "bg-gradient-to-br from-purple-500 to-blue-500"
              }`}>
                {currentTrack === "executive" ? <Crown className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <span className="font-semibold text-lg">
                {currentTrack === "genai" ? "GenAI" : currentTrack === "executive" ? "Executive" : "Agentic AI"}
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
                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-cyan-400 tracking-wider"
                  data-testid={`sidebar-group-${group.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {group.title}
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
                          className={`w-full justify-start text-sm font-normal pl-4 ${
                            location === item.href 
                              ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-cyan-400" 
                              : "text-muted-foreground"
                          }`}
                        >
                          {item.label}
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

      {/* Top Navigation Bar */}
      <nav className={`fixed top-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 ${isSidebarOpen ? 'lg:left-64' : 'lg:left-0'} left-0`} data-testid="navigation">
        <div className="px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Left side: Sidebar toggle + Logo */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Sidebar Toggle - Desktop */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden lg:flex"
                onClick={toggleSidebar}
                data-testid="button-toggle-sidebar"
              >
                <Menu className="w-5 h-5" />
              </Button>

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
                  Agentic
                </Button>
              </Link>
              <Link href="/executive">
                <Button 
                  size="sm" 
                  className={`text-xs sm:text-sm px-2 sm:px-3 ${currentTrack === "executive" ? "bg-amber-600/80 text-white" : "bg-amber-600/20 text-amber-300 border border-amber-500/30"}`}
                  data-testid="button-nav-executive"
                >
                  Executive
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
                  <div className="text-xs font-semibold text-cyan-400 tracking-wider px-3 py-2">
                    {group.title}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`w-full justify-start pl-4 ${
                            location === item.href ? "bg-sidebar-accent" : ""
                          }`}
                          data-testid={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {item.label}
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
