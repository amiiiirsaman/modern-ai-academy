import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";

interface LearningPathCardProps {
  title: string;
  description: string;
  features: string[];
  href: string;
  icon: LucideIcon;
  gradient: string;
}

export default function LearningPathCard({ title, description, features, href, icon: Icon, gradient }: LearningPathCardProps) {
  return (
    <Card className="group relative overflow-visible border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10" data-testid={`card-path-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className={`absolute -top-3 left-6 w-12 h-12 rounded-xl ${gradient} flex items-center justify-center shadow-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <CardHeader className="pt-12 pb-2">
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              {feature}
            </li>
          ))}
        </ul>
        <Link href={href}>
          <Button variant="ghost" className="w-full justify-between group-hover:text-purple-400" data-testid={`button-start-${title.toLowerCase().replace(/\s/g, '-')}`}>
            Start {title}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
