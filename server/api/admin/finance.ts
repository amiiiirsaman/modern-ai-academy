import { Router, Request, Response } from "express";
import { authMiddleware } from "../auth";
import { requireAdmin } from "../../middleware/checkRole";
import { db } from "../../db";
import { users, subscriptions } from "@shared/schema";
import { eq, sql, count, desc } from "drizzle-orm";
import 'dotenv/config';

const router = Router();

// All finance routes require authentication + admin role
router.use(authMiddleware);
router.use(requireAdmin);

/**
 * GET /api/admin/finance/overview
 * Financial overview / dashboard stats
 */
router.get("/overview", async (_req: Request, res: Response) => {
  try {
    // Subscription distribution
    const subStats = await db
      .select({
        status: users.subscriptionStatus,
        count: count(),
      })
      .from(users)
      .groupBy(users.subscriptionStatus);

    // Total subscribers (non-free)
    const freeCount = subStats.find((s) => s.status === "free");
    const totalUsers = subStats.reduce((acc, s) => acc + Number(s.count), 0);
    const paidUsers = totalUsers - (freeCount ? Number(freeCount.count) : 0);

    // Revenue estimates (placeholder — connect to Stripe later)
    const monthlyPricePerUser = 29.99;
    const estimatedMRR = paidUsers * monthlyPricePerUser;
    const estimatedARR = estimatedMRR * 12;

    // Active subscriptions from subscriptions table
    const [activeSubCount] = await db
      .select({ count: count() })
      .from(subscriptions)
      .where(eq(subscriptions.status, "active"));

    // Recently created subscriptions
    const recentSubscriptions = await db
      .select({
        id: subscriptions.id,
        userId: subscriptions.userId,
        status: subscriptions.status,
        currentPeriodStart: subscriptions.currentPeriodStart,
        currentPeriodEnd: subscriptions.currentPeriodEnd,
        createdAt: subscriptions.createdAt,
      })
      .from(subscriptions)
      .orderBy(desc(subscriptions.createdAt))
      .limit(10);

    res.json({
      overview: {
        totalUsers,
        paidUsers,
        freeUsers: totalUsers - paidUsers,
        conversionRate: totalUsers > 0 ? ((paidUsers / totalUsers) * 100).toFixed(1) : "0",
        estimatedMRR: estimatedMRR.toFixed(2),
        estimatedARR: estimatedARR.toFixed(2),
        activeSubscriptions: Number(activeSubCount.count),
      },
      subscriptionBreakdown: subStats.map((s) => ({
        status: s.status,
        count: Number(s.count),
        percentage: totalUsers > 0 ? ((Number(s.count) / totalUsers) * 100).toFixed(1) : "0",
      })),
      recentSubscriptions,
    });
  } catch (error: any) {
    console.error("Finance overview error:", error);
    res.status(500).json({ error: error.message || "Failed to get finance overview" });
  }
});

/**
 * GET /api/admin/finance/subscriptions
 * List all subscriptions with pagination
 */
router.get("/subscriptions", async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 20));
    const status = req.query.status as string;
    const offset = (page - 1) * limit;

    let query = db.select().from(subscriptions);

    if (status) {
      query = query.where(eq(subscriptions.status, status)) as typeof query;
    }

    const subList = await query
      .orderBy(desc(subscriptions.createdAt))
      .limit(limit)
      .offset(offset);

    const [totalResult] = await db.select({ count: count() }).from(subscriptions);

    res.json({
      subscriptions: subList,
      pagination: {
        page,
        limit,
        total: Number(totalResult.count),
        totalPages: Math.ceil(Number(totalResult.count) / limit),
      },
    });
  } catch (error: any) {
    console.error("List subscriptions error:", error);
    res.status(500).json({ error: error.message || "Failed to list subscriptions" });
  }
});

/**
 * GET /api/admin/finance/revenue-chart
 * Revenue chart data (last 12 months)
 */
router.get("/revenue-chart", async (_req: Request, res: Response) => {
  try {
    // Get user signups by month for the last 12 months
    const monthlySignups = await db
      .select({
        month: sql<string>`to_char(${users.createdAt}, 'YYYY-MM')`,
        count: count(),
      })
      .from(users)
      .where(sql`${users.createdAt} > NOW() - INTERVAL '12 months'`)
      .groupBy(sql`to_char(${users.createdAt}, 'YYYY-MM')`)
      .orderBy(sql`to_char(${users.createdAt}, 'YYYY-MM')`);

    // Get paid signups by month
    const monthlyPaidSignups = await db
      .select({
        month: sql<string>`to_char(${users.createdAt}, 'YYYY-MM')`,
        count: count(),
      })
      .from(users)
      .where(sql`${users.createdAt} > NOW() - INTERVAL '12 months' AND ${users.subscriptionStatus} != 'free'`)
      .groupBy(sql`to_char(${users.createdAt}, 'YYYY-MM')`)
      .orderBy(sql`to_char(${users.createdAt}, 'YYYY-MM')`);

    res.json({
      signups: monthlySignups.map((m) => ({ month: m.month, count: Number(m.count) })),
      paidSignups: monthlyPaidSignups.map((m) => ({ month: m.month, count: Number(m.count) })),
    });
  } catch (error: any) {
    console.error("Revenue chart error:", error);
    res.status(500).json({ error: error.message || "Failed to get revenue chart data" });
  }
});

export default router;
