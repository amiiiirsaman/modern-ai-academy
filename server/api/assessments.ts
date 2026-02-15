import { Router, Request, Response } from "express";
import { db } from "../db";
import { assessmentResults, modules } from "@shared/schema";
import { eq, and, sql, desc } from "drizzle-orm";
import { authMiddleware } from "./auth";

const router = Router();

router.use(authMiddleware);

/**
 * GET /api/assessments/results
 * Get all assessment results for the authenticated user
 */
router.get("/results", async (req: Request, res: Response) => {
  try {
    const results = await db
      .select({
        id: assessmentResults.id,
        moduleId: assessmentResults.moduleId,
        assessmentType: assessmentResults.assessmentType,
        score: assessmentResults.score,
        maxScore: assessmentResults.maxScore,
        passed: assessmentResults.passed,
        completedAt: assessmentResults.completedAt,
        moduleTitle: modules.title,
        moduleTrack: modules.track,
      })
      .from(assessmentResults)
      .leftJoin(modules, eq(assessmentResults.moduleId, modules.id))
      .where(eq(assessmentResults.userId, req.user!.id))
      .orderBy(desc(assessmentResults.completedAt));

    res.json({ results });
  } catch (error: any) {
    console.error("Get assessment results error:", error);
    res.status(500).json({ error: error.message || "Failed to get assessment results" });
  }
});

/**
 * GET /api/assessments/results/:moduleId
 * Get assessment results for a specific module
 */
router.get("/results/:moduleId", async (req: Request, res: Response) => {
  try {
    const { moduleId } = req.params;

    const results = await db
      .select()
      .from(assessmentResults)
      .where(and(
        eq(assessmentResults.userId, req.user!.id),
        eq(assessmentResults.moduleId, moduleId)
      ))
      .orderBy(desc(assessmentResults.completedAt));

    res.json({ results });
  } catch (error: any) {
    console.error("Get module assessment results error:", error);
    res.status(500).json({ error: error.message || "Failed to get module assessment results" });
  }
});

/**
 * POST /api/assessments/submit
 * Submit an assessment (quiz/exam)
 */
router.post("/submit", async (req: Request, res: Response) => {
  try {
    const { moduleId, assessmentType, answers, questions } = req.body;
    const userId = req.user!.id;

    if (!moduleId || !assessmentType || !answers || !questions) {
      return res.status(400).json({ error: "moduleId, assessmentType, answers, and questions are required" });
    }

    // Auto-grade the assessment
    let score = 0;
    const maxScore = questions.length;
    const gradedAnswers: Record<string, any> = {};

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const userAnswer = answers[q.id || i];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) score++;
      gradedAnswers[q.id || i] = {
        question: q.question,
        userAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
      };
    }

    const passingScore = Math.ceil(maxScore * 0.7); // 70% to pass
    const passed = score >= passingScore;

    const [result] = await db
      .insert(assessmentResults)
      .values({
        userId,
        moduleId,
        assessmentType,
        score,
        maxScore,
        passed,
        answers: gradedAnswers,
      })
      .returning();

    res.status(201).json({
      message: passed ? "Assessment passed!" : "Assessment not passed. Try again!",
      result: {
        ...result,
        passingScore,
        percentage: Math.round((score / maxScore) * 100),
      },
    });
  } catch (error: any) {
    console.error("Submit assessment error:", error);
    res.status(500).json({ error: error.message || "Failed to submit assessment" });
  }
});

/**
 * GET /api/assessments/stats
 * Get overall assessment stats for the user
 */
router.get("/stats", async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    const [totalResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(assessmentResults)
      .where(eq(assessmentResults.userId, userId));

    const [passedResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(assessmentResults)
      .where(and(eq(assessmentResults.userId, userId), eq(assessmentResults.passed, true)));

    const [avgScoreResult] = await db
      .select({ 
        avgPercent: sql<number>`COALESCE(AVG(${assessmentResults.score}::float / NULLIF(${assessmentResults.maxScore}, 0) * 100), 0)::int`
      })
      .from(assessmentResults)
      .where(eq(assessmentResults.userId, userId));

    res.json({
      stats: {
        totalAttempts: totalResult.count,
        passed: passedResult.count,
        averagePercent: avgScoreResult.avgPercent,
      },
    });
  } catch (error: any) {
    console.error("Get assessment stats error:", error);
    res.status(500).json({ error: error.message || "Failed to get assessment stats" });
  }
});

export default router;
