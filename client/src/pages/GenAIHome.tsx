import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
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


export default function GenAIHome() {
  return (
    <PageLayout>
      <ContentPage
        title="Generative AI Academy"
        badge="Knowledge base"
        subtitle={`From transformer basics to production LLM systems: ${genaiChapters.length} chapters, refreshed for December 2026.`}
        plain
        actions={
          <>
            <Link href="/genai/whats-new">
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-explore-genai">
                <BookOpen className="w-4 h-4 mr-2" />
                Start with What's New
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/genai/fundamentals">
              <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-start-chapter-1">
                Begin at Chapter 1
              </Button>
            </Link>
          </>
        }
      >
        <Link href="/genai/whats-new">
          <Card className="mb-12 cursor-pointer hover-elevate" data-testid="card-whats-new">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Newspaper className="w-5 h-5 section-accent" />
                </div>
                <span className="eyebrow eyebrow-muted">Industry state as of 2026-12-06</span>
              </div>
              <CardTitle className="text-2xl mt-3" data-card-title>What changed in 2026, say it cold <NewBadge /></CardTitle>
              <CardDescription className="text-base">
                Current lineup (Claude Fable 5.2 and Opus 5.5, GPT-6.2 Astra and Sol, Gemini 4 Carbon, Neon and Hydrogen, Meta Muse, Amazon Ergo),
                converged price tiers, effort-based thinking, EU AI Act dates, the retired names to stop saying, and lines for your next meeting.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <span className="inline-flex items-center gap-1 text-sm font-medium section-accent">
                Read the briefing <ArrowRight className="w-4 h-4" />
              </span>
            </CardContent>
          </Card>
        </Link>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2" data-testid="heading-curriculum">
            <BookOpen className="w-6 h-6" />
            Curriculum <NewBadge kind="updated" />
          </h2>
          <JumpToChapter chapters={genaiChapterMap} label="Jump to Chapter..." />
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" data-testid="grid-parts">
          {genaiParts.map((part) => {
            const Icon = part.icon;
            return (
              <Card key={part.part} className="hover-elevate" data-testid={`card-part-${part.part}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                      <Icon className="w-5 h-5 section-accent" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Part {part.part}</span>
                  </div>
                  <CardTitle className="text-lg leading-snug">{part.title}</CardTitle>
                  <CardDescription>{part.chapters.length} {part.chapters.length === 1 ? "chapter" : "chapters"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5">
                    {part.chapters.map((ch) => (
                      <li key={ch.num}>
                        <Link href={ch.href} className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground">
                          <span className="w-9 shrink-0 font-mono text-xs leading-5">Ch{ch.num}</span>
                          <span>{ch.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
