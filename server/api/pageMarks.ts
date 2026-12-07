/**
 * Per-user page marks: each signed-in user can mark a learning page reviewed,
 * or flag it with a note. Marks are private to the user.
 */
import { Router, Request, Response } from "express";
import { and, desc, eq } from "drizzle-orm";
import { db } from "../db";
import { pageMarks } from "@shared/schema";
import { authMiddleware } from "./auth";

const router = Router();
router.use(authMiddleware);

function cleanRoute(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const r = v.split("?")[0].split("#")[0];
  return /^\/[A-Za-z0-9/_-]{0,199}$/.test(r) ? r : null;
}

// GET /api/page-marks -> all of the current user's marks (flagged first, then newest)
router.get("/", async (req: Request, res: Response) => {
  const rows = await db
    .select()
    .from(pageMarks)
    .where(eq(pageMarks.userId, req.user!.id))
    .orderBy(desc(pageMarks.flagged), desc(pageMarks.updatedAt));
  res.json({ marks: rows });
});

// PUT /api/page-marks { route, reviewed?, flagged?, note? } -> upsert the current user's mark
router.put("/", async (req: Request, res: Response) => {
  const route = cleanRoute(req.body?.route);
  if (!route) return res.status(400).json({ error: "Invalid route" });
  const userId = req.user!.id;
  const now = new Date();
  const [existing] = await db
    .select()
    .from(pageMarks)
    .where(and(eq(pageMarks.userId, userId), eq(pageMarks.route, route)))
    .limit(1);

  const next = {
    reviewed: existing?.reviewed ?? false,
    reviewedAt: existing?.reviewedAt ?? null,
    flagged: existing?.flagged ?? false,
    flagNote: existing?.flagNote ?? null,
    flaggedAt: existing?.flaggedAt ?? null,
  };
  if (typeof req.body?.reviewed === "boolean") {
    next.reviewed = req.body.reviewed;
    next.reviewedAt = req.body.reviewed ? now : null;
  }
  if (typeof req.body?.flagged === "boolean") {
    next.flagged = req.body.flagged;
    next.flaggedAt = req.body.flagged ? (existing?.flagged ? existing.flaggedAt : now) : null;
    if (!req.body.flagged) next.flagNote = null;
  }
  if (typeof req.body?.note === "string") next.flagNote = req.body.note.trim().slice(0, 1000) || null;

  if (existing) {
    const [row] = await db
      .update(pageMarks)
      .set({ ...next, updatedAt: now })
      .where(and(eq(pageMarks.userId, userId), eq(pageMarks.route, route)))
      .returning();
    return res.json({ mark: row });
  }
  const [row] = await db.insert(pageMarks).values({ userId, route, ...next, updatedAt: now }).returning();
  res.json({ mark: row });
});

export default router;
