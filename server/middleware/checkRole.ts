import { Request, Response, NextFunction } from "express";
import type { User } from "@shared/schema";

/**
 * Role hierarchy for the AI Academy RBAC system.
 * Higher roles inherit all permissions of lower roles.
 * 
 * super_admin > admin > content_manager > community_manager > user
 */
export const ROLE_HIERARCHY: Record<string, number> = {
  user: 0,
  community_manager: 1,
  content_manager: 2,
  admin: 3,
  super_admin: 4,
};

export type UserRole = keyof typeof ROLE_HIERARCHY;

/**
 * Permission definitions for each role
 */
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  user: [
    "profile:read",
    "profile:update",
    "modules:read",
    "progress:read",
    "progress:update",
    "certificates:read",
  ],
  community_manager: [
    "users:read",
    "community:manage",
  ],
  content_manager: [
    "modules:create",
    "modules:update",
    "modules:delete",
    "assessments:manage",
    "certificates:create",
  ],
  admin: [
    "users:manage",
    "users:delete",
    "roles:read",
    "subscriptions:read",
    "analytics:read",
    "finance:read",
  ],
  super_admin: [
    "roles:manage",
    "system:configure",
    "finance:manage",
    "users:impersonate",
    "audit:read",
  ],
};

/**
 * Get all permissions for a role (including inherited permissions from lower roles)
 */
export function getEffectivePermissions(role: string): string[] {
  const roleLevel = ROLE_HIERARCHY[role] ?? 0;
  const permissions: Set<string> = new Set();

  for (const [r, level] of Object.entries(ROLE_HIERARCHY)) {
    if (level <= roleLevel) {
      const rolePerms = ROLE_PERMISSIONS[r];
      if (rolePerms) {
        rolePerms.forEach((p) => permissions.add(p));
      }
    }
  }

  return Array.from(permissions);
}

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: string, permission: string): boolean {
  return getEffectivePermissions(role).includes(permission);
}

/**
 * Middleware factory: require one of the specified roles
 * 
 * Usage:
 *   router.get("/admin/users", authMiddleware, checkRole("admin", "super_admin"), handler);
 */
export function checkRole(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User | undefined;

    if (!user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const userRole = user.role as UserRole;

    // Check if user has one of the allowed roles
    if (allowedRoles.includes(userRole)) {
      return next();
    }

    // Check if user's role is higher in hierarchy than any allowed role
    const userLevel = ROLE_HIERARCHY[userRole] ?? 0;
    const minRequiredLevel = Math.min(
      ...allowedRoles.map((r) => ROLE_HIERARCHY[r] ?? Infinity)
    );

    if (userLevel >= minRequiredLevel) {
      return next();
    }

    return res.status(403).json({
      error: "Insufficient permissions",
      required: allowedRoles,
      current: userRole,
    });
  };
}

/**
 * Middleware factory: require specific permission(s)
 * 
 * Usage:
 *   router.get("/modules", authMiddleware, requirePermission("modules:read"), handler);
 */
export function requirePermission(...requiredPermissions: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User | undefined;

    if (!user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const userPermissions = getEffectivePermissions(user.role);
    const missing = requiredPermissions.filter((p) => !userPermissions.includes(p));

    if (missing.length > 0) {
      return res.status(403).json({
        error: "Insufficient permissions",
        missing,
      });
    }

    next();
  };
}

/**
 * Middleware: require super_admin role
 */
export const requireSuperAdmin = checkRole("super_admin");

/**
 * Middleware: require admin or super_admin role
 */
export const requireAdmin = checkRole("admin", "super_admin");

/**
 * Middleware: require content_manager or above
 */
export const requireContentManager = checkRole("content_manager", "admin", "super_admin");
