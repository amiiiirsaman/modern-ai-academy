import { useCallback, useEffect, useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { fetchMarks, saveMark, type PageMark } from "@/lib/pageMarks";
import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flag, FlagOff, CheckCircle2, ArrowRight } from "lucide-react";

function sectionOf(route: string): string {
  if (route.startsWith("/genai")) return "Generative AI";
  if (route.startsWith("/ml")) return "Machine Learning";
  if (route.startsWith("/executive")) return "Executive";
  return "Agentic AI";
}

/** The signed-in user's flagged pages (with notes) and reviewed pages. Private to the user. */
export default function MyFlags() {
  const { token } = useAuth();
  const [marks, setMarks] = useState<PageMark[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      setMarks(await fetchMarks(token));
    } catch (e: any) {
      setError(e.message);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const unflag = async (route: string) => {
    if (!token) return;
    setBusy(route);
    try {
      await saveMark(token, route, { flagged: false });
      await load();
    } finally {
      setBusy(null);
    }
  };

  const flagged = marks.filter((m) => m.flagged);
  const reviewed = marks.filter((m) => m.reviewed);

  return (
    <PageLayout hideSidebar>
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-10">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <Flag className="h-7 w-7 shrink-0 text-amber-500" /> My flagged pages
          </h1>
          <p className="mt-1 text-muted-foreground">Pages you flagged, with your notes. Only you can see these.</p>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              Flagged <Badge variant={flagged.length ? "default" : "outline"}>{flagged.length}</Badge>
            </CardTitle>
            <CardDescription>Use the Flag button at the bottom of any learning page to add one.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {flagged.length === 0 && <p className="text-sm text-muted-foreground">You have not flagged any pages.</p>}
            {flagged.map((m) => (
              <div key={m.route} className="rounded-md border p-3" data-testid={`flag-${m.route}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={m.route} className="flex items-center gap-1 font-medium text-primary hover:underline">
                    {m.route} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Badge variant="outline">{sectionOf(m.route)}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {m.flaggedAt ? new Date(m.flaggedAt).toLocaleDateString() : ""}
                  </span>
                  <Button size="sm" variant="ghost" className="ml-auto gap-1" disabled={busy === m.route} onClick={() => unflag(m.route)}>
                    <FlagOff className="h-4 w-4" /> Unflag
                  </Button>
                </div>
                {m.flagNote && <p className="mt-2 whitespace-pre-wrap text-sm">{m.flagNote}</p>}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> Reviewed
              <Badge variant="outline">{reviewed.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {reviewed.length === 0 && <p className="text-sm text-muted-foreground">No pages marked reviewed yet.</p>}
            {reviewed.map((m) => (
              <Link key={m.route} href={m.route}>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">{m.route}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
