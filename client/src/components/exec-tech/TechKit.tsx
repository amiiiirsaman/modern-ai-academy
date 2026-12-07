/**
 * Shared building blocks for the Executive "Tech" section
 * (/executive/tech and its three child pages).
 *
 * Content source: the solution architecture briefing ("fw" and "arch" tabs)
 * and docs/investigations/academy-gap-map.md sections 1 and 2.
 */
import { useEffect, type ComponentType, type ReactNode } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NewBadge } from "@/components/NewBadge";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Flame,
  HelpCircle,
  Lightbulb,
  MessageSquareQuote,
  Wrench,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Routes and the 13 steps                                             */
/* ------------------------------------------------------------------ */

export const TECH_ROUTES = {
  hub: "/executive/tech",
  architecture: "/executive/tech/architecture",
  security: "/executive/tech/security",
  operations: "/executive/tech/operations",
  cloud: "/executive/tech/cloud",
} as const;

export type TechGroup = "Frame" | "Build" | "Run" | "Hand off";

export interface TechStep {
  num: string;
  group: TechGroup;
  title: string;
  question: string;
  href: string;
  anchor: string;
}

export const TECH_STEPS: TechStep[] = [
  { num: "1", group: "Frame", title: "Decision", question: "What business decision does this feed, and is it worth building?", href: TECH_ROUTES.architecture, anchor: "step-1" },
  { num: "2", group: "Frame", title: "Non-functional requirements", question: "How fast, how big, how accurate, how available, as numbers?", href: TECH_ROUTES.architecture, anchor: "step-2" },
  { num: "3", group: "Frame", title: "Data classes and trust boundaries", question: "What data is sensitive, where may it live, what crosses which line?", href: TECH_ROUTES.security, anchor: "step-3" },
  { num: "4", group: "Build", title: "Data architecture", question: "Which stores, which shapes, how data moves", href: TECH_ROUTES.architecture, anchor: "step-4" },
  { num: "5", group: "Build", title: "Compute and orchestration", question: "What runs the work, and what coordinates it", href: TECH_ROUTES.architecture, anchor: "step-5" },
  { num: "6", group: "Build", title: "AI layer", question: "Which models, which pattern, how quality is controlled", href: TECH_ROUTES.architecture, anchor: "step-6" },
  { num: "7", group: "Build", title: "Integration", question: "How it talks to clients and their systems", href: TECH_ROUTES.architecture, anchor: "step-7" },
  { num: "8", group: "Build", title: "Identity and access", question: "Who and what can do which thing", href: TECH_ROUTES.security, anchor: "step-8" },
  { num: "9", group: "Run", title: "Observability", question: "How we know it works, and know before the client does", href: TECH_ROUTES.operations, anchor: "step-9" },
  { num: "10", group: "Run", title: "Release and environments", question: "How change gets to production safely", href: TECH_ROUTES.operations, anchor: "step-10" },
  { num: "11", group: "Run", title: "Resilience", question: "What happens when parts fail", href: TECH_ROUTES.operations, anchor: "step-11" },
  { num: "12", group: "Run", title: "Cost model", question: "What it costs per outcome, and the levers", href: TECH_ROUTES.operations, anchor: "step-12" },
  { num: "13", group: "Hand off", title: "The artifact", question: "What gets written down, for whom", href: TECH_ROUTES.architecture, anchor: "step-13" },
];

export const GROUP_STYLE: Record<TechGroup, string> = {
  Frame: "border-sky-500/30 bg-sky-500/5",
  Build: "border-violet-500/30 bg-violet-500/5",
  Run: "border-amber-500/30 bg-amber-500/5",
  "Hand off": "border-emerald-500/30 bg-emerald-500/5",
};

export const GROUP_TEXT: Record<TechGroup, string> = {
  Frame: "text-sky-400",
  Build: "text-violet-400",
  Run: "text-amber-400",
  "Hand off": "text-emerald-400",
};

/* ------------------------------------------------------------------ */
/* The running example                                                 */
/* ------------------------------------------------------------------ */

