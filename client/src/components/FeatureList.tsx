import { Check } from "lucide-react";

interface FeatureListProps {
  features: string[];
  className?: string;
}

export default function FeatureList({ features, className = "" }: FeatureListProps) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-purple-400" />
          </div>
          <span className="text-muted-foreground">{feature}</span>
        </li>
      ))}
    </ul>
  );
}
