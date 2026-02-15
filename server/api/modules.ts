import { Router, Request, Response } from "express";
import { db } from "../db";
import { modules, progress } from "@shared/schema";
import { eq, and, asc, sql, ilike, desc } from "drizzle-orm";
import { authMiddleware, optionalAuthMiddleware } from "./auth";
import { requireAdmin } from "../middleware/checkRole";

const router = Router();

/**
 * GET /api/modules
 * List all modules, optionally filtered by track
 * Query params: track, page, limit, search, published
 */
router.get("/", optionalAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const { track, page = "1", limit = "50", search, published } = req.query;

    const pageNum = Math.max(1, parseInt(page as string) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit as string) || 50));
    const offset = (pageNum - 1) * limitNum;

    // Build conditions
    const conditions = [];
    if (track && typeof track === "string") {
      conditions.push(eq(modules.track, track));
    }
    if (published !== "false") {
      conditions.push(eq(modules.isPublished, true));
    }
    if (search && typeof search === "string") {
      conditions.push(ilike(modules.title, `%${search}%`));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get modules
    const moduleList = await db
      .select()
      .from(modules)
      .where(whereClause)
      .orderBy(asc(modules.track), asc(modules.order))
      .limit(limitNum)
      .offset(offset);

    // Get total count
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(modules)
      .where(whereClause);

    // If user is authenticated, attach their progress for each module
    let userProgress: Record<string, { completed: boolean; timeSpentMinutes: number }> = {};
    if (req.user) {
      const progressRecords = await db
        .select({
          moduleId: progress.moduleId,
          completed: progress.completed,
          timeSpentMinutes: progress.timeSpentMinutes,
        })
        .from(progress)
        .where(eq(progress.userId, req.user.id));

      for (const p of progressRecords) {
        userProgress[p.moduleId] = {
          completed: p.completed ?? false,
          timeSpentMinutes: p.timeSpentMinutes ?? 0,
        };
      }
    }

    // Merge progress into modules
    const modulesWithProgress = moduleList.map((m) => ({
      ...m,
      userProgress: userProgress[m.id] || null,
    }));

    res.json({
      modules: modulesWithProgress,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: count,
        totalPages: Math.ceil(count / limitNum),
      },
    });
  } catch (error: any) {
    console.error("List modules error:", error);
    res.status(500).json({ error: error.message || "Failed to list modules" });
  }
});

/**
 * GET /api/modules/tracks/summary
 * Get summary stats for each track (total, completed, premium, estimated time)
 */
router.get("/tracks/summary", optionalAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const tracks = ["genai", "agentic", "ml", "executive"];
    const summaries = [];

    for (const track of tracks) {
      const trackModules = await db
        .select()
        .from(modules)
        .where(and(eq(modules.track, track), eq(modules.isPublished, true)))
        .orderBy(asc(modules.order));

      let completedCount = 0;
      let totalTimeSpent = 0;

      if (req.user) {
        const moduleIds = trackModules.map((m) => m.id);
        if (moduleIds.length > 0) {
          const progressRecords = await db
            .select()
            .from(progress)
            .where(and(
              eq(progress.userId, req.user.id),
              sql`${progress.moduleId} = ANY(${sql`ARRAY[${sql.join(moduleIds.map(id => sql`${id}::uuid`), sql`, `)}]`})`
            ));

          for (const p of progressRecords) {
            if (p.completed) completedCount++;
            totalTimeSpent += p.timeSpentMinutes ?? 0;
          }
        }
      }

      const totalModules = trackModules.length;
      const premiumCount = trackModules.filter((m) => m.isPremium).length;
      const totalEstimatedMinutes = trackModules.reduce((sum, m) => sum + (m.estimatedMinutes ?? 30), 0);

      summaries.push({
        track,
        totalModules,
        completedModules: completedCount,
        premiumModules: premiumCount,
        progressPercent: totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0,
        totalEstimatedMinutes,
        totalTimeSpentMinutes: totalTimeSpent,
        modules: trackModules,
      });
    }

    res.json({ tracks: summaries });
  } catch (error: any) {
    console.error("Track summary error:", error);
    res.status(500).json({ error: error.message || "Failed to get track summary" });
  }
});

/**
 * GET /api/modules/:slug
 * Get a single module by slug, with user progress if authenticated
 */
router.get("/:slug", optionalAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const [module] = await db
      .select()
      .from(modules)
      .where(eq(modules.slug, slug))
      .limit(1);

    if (!module) {
      return res.status(404).json({ error: "Module not found" });
    }

    let userProgressData = null;
    if (req.user) {
      const [p] = await db
        .select()
        .from(progress)
        .where(and(eq(progress.userId, req.user.id), eq(progress.moduleId, module.id)))
        .limit(1);
      userProgressData = p || null;
    }

    // Get next/previous modules in the same track
    const trackModules = await db
      .select({ id: modules.id, slug: modules.slug, title: modules.title, order: modules.order })
      .from(modules)
      .where(and(eq(modules.track, module.track), eq(modules.isPublished, true)))
      .orderBy(asc(modules.order));

    const currentIndex = trackModules.findIndex((m) => m.id === module.id);
    const prevModule = currentIndex > 0 ? trackModules[currentIndex - 1] : null;
    const nextModule = currentIndex < trackModules.length - 1 ? trackModules[currentIndex + 1] : null;

    res.json({
      module,
      userProgress: userProgressData,
      navigation: { prev: prevModule, next: nextModule },
      trackPosition: { current: currentIndex + 1, total: trackModules.length },
    });
  } catch (error: any) {
    console.error("Get module error:", error);
    res.status(500).json({ error: error.message || "Failed to get module" });
  }
});

