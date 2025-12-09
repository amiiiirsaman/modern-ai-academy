import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";
import ContentSection from "@/components/ContentSection";
import LearningPathCard from "@/components/LearningPathCard";
import TopicCard from "@/components/TopicCard";
import { Zap, Code, Building2 } from "lucide-react";

const learningPaths = [
  {
    title: "Rapid Path",
    description: "For developers who want to build agents quickly using low-code tools and pre-built templates.",
    features: ["Amazon Bedrock Agents", "Quick Suite", "No infrastructure management"],
    href: "/platform/paths#rapid",
    icon: Zap,
    gradient: "bg-gradient-to-br from-orange-500 to-amber-500",
  },
  {
    title: "Developer Path",
    description: "For engineers building custom agentic workflows with code-first frameworks and granular control.",
    features: ["Strands Framework", "AgentCore Runtime", "Custom Orchestration"],
    href: "/platform/paths#developer",
    icon: Code,
    gradient: "bg-gradient-to-br from-purple-500 to-blue-500",
  },
  {
    title: "Strategic Path",
    description: "For architects and leaders designing enterprise-scale multi-agent systems and governance.",
    features: ["Multi-Agent Architecture", "Governance & Security", "Production Operations"],
    href: "/platform/paths#strategic",
    icon: Building2,
    gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
  },
];

const topics = [
  { title: "Amazon Bedrock", href: "/services/bedrock" },
  { title: "AgentCore", href: "/services/agentcore" },
  { title: "Strands Agents", href: "/services/strands" },
  { title: "Services Catalog", href: "/services/catalog" },
  { title: "Agent Playground", href: "/development/playground" },
  { title: "Agent Builder", href: "/development/builder" },
  { title: "RAG & Text-to-SQL", href: "/advanced/rag" },
  { title: "Memory Systems", href: "/advanced/memory" },
  { title: "Nova 2 Models", href: "/services/nova" },
  { title: "Multi-Agent Systems", href: "/architecture/multi-agent" },
  { title: "Gateway Patterns", href: "/architecture/gateways" },
  { title: "Knowledge Graphs", href: "/advanced/knowledge-graphs" },
];

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      
      <ContentSection title="Learning Paths">
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Choose Your Path. Tailored learning journeys based on your role and development goals.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <LearningPathCard key={path.title} {...path} />
          ))}
        </div>
      </ContentSection>
      
      <ContentSection title="Explore Topics." className="bg-card/30">
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Dive directly into specific areas of the AWS Agentic AI ecosystem.
        </p>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          {topics.map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </ContentSection>
    </PageLayout>
  );
}
