import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageLayout from "@/components/PageLayout";
import PageFooterNav from "@/components/PageFooterNav";
import JumpToChapter from "@/components/JumpToChapter";
import { NewBadge } from "@/components/NewBadge";
import {
  Brain, Cpu, Wand2, Database, MessageSquare, Shield,
  TrendingUp, Zap, Code, BookOpen, ArrowRight, Sparkles,
  Layers, Settings, BarChart3, Building2, Heart, Newspaper
} from "lucide-react";

/**
 * One chapter list drives both the jump menu and the part cards, so the numbers cannot drift apart.
 * Numbers match the chapter badges on the destination pages.
 */
const genaiChapters = [
  { num: 1, title: "Understanding Generative AI Fundamentals", href: "/genai/fundamentals", part: "I" },
  { num: 2, title: "Transformer Architecture Deep Dive", href: "/genai/fundamentals", part: "I" },
  { num: 3, title: "Large Language Models (LLMs)", href: "/genai/fundamentals", part: "I" },
  { num: 4, title: "Foundation Models Landscape", href: "/genai/models", part: "II" },
  { num: 5, title: "Cloud Providers and AI Services", href: "/genai/models", part: "II" },
  { num: 6, title: "LLM Parameters and Configuration", href: "/genai/working-with-llms", part: "III" },
  { num: 7, title: "Advanced Prompt Engineering", href: "/genai/working-with-llms", part: "III" },
  { num: 8, title: "Reasoning Models and Effort Controls", href: "/genai/models#thinking", part: "IV" },
  { num: 9, title: "Fine-Tuning Large Language Models", href: "/genai/fine-tuning", part: "IV" },
  { num: 10, title: "Post-Training and Alignment", href: "/genai/fine-tuning", part: "IV" },
  { num: 11, title: "RAG Fundamentals", href: "/genai/rag", part: "V" },
  { num: 12, title: "Advanced RAG Techniques", href: "/genai/rag", part: "V" },
  { num: 13, title: "Knowledge Bases and Document Management", href: "/genai/rag", part: "V" },
  { num: 14, title: "Building Chatbot Assistants", href: "/genai/chatbots", part: "VI" },
  { num: 15, title: "Voice Assistants and Multi-Modal Interfaces", href: "/genai/chatbots", part: "VI" },
  { num: 16, title: "LLM Evaluation Metrics", href: "/genai/evaluation", part: "VII" },
  { num: 17, title: "LLM Benchmarks and Leaderboards", href: "/genai/evaluation", part: "VII" },
  { num: 18, title: "Mixture of Experts (MoE)", href: "/genai/advanced", part: "VIII" },
  { num: 19, title: "Hallucination Detection and Mitigation", href: "/genai/advanced", part: "VIII" },
  { num: 20, title: "Diffusion Models for Image Generation", href: "/genai/advanced", part: "VIII" },
  { num: 21, title: "Prompt Guardrails and Content Filtering", href: "/genai/safety", part: "IX" },
  { num: 22, title: "Ethical Concerns in Generative AI", href: "/genai/safety", part: "IX" },
  { num: 23, title: "Data Bias and Environmental Impact", href: "/genai/safety", part: "IX" },
  { num: 24, title: "LLMOps - Operations for LLMs", href: "/genai/production", part: "X" },
  { num: 25, title: "Scaling and Performance Optimization", href: "/genai/production", part: "X" },
  { num: 26, title: "Building GenAI Applications", href: "/genai/implementation", part: "XI" },
  { num: 27, title: "Integration Patterns and Best Practices", href: "/genai/implementation", part: "XI" },
  { num: 28, title: "Enterprise AI Platforms", href: "/genai/enterprise", part: "XII" },
  { num: 29, title: "NextGen Architectures", href: "/genai/nextgen", part: "XIII-XVI" },
  { num: 30, title: "Generative AI Economics and Costs", href: "/genai/economics", part: "XIII-XVI" },
  { num: 31, title: "Synthetic Data Generation", href: "/genai/emerging", part: "XIII-XVI" },
  { num: 32, title: "Self-Adapting and Continual Learning", href: "/genai/emerging", part: "XIII-XVI" },
  { num: 33, title: "Model Optimization, Efficiency, and Green AI", href: "/genai/emerging", part: "XIII-XVI" },
  { num: 34, title: "Beyond Tokenizers", href: "/genai/emerging", part: "XIII-XVI" },
  { num: 35, title: "Generative AI in Robotics", href: "/genai/applications", part: "XIII-XVI" },
  { num: 44, title: "GenAI in Healthcare", href: "/genai/healthcare", part: "XVII" },
];

/** Jump menu: the 2026 briefing first (listed as Ch0), then every chapter. */
const genaiChapterMap = [
  { num: 0, title: "What's New in 2026 (briefing)", href: "/genai/whats-new" },
  ...genaiChapters.map(({ num, title, href }) => ({ num, title, href })),
];