export const RUNNING_EXAMPLE_SCENARIO =
  "A health plan sends 40,000 provider contracts, mostly scanned PDFs. They want every rate, term and termination clause extracted with a citation back to the page, searchable by their analysts, and fed into claims configuration so payments match what the contract says. Numbers are illustrative, chosen to show the reasoning.";

export const RUNNING_EXAMPLE_FLOW: { stage: string; what: string }[] = [
  { stage: "Upload", what: "Analyst signs in through the client's own SSO and uploads, or the client drops a batch over SFTP. The API returns 202 and a job id immediately." },
  { stage: "Land", what: "The PDF goes to versioned, encrypted object storage in a private network. Nothing is processed on the upload path." },
  { stage: "Queue", what: "A storage event puts a message on a queue. A workflow engine picks it up and owns the job from here." },
  { stage: "Read", what: "Asynchronous OCR turns scanned pages into text with layout and coordinates." },
  { stage: "Classify", what: "A small, cheap model decides what kind of document it is: professional agreement, facility agreement, amendment." },
  { stage: "Chunk", what: "Split on the document's own structure (sections, rate exhibits), not fixed windows." },
  { stage: "Extract", what: "A larger model pulls the fields per section, each with page and passage citation and a confidence score." },
  { stage: "Validate", what: "Plain code checks the output: rates are numbers, dates are real dates, effective date before termination date." },
  { stage: "Review", what: "Anything under the confidence threshold or failing validation goes to a human review queue." },
  { stage: "Store", what: "Approved terms go to a relational database; clause embeddings go to a vector index keyed back to contract and page." },
  { stage: "Deliver", what: "A webhook tells the client it is done; a configuration file lands in a staging area for their claims team to reconcile and load." },
  { stage: "Watch", what: "Every stage emits metrics, traces and cost; a sample of outputs is checked for accuracy weekly." },
  { stage: "Report", what: "A nightly load to the warehouse feeds the contract dashboard." },
];

export const WHERE_IT_FAILS_FIRST =
  "Model rate limits during the 40,000 backlog. That is why everything after upload is queue-driven: throughput is set by the provider's limit, not by how many servers you start.";

export const THREE_READY_ANSWERS: { q: string; a: string }[] = [
  {
    q: "What breaks first at scale?",
    a: "Concurrency against model rate limits, not compute. The answer is batching and routing, not bigger instances.",
  },
  {
    q: "What is technical debt in an AI system?",
    a: "Undocumented prompts and missing evaluation sets. It compounds faster than code debt because the system keeps appearing to work while quietly getting worse.",
  },
  {
    q: "What would you change if you started again?",
    a: "Have a real one. Example: chunking on document structure rather than fixed windows should have been the first design decision, not the third.",
  },
];

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

/** Scroll to the element named in location.hash after a route change. */
export function useHashScroll() {
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    return () => window.clearTimeout(t);
  }, []);
}

/* ------------------------------------------------------------------ */
/* Layout pieces                                                       */
/* ------------------------------------------------------------------ */

