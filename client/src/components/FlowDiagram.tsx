import { Card } from "@/components/ui/card";
import { ArrowRight, ArrowDown } from "lucide-react";

interface DiagramStep {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  color?: string;
}

interface FlowDiagramProps {
  title: string;
  steps: DiagramStep[];
  direction?: "horizontal" | "vertical";
  className?: string;
}

export function FlowDiagram({ title, steps, direction = "horizontal", className = "" }: FlowDiagramProps) {
  const isHorizontal = direction === "horizontal";
  const Arrow = isHorizontal ? ArrowRight : ArrowDown;

  return (
    <Card className={`p-6 ${className}`} data-testid={`diagram-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">{title}</h4>
      <div className={`flex ${isHorizontal ? 'flex-row flex-wrap' : 'flex-col'} items-center gap-2`}>
        {steps.map((step, idx) => (
          <div key={idx} className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} items-center gap-2`}>
            <div 
              className={`flex flex-col items-center justify-center p-4 rounded-lg min-w-[120px] ${step.color || 'bg-muted/50'}`}
            >
              {step.icon && <div className="mb-2">{step.icon}</div>}
              <span className="text-sm font-medium text-center">{step.label}</span>
              {step.description && (
                <span className="text-xs text-muted-foreground text-center mt-1">{step.description}</span>
              )}
            </div>
            {idx < steps.length - 1 && (
              <Arrow className="w-5 h-5 text-muted-foreground shrink-0" />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

interface ComparisonItem {
  label: string;
  values: string[];
}

interface ComparisonDiagramProps {
  title: string;
  headers: string[];
  items: ComparisonItem[];
  headerColors?: string[];
  className?: string;
}

export function ComparisonDiagram({ title, headers, items, headerColors, className = "" }: ComparisonDiagramProps) {
  return (
    <Card className={`p-6 overflow-x-auto ${className}`} data-testid={`diagram-comparison-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">{title}</h4>
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left p-2 border-b border-border"></th>
            {headers.map((header, idx) => (
              <th 
                key={idx} 
                className={`text-left p-2 border-b border-border font-semibold ${headerColors?.[idx] || ''}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? 'bg-muted/30' : ''}>
              <td className="p-2 font-medium">{item.label}</td>
              {item.values.map((value, vIdx) => (
                <td key={vIdx} className="p-2 text-muted-foreground">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

interface ArchitectureLayer {
  name?: string;
  title?: string;
  subtitle?: string;
  components?: string[];
  items?: string[];
  color: string;
  description?: string;
}

interface LayeredDiagramProps {
  title: string;
  layers: ArchitectureLayer[];
  className?: string;
}

export function LayeredDiagram({ title, layers, className = "" }: LayeredDiagramProps) {
  return (
    <Card className={`p-6 ${className}`} data-testid={`diagram-layered-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">{title}</h4>
      <div className="space-y-2">
        {layers.map((layer, idx) => {
          const layerName = layer.name || layer.title || '';
          const layerComponents = layer.components || layer.items || [];
          return (
            <div key={idx} className={`p-4 rounded-lg bg-gradient-to-r ${layer.color}`}>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-sm font-semibold">{layerName}</span>
                {layer.subtitle && (
                  <span className="text-xs text-muted-foreground">({layer.subtitle})</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {layerComponents.map((component, cIdx) => (
                  <span 
                    key={cIdx} 
                    className="px-2 py-1 bg-background/50 rounded text-xs"
                  >
                    {component}
                  </span>
                ))}
              </div>
              {layer.description && (
                <p className="text-xs text-muted-foreground italic">{layer.description}</p>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  color?: string;
}

interface TimelineDiagramProps {
  title: string;
  events: TimelineEvent[];
  className?: string;
}

export function TimelineDiagram({ title, events, className = "" }: TimelineDiagramProps) {
  return (
    <Card className={`p-6 ${className}`} data-testid={`diagram-timeline-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">{title}</h4>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
        <div className="space-y-4">
          {events.map((event, idx) => (
            <div key={idx} className="relative pl-10">
              <div className={`absolute left-2 top-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${event.color || 'bg-purple-500 text-white'}`}>
                {idx + 1}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <span className="text-sm font-bold text-purple-400 shrink-0">{event.year}</span>
                <div>
                  <span className="text-sm font-medium">{event.title}</span>
                  <p className="text-xs text-muted-foreground">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
