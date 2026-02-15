import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JumpToChapter from "@/components/JumpToChapter";
import { 
  Brain, Cpu, Wand2, Database, MessageSquare, Shield, 
  TrendingUp, Zap, Code, BookOpen, ArrowRight, Sparkles,
  Layers, Settings, BarChart3, Building2, Heart
} from "lucide-react";

const genaiChapterMap = [
  { num: 1, title: "Understanding Generative AI Fundamentals", href: "/genai/fundamentals" },
  { num: 2, title: "Transformer Architecture Deep Dive", href: "/genai/fundamentals" },
  { num: 3, title: "Large Language Models (LLMs)", href: "/genai/fundamentals" },
  { num: 4, title: "Foundation Models Landscape", href: "/genai/models" },
  { num: 5, title: "Cloud Providers and AI Services", href: "/genai/models" },
  { num: 6, title: "LLM Parameters and Configuration", href: "/genai/working-with-llms" },
  { num: 7, title: "Advanced Prompt Engineering", href: "/genai/working-with-llms" },
  { num: 8, title: "Extended Thinking and Reasoning Models", href: "/genai/fine-tuning" },
  { num: 9, title: "Fine-Tuning Large Language Models", href: "/genai/fine-tuning" },
  { num: 10, title: "Post-Training and Alignment", href: "/genai/fine-tuning" },
  { num: 11, title: "RAG Fundamentals", href: "/genai/rag" },
  { num: 12, title: "Advanced RAG Techniques", href: "/genai/rag" },
  { num: 13, title: "Knowledge Bases and Document Management", href: "/genai/rag" },
  { num: 14, title: "Building Chatbot Assistants", href: "/genai/chatbots" },
  { num: 15, title: "Voice Assistants and Multi-Modal Interfaces", href: "/genai/chatbots" },
  { num: 16, title: "LLM Evaluation Metrics", href: "/genai/evaluation" },
  { num: 17, title: "LLM Benchmarks and Leaderboards", href: "/genai/evaluation" },
  { num: 18, title: "Mixture of Experts (MoE)", href: "/genai/advanced" },
  { num: 19, title: "Hallucination Detection and Mitigation", href: "/genai/advanced" },
  { num: 20, title: "Diffusion Models for Image Generation", href: "/genai/advanced" },
  { num: 21, title: "Prompt Guardrails and Content Filtering", href: "/genai/safety" },
  { num: 22, title: "Ethical Concerns in Generative AI", href: "/genai/safety" },
  { num: 23, title: "Data Bias and Environmental Impact", href: "/genai/safety" },
  { num: 24, title: "LLMOps - Operations for LLMs", href: "/genai/production" },
  { num: 25, title: "Scaling and Performance Optimization", href: "/genai/production" },
  { num: 26, title: "Building GenAI Applications", href: "/genai/implementation" },
  { num: 27, title: "Integration Patterns and Best Practices", href: "/genai/implementation" },
  { num: 28, title: "Enterprise AI Strategy", href: "/genai/enterprise" },
  { num: 29, title: "AI Governance and Compliance", href: "/genai/enterprise" },
  { num: 30, title: "Next-Gen Models and Architectures", href: "/genai/nextgen" },
  { num: 31, title: "Synthetic Data Generation", href: "/genai/emerging" },
  { num: 32, title: "Self-Adapting and Continual Learning", href: "/genai/emerging" },
  { num: 33, title: "Model Optimization, Efficiency, and Green AI", href: "/genai/emerging" },
  { num: 34, title: "Beyond Tokenizers", href: "/genai/emerging" },
  { num: 35, title: "Generative AI in Robotics", href: "/genai/applications" },
  { num: 36, title: "GenAI in Healthcare", href: "/genai/healthcare" },
];

