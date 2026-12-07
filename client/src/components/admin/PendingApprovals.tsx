import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, UserPlus } from "lucide-react";

type Pending = { id: string; email: string; name: string | null; createdAt: string };

/** Pending sign-ups with Approve and Reject. Calls onChange after each decision. */
export default function PendingApprovals({ onChange }: { onChange?: () => void }) {
  const { token } = useAuth();
  const [rows, setRows] = useState<Pending[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    const res = await fetch("/api/admin/users/pending", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setRows((await res.json()).users);
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const decide = async (id: string, decision: "approved" | "rejected") => {
    setBusy(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users/${id}/approval`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed");
      await load();
      onChange?.();
      window.dispatchEvent(new Event("pending-approvals-changed"));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <Card data-testid="card-pending-approvals">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <UserPlus className="h-5 w-5 shrink-0 text-primary" />
          Pending approvals
          <Badge variant={rows.length ? "default" : "outline"}>{rows.length}</Badge>
        </CardTitle>
        <CardDescription>New sign-ups can log in only after you approve them.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {error && <p className="text-sm text-destructive">{error}</p>}
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">No one is waiting.</p>
        ) : (
          rows.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center gap-3 rounded-md border p-3" data-testid={`pending-${u.email}`}>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{u.name || u.email}</p>
                <p className="truncate text-sm text-muted-foreground">{u.email} · {new Date(u.createdAt).toLocaleString()}</p>
              </div>
              <Button size="sm" className="gap-1" disabled={busy === u.id} onClick={() => decide(u.id, "approved")} data-testid={`button-approve-${u.email}`}>
                <Check className="h-4 w-4" /> Approve
              </Button>
              <Button size="sm" variant="outline" className="gap-1" disabled={busy === u.id} onClick={() => decide(u.id, "rejected")} data-testid={`button-reject-${u.email}`}>
                <X className="h-4 w-4" /> Reject
              </Button>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

/** Pending count for admins, refreshed every minute and after decisions. */
export function usePendingCount(): number {
  const { token, user } = useAuth();
  const [count, setCount] = useState(0);
  const isAdmin = !!user && ["admin", "super_admin"].includes(user.role);
  useEffect(() => {
    if (!token || !isAdmin) return;
    let alive = true;
    const load = async () => {
      const res = await fetch("/api/admin/users/pending", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok && alive) setCount((await res.json()).count);
    };
    load();
    const t = setInterval(load, 60000);
    window.addEventListener("pending-approvals-changed", load);
    return () => { alive = false; clearInterval(t); window.removeEventListener("pending-approvals-changed", load); };
  }, [token, isAdmin]);
  return count;
}
