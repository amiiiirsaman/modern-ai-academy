import { Router, Request, Response } from "express";
import { db } from "../db";
import { progress, modules } from "@shared/schema";
import { eq, and, sql, asc } from "drizzle-orm";
import { authMiddleware } from "./auth";

const router = Router();

// All progress routes require authentication
router.use(authMiddleware);

/**
 * GET /api/progress
 * Get all progress for the authenticated user
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const userProgress = await db
      .select({
        id: progress.id,
        moduleId: progress.moduleId,
        completed: progress.completed,
        completedAt: progress.completedAt,
        timeSpentMinutes: progress.timeSpentMinutes,
        lastAccessedAt: progress.lastAccessedAt,
        notes: progress.notes,
        createdAt: progress.createdAt,
        moduleSlug: modules.slug,
        moduleTitle: modules.title,
        moduleTrack: modules.track,
        moduleOrder: modules.order,
      })
      .from(progress)
      .innerJoin(modules, eq(progress.moduleId, modules.id))
      .where(eq(progress.userId, req.user!.id))
      .orderBy(asc(modules.track), asc(modules.order));

    res.json({ progress: userProgress });
  } catch (error: any) {
    console.error("Get progress error:", error);
    res.status(500).json({ error: error.message || "Failed to get progress" });
  }
});

/**
 * GET /api/progress/stats
 * Get overall progress stats for the user
 */
router.get("/stats", async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    // Total completed modules
    const [completedResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.completed, true)));

    // Total time spent
    const [timeResult] = await db
      .select({ total: sql<number>`COALESCE(sum(${progress.timeSpentMinutes}), 0)::int` })
      .from(progress)
      .where(eq(progress.userId, userId));

    // Total modules in system
    const [totalModulesResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(modules)
      .where(eq(modules.isPublished, true));

    // Streak calculation — consecutive days with completions
    const recentCompletions = await db
      .select({ completedAt: progress.completedAt })
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.completed, true), sql`${progress.completedAt} IS NOT NULL`))
      .orderBy(sql`${progress.completedAt} DESC`);

    let streak = 0;
    if (recentCompletions.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      let checkDate = new Date(today);

      for (const comp of recentCompletions) {
        if (!comp.completedAt) continue;
        const compDate = new Date(comp.completedAt);
        compDate.setHours(0, 0, 0, 0);

        if (compDate.getTime() === checkDate.getTime()) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else if (compDate.getTime() < checkDate.getTime()) {
          // Check if it's just one day gap (yesterday)
          const diffDays = Math.floor((checkDate.getTime() - compDate.getTime()) / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            streak++;
            checkDate = new Date(compDate);
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }
      }
      // If there's no completion today, only count streak if there was one yesterday
      const lastCompletion = new Date(recentCompletions[0].completedAt!);
      lastCompletion.setHours(0, 0, 0, 0);
      const diffFromToday = Math.floor((today.getTime() - lastCompletion.getTime()) / (1000 * 60 * 60 * 24));
      if (diffFromToday > 1) streak = 0;
    }

    // Per-track stats
    const tracks = ["genai", "agentic", "ml", "executive"];
    const trackStats = [];

    for (const track of tracks) {
      const [trackTotal] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(modules)
        .where(and(eq(modules.track, track), eq(modules.isPublished, true)));

      const [trackCompleted] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(progress)
        .innerJoin(modules, eq(progress.moduleId, modules.id))
        .where(and(
          eq(progress.userId, userId),
          eq(progress.completed, true),
          eq(modules.track, track)
        ));

      trackStats.push({
        track,
        total: trackTotal.count,
        completed: trackCompleted.count,
        percent: trackTotal.count > 0 ? Math.round((trackCompleted.count / trackTotal.count) * 100) : 0,
      });
    }

    res.json({
      stats: {
        totalModules: totalModulesResult.count,
        completedModules: completedResult.count,
        overallPercent: totalModulesResult.count > 0
          ? Math.round((completedResult.count / totalModulesResult.count) * 100) : 0,
        totalTimeSpentMinutes: timeResult.total,
        streak,
        trackStats,
      },
    });
  } catch (error: any) {
    console.error("Get stats error:", error);
    res.status(500).json({ error: error.message || "Failed to get stats" });
  }
});

/**
 * GET /api/progress/track/:track
 * Get progress for a specific track
 */
router.get("/track/:track", async (req: Request, res: Response) => {
  try {
    const { track } = req.params;
    const userId = req.user!.id;

    // Get all modules for this track
    const trackModules = await db
      .select()
      .from(modules)
      .where(and(eq(modules.track, track), eq(modules.isPublished, true)))
      .orderBy(asc(modules.order));

    // Get user's progress for these modules
    const moduleIds = trackModules.map((m) => m.id);
    let userProgress: any[] = [];

    if (moduleIds.length > 0) {
      userProgress = await db
        .select()
        .from(progress)
        .where(and(
          eq(progress.userId, userId),
          sql`${progress.moduleId} = ANY(${sql`ARRAY[${sql.join(moduleIds.map(id => sql`${id}::uuid`), sql`, `)}]`})`
        ));
    }

    const progressMap = new Map(userProgress.map((p) => [p.moduleId, p]));

    const modulesWithProgress = trackModules.map((m) => ({
      ...m,
      progress: progressMap.get(m.id) || null,
    }));

    const completedCount = userProgress.filter((p) => p.completed).length;

    res.json({
      track,
      modules: modulesWithProgress,
      stats: {
        total: trackModules.length,
        completed: completedCount,
        percent: trackModules.length > 0 ? Math.round((completedCount / trackModules.length) * 100) : 0,
      },
    });
  } catch (error: any) {
    console.error("Get track progress error:", error);
    res.status(500).json({ error: error.message || "Failed to get track progress" });
  }
});

