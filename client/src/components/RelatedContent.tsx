import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface RelatedLink {
  text: string;
  href: string;
}

interface RelatedContentProps {
  links: RelatedLink[];
}

export default function RelatedContent({ links }: RelatedContentProps) {
  return (
    <Card className="mt-8 border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-blue-500/5" data-testid="related-content">
      <CardContent className="pt-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-purple-400" />
          Related Content
        </h4>
        <div className="space-y-2">
          {links.map((link, idx) => (
            <Link key={idx} href={link.href}>
              <div className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors cursor-pointer" data-testid={`related-link-${idx}`}>
                <ArrowRight className="w-3 h-3" />
                <span>{link.text}</span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
