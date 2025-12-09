import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { BookOpen, Code, Building2, Lightbulb, Clock, ArrowRight } from "lucide-react";

const tracks = [
  {
    title: "Agent Foundations",
    description: "Understand the core concepts of agentic AI, including reasoning, planning, and tool use.",
    duration: "2-3 hours",
    level: "Beginner",
    modules: [
      "What are AI Agents?",
      "The Agentic Loop Pattern",
      "Context Windows and Memory",
      "Tool Integration Basics"
    ],
    href: "/services/bedrock"
  },
  {
    title: "Building with Strands",
    description: "Hands-on development with the Strands Agents framework for Python developers.",
    duration: "4-6 hours",
    level: "Intermediate",
    modules: [
      "Strands Agent Setup",
      "Tool Definition and Registration",
      "Memory Integration",
      "Deploying to AgentCore"
    ],
    href: "/services/strands"
  },
  {
    title: "AgentCore Deep Dive",
    description: "Master the production runtime for enterprise AI agents.",
    duration: "3-4 hours",
    level: "Intermediate",
    modules: [
      "AgentCore Architecture",
      "Memory Service Configuration",
      "Observability and Tracing",
      "Policy Enforcement"
    ],
    href: "/services/agentcore"
  },
  {
    title: "Multi-Agent Systems",
    description: "Design and implement collaborative agent architectures.",
    duration: "5-6 hours",
    level: "Advanced",
    modules: [
      "Orchestrator Patterns",
      "Specialist Agent Design",
      "Message Passing and A2A",
      "Gateway Architecture"
    ],
    href: "/architecture/multi-agent"
  },
  {
    title: "RAG and Knowledge",
    description: "Build knowledge-grounded agents with RAG and text-to-SQL patterns.",
    duration: "4-5 hours",
    level: "Intermediate",
    modules: [
      "Knowledge Bases for Bedrock",
      "Hybrid Data Access",
      "Text-to-SQL Implementation",
      "GraphRAG Patterns"
    ],
    href: "/advanced/rag"
  },
  {
    title: "Enterprise Architecture",
    description: "Design production-ready agent systems with security and governance.",
    duration: "4-5 hours",
    level: "Advanced",
    modules: [
      "Reference Architecture",
      "Gateway Patterns",
      "Security and Guardrails",
      "Observability at Scale"
    ],
    href: "/architecture/foundation"
  }
];

export default function LearningTracks() {
  return (
    <PageLayout>
      <ContentPage
        title="Learning Tracks"
        subtitle="Structured learning paths to master AWS Agentic AI technologies."
        badge="Self-Paced Learning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learning Tracks", href: "/platform/learning-tracks" },
        ]}
      >
        <Card className="border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-300 mb-2">AI Director Tip</h4>
                <p className="text-muted-foreground">
                  Start with Agent Foundations even if you have AI experience. Understanding the agentic loop pattern and context engineering is essential before diving into implementation. Then follow the Developer Path tracks for hands-on skills.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <Card key={track.title} className="border-border/50 hover-elevate">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <CardTitle className="text-xl">{track.title}</CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {track.duration}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">{track.level}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{track.description}</p>
                <div className="space-y-2 mb-4">
                  {track.modules.map((module, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <BookOpen className="w-4 h-4 text-purple-400" />
                      <span>{module}</span>
                    </div>
                  ))}
                </div>
                <Link href={track.href} className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1" data-testid={`link-track-${track.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  Start Learning <ArrowRight className="w-3 h-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
