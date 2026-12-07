import { cn } from "@/lib/utils";

/** The month the December 2026 content refresh landed. Change in one place. */
export const CONTENT_REFRESH_LABEL = "Dec 2026";

type NewBadgeProps = {
  /** "new" for content added in the refresh, "updated" for content rewritten in it. */
  kind?: "new" | "updated";
  label?: string;
  className?: string;
};

/**
 * Marks a section, card or row added or rewritten in the December 2026 refresh.
 * Inline it is a quiet dot in the section color (name on hover and for screen readers);
 * the page states the refresh once, in its header (see PageFreshness).
 */
export function NewBadge({ kind = "new", label, className }: NewBadgeProps) {
  const text = label ?? `${kind === "new" ? "New" : "Updated"} in ${CONTENT_REFRESH_LABEL}`;
  return (
    <span
      data-testid="badge-new"
      data-kind={kind}
      title={text}
      role="img"
      aria-label={text}
      className={cn("fresh-dot", className?.replace(/(^|\s)(text-\[\d+px\]|px-\S+|py-\S+)(?=\s|$)/g, " "))}
    />
  );
}

/** The one freshness chip a page shows, next to its eyebrow. */
export function PageFreshness({ kind = "updated" }: { kind?: "new" | "updated" }) {
  return (
    <span className="eyebrow eyebrow-muted" data-testid="page-freshness">
      <span className="fresh-dot" aria-hidden="true" />
      {kind === "new" ? "New" : "Updated"} {CONTENT_REFRESH_LABEL}
    </span>
  );
}

/** Kept for compatibility: a block added in the refresh. Renders its children unchanged. */
export function NewSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export default NewBadge;
