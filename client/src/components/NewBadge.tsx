import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** The month the December 2026 content refresh landed. Change in one place. */
export const CONTENT_REFRESH_LABEL = "Dec 2026";

type NewBadgeProps = {
  /** "new" for content added in the refresh, "updated" for content rewritten in it. */
  kind?: "new" | "updated";
  label?: string;
  className?: string;
};

/** Marks a section, card or row added or rewritten in the December 2026 refresh. */
export function NewBadge({ kind = "new", label, className }: NewBadgeProps) {
  const text = label ?? `${kind === "new" ? "New" : "Updated"} · ${CONTENT_REFRESH_LABEL}`;
  return (
    <Badge
      data-testid="badge-new"
      className={cn(
        "shrink-0 gap-1 whitespace-nowrap border-transparent align-middle",
        kind === "new"
          ? "bg-emerald-600 text-white hover:bg-emerald-600"
          : "bg-amber-500 text-black hover:bg-amber-500",
        className,
      )}
    >
      <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
      {text}
    </Badge>
  );
}

/** A tinted wrapper that makes a whole block read as new without changing its layout. */
export function NewSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4", className)}>
      <div className="mb-2">
        <NewBadge />
      </div>
      {children}
    </div>
  );
}

export default NewBadge;
