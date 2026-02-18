import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { AILogo } from "@/components/AILogo";
import { Crown, Bot, Shield, LogIn, LogOut, User, Settings, Award, LayoutDashboard, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import Footer from "./Footer";

interface LandingLayoutProps {
  children: ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();
  const isSuperAdmin = isAuthenticated && user?.role === "super_admin";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border" data-testid="landing-navigation">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/home">
              <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo">
                <AILogo size={28} />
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
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="outline" className="ml-1 gap-1">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-[10px] font-bold">
                        {(user?.nickname || user?.name || "U")[0].toUpperCase()}
                      </div>
                      <span className="max-w-[80px] truncate">{user?.nickname || user?.name?.split(" ")[0] || "User"}</span>
                      <ChevronDown className="w-3 h-3 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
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
                    {isSuperAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => navigate("/admin")}>
                          <Shield className="w-4 h-4 mr-2" />
                          Admin Portal
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/login">
                  <Button size="sm" variant="outline" className="ml-1">
                    <LogIn className="w-4 h-4 mr-1" />
                    Login
                  </Button>
                </Link>
              )}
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
