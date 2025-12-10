import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface TLDRBoxProps {
  points: string[];
}

export default function TLDRBox({ points }: TLDRBoxProps) {
  return (
    <Card className="mb-8 border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" data-testid="tldr-box">
      <CardContent className="pt-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-cyan-400">TL;DR</h3>
        </div>
        <ul className="space-y-2">
          {points.map((point, index) => (
            <li key={index} className="flex items-start gap-2 text-muted-foreground">
              <span className="text-cyan-400 font-bold shrink-0">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
