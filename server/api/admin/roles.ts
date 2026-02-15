import { Router, Request, Response } from "express";
import { authMiddleware } from "../auth";
import { requireAdmin, requireSuperAdmin, ROLE_PERMISSIONS, getEffectivePermissions, ROLE_HIERARCHY, type UserRole } from "../../middleware/checkRole";
import { db } from "../../db";
import { users, type User } from "@shared/schema";
import { eq, count } from "drizzle-orm";
import 'dotenv/config';

const router = Router();

// All roles routes require authentication + admin role
router.use(authMiddleware);
router.use(requireAdmin);

/**
 * GET /api/admin/roles
 * List all available roles with their permissions
 */
router.get("/", async (_req: Request, res: Response) => {
  try {
    const roles = Object.entries(ROLE_HIERARCHY).map(([role, level]) => ({
      role,
      level,
      directPermissions: ROLE_PERMISSIONS[role] || [],
      effectivePermissions: getEffectivePermissions(role),
    }));

    // Get user count per role
    const roleCounts = await db
      .select({
        role: users.role,
        count: count(),
      })
      .from(users)
      .groupBy(users.role);

    const roleCountMap: Record<string, number> = {};
    for (const rc of roleCounts) {
      roleCountMap[rc.role] = Number(rc.count);
    }

    const rolesWithCounts = roles.map((r) => ({
      ...r,
      userCount: roleCountMap[r.role] || 0,
    }));

    // Sort by hierarchy level
    rolesWithCounts.sort((a, b) => b.level - a.level);

    res.json({ roles: rolesWithCounts });
  } catch (error: any) {
    console.error("List roles error:", error);
    res.status(500).json({ error: error.message || "Failed to list roles" });
  }
});

/**
 * GET /api/admin/roles/:role
 * Get details of a specific role
 */
router.get("/:role", async (req: Request, res: Response) => {
  try {
    const role = req.params.role as UserRole;

    if (!(role in ROLE_HIERARCHY)) {
      return res.status(404).json({ error: "Role not found" });
    }

    const [userCount] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.role, role as any));

    const roleUsers = await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        username: users.username,
        lastLogin: users.lastLogin,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(eq(users.role, role as any))
      .limit(50);

    res.json({
      role,
      level: ROLE_HIERARCHY[role],
      directPermissions: ROLE_PERMISSIONS[role] || [],
      effectivePermissions: getEffectivePermissions(role),
      userCount: Number(userCount.count),
      users: roleUsers,
    });
  } catch (error: any) {
    console.error("Get role error:", error);
    res.status(500).json({ error: error.message || "Failed to get role details" });
  }
});

/**
 * PUT /api/admin/roles/assign
 * Assign a role to a user (super_admin only for super_admin role)
 */
router.put("/assign", async (req: Request, res: Response) => {
  try {
    const currentUser = req.user as User;
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({ error: "userId and role are required" });
    }

    if (!(role in ROLE_HIERARCHY)) {
      return res.status(400).json({ error: `Invalid role: ${role}. Valid roles: ${Object.keys(ROLE_HIERARCHY).join(", ")}` });
    }

    // Prevent role escalation
    const currentLevel = ROLE_HIERARCHY[currentUser.role] ?? 0;
    const newRoleLevel = ROLE_HIERARCHY[role] ?? 0;

    if (newRoleLevel > currentLevel) {
      return res.status(403).json({ error: "Cannot assign a role higher than your own" });
    }

    if (role === "super_admin" && currentUser.role !== "super_admin") {
      return res.status(403).json({ error: "Only super admins can assign super_admin role" });
    }

    // Get target user
    const [targetUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Prevent demoting super_admin unless you're super_admin
    if (targetUser.role === "super_admin" && currentUser.role !== "super_admin") {
      return res.status(403).json({ error: "Only super admins can modify super admin roles" });
    }

    const [updatedUser] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();

    const { password: _, ...userWithoutPassword } = updatedUser;

    res.json({
      message: `Role updated to ${role}`,
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error("Assign role error:", error);
    res.status(500).json({ error: error.message || "Failed to assign role" });
  }
});

export default router;
