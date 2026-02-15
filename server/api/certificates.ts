import { Router, Request, Response } from "express";
import { db } from "../db";
import { certificates, progress, modules } from "@shared/schema";
import { eq, and, sql } from "drizzle-orm";
import { authMiddleware } from "./auth";
import crypto from "crypto";

const router = Router();

/**
 * GET /api/certificates
 * Get all certificates for the authenticated user
 */
router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userCerts = await db
      .select()
      .from(certificates)
      .where(eq(certificates.userId, req.user!.id))
      .orderBy(sql`${certificates.issuedAt} DESC`);

    res.json({ certificates: userCerts });
  } catch (error: any) {
    console.error("Get certificates error:", error);
    res.status(500).json({ error: error.message || "Failed to get certificates" });
  }
});

/**
 * GET /api/certificates/verify/:code
 * Public endpoint to verify a certificate by verification code
 */
router.get("/verify/:code", async (req: Request, res: Response) => {
  try {
    const { code } = req.params;

    const [cert] = await db
      .select()
      .from(certificates)
      .where(eq(certificates.verificationCode, code))
      .limit(1);

    if (!cert) {
      return res.status(404).json({ error: "Certificate not found", valid: false });
    }

    res.json({
      valid: true,
      certificate: {
        title: cert.title,
        track: cert.track,
        issuedAt: cert.issuedAt,
        verificationCode: cert.verificationCode,
      },
    });
  } catch (error: any) {
    console.error("Verify certificate error:", error);
    res.status(500).json({ error: error.message || "Failed to verify certificate" });
  }
});

/**
 * POST /api/certificates/generate
 * Generate a certificate when a track is fully completed
 */
router.post("/generate", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { track } = req.body;
    const userId = req.user!.id;

    if (!track) {
      return res.status(400).json({ error: "track is required" });
    }

    const validTracks = ["genai", "agentic", "ml", "executive"];
    if (!validTracks.includes(track)) {
      return res.status(400).json({ error: "Invalid track" });
    }

    // Check if certificate already exists
    const [existingCert] = await db
      .select()
      .from(certificates)
      .where(and(eq(certificates.userId, userId), eq(certificates.track, track)))
      .limit(1);

    if (existingCert) {
      return res.json({ message: "Certificate already exists", certificate: existingCert });
    }

    // Check if track is fully completed
    const [totalModules] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(modules)
      .where(and(eq(modules.track, track), eq(modules.isPublished, true)));

    const [completedModules] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(progress)
      .innerJoin(modules, eq(progress.moduleId, modules.id))
      .where(and(
        eq(progress.userId, userId),
        eq(progress.completed, true),
        eq(modules.track, track)
      ));

    if (completedModules.count < totalModules.count) {
      return res.status(400).json({
        error: "Track not fully completed",
        completed: completedModules.count,
        total: totalModules.count,
        remaining: totalModules.count - completedModules.count,
      });
    }

    // Generate certificate
    const trackNames: Record<string, string> = {
      genai: "Generative AI",
      agentic: "Agentic AI",
      ml: "Machine Learning",
      executive: "Executive AI Leadership",
    };

    const verificationCode = `AIAC-${track.toUpperCase()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

    const [cert] = await db
      .insert(certificates)
      .values({
        userId,
        track,
        title: `${trackNames[track]} Certification`,
        verificationCode,
      })
      .returning();

    res.status(201).json({ message: "Certificate generated!", certificate: cert });
  } catch (error: any) {
    console.error("Generate certificate error:", error);
    res.status(500).json({ error: error.message || "Failed to generate certificate" });
  }
});

/**
 * GET /api/certificates/eligibility
 * Check which tracks the user is eligible for certification
 */
router.get("/eligibility", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const tracks = ["genai", "agentic", "ml", "executive"];
    const eligibility = [];

    for (const track of tracks) {
      const [totalModules] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(modules)
        .where(and(eq(modules.track, track), eq(modules.isPublished, true)));

      const [completedModules] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(progress)
        .innerJoin(modules, eq(progress.moduleId, modules.id))
        .where(and(
          eq(progress.userId, userId),
          eq(progress.completed, true),
          eq(modules.track, track)
        ));

      const [existingCert] = await db
        .select()
        .from(certificates)
        .where(and(eq(certificates.userId, userId), eq(certificates.track, track)))
        .limit(1);

      eligibility.push({
        track,
        totalModules: totalModules.count,
        completedModules: completedModules.count,
        isEligible: completedModules.count >= totalModules.count,
        hasCertificate: !!existingCert,
        certificate: existingCert || null,
      });
    }

    res.json({ eligibility });
  } catch (error: any) {
    console.error("Check eligibility error:", error);
    res.status(500).json({ error: error.message || "Failed to check eligibility" });
  }
});

export default router;
