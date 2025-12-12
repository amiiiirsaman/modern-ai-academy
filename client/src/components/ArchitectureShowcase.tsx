import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ArchitectureNode {
  id: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
  color?: string;
}

export interface ArchitectureFlow {
  from: string;
  to: string;
  label?: string;
}

interface ArchitectureShowcaseProps {
  title: string;
  description?: string;
  nodes: ArchitectureNode[];
  flows?: ArchitectureFlow[];
  layout?: "horizontal" | "vertical" | "grid";
  className?: string;
}

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  purple: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400" },
  blue: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" },
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400" },
  green: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400" },
  orange: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400" },
  red: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400" },
  yellow: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400" },
  pink: { bg: "bg-pink-500/10", border: "border-pink-500/30", text: "text-pink-400" },
};

export default function ArchitectureShowcase({
  title,
  description,
  nodes,
  flows,
  layout = "horizontal",
  className = "",
}: ArchitectureShowcaseProps) {
  const getLayoutClasses = () => {
    switch (layout) {
      case "vertical":
        return "flex flex-col items-center gap-2";
      case "grid":
        return "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4";
      default:
        return "flex flex-wrap items-center justify-center gap-2";
    }
  };

  return (
    <Card className={`border-border/50 ${className}`} data-testid="architecture-showcase">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className={getLayoutClasses()}>
          {nodes.map((node, idx) => {
            const colors = colorMap[node.color || "blue"];
            const Icon = node.icon;
            const isLast = idx === nodes.length - 1;

            return (
              <div key={node.id} className="flex items-center gap-2">
                <div
                  className={`relative p-4 rounded-lg border ${colors.bg} ${colors.border} min-w-[120px] text-center`}
                  data-testid={`arch-node-${node.id}`}
                >
                  {Icon && (
                    <div className="flex justify-center mb-2">
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                  )}
                  <div className="font-medium text-sm">{node.label}</div>
                  {node.description && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {node.description}
                    </div>
                  )}
                </div>
                {!isLast && layout === "horizontal" && (
                  <ArrowRight className="w-5 h-5 text-muted-foreground shrink-0" />
                )}
                {!isLast && layout === "vertical" && (
                  <ArrowDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            );
          })}
        </div>
        
        {flows && flows.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border/30">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Data Flow</div>
            <div className="flex flex-wrap gap-2">
              {flows.map((flow, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {flow.from} → {flow.to}
                  {flow.label && `: ${flow.label}`}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
