import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface TopicCardProps {
  title: string;
  href: string;
}

export default function TopicCard({ title, href }: TopicCardProps) {
  return (
    <Link href={href}>
      <Button
        variant="secondary"
        className="w-full justify-start h-auto py-3 px-4 bg-card/50 border border-border/50 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
        data-testid={`topic-${title.toLowerCase().replace(/\s/g, '-')}`}
      >
        {title}
      </Button>
    </Link>
  );
}
