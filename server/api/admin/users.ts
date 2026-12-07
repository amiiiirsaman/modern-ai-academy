import { Router, Request, Response } from "express";
import { db } from "../../db";
import { users, type User } from "@shared/schema";
import { eq, ilike, or, sql, desc, asc, count } from "drizzle-orm";
import { authMiddleware } from "../auth";
import { checkRole, requireAdmin, requireSuperAdmin, getEffectivePermissions, ROLE_HIERARCHY } from "../../middleware/checkRole";
import bcrypt from "bcryptjs";
import 'dotenv/config';

const router = Router();

// All admin user routes require authentication + admin role
router.use(authMiddleware);
router.use(requireAdmin);

/** GET /api/admin/users/pending - accounts waiting for approval (newest first) */
router.get("/pending", async (_req: Request, res: Response) => {
  try {
    const rows = await db
      .select({ id: users.id, email: users.email, name: users.name, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.approvalStatus, "pending"))
      .orderBy(desc(users.createdAt));
    res.json({ users: rows, count: rows.length });
  } catch (error: any) {
    console.error("Pending users error:", error);
    res.status(500).json({ error: "Failed to load pending users" });
  }
});

/** POST /api/admin/users/:id/approval { decision: "approved" | "rejected" } */
router.post("/:id/approval", async (req: Request, res: Response) => {
  const decision = req.body?.decision;
  if (decision !== "approved" && decision !== "rejected") {
    return res.status(400).json({ error: "decision must be approved or rejected" });
  }
  try {
    const [updated] = await db
      .update(users)
      .set({ approvalStatus: decision, updatedAt: new Date() })
      .where(eq(users.id, req.params.id))
      .returning({ id: users.id, email: users.email, approvalStatus: users.approvalStatus });
    if (!updated) return res.status(404).json({ error: "User not found" });
    res.json({ user: updated });
  } catch (error: any) {
    console.error("Approval error:", error);
    res.status(500).json({ error: "Failed to update approval" });
  }
});

/**
 * GET /api/admin/users
 * List all users with pagination, search, and filtering
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 20));
    const search = (req.query.search as string) || "";
    const role = req.query.role as string;
    const status = req.query.status as string;
    const sortBy = (req.query.sortBy as string) || "createdAt";
    const sortOrder = (req.query.sortOrder as string) || "desc";

    const offset = (page - 1) * limit;

    // Build where conditions
    let whereConditions: any[] = [];

    if (search) {
      whereConditions.push(
        or(
          ilike(users.email, `%${search}%`),
          ilike(users.name, `%${search}%`),
          ilike(users.username, `%${search}%`)
        )
      );
    }

    if (role) {
      whereConditions.push(eq(users.role, role as any));
    }

    if (status) {
      whereConditions.push(eq(users.subscriptionStatus, status as any));
    }

    // Get total count
    const countQuery = db.select({ count: count() }).from(users);
    if (whereConditions.length > 0) {
      for (const cond of whereConditions) {
        countQuery.where(cond);
      }
    }
    const [{ count: totalCount }] = await countQuery;

    // Get users
    const sortColumn = sortBy === "email" ? users.email
      : sortBy === "name" ? users.name
      : sortBy === "role" ? users.role
      : sortBy === "subscriptionStatus" ? users.subscriptionStatus
      : users.createdAt;

    const orderFn = sortOrder === "asc" ? asc : desc;

    let query = db.select({
      id: users.id,
      email: users.email,
      username: users.username,
      name: users.name,
      role: users.role,
      subscriptionStatus: users.subscriptionStatus,
      selectedTracks: users.selectedTracks,
      level: users.level,
      emailVerified: users.emailVerified,
      createdAt: users.createdAt,
      lastLogin: users.lastLogin,
    }).from(users);

    if (whereConditions.length > 0) {
      for (const cond of whereConditions) {
        query = query.where(cond) as typeof query;
      }
    }

    const userList = await query
      .orderBy(orderFn(sortColumn))
      .limit(limit)
      .offset(offset);

    res.json({
      users: userList,
      pagination: {
        page,
        limit,
        total: Number(totalCount),
        totalPages: Math.ceil(Number(totalCount) / limit),
      },
    });
  } catch (error: any) {
    console.error("List users error:", error);
    res.status(500).json({ error: error.message || "Failed to list users" });
  }
});

/**
 * GET /api/admin/users/stats
 * Get user statistics
 */