const genaiParts = [
  {
    part: "I",
    title: "Foundations of Generative AI",
    icon: Brain,
    color: "purple",
    chapters: [
      { num: 1, title: "Understanding Generative AI Fundamentals", items: 210 },
      { num: 2, title: "Transformer Architecture Deep Dive", items: 240 },
      { num: 3, title: "Large Language Models (LLMs)", items: 170 }
    ]
  },
  {
    part: "II",
    title: "Foundation Models & Cloud Providers",
    icon: Layers,
    color: "blue",
    chapters: [
      { num: 4, title: "Foundation Models Landscape", items: 180 },
      { num: 5, title: "Cloud Providers and AI Services", items: 96 }
    ]
  },
  {
    part: "III",
    title: "Working with LLMs",
    icon: Settings,
    color: "cyan",
    chapters: [
      { num: 6, title: "LLM Parameters and Configuration", items: 89 },
      { num: 7, title: "Advanced Prompt Engineering", items: 86 }
    ]
  },
  {
    part: "IV",
    title: "Fine-Tuning & Model Training",
    icon: Cpu,
    color: "orange",
    chapters: [
      { num: 8, title: "Extended Thinking and Reasoning Models", items: 70 },
      { num: 9, title: "Fine-Tuning Large Language Models", items: 69 },
      { num: 10, title: "Post-Training and Alignment", items: 49 }
    ]
  },
  {
    part: "V",
    title: "Retrieval Augmented Generation (RAG)",
    icon: Database,
    color: "green",
    chapters: [
      { num: 11, title: "RAG Fundamentals", items: 52 },
      { num: 12, title: "Advanced RAG Techniques", items: 25 },
      { num: 13, title: "Knowledge Bases and Document Management", items: 23 }
    ]
  },
  {
    part: "VI",
    title: "Chatbots & Conversational AI",
    icon: MessageSquare,
    color: "teal",
    chapters: [
      { num: 14, title: "Building Chatbot Assistants", items: 21 },
      { num: 15, title: "Voice Assistants and Multi-Modal Interfaces", items: 20 }
    ]
  },
  {
    part: "VII",
    title: "Evaluation & Benchmarking",
    icon: BarChart3,
    color: "violet",
    chapters: [
      { num: 16, title: "LLM Evaluation Metrics", items: 19 },
      { num: 17, title: "LLM Benchmarks and Leaderboards", items: 47 }
    ]
  },
  {
    part: "VIII",
    title: "Advanced Topics",
    icon: Zap,
    color: "amber",
    chapters: [
      { num: 18, title: "Mixture of Experts (MoE)", items: 29 },
      { num: 19, title: "Hallucination Detection and Mitigation", items: 40 },
      { num: 20, title: "Diffusion Models for Image Generation", items: 33 }
    ]
  },
  {
    part: "IX",
    title: "Safety, Ethics & Responsible AI",
    icon: Shield,
    color: "red",
    chapters: [
      { num: 21, title: "Prompt Guardrails and Content Filtering", items: 33 },
      { num: 22, title: "Ethical Concerns in Generative AI", items: 35 },
      { num: 23, title: "Data Bias and Environmental Impact", items: 35 }
    ]
  },
  {
    part: "X",
    title: "Production & Operations",
    icon: Code,
    color: "indigo",
    chapters: [
      { num: 24, title: "LLMOps - Operations for LLMs", items: 33 },
      { num: 25, title: "Scaling and Performance Optimization", items: 33 }
    ]
  },
  {
    part: "XI",
    title: "Practical Implementation",
    icon: Wand2,
    color: "pink",
    chapters: [
      { num: 26, title: "Building GenAI Applications", items: 30 },
      { num: 27, title: "Integration and APIs", items: 30 }
    ]
  },
  {
    part: "XII",
    title: "Enterprise AI Platforms",
    icon: Building2,
    color: "slate",
    chapters: [
      { num: 28, title: "Enterprise AI Platforms", items: 29 }
    ]
  },
  {
    part: "XIII-XVI",
    title: "Emerging & Cutting-Edge",
    icon: Sparkles,
    color: "rose",
    chapters: [
      { num: 29, title: "NextGen Architectures", items: 23 },
      { num: 30, title: "Generative AI Economics and Costs", items: 25 },
      { num: 31, title: "Synthetic Data Generation", items: 23 },
      { num: 32, title: "Self-Adapting and Continual Learning", items: 20 },
      { num: 33, title: "Model Optimization, Efficiency, and Green AI", items: 32 },
      { num: 34, title: "Beyond Tokenizers", items: 20 },
      { num: 35, title: "Generative AI in Robotics", items: 20 }
    ]
  },
  {
    part: "XVII",
    title: "Domain-Specific Applications",
    icon: Heart,
    color: "pink",
    chapters: [
      { num: 44, title: "GenAI in Healthcare", items: 24 }
    ]
  }
];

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
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-cyan-500/20 text-cyan-300 border-cyan-500/30" data-testid="badge-genai-title">
              <Sparkles className="w-3 h-3 mr-1" />
              Generative AI Knowledge Base
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6" data-testid="heading-genai-title">
              <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Generative AI
              </span>
              <br />
              <span className="text-gray-800 dark:text-white">Learning Platform</span>
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap mt-8">
              <Link href="/genai/content">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500" data-testid="button-explore-genai">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Explore Content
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

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="heading-curriculum">
            Complete GenAI Curriculum
          </h2>
          
          <div className="flex justify-center mb-8">
            <JumpToChapter chapters={genaiChapterMap} label="Jump to Chapter..." />
          </div>
          
          <div className="flex justify-center">
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr max-w-4xl">
            {genaiParts.map((part) => {
              const colors = colorClasses[part.color];
              const Icon = part.icon;
              const totalItems = part.chapters.reduce((a, ch) => a + ch.items, 0);
              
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
                    <CardDescription>{part.chapters.length} chapters | {totalItems} items</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {part.chapters.map((ch) => (
                        <li key={ch.num} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-xs font-mono text-muted-foreground/60 shrink-0">Ch{ch.num}</span>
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
            Explore the complete GenAI curriculum with detailed content from all 36 chapters.
          </p>
          <Link href="/genai/content">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500" data-testid="button-view-all-content">
              View All Content
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
