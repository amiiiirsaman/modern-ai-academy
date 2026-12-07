import { sql } from "drizzle-orm";
import { pgTable, text, varchar, uuid, timestamp, boolean, integer, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", ["user", "admin", "super_admin", "content_manager", "community_manager"]);
export const subscriptionStatusEnum = pgEnum("subscription_status", ["free", "active", "canceled", "past_due"]);
export const trackEnum = pgEnum("learning_track", ["genai", "agentic", "ml", "executive"]);

// Users table - expanded with all profile and subscription fields
export const users = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 255 }).notNull().unique(),
  username: varchar("username", { length: 100 }).unique(),
  password: text("password").notNull(),
  name: varchar("name", { length: 255 }),
  role: userRoleEnum("role").default("user").notNull(),
  // Sign-up approval: pending | approved | rejected (existing accounts default to approved)
  approvalStatus: varchar("approval_status", { length: 20 }).default("approved").notNull(),
  
  // Profile fields
  profilePictureUrl: varchar("profile_picture_url", { length: 500 }),
  nickname: varchar("nickname", { length: 100 }),
  secondaryEmail: varchar("secondary_email", { length: 255 }),
  bio: text("bio"),
  
  // Learning preferences
  selectedTracks: jsonb("selected_tracks").$type<string[]>().default([]),
  level: varchar("level", { length: 50 }).default("beginner"),
  sector: varchar("sector", { length: 100 }),
  
  // Subscription
  subscriptionStatus: subscriptionStatusEnum("subscription_status").default("free").notNull(),
  stripeCustomerId: varchar("stripe_customer_id", { length: 255 }).unique(),
  subscriptionEndDate: timestamp("subscription_end_date"),
  
  // Settings
  theme: varchar("theme", { length: 20 }).default("system"),
  fontSize: varchar("font_size", { length: 20 }).default("medium"),
  highContrast: boolean("high_contrast").default(false),
  language: varchar("language", { length: 10 }).default("en"),
  
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  lastLogin: timestamp("last_login"),
  emailVerified: boolean("email_verified").default(false),
});

// Learning modules table
export const modules = pgTable("modules", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  track: varchar("track", { length: 50 }).notNull(), // genai, agentic, ml, executive
  order: integer("order").default(0),
  content: text("content"),
  estimatedMinutes: integer("estimated_minutes").default(30),
  isPremium: boolean("is_premium").default(false),
  isPublished: boolean("is_published").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// User progress tracking
export const progress = pgTable("progress", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  moduleId: uuid("module_id").notNull().references(() => modules.id, { onDelete: "cascade" }),
  completed: boolean("completed").default(false),
  completedAt: timestamp("completed_at"),
  timeSpentMinutes: integer("time_spent_minutes").default(0),
  lastAccessedAt: timestamp("last_accessed_at").defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Subscriptions table for payment history
export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }).unique(),
  stripePriceId: varchar("stripe_price_id", { length: 255 }),
  status: varchar("status", { length: 50 }).notNull(), // active, canceled, past_due, etc.
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Assessment results
export const assessmentResults = pgTable("assessment_results", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  moduleId: uuid("module_id").references(() => modules.id, { onDelete: "set null" }),
  assessmentType: varchar("assessment_type", { length: 50 }).notNull(), // quiz, exam, project
  score: integer("score").notNull(),
  maxScore: integer("max_score").notNull(),
  passed: boolean("passed").default(false),
  answers: jsonb("answers").$type<Record<string, any>>(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

// Certificates
export const certificates = pgTable("certificates", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  track: varchar("track", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  certificateUrl: varchar("certificate_url", { length: 500 }),
  issuedAt: timestamp("issued_at").defaultNow().notNull(),
  verificationCode: varchar("verification_code", { length: 100 }).unique(),
});

// Zod schemas for validation
// Per-user page marks: reviewed and flagged (with a note) on learning pages
export const pageMarks = pgTable("page_marks", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  route: varchar("route", { length: 200 }).notNull(),
  reviewed: boolean("reviewed").default(false).notNull(),
  reviewedAt: timestamp("reviewed_at"),
  flagged: boolean("flagged").default(false).notNull(),
  flagNote: text("flag_note"),
  flaggedAt: timestamp("flagged_at"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type PageMark = typeof pageMarks.$inferSelect;

export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  username: z.string().min(3, "Username must be at least 3 characters").optional(),
  name: z.string().min(1, "Name is required").optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastLogin: true,
  stripeCustomerId: true,
  emailVerified: true,
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const updateUserSchema = createInsertSchema(users).partial().omit({
  id: true,
  password: true,
  createdAt: true,
  stripeCustomerId: true,
});

export const insertModuleSchema = createInsertSchema(modules).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProgressSchema = createInsertSchema(progress).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
export type Module = typeof modules.$inferSelect;
export type Progress = typeof progress.$inferSelect;
export type Subscription = typeof subscriptions.$inferSelect;
export type AssessmentResult = typeof assessmentResults.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