/**
 * POST /api/modules
 * Create a new module (admin only)
 */
router.post("/", authMiddleware, requireAdmin, async (req: Request, res: Response) => {
  try {
    const { title, slug, description, track, content, estimatedMinutes, isPremium, isPublished, order } = req.body;

    if (!title || !slug || !track) {
      return res.status(400).json({ error: "Title, slug, and track are required" });
    }

    // Check for duplicate slug
    const [existing] = await db
      .select()
      .from(modules)
      .where(eq(modules.slug, slug))
      .limit(1);

    if (existing) {
      return res.status(400).json({ error: "A module with this slug already exists" });
    }

    // Get max order for this track if not provided
    let moduleOrder = order;
    if (typeof moduleOrder !== "number") {
      const [maxOrder] = await db
        .select({ maxOrder: sql<number>`COALESCE(MAX(${modules.order}), 0) + 1` })
        .from(modules)
        .where(eq(modules.track, track));
      moduleOrder = maxOrder?.maxOrder ?? 1;
    }

    const [newModule] = await db
      .insert(modules)
      .values({
        title,
        slug,
        description: description || null,
        track,
        content: content || null,
        estimatedMinutes: estimatedMinutes || 30,
        isPremium: isPremium || false,
        isPublished: isPublished ?? true,
        order: moduleOrder,
      })
      .returning();

    res.status(201).json({ module: newModule });
  } catch (error: any) {
    console.error("Create module error:", error);
    res.status(500).json({ error: error.message || "Failed to create module" });
  }
});

/**
 * PUT /api/modules/:id
 * Update a module (admin only)
 */
router.put("/:id", authMiddleware, requireAdmin, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, slug, description, track, content, estimatedMinutes, isPremium, isPublished, order } = req.body;

    // Check if module exists
    const [existing] = await db
      .select()
      .from(modules)
      .where(eq(modules.id, id))
      .limit(1);

    if (!existing) {
      return res.status(404).json({ error: "Module not found" });
    }

    // Check for duplicate slug if changing
    if (slug && slug !== existing.slug) {
      const [duplicateSlug] = await db
        .select()
        .from(modules)
        .where(eq(modules.slug, slug))
        .limit(1);

      if (duplicateSlug) {
        return res.status(400).json({ error: "A module with this slug already exists" });
      }
    }

    const updateData: Partial<typeof modules.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (title !== undefined) updateData.title = title;
    if (slug !== undefined) updateData.slug = slug;
    if (description !== undefined) updateData.description = description;
    if (track !== undefined) updateData.track = track;
    if (content !== undefined) updateData.content = content;
    if (estimatedMinutes !== undefined) updateData.estimatedMinutes = estimatedMinutes;
    if (isPremium !== undefined) updateData.isPremium = isPremium;
    if (isPublished !== undefined) updateData.isPublished = isPublished;
    if (order !== undefined) updateData.order = order;

    const [updated] = await db
      .update(modules)
      .set(updateData)
      .where(eq(modules.id, id))
      .returning();

    res.json({ module: updated });
  } catch (error: any) {
    console.error("Update module error:", error);
    res.status(500).json({ error: error.message || "Failed to update module" });
  }
});

/**
 * DELETE /api/modules/:id
 * Delete a module (admin only)
 */
router.delete("/:id", authMiddleware, requireAdmin, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Check if module exists
    const [existing] = await db
      .select()
      .from(modules)
      .where(eq(modules.id, id))
      .limit(1);

    if (!existing) {
      return res.status(404).json({ error: "Module not found" });
    }

    // Delete associated progress records first (cascade should handle this, but being explicit)
    await db
      .delete(progress)
      .where(eq(progress.moduleId, id));

    // Delete the module
    await db
      .delete(modules)
      .where(eq(modules.id, id));

    res.json({ message: "Module deleted successfully" });
  } catch (error: any) {
    console.error("Delete module error:", error);
    res.status(500).json({ error: error.message || "Failed to delete module" });
  }
});

/**
 * GET /api/modules/admin/stats
 * Get module statistics for admin dashboard
 */
router.get("/admin/stats", authMiddleware, requireAdmin, async (_req: Request, res: Response) => {
  try {
    const tracks = ["genai", "agentic", "ml", "executive"];
    const stats = [];

    for (const track of tracks) {
      const [trackStats] = await db
        .select({
          total: sql<number>`count(*)::int`,
          published: sql<number>`count(*) filter (where ${modules.isPublished} = true)::int`,
          premium: sql<number>`count(*) filter (where ${modules.isPremium} = true)::int`,
          totalMinutes: sql<number>`COALESCE(sum(${modules.estimatedMinutes}), 0)::int`,
        })
        .from(modules)
        .where(eq(modules.track, track));

      stats.push({
        track,
        ...trackStats,
      });
    }

    // Get overall totals
    const [totals] = await db
      .select({
        totalModules: sql<number>`count(*)::int`,
        publishedModules: sql<number>`count(*) filter (where ${modules.isPublished} = true)::int`,
        premiumModules: sql<number>`count(*) filter (where ${modules.isPremium} = true)::int`,
      })
      .from(modules);

    res.json({
      byTrack: stats,
      totals,
    });
  } catch (error: any) {
    console.error("Module stats error:", error);
    res.status(500).json({ error: error.message || "Failed to get module stats" });
  }
});

export default router;
