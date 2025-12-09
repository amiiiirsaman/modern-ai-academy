import LearningPathCard from '../LearningPathCard';
import { Zap, Code, Building2 } from 'lucide-react';

export default function LearningPathCardExample() {
  return (
    <div className="grid gap-6 md:grid-cols-3 p-6 bg-background">
      <LearningPathCard
        title="Rapid Path"
        description="For developers who want to build agents quickly using low-code tools and pre-built templates."
        features={["Amazon Bedrock Agents", "Quick Suite", "No infrastructure management"]}
        href="/platform/paths"
        icon={Zap}
        gradient="bg-gradient-to-br from-orange-500 to-amber-500"
      />
      <LearningPathCard
        title="Developer Path"
        description="For engineers building custom agentic workflows with code-first frameworks and granular control."
        features={["Strands Framework", "AgentCore Runtime", "Custom Orchestration"]}
        href="/platform/paths"
        icon={Code}
        gradient="bg-gradient-to-br from-purple-500 to-blue-500"
      />
      <LearningPathCard
        title="Strategic Path"
        description="For architects and leaders designing enterprise-scale multi-agent systems and governance."
        features={["Multi-Agent Architecture", "Governance & Security", "Production Operations"]}
        href="/platform/paths"
        icon={Building2}
        gradient="bg-gradient-to-br from-blue-500 to-cyan-500"
      />
    </div>
  );
}
