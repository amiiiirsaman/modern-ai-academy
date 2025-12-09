import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-background to-blue-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium bg-purple-500/20 text-purple-300 border-purple-500/30" data-testid="badge-reinvent">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          Updated for re:Invent 2025
        </Badge>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
          <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
            AWS Agentic AI
          </span>
          <br />
          <span className="text-white">Learning Platform</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10" data-testid="hero-description">
          Master the next generation of AI development. From Vision to Victory, learn how to build, orchestrate, and scale autonomous agents on AWS.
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
