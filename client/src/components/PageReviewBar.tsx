import { useCallback, useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { LEARNING_ROUTES } from "@/components/Navigation";
import { fetchMarks, saveMark, type PageMark } from "@/lib/pageMarks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Circle, Bot, Loader2, Undo2, ChevronDown, ChevronUp, Flag, FlagOff } from "lucide-react";

/** Agent run status for one page (super admin, local machine only). */
export type AgentPage = {
  route: string;
  file: string;
  sme?: { verdict?: string; reviewedAt?: string };
  lastRun?: {
    jobId: string;
    status: "running" | "done" | "failed" | "reverted";
    startedAt: string;
    finishedAt?: string;
    summary?: string;
    changed?: boolean;
  };
};

export async function pageReviewApi(token: string, method: "GET" | "POST", endpoint: string, body?: unknown) {
  const res = await fetch(`/api/page-review/${endpoint}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

/**
 * Floating per-page controls on GenAI, Agentic, ML and Executive learning pages.
 * Every signed-in user: Mark reviewed, Flag with a note (private to them).
 * Super admin only: run the page agent (when available on this machine).
 */
export default function PageReviewBar() {
  const { user, token } = useAuth();
  const [location] = useLocation();
  const route = location.split("?")[0].split("#")[0];
  const onLearningPage = LEARNING_ROUTES.has(route);
  const isSuper = user?.role === "super_admin";

  const [mark, setMark] = useState<PageMark | null>(null);
  const [agent, setAgent] = useState<AgentPage | null>(null);
  const [agentAvailable, setAgentAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [flagEditing, setFlagEditing] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token || !onLearningPage) return;
    try {
      const marks = await fetchMarks(token);
      const m = marks.find((x) => x.route === route) ?? null;
      setMark(m);
      setNote(m?.flagNote ?? "");
      if (isSuper) {
        const data = await pageReviewApi(token, "GET", "status");
        setAgentAvailable(!!data.agentAvailable);
        setAgent((data.pages as AgentPage[]).find((p) => p.route === route) ?? null);
      }
    } catch (e: any) {
      setError(e.message);
    }
  }, [token, onLearningPage, route, isSuper]);

  useEffect(() => {
    setError(null);
    setFlagEditing(false);
    setOpen(false);
    load();
  }, [load]);

  const running = agent?.lastRun?.status === "running";
  useEffect(() => {
    if (!running) return;
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [running, load]);

  if (!user || !token || !onLearningPage) return null;

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await load();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const reviewed = !!mark?.reviewed;
  const flagged = !!mark?.flagged;
  const last = agent?.lastRun;

  return (
    <div
      className="fixed bottom-4 right-24 z-40 w-[22rem] max-w-[calc(100vw-7rem)] rounded-lg border bg-background/95 text-foreground shadow-lg backdrop-blur"
      data-testid="page-review-bar"
    >
      <div className="flex items-center gap-2 px-3 py-2">
        {reviewed ? (
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">Reviewed</Badge>
        ) : (
          <Badge variant="outline">Not reviewed</Badge>
        )}
        {flagged && (
          <Badge className="gap-1 bg-amber-500 text-white hover:bg-amber-500">
            <Flag className="h-3 w-3" /> Flagged
          </Badge>
        )}
        {running && (
          <Badge variant="secondary" className="gap-1">
            <Loader2 className="h-3 w-3 animate-spin" /> Agent working
          </Badge>
        )}
        <Button size="icon" variant="ghost" className="ml-auto h-7 w-7" onClick={() => setOpen(!open)} title="Details" aria-label="Details">
          {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </Button>
      </div>

      <div className="flex gap-2 px-3 pb-2">
        <Button
          size="sm"
          variant={reviewed ? "outline" : "default"}
          className="flex-1 gap-1"
          disabled={busy}
          onClick={() => run(() => saveMark(token, route, { reviewed: !reviewed }))}
          data-testid="button-mark-reviewed"
        >
          {reviewed ? <Circle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
          {reviewed ? "Unmark" : "Mark reviewed"}
        </Button>
        {flagged ? (
          <Button size="sm" variant="outline" className="flex-1 gap-1" disabled={busy}
            onClick={() => run(() => saveMark(token, route, { flagged: false }))} data-testid="button-unflag">
            <FlagOff className="h-4 w-4" /> Unflag
          </Button>
        ) : (
          <Button size="sm" variant="secondary" className="flex-1 gap-1" disabled={busy}
            onClick={() => { setFlagEditing(true); setOpen(true); }} data-testid="button-flag">
            <Flag className="h-4 w-4" /> Flag
          </Button>
        )}
      </div>

      {flagEditing && !flagged && (
        <div className="space-y-2 border-t px-3 py-2">
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What needs attention on this page? (optional)"
            className="min-h-[70px] text-sm"
            data-testid="input-flag-note"
          />
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => setFlagEditing(false)}>Cancel</Button>
            <Button size="sm" className="gap-1" disabled={busy} data-testid="button-save-flag"
              onClick={() => run(async () => { await saveMark(token, route, { flagged: true, note }); setFlagEditing(false); })}>
              <Flag className="h-4 w-4" /> Save flag
            </Button>
          </div>
        </div>
      )}

      {error && <p className="px-3 pb-2 text-xs text-destructive">{error}</p>}

      {open && (
        <div className="max-h-72 space-y-2 overflow-y-auto border-t px-3 py-2 text-xs">
          {flagged && (
            <div className="space-y-1">
              <p className="font-medium">Your flag note</p>
              <Textarea value={note} onChange={(e) => setNote(e.target.value)} className="min-h-[60px] text-sm" />
              <Button size="sm" variant="outline" disabled={busy || note === (mark?.flagNote ?? "")}
                onClick={() => run(() => saveMark(token, route, { note }))}>Save note</Button>
            </div>
          )}
          <Link href="/my-flags" className="block text-primary underline">All my flagged pages</Link>

          {isSuper && (
            <div className="space-y-2 border-t pt-2">
              <Button
                size="sm"
                variant="secondary"
                className="w-full gap-1"
                disabled={busy || running || !agentAvailable}
                title={agentAvailable ? "An SME agent checks this page for completeness, recency and sharpness, and updates it" : "The page agent runs only on the local machine"}
                onClick={() => run(() => pageReviewApi(token, "POST", "agent", { route }))}
                data-testid="button-agent-update"
              >
                {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bot className="h-4 w-4" />}
                Agent: check and update
              </Button>
              {!agentAvailable && <p className="text-muted-foreground">The page agent runs only on the local machine.</p>}
              {agent?.sme?.verdict && <p>SME panel: <b>{agent.sme.verdict}</b></p>}
              {last && (
                <>
                  <p>
                    Last agent run: <b>{last.status}</b>
                    {last.finishedAt ? `, ${new Date(last.finishedAt).toLocaleString()}` : ""}
                    {last.changed ? " (page updated; reload to see it)" : last.status === "done" ? " (no changes)" : ""}
                  </p>
                  {last.summary && <pre className="whitespace-pre-wrap rounded bg-muted p-2 font-sans">{last.summary}</pre>}
                  {last.changed && last.status === "done" && (
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => window.location.reload()}>Reload page</Button>
                      <Button size="sm" variant="ghost" className="gap-1" disabled={busy}
                        onClick={() => run(async () => { await pageReviewApi(token, "POST", "revert", { route }); window.location.reload(); })}>
                        <Undo2 className="h-4 w-4" /> Revert agent change
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
