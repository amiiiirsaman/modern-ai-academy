import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { pageReviewApi, type AgentPage } from "@/components/PageReviewBar";
import { LEARNING_ROUTES } from "@/components/Navigation";
import { fetchMarks, saveMark } from "@/lib/pageMarks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";

type Row = AgentPage & { completed?: boolean; flagged?: boolean; flagNote?: string | null };

const SECTIONS: { key: string; label: string; test: (r: string) => boolean }[] = [
  { key: "exec", label: "Executive and Tech for Leaders", test: (r) => r.startsWith("/executive") },
  { key: "genai", label: "Generative AI", test: (r) => r.startsWith("/genai") },
  { key: "cloud", label: "Cloud services", test: (r) => /^\/services\/(bedrock|agentcore|nova|buy-vs-make|catalog|bi-tools)/.test(r) },
  { key: "agentic", label: "Agentic AI and architecture", test: (r) => /^\/(agentic|architecture|advanced|implementation|development|operations|services|tools-comparison|applications)/.test(r) },
  { key: "other", label: "Other", test: () => true },
];

export default function PageReviewDashboard() {
  const { token, user } = useAuth();
  const isSuper = user?.role === "super_admin";
  const [rows, setRows] = useState<Row[]>([]);
  const [agentAvailable, setAgentAvailable] = useState(true);
  const [filter, setFilter] = useState("");
  const [busyRoute, setBusyRoute] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      const [data, marks] = await Promise.all([pageReviewApi(token, "GET", "status"), fetchMarks(token)]);
      const byRoute = new Map(marks.map((m) => [m.route, m]));
      setRows(
        (data.pages as AgentPage[])
          .filter((p) => LEARNING_ROUTES.has(p.route))
          .map((p) => ({ ...p, completed: byRoute.get(p.route)?.reviewed, flagged: byRoute.get(p.route)?.flagged, flagNote: byRoute.get(p.route)?.flagNote })),
      );
      setAgentAvailable(data.agentAvailable);
    } catch (e: any) {
      setError(e.message);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);
  const anyRunning = rows.some((r) => r.lastRun?.status === "running");
  useEffect(() => {
    if (!anyRunning) return;
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [anyRunning, load]);

  const act = async (endpoint: string, body: unknown, route: string) => {
    if (!token) return;
    setBusyRoute(route);
    setError(null);
    try {
      if (endpoint === "complete") {
        const b = body as { route: string; completed: boolean };
        await saveMark(token, b.route, { reviewed: b.completed });
      } else {
        await pageReviewApi(token, "POST", endpoint, body);
      }
      await load();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusyRoute(null);
    }
  };

  const grouped = useMemo(() => {
    const f = filter.toLowerCase();
    const used = new Set<string>();
    return SECTIONS.map((s) => {
      const items = rows
        .filter((r) => !r.route.startsWith("/admin") && !["/", "/login", "/register"].includes(r.route))
        .filter((r) => !used.has(r.route) && s.test(r.route))
        .filter((r) => !f || r.route.toLowerCase().includes(f) || r.file.toLowerCase().includes(f))
        .sort((a, b) => a.route.localeCompare(b.route));
      items.forEach((r) => used.add(r.route));
      return { ...s, items };
    });
  }, [rows, filter]);

  const total = grouped.reduce((n, g) => n + g.items.length, 0);
  const done = grouped.reduce((n, g) => n + g.items.filter((r) => r.completed).length, 0);
  const smePass = grouped.reduce((n, g) => n + g.items.filter((r) => r.sme?.verdict === "PASS").length, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <Link href="/admin"><Button variant="ghost" size="sm" className="gap-1"><ArrowLeft className="h-4 w-4" /> Admin</Button></Link>
      <div>
        <h1 className="text-3xl font-bold">Page review</h1>
        <p className="text-muted-foreground">
          Your own review marks and flags, next to the SME panel verdicts. "Agent" (super admin, local machine only) runs an SME agent that checks the page for completeness, recency and sharpness and edits it.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6"><p className="text-3xl font-bold">{done} / {total}</p><p className="text-sm text-muted-foreground">Reviewed by you</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-3xl font-bold">{smePass} / {total}</p><p className="text-sm text-muted-foreground">Passed by the SME panel</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-3xl font-bold">{agentAvailable ? "Ready" : "Not found"}</p><p className="text-sm text-muted-foreground">Page agent (Claude Code CLI)</p></CardContent></Card>
      </div>
      <Input placeholder="Filter by route or file" value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-sm" />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {grouped.filter((g) => g.items.length).map((g) => (
        <Card key={g.key}>
          <CardHeader>
            <CardTitle className="text-lg">
              {g.label} <span className="text-sm font-normal text-muted-foreground">({g.items.filter((r) => r.completed).length} of {g.items.length} reviewed)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y p-0">
            {g.items.map((r) => {
              const running = r.lastRun?.status === "running";
              return (
                <div key={r.route} className="flex flex-wrap items-center gap-2 px-6 py-2 text-sm">
                  <Link href={r.route} className="min-w-[16rem] font-medium text-primary hover:underline">{r.route}</Link>
                  {r.sme?.verdict && (
                    <Badge variant="outline" className={r.sme.verdict === "PASS" ? "border-emerald-600 text-emerald-700 dark:text-emerald-400" : "border-amber-600 text-amber-700"}>
                      SME {r.sme.verdict}
                    </Badge>
                  )}
                  {r.completed ? <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">Reviewed</Badge> : <Badge variant="outline">Not reviewed</Badge>}
                  {r.flagged && <Badge className="bg-amber-500 text-white hover:bg-amber-500" title={r.flagNote ?? ""}>Flagged</Badge>}
                  {running && <Badge variant="secondary" className="gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Agent working</Badge>}
                  {!running && r.lastRun && (
                    <span className="text-xs text-muted-foreground" title={r.lastRun.summary}>
                      agent {r.lastRun.status}{r.lastRun.changed ? ", updated" : ""}
                    </span>
                  )}
                  <div className="ml-auto flex gap-2">
                    <Button size="sm" variant={r.completed ? "outline" : "default"} className="gap-1" disabled={busyRoute === r.route || running}
                      onClick={() => act("complete", { route: r.route, completed: !r.completed }, r.route)}>
                      <CheckCircle2 className="h-4 w-4" /> {r.completed ? "Unmark" : "Mark reviewed"}
                    </Button>
                    {isSuper && <Button size="sm" variant="secondary" className="gap-1" disabled={busyRoute === r.route || running || !agentAvailable}
                      onClick={() => act("agent", { route: r.route }, r.route)}>
                      <Bot className="h-4 w-4" /> Agent
                    </Button>}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
