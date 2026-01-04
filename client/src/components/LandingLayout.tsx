import { ReactNode } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, Crown, Bot } from "lucide-react";
import Footer from "./Footer";

interface LandingLayoutProps {
  children: ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border" data-testid="landing-navigation">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo">
                <Sparkles className="w-6 h-6 text-purple-500" />
                <span className="font-bold text-lg">Modern AI Academy</span>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-1">
              <Link href="/genai">
                <Button variant="ghost" size="sm" data-testid="link-genai-nav">
                  GenAI
                </Button>
              </Link>
              <Link href="/platform/vision">
                <Button variant="ghost" size="sm" data-testid="link-agentic-nav">
                  Agentic AI
                </Button>
              </Link>
              <Link href="/ml">
                <Button variant="ghost" size="sm" data-testid="link-ml-nav">
                  ML
                </Button>
              </Link>
              <Link href="/executive">
                <Button variant="ghost" size="sm" data-testid="link-executive-nav">
                  <Crown className="w-4 h-4 mr-1" />
                  Executive
                </Button>
              </Link>
              <Link href="/assistant">
                <Button variant="default" size="sm" className="ml-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600" data-testid="link-assistant-nav">
                  <Bot className="w-4 h-4 mr-1" />
                  AI Assistant
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 pt-16">
        {children}
      </main>
      
      <Footer />
    </div>
  );
}
