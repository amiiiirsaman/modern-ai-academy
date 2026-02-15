import { describe, it, expect } from 'vitest';
import { z } from 'zod';

// Test validation schemas
describe('Schema Validation', () => {
  describe('User Schema', () => {
    const emailSchema = z.string().email();
    const passwordSchema = z.string().min(8);
    const usernameSchema = z.string().min(3).optional();

    it('should validate correct email format', () => {
      expect(() => emailSchema.parse('user@example.com')).not.toThrow();
      expect(() => emailSchema.parse('test@domain.org')).not.toThrow();
    });

    it('should reject invalid email format', () => {
      expect(() => emailSchema.parse('invalid-email')).toThrow();
      expect(() => emailSchema.parse('no@domain')).toThrow();
      expect(() => emailSchema.parse('@nodomain.com')).toThrow();
    });

    it('should validate password with minimum 8 characters', () => {
      expect(() => passwordSchema.parse('password123')).not.toThrow();
      expect(() => passwordSchema.parse('12345678')).not.toThrow();
    });

    it('should reject password with less than 8 characters', () => {
      expect(() => passwordSchema.parse('short')).toThrow();
      expect(() => passwordSchema.parse('1234567')).toThrow();
    });

    it('should validate username with minimum 3 characters', () => {
      expect(() => usernameSchema.parse('abc')).not.toThrow();
      expect(() => usernameSchema.parse('johndoe')).not.toThrow();
    });

    it('should allow undefined username', () => {
      expect(() => usernameSchema.parse(undefined)).not.toThrow();
    });

    it('should reject username with less than 3 characters', () => {
      expect(() => usernameSchema.parse('ab')).toThrow();
    });
  });

  describe('Learning Tracks', () => {
    const validTracks = ['genai', 'agentic', 'ml', 'executive'];
    const trackSchema = z.enum(['genai', 'agentic', 'ml', 'executive']);

    it('should validate all learning tracks', () => {
      validTracks.forEach(track => {
        expect(() => trackSchema.parse(track)).not.toThrow();
      });
    });

    it('should reject invalid track', () => {
      expect(() => trackSchema.parse('invalid')).toThrow();
      expect(() => trackSchema.parse('python')).toThrow();
    });
  });

  describe('User Role', () => {
    const validRoles = ['user', 'admin', 'super_admin', 'content_manager', 'community_manager'];
    const roleSchema = z.enum(['user', 'admin', 'super_admin', 'content_manager', 'community_manager']);

    it('should validate all user roles', () => {
      validRoles.forEach(role => {
        expect(() => roleSchema.parse(role)).not.toThrow();
      });
    });

    it('should reject invalid role', () => {
      expect(() => roleSchema.parse('moderator')).toThrow();
      expect(() => roleSchema.parse('viewer')).toThrow();
    });
  });

  describe('Subscription Status', () => {
    const validStatuses = ['free', 'active', 'canceled', 'past_due'];
    const statusSchema = z.enum(['free', 'active', 'canceled', 'past_due']);

    it('should validate all subscription statuses', () => {
      validStatuses.forEach(status => {
        expect(() => statusSchema.parse(status)).not.toThrow();
      });
    });

    it('should reject invalid status', () => {
      expect(() => statusSchema.parse('premium')).toThrow();
      expect(() => statusSchema.parse('trial')).toThrow();
    });
  });

  describe('Module Validation', () => {
    const moduleSchema = z.object({
      title: z.string().min(1),
      slug: z.string().min(1),
      track: z.enum(['genai', 'agentic', 'ml', 'executive']),
      description: z.string().optional(),
      estimatedMinutes: z.number().min(1).max(600).optional(),
      isPremium: z.boolean().optional(),
      isPublished: z.boolean().optional(),
    });

    it('should validate complete module data', () => {
      const validModule = {
        title: 'Introduction to AI',
        slug: 'intro-to-ai',
        track: 'genai',
        description: 'Learn the basics of AI',
        estimatedMinutes: 30,
        isPremium: false,
        isPublished: true,
      };
      expect(() => moduleSchema.parse(validModule)).not.toThrow();
    });

    it('should validate module with minimal required fields', () => {
      const minimalModule = {
        title: 'Quick Start',
        slug: 'quick-start',
        track: 'ml',
      };
      expect(() => moduleSchema.parse(minimalModule)).not.toThrow();
    });

    it('should reject module without required fields', () => {
      expect(() => moduleSchema.parse({ title: 'Test' })).toThrow();
      expect(() => moduleSchema.parse({ slug: 'test' })).toThrow();
    });

    it('should reject invalid estimated minutes', () => {
      expect(() => moduleSchema.parse({
        title: 'Test',
        slug: 'test',
        track: 'genai',
        estimatedMinutes: 0,
      })).toThrow();
      
      expect(() => moduleSchema.parse({
        title: 'Test',
        slug: 'test',
        track: 'genai',
        estimatedMinutes: 1000,
      })).toThrow();
    });
  });

  describe('Progress Validation', () => {
    const progressSchema = z.object({
      completed: z.boolean(),
      timeSpentMinutes: z.number().min(0),
      notes: z.string().optional(),
    });

    it('should validate progress data', () => {
      expect(() => progressSchema.parse({
        completed: true,
        timeSpentMinutes: 45,
        notes: 'Great module!',
      })).not.toThrow();
    });

    it('should reject negative time spent', () => {
      expect(() => progressSchema.parse({
        completed: false,
        timeSpentMinutes: -10,
      })).toThrow();
    });
  });

  describe('Assessment Validation', () => {
    const assessmentSchema = z.object({
      assessmentType: z.enum(['quiz', 'exam', 'project']),
      score: z.number().min(0),
      maxScore: z.number().min(1),
      passed: z.boolean(),
    }).refine(data => data.score <= data.maxScore, {
      message: 'Score cannot exceed max score',
    });

    it('should validate assessment result', () => {
      expect(() => assessmentSchema.parse({
        assessmentType: 'quiz',
        score: 8,
        maxScore: 10,
        passed: true,
      })).not.toThrow();
    });

    it('should reject score greater than max score', () => {
      expect(() => assessmentSchema.parse({
        assessmentType: 'exam',
        score: 105,
        maxScore: 100,
        passed: true,
      })).toThrow();
    });

    it('should validate all assessment types', () => {
      ['quiz', 'exam', 'project'].forEach(type => {
        expect(() => assessmentSchema.parse({
          assessmentType: type,
          score: 50,
          maxScore: 100,
          passed: false,
        })).not.toThrow();
      });
    });
  });
});

describe('Utility Functions', () => {
  describe('UUID Validation', () => {
    const uuidSchema = z.string().uuid();

    it('should validate correct UUID format', () => {
      expect(() => uuidSchema.parse('550e8400-e29b-41d4-a716-446655440000')).not.toThrow();
      expect(() => uuidSchema.parse('6ba7b810-9dad-11d1-80b4-00c04fd430c8')).not.toThrow();
    });

    it('should reject invalid UUID format', () => {
      expect(() => uuidSchema.parse('not-a-uuid')).toThrow();
      expect(() => uuidSchema.parse('123')).toThrow();
    });
  });

  describe('Date Handling', () => {
    it('should handle ISO date strings', () => {
      const dateSchema = z.string().datetime();
      expect(() => dateSchema.parse('2024-01-15T10:30:00Z')).not.toThrow();
    });
  });
});