/** Header strip placed directly under the ContentPage title: NewBadge, back link and in-page jump links. */
export function TechPageIntro({
  backHref,
  backLabel,
  jumpLinks,
  steps,
}: {
  backHref: string;
  backLabel: string;
  jumpLinks?: { id: string; label: string }[];
  steps?: string;
}) {
  return (
    <div className="space-y-4" data-testid="tech-page-intro">
      <div className="flex flex-wrap items-center gap-3">
        <NewBadge />
        {steps && (
          <Badge variant="outline" className="border-purple-500/40 text-purple-300">
            {steps}
          </Badge>
        )}
        <Link href={backHref}>
          <Button variant="outline" size="sm" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {backLabel}
          </Button>
        </Link>
      </div>
      {jumpLinks && jumpLinks.length > 0 && (
        <nav className="flex flex-wrap gap-2 text-sm" aria-label="On this page">
          {jumpLinks.map((j) => (
            <a
              key={j.id}
              href={`#${j.id}`}
              className="rounded-md border border-border px-2.5 py-1 text-muted-foreground hover:text-foreground hover:border-purple-500/50 transition-colors"
            >
              {j.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

/** Section heading card. Every section heading carries a NewBadge. */
export function SectionHeading({
  id,
  icon: Icon,
  title,
  description,
  stepLabel,
  core,
}: {
  id: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  stepLabel?: string;
  core?: string;
}) {
  return (
    <Card
      id={id}
      className="scroll-mt-24 border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-indigo-500/10"
      data-testid={`section-${id}`}
    >
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          {stepLabel && (
            <Badge className="bg-purple-600 text-white hover:bg-purple-600">{stepLabel}</Badge>
          )}
          <NewBadge />
        </div>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Icon className="w-6 h-6 text-purple-400 shrink-0" />
          {title}
        </CardTitle>
        {description && <CardDescription className="text-base">{description}</CardDescription>}
        {core && (
          <p className="text-sm text-foreground/90 pt-2 border-t border-border/50 mt-2">
            <span className="font-semibold text-purple-300">Core position: </span>
            {core}
          </p>
        )}
      </CardHeader>
    </Card>
  );
}

/** A smaller heading for a sub-topic inside a section. Also carries a NewBadge. */
export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-foreground mt-2">
      {children}
      <NewBadge className="text-[10px] px-1.5 py-0" />
    </h3>
  );
}

/* ------------------------------------------------------------------ */
/* Concepts: what it is / why a leader cares / question or strong answer   */
/* ------------------------------------------------------------------ */

export interface Concept {
  term: string;
  what: string;
  why: string;
  ask?: string;
  answer?: string;
  /** Marks a concept added ("new") or rewritten ("updated") in the Dec 2026 refresh. */
  fresh?: Fresh;
}

export function ConceptGrid({ items, cols = 2 }: { items: Concept[]; cols?: 1 | 2 | 3 }) {
  const grid = cols === 1 ? "" : cols === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <div className={`grid gap-4 ${grid}`}>
      {items.map((c) => (
        <Card key={c.term} className="border-border/60" data-testid={`concept-${slug(c.term)}`}>
          <CardContent className="pt-5 space-y-2.5">
            <h4 className="flex flex-wrap items-center gap-2 font-semibold text-foreground">
              {c.term}
              <FreshBadge fresh={c.fresh} />
            </h4>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">What it is: </span>
              {c.what}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Why a leader cares: </span>
              {c.why}
            </p>
            {c.ask && (
              <p className="text-sm rounded-md bg-purple-500/10 border border-purple-500/20 p-2.5">
                <span className="font-medium text-purple-300">Question to ask: </span>
                <span className="text-muted-foreground">{c.ask}</span>
              </p>
            )}
            {c.answer && (
              <p className="text-sm rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2.5">
                <span className="font-medium text-emerald-300">Strong answer: </span>
                <span className="text-muted-foreground">{c.answer}</span>
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reference table                                                     */
/* ------------------------------------------------------------------ */

/** Marks a block added ("new") or rewritten ("updated") in the Dec 2026 refresh. */
export type Fresh = "new" | "updated";

function FreshBadge({ fresh }: { fresh?: Fresh }) {
  return fresh ? <NewBadge kind={fresh} className="text-[10px] px-1.5 py-0" /> : null;
}

export function RefTable({
  title,
  headers,
  rows,
  note,
  fresh,
}: {
  title?: string;
  headers: string[];
  rows: ReactNode[][];
  note?: ReactNode;
  fresh?: Fresh;
}) {
  return (
    <Card className="border-border/60" data-testid={title ? `table-${slug(title)}` : undefined}>
      {title && (
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex flex-wrap items-center gap-2">
            {title}
            <FreshBadge fresh={fresh} />
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className={title ? "" : "pt-5"}>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {headers.map((h) => (
                  <TableHead key={h} className="whitespace-nowrap">
                    {h}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, i) => (
                <TableRow key={i}>
                  {r.map((cell, j) => (
                    <TableCell
                      key={j}
                      className={`align-top text-sm ${j === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {note && <p className="text-sm text-muted-foreground mt-3">{note}</p>}
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Callouts and Q and A                                                */
/* ------------------------------------------------------------------ */

const CALLOUT = {
  line: { icon: MessageSquareQuote, cls: "border-cyan-500/30 bg-cyan-500/10", text: "text-cyan-300", label: "The line to use" },
  example: { icon: Lightbulb, cls: "border-indigo-500/30 bg-indigo-500/10", text: "text-indigo-300", label: "Running example" },
  trap: { icon: AlertTriangle, cls: "border-red-500/30 bg-red-500/10", text: "text-red-300", label: "Trap" },
  fails: { icon: Flame, cls: "border-orange-500/30 bg-orange-500/10", text: "text-orange-300", label: "Where it fails first" },
  how: { icon: Wrench, cls: "border-slate-500/30 bg-slate-500/10", text: "text-slate-300", label: "How to work the step" },
} as const;

export function Callout({
  kind,
  title,
  children,
  fresh,
}: {
  kind: keyof typeof CALLOUT;
  title?: string;
  children: ReactNode;
  fresh?: Fresh;
}) {
  const c = CALLOUT[kind];
  const Icon = c.icon;
  return (
    <div className={`rounded-lg border p-4 ${c.cls}`} data-testid={`callout-${kind}`}>
      <p className={`flex items-center gap-2 font-semibold text-sm mb-1.5 ${c.text}`}>
        <Icon className="w-4 h-4 shrink-0" />
        {title ?? c.label}
        <FreshBadge fresh={fresh} />
      </p>
      <div className="text-sm text-muted-foreground space-y-1.5">{children}</div>
    </div>
  );
}

export function QAList({
  items,
  title = "Questions you will get",
  fresh,
}: {
  items: { q: string; a: string }[];
  title?: string;
  fresh?: Fresh;
}) {
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-purple-400" />
          {title}
          <FreshBadge fresh={fresh} />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((x) => (
          <div key={x.q} className="rounded-md border border-border/60 p-3">
            <p className="text-sm font-medium text-foreground">{x.q}</p>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="font-medium text-emerald-300">Strong answer: </span>
              {x.a}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/** "How the pieces connect": how one step feeds the others (from the briefing). */
export function Connects({ children }: { children: ReactNode }) {
  return (
    <Callout kind="line" title="How the pieces connect" fresh="new">
      <p>{children}</p>
    </Callout>
  );
}

/** Numbered sub-steps ("how to work the step"). */
export function SubSteps({ items, fresh }: { items: { n: string; title: string; text: string }[]; fresh?: Fresh }) {
  return (
    <Callout kind="how" fresh={fresh}>
      <ol className="space-y-1.5">
        {items.map((s) => (
          <li key={s.n}>
            <span className="font-semibold text-foreground">
              {s.n} {s.title}.
            </span>{" "}
            {s.text}
          </li>
        ))}
      </ol>
    </Callout>
  );
}

/* ------------------------------------------------------------------ */
/* Section navigation footer                                           */
/* ------------------------------------------------------------------ */

const PAGES: { href: string; label: string; sub: string }[] = [
  { href: TECH_ROUTES.hub, label: "Tech hub", sub: "The 13 steps on one screen" },
  { href: TECH_ROUTES.architecture, label: "Architecture", sub: "Steps 1, 2, 4 to 7, 13" },
  { href: TECH_ROUTES.security, label: "Security and identity", sub: "Steps 3 and 8" },
  { href: TECH_ROUTES.operations, label: "Operations and cost", sub: "Steps 9 to 12, the frame, the drill" },
  { href: TECH_ROUTES.cloud, label: "Cloud guide", sub: "Which managed service does each job, and what a BAA covers" },
];

export function TechSectionNav({ current }: { current: string }) {
  return (
    <Card className="border-purple-500/20" data-testid="tech-section-nav">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          Executive Tech section <NewBadge />
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2">
        {PAGES.filter((p) => p.href !== current).map((p) => (
          <Link key={p.href} href={p.href}>
            <div className="group cursor-pointer rounded-lg border border-border p-3 hover:border-purple-500/50 transition-colors">
              <p className="font-medium text-foreground flex items-center gap-2">
                {p.label}
                <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
              </p>
              <p className="text-xs text-muted-foreground">{p.sub}</p>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
