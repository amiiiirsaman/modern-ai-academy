import { Router, Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../db";
import { users, insertUserSchema, loginSchema, type User } from "@shared/schema";
import { eq } from "drizzle-orm";
import { notifyAdmin } from "../notify";
import 'dotenv/config';

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "ai-academy-secret-key-change-in-production";
const JWT_EXPIRES_IN = "7d";

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// Generate JWT token
function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Verify JWT token
export function verifyToken(token: string): { userId: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string };
  } catch {
    return null;
  }
}

// Auth middleware
export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  
  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
  
  try {
    const [user] = await db.select().from(users).where(eq(users.id, decoded.userId)).limit(1);
    
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    if (user.approvalStatus !== "approved") {
      return res.status(403).json({ error: "Your account is not approved yet", approvalStatus: user.approvalStatus });
    }
    
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(500).json({ error: "Authentication failed" });
  }
}

// Optional auth middleware (doesn't fail if no token)
export async function optionalAuthMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next();
  }
  
  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (decoded) {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, decoded.userId)).limit(1);
      if (user) {
        req.user = user;
      }
    } catch (error) {
      console.error("Optional auth error:", error);
    }
  }
  
  next();
}

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validationResult = insertUserSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({ 
        error: "Validation failed", 
        details: validationResult.error.errors 
      });
    }
    
    const { email, password, name, username } = validationResult.data;
    
    // Check if user already exists
    const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (existingUser.length > 0) {
      return res.status(409).json({ error: "Email already registered" });
    }
    
    // Check username uniqueness if provided
    if (username) {
      const existingUsername = await db.select().from(users).where(eq(users.username, username)).limit(1);
      if (existingUsername.length > 0) {
        return res.status(409).json({ error: "Username already taken" });
      }
    }
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Create user
    const [newUser] = await db.insert(users).values({
      email,
      password: hashedPassword,
      name: name || null,
      username: username || null,
      role: "user",
      approvalStatus: "pending",
      subscriptionStatus: "free",
      selectedTracks: [],
    }).returning();

    // New accounts wait for an admin to approve them: no token until then.
    void notifyAdmin(
      `AI Academy: ${newUser.email} is waiting for approval`,
      `${newUser.name || "A new user"} (${newUser.email}) registered on ${new Date().toISOString()}.

Approve or reject in the admin area: Admin > Users > Pending approvals.`,
    );

    res.status(202).json({
      message: "Thanks. Your account is waiting for approval.",
      pending: true,
    });
  } catch (error: any) {
    console.error("Registration error:", error);
    res.status(500).json({ error: error.message || "Registration failed" });
  }
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validationResult = loginSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({ 
        error: "Validation failed", 
        details: validationResult.error.errors 
      });
    }
    
    const { email, password } = validationResult.data;
    
    // Find user by email
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    
    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    if (user.approvalStatus === "pending") {
      return res.status(403).json({ error: "Your account is waiting for approval. You will be able to log in once it is approved.", approvalStatus: "pending" });
    }
    if (user.approvalStatus !== "approved") {
      return res.status(403).json({ error: "This account has not been approved.", approvalStatus: user.approvalStatus });
    }
    
    // Update last login
    await db.update(users).set({ lastLogin: new Date() }).where(eq(users.id, user.id));
    
    // Generate token
    const token = generateToken(user.id);
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({
      message: "Login successful",
      token,
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error("Login error:", error);
    res.status(500).json({ error: error.message || "Login failed" });
  }
});

// GET /api/auth/me - Get current user
router.get("/me", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { password: _, ...userWithoutPassword } = req.user!;
    res.json({ user: userWithoutPassword });
  } catch (error: any) {
    console.error("Get user error:", error);
    res.status(500).json({ error: error.message || "Failed to get user" });
  }
});

// PUT /api/auth/me - Update current user
router.put("/me", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, nickname, bio, selectedTracks, level, sector, theme, fontSize, highContrast, language } = req.body;
    
    const updateData: Partial<User> = {};
    
    if (name !== undefined) updateData.name = name;
    if (nickname !== undefined) updateData.nickname = nickname;
    if (bio !== undefined) updateData.bio = bio;
    if (selectedTracks !== undefined) updateData.selectedTracks = selectedTracks;
    if (level !== undefined) updateData.level = level;
    if (sector !== undefined) updateData.sector = sector;
    if (theme !== undefined) updateData.theme = theme;
    if (fontSize !== undefined) updateData.fontSize = fontSize;
    if (highContrast !== undefined) updateData.highContrast = highContrast;
    if (language !== undefined) updateData.language = language;
    
    updateData.updatedAt = new Date();
    
    const [updatedUser] = await db.update(users)
      .set(updateData)
      .where(eq(users.id, req.user!.id))
      .returning();
    
    const { password: _, ...userWithoutPassword } = updatedUser;
    
    res.json({
      message: "Profile updated successfully",
      user: userWithoutPassword,
    });
  } catch (error: any) {
    console.error("Update user error:", error);
    res.status(500).json({ error: error.message || "Failed to update profile" });
  }
});

// POST /api/auth/change-password
router.post("/change-password", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" });
    }
    
    if (newPassword.length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters" });
    }
    
    // Verify current password
    const isCurrentValid = await bcrypt.compare(currentPassword, req.user!.password);
    
    if (!isCurrentValid) {
      return res.status(401).json({ error: "Current password is incorrect" });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    
    // Update password
    await db.update(users)
      .set({ password: hashedPassword, updatedAt: new Date() })
      .where(eq(users.id, req.user!.id));
    
    res.json({ message: "Password changed successfully" });
  } catch (error: any) {
    console.error("Change password error:", error);
    res.status(500).json({ error: error.message || "Failed to change password" });
  }
});

// POST /api/auth/logout (client-side token removal, but we can log it)
router.post("/logout", authMiddleware, async (req: Request, res: Response) => {
  // In a more complex setup, you might invalidate the token server-side
  res.json({ message: "Logged out successfully" });
});

export default router;