const genaiParts = [
  { part: "I", title: "Foundations of Generative AI", icon: Brain, color: "purple" },
  { part: "II", title: "Foundation Models & Cloud Providers", icon: Layers, color: "blue" },
  { part: "III", title: "Working with LLMs", icon: Settings, color: "cyan" },
  { part: "IV", title: "Reasoning, Fine-Tuning & Training", icon: Cpu, color: "orange" },
  { part: "V", title: "Retrieval Augmented Generation (RAG)", icon: Database, color: "green" },
  { part: "VI", title: "Chatbots & Conversational AI", icon: MessageSquare, color: "teal" },
  { part: "VII", title: "Evaluation & Benchmarking", icon: BarChart3, color: "violet" },
  { part: "VIII", title: "Advanced Topics", icon: Zap, color: "amber" },
  { part: "IX", title: "Safety, Ethics & Responsible AI", icon: Shield, color: "red" },
  { part: "X", title: "Production & Operations", icon: Code, color: "indigo" },
  { part: "XI", title: "Practical Implementation", icon: Wand2, color: "pink" },
  { part: "XII", title: "Enterprise AI Platforms", icon: Building2, color: "slate" },
  { part: "XIII-XVI", title: "Emerging, Economics & Cutting-Edge", icon: Sparkles, color: "rose" },
  { part: "XVII", title: "Domain-Specific Applications", icon: Heart, color: "pink" },
].map((p) => ({ ...p, chapters: genaiChapters.filter((ch) => ch.part === p.part) }));

const colorClasses: Record<string, { border: string; bg: string; icon: string }> = {
  purple: { border: "border-purple-500/30", bg: "bg-purple-500/10", icon: "text-purple-400" },
  blue: { border: "border-blue-500/30", bg: "bg-blue-500/10", icon: "text-blue-400" },
  cyan: { border: "border-cyan-500/30", bg: "bg-cyan-500/10", icon: "text-cyan-400" },
  orange: { border: "border-orange-500/30", bg: "bg-orange-500/10", icon: "text-orange-400" },
  green: { border: "border-green-500/30", bg: "bg-green-500/10", icon: "text-green-400" },
  teal: { border: "border-teal-500/30", bg: "bg-teal-500/10", icon: "text-teal-400" },
  violet: { border: "border-violet-500/30", bg: "bg-violet-500/10", icon: "text-violet-400" },
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/10", icon: "text-amber-400" },
  red: { border: "border-red-500/30", bg: "bg-red-500/10", icon: "text-red-400" },
  indigo: { border: "border-indigo-500/30", bg: "bg-indigo-500/10", icon: "text-indigo-400" },
  pink: { border: "border-pink-500/30", bg: "bg-pink-500/10", icon: "text-pink-400" },
  slate: { border: "border-slate-500/30", bg: "bg-slate-500/10", icon: "text-slate-400" },
  rose: { border: "border-rose-500/30", bg: "bg-rose-500/10", icon: "text-rose-400" }
};

export default function GenAIHome() {
  return (
    <PageLayout>
      
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30" data-testid="badge-genai-title">
                <Sparkles className="w-3 h-3 mr-1" />
                Generative AI Knowledge Base
              </Badge>
              <NewBadge kind="updated" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6" data-testid="heading-genai-title">
              <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Generative AI
              </span>
              <br />
              <span className="text-gray-800 dark:text-white">Learning Platform</span>
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap mt-8">
              <Link href="/genai/whats-new">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500" data-testid="button-explore-genai">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Start with What's New
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/home">
                <Button size="lg" variant="outline" data-testid="button-switch-agentic">
                  <Brain className="w-4 h-4 mr-2" />
                  Switch to Agentic AI
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-4 pb-0">
        <div className="container mx-auto px-4">
          <Link href="/genai/whats-new">
            <Card
              className="mx-auto max-w-4xl cursor-pointer border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 hover-elevate"
              data-testid="card-whats-new"
            >
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                    <Newspaper className="w-5 h-5 text-white" />
                  </div>
                  <NewBadge />
                  <Badge variant="outline" className="text-xs">Industry state as of 2026-12-06</Badge>
                </div>
                <CardTitle className="text-2xl mt-2">What changed in 2026, say it cold</CardTitle>
                <CardDescription>
                  Current lineup (Claude Fable 5.2 and Opus 5.5, GPT-6.2 Astra and Sol, Gemini 4 Carbon, Neon and Hydrogen, Meta Muse, Amazon Ergo),
                  converged price tiers, effort-based thinking, EU AI Act dates, the retired names to stop saying, and lines for your next meeting.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-400">
                  Read the briefing <ArrowRight className="w-4 h-4" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="heading-curriculum">
            Complete GenAI Curriculum <NewBadge kind="updated" />
          </h2>
          
          <div className="flex justify-center mb-8">
            <JumpToChapter chapters={genaiChapterMap} label="Jump to Chapter..." />
          </div>
          
          <div className="flex justify-center">
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr max-w-4xl">
            {genaiParts.map((part) => {
              const colors = colorClasses[part.color];
              const Icon = part.icon;
              
              return (
                <Card 
                  key={part.part} 
                  className={`${colors.border} ${colors.bg} hover-elevate`}
                  data-testid={`card-part-${part.part}`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${part.color}-500 to-${part.color}-600 flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs">Part {part.part}</Badge>
                    </div>
                    <CardTitle className="text-lg">{part.title}</CardTitle>
                    <CardDescription>{part.chapters.length} {part.chapters.length === 1 ? "chapter" : "chapters"}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {part.chapters.map((ch) => (
                        <li key={ch.num} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-xs font-mono text-muted-foreground shrink-0">Ch{ch.num}</span>
                          <span className="line-clamp-1">{ch.title}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Dive Deeper?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Start with the December 2026 briefing, then work through all {genaiChapters.length} chapters.
          </p>
          <Link href="/genai/whats-new">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500" data-testid="button-view-all-content">
              Read the 2026 Briefing
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16"><PageFooterNav /></div>
    </PageLayout>
  );
}
