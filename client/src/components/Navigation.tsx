import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles, Home, ChevronDown, ChevronRight } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";

interface NavGroup {
  title: string;
  items: { href: string; label: string }[];
}

const navGroups: NavGroup[] = [
  {
    title: "PLATFORM OVERVIEW",
    items: [
      { href: "/platform/vision", label: "Vision to Victory" },
      { href: "/platform/portfolio", label: "Complete Portfolio" },
      { href: "/platform/paths", label: "Development Paths" },
      { href: "/platform/learning-tracks", label: "Learning Tracks" },
      { href: "/platform/eli5", label: "AI for Executives" },
      { href: "/development/playground", label: "Agent Playground" },
      { href: "/development/builder", label: "Agent Builder" },
    ],
  },
  {
    title: "CORE SERVICES",
    items: [
      { href: "/services/bedrock", label: "Amazon Bedrock" },
      { href: "/services/agentcore", label: "AgentCore" },
      { href: "/services/strands", label: "Strands Agents" },
      { href: "/services/frameworks", label: "Framework Deep Dive" },
      { href: "/services/nova", label: "Nova 2 Models" },
    ],
  },
  {
    title: "ARCHITECTURE",
    items: [
      { href: "/architecture/foundation", label: "Reference Arch" },
      { href: "/architecture/gateways", label: "Gateway Patterns" },
      { href: "/architecture/single-agent", label: "Single-Agent Patterns" },
      { href: "/architecture/multi-agent", label: "Multi-Agent Systems" },
    ],
  },
  {
    title: "ADVANCED TOPICS",
    items: [
      { href: "/advanced/memory", label: "Memory Systems" },
      { href: "/advanced/rag", label: "RAG & Text-to-SQL" },
      { href: "/advanced/planning", label: "Planning & Reasoning" },
      { href: "/advanced/specialized-agents", label: "Specialized Agents" },
      { href: "/advanced/trends", label: "Emerging Trends" },
      { href: "/advanced/knowledge-graphs", label: "Knowledge Graphs" },
      { href: "/advanced/customization", label: "Customization" },
    ],
  },
  {
    title: "IMPLEMENTATION",
    items: [
      { href: "/implementation/getting-started", label: "Getting Started" },
      { href: "/implementation/use-cases", label: "Use Cases" },
      { href: "/implementation/evaluation", label: "Evaluation" },
      { href: "/implementation/security", label: "Security & Safety" },
      { href: "/implementation/platforms", label: "Enterprise Platforms" },
      { href: "/implementation/best-practices", label: "Best Practices" },
      { href: "/tools-comparison", label: "Tools Comparison" },
    ],
  },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(navGroups.map(g => g.title));
  const [location] = useLocation();

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  const topNavLinks = [
    { href: "/", label: "Home" },
    { href: "/platform/vision", label: "Vision" },
    { href: "/services/bedrock", label: "Services" },
    { href: "/architecture/gateways", label: "Architecture" },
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
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg">Agentic AI</span>
            </Link>
          </div>

          {/* Section Toggle - GenAI vs Agentic AI */}
          <div className="p-3 border-b border-border">
            <div className="flex gap-1 p-1 bg-muted rounded-lg">
              <Link href="/" className="flex-1" data-testid="link-toggle-agentic">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full text-xs ${!location.startsWith("/genai") ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30" : ""}`}
                  data-testid="button-toggle-agentic"
                >
                  Agentic AI
                </Button>
              </Link>
              <Link href="/genai" className="flex-1" data-testid="link-toggle-genai">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full text-xs ${location.startsWith("/genai") ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30" : ""}`}
                  data-testid="button-toggle-genai"
                >
                  GenAI
                </Button>
              </Link>
            </div>
          </div>

          {/* Dashboard Link */}
          <div className="p-2">
            <Link href={location.startsWith("/genai") ? "/genai" : "/"} data-testid="sidebar-link-dashboard">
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
        <div className="px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Mobile Logo */}
            <Link href="/" className="flex items-center gap-2 lg:hidden" data-testid="link-home">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg hidden sm:block">Agentic AI</span>
            </Link>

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

            {/* Desktop Nav Links (when sidebar collapsed) */}
            <div className={`hidden md:flex items-center gap-1 ${isSidebarOpen ? 'lg:hidden' : ''}`}>
              {topNavLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={location === link.href ? "text-primary" : "text-muted-foreground"}
                    data-testid={`link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>

            <div className="flex-1" />

            <div className="flex items-center gap-2">
              <Link href="/platform/vision">
                <Button className="hidden sm:flex bg-gradient-to-r from-purple-600 to-blue-600" data-testid="button-start-learning">
                  Start Learning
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
              <Link href="/platform/vision" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 mt-4" data-testid="mobile-button-start">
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