router.get("/stats", async (_req: Request, res: Response) => {
  try {
    const [totalResult] = await db.select({ count: count() }).from(users);
    
    const roleStats = await db
      .select({
        role: users.role,
        count: count(),
      })
      .from(users)
      .groupBy(users.role);

    const subscriptionStats = await db
      .select({
        status: users.subscriptionStatus,
        count: count(),
      })
      .from(users)
      .groupBy(users.subscriptionStatus);

    // Users created in last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const [recentResult] = await db
      .select({ count: count() })
      .from(users)
      .where(sql`${users.createdAt} > ${thirtyDaysAgo}`);

    // Users logged in within last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [activeResult] = await db
      .select({ count: count() })
      .from(users)
      .where(sql`${users.lastLogin} > ${sevenDaysAgo}`);

    res.json({
      total: Number(totalResult.count),
      newLast30Days: Number(recentResult.count),
      activeLast7Days: Number(activeResult.count),
      byRole: roleStats.map((r) => ({ role: r.role, count: Number(r.count) })),
      bySubscription: subscriptionStats.map((s) => ({ status: s.status, count: Number(s.count) })),
    });
  } catch (error: any) {
    console.error("User stats error:", error);
    res.status(500).json({ error: error.message || "Failed to get user stats" });
  }
});

/**
 * GET /api/admin/users/:id
 * Get a specific user's details
 */
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, req.params.id))
      .limit(1);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  } catch (error: any) {
    console.error("Get user error:", error);
    res.status(500).json({ error: error.message || "Failed to get user" });
  }
});

/**
 * PUT /api/admin/users/:id
 * Update a user (role, subscription, etc.)
 */
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const currentUser = req.user as User;
    const targetUserId = req.params.id;

    // Get target user
    const [targetUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, targetUserId))
      .limit(1);

    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Prevent non-super_admin from modifying super_admin users
    if (targetUser.role === "super_admin" && currentUser.role !== "super_admin") {
      return res.status(403).json({ error: "Only super admins can modify other super admins" });
    }

    // Prevent role escalation beyond own level
    const { role, subscriptionStatus, name, email, emailVerified, selectedTracks, level } = req.body;
    
    if (role) {
      const currentLevel = ROLE_HIERARCHY[currentUser.role] ?? 0;
      const newRoleLevel = ROLE_HIERARCHY[role] ?? 0;
      
      if (newRoleLevel > currentLevel) {
        return res.status(403).json({ error: "Cannot assign a role higher than your own" });
      }

      // Only super_admin can assign super_admin role
      if (role === "super_admin" && currentUser.role !== "super_admin") {
        return res.status(403).json({ error: "Only super admins can create super admins" });
      }
    }

    const updateData: Record<string, any> = { updatedAt: new Date() };
    
    if (role !== undefined) updateData.role = role;
    if (subscriptionStatus !== undefined) updateData.subscriptionStatus = subscriptionStatus;
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (emailVerified !== undefined) updateData.emailVerified = emailVerified;
    if (selectedTracks !== undefined) updateData.selectedTracks = selectedTracks;
    if (level !== undefined) updateData.level = level;

    const [updatedUser] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, targetUserId))
      .returning();

    const { password: _, ...userWithoutPassword } = updatedUser;

    res.json({
      message: "User updated successfully",
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error("Update user error:", error);
    res.status(500).json({ error: error.message || "Failed to update user" });
  }
});

/**
 * POST /api/admin/users/:id/reset-password
 * Reset a user's password (super_admin only)
 */
router.post("/:id/reset-password", requireSuperAdmin, async (req: Request, res: Response) => {
  try {
    const { newPassword } = req.body;
    
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters" });
    }

    const [targetUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, req.params.id))
      .limit(1);

    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await db
      .update(users)
      .set({ password: hashedPassword, updatedAt: new Date() })
      .where(eq(users.id, req.params.id));

    res.json({ message: "Password reset successfully" });
  } catch (error: any) {
    console.error("Reset password error:", error);
    res.status(500).json({ error: error.message || "Failed to reset password" });
  }
});

/**
 * DELETE /api/admin/users/:id
 * Delete a user (super_admin only)
 */
router.delete("/:id", requireSuperAdmin, async (req: Request, res: Response) => {
  try {
    const currentUser = req.user as User;
    const targetUserId = req.params.id;

    // Cannot delete yourself
    if (targetUserId === currentUser.id) {
      return res.status(400).json({ error: "Cannot delete your own account" });
    }

    const [targetUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, targetUserId))
      .limit(1);

    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Cannot delete another super_admin
    if (targetUser.role === "super_admin") {
      return res.status(403).json({ error: "Cannot delete a super admin account" });
    }

    await db.delete(users).where(eq(users.id, targetUserId));

    res.json({ message: "User deleted successfully" });
  } catch (error: any) {
    console.error("Delete user error:", error);
    res.status(500).json({ error: error.message || "Failed to delete user" });
  }
});

export default router;
