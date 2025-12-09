import TopicCard from '../TopicCard';

export default function TopicCardExample() {
  const topics = [
    { title: "Amazon Bedrock", href: "/services/bedrock" },
    { title: "AgentCore", href: "/services/agentcore" },
    { title: "Gateway Patterns", href: "/architecture/gateways" },
    { title: "Memory Systems", href: "/advanced/memory" },
  ];

  return (
    <div className="grid gap-3 grid-cols-2 md:grid-cols-4 p-6 bg-background">
      {topics.map((topic) => (
        <TopicCard key={topic.title} title={topic.title} href={topic.href} />
      ))}
    </div>
  );
}