/**
 * POST /api/progress/complete
 * Mark a module as completed (by slug or moduleId)
 */
router.post("/complete", async (req: Request, res: Response) => {
  try {
    const { moduleId, slug, timeSpentMinutes } = req.body;
    const userId = req.user!.id;

    // Resolve module
    let resolvedModuleId = moduleId;
    if (!resolvedModuleId && slug) {
      const [mod] = await db
        .select({ id: modules.id })
        .from(modules)
        .where(eq(modules.slug, slug))
        .limit(1);
      if (!mod) {
        return res.status(404).json({ error: "Module not found" });
      }
      resolvedModuleId = mod.id;
    }

    if (!resolvedModuleId) {
      return res.status(400).json({ error: "moduleId or slug is required" });
    }

    // Check if progress record already exists
    const [existing] = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.moduleId, resolvedModuleId)))
      .limit(1);

    if (existing) {
      // Update existing
      const [updated] = await db
        .update(progress)
        .set({
          completed: true,
          completedAt: new Date(),
          lastAccessedAt: new Date(),
          timeSpentMinutes: (existing.timeSpentMinutes ?? 0) + (timeSpentMinutes ?? 0),
        })
        .where(eq(progress.id, existing.id))
        .returning();
      return res.json({ message: "Module marked as completed", progress: updated });
    }

    // Create new progress record
    const [newProgress] = await db
      .insert(progress)
      .values({
        userId,
        moduleId: resolvedModuleId,
        completed: true,
        completedAt: new Date(),
        lastAccessedAt: new Date(),
        timeSpentMinutes: timeSpentMinutes ?? 0,
      })
      .returning();

    res.status(201).json({ message: "Module marked as completed", progress: newProgress });
  } catch (error: any) {
    console.error("Complete module error:", error);
    res.status(500).json({ error: error.message || "Failed to mark module as completed" });
  }
});

/**
 * POST /api/progress/uncomplete
 * Unmark a module as completed (toggle)
 */
router.post("/uncomplete", async (req: Request, res: Response) => {
  try {
    const { moduleId, slug } = req.body;
    const userId = req.user!.id;

    let resolvedModuleId = moduleId;
    if (!resolvedModuleId && slug) {
      const [mod] = await db
        .select({ id: modules.id })
        .from(modules)
        .where(eq(modules.slug, slug))
        .limit(1);
      if (!mod) {
        return res.status(404).json({ error: "Module not found" });
      }
      resolvedModuleId = mod.id;
    }

    if (!resolvedModuleId) {
      return res.status(400).json({ error: "moduleId or slug is required" });
    }

    const [existing] = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.moduleId, resolvedModuleId)))
      .limit(1);

    if (existing) {
      const [updated] = await db
        .update(progress)
        .set({
          completed: false,
          completedAt: null,
          lastAccessedAt: new Date(),
        })
        .where(eq(progress.id, existing.id))
        .returning();
      return res.json({ message: "Module unmarked as completed", progress: updated });
    }

    res.status(404).json({ error: "No progress record found for this module" });
  } catch (error: any) {
    console.error("Uncomplete module error:", error);
    res.status(500).json({ error: error.message || "Failed to unmark module" });
  }
});

/**
 * PUT /api/progress/:moduleId
 * Update progress (time spent, notes, etc.)
 */
router.put("/:moduleId", async (req: Request, res: Response) => {
  try {
    const { moduleId } = req.params;
    const { timeSpentMinutes, notes } = req.body;
    const userId = req.user!.id;

    const [existing] = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, userId), eq(progress.moduleId, moduleId)))
      .limit(1);

    if (existing) {
      const updateData: any = { lastAccessedAt: new Date() };
      if (timeSpentMinutes !== undefined) {
        updateData.timeSpentMinutes = (existing.timeSpentMinutes ?? 0) + timeSpentMinutes;
      }
      if (notes !== undefined) {
        updateData.notes = notes;
      }

      const [updated] = await db
        .update(progress)
        .set(updateData)
        .where(eq(progress.id, existing.id))
        .returning();
      return res.json({ message: "Progress updated", progress: updated });
    }

    // Create new record if none exists
    const [newProgress] = await db
      .insert(progress)
      .values({
        userId,
        moduleId,
        completed: false,
        lastAccessedAt: new Date(),
        timeSpentMinutes: timeSpentMinutes ?? 0,
        notes: notes ?? null,
      })
      .returning();

    res.status(201).json({ message: "Progress created", progress: newProgress });
  } catch (error: any) {
    console.error("Update progress error:", error);
    res.status(500).json({ error: error.message || "Failed to update progress" });
  }
});

export default router;
