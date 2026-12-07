/** Client helpers for the current user's page marks (reviewed / flagged with a note). */
export type PageMark = {
  route: string;
  reviewed: boolean;
  reviewedAt: string | null;
  flagged: boolean;
  flagNote: string | null;
  flaggedAt: string | null;
  updatedAt: string;
};

export async function fetchMarks(token: string): Promise<PageMark[]> {
  const res = await fetch("/api/page-marks", { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not load your marks");
  return (await res.json()).marks;
}

export async function saveMark(
  token: string,
  route: string,
  patch: { reviewed?: boolean; flagged?: boolean; note?: string },
): Promise<PageMark> {
  const res = await fetch("/api/page-marks", {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ route, ...patch }),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Could not save");
  window.dispatchEvent(new Event("page-marks-changed"));
  return (await res.json()).mark;
}
