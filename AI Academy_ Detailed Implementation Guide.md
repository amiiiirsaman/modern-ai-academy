# AI Academy: Detailed Implementation Guide

This document provides a detailed, step-by-step guide for each phase of the implementation. It includes code snippets, commands, and best practices to help you build the AI Academy platform.

## Phase 1: Backend and Database Foundation (2 Weeks)

### 1.1. Database Setup and Schema Expansion

**Step 1: Set up PostgreSQL Database**
- Create a new PostgreSQL database on AWS RDS or a local Docker container.
- Note the database connection URL: `postgres://user:password@host:port/database`

**Step 2: Configure Environment Variables**
- Create a `.env` file in the root of the project.
- Add the following environment variables:
  ```
  DATABASE_URL="your-postgres-connection-url"
  AWS_REGION="us-east-1"
  AWS_ACCESS_KEY_ID="your-aws-access-key-id"
  AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
  JWT_SECRET="a-very-strong-secret-key"
  ```

**Step 3: Establish Database Connection**
- Create `shared/db.ts`:
  ```typescript
  import { drizzle } from 'drizzle-orm/postgres-js';
  import postgres from 'postgres';
  import * as schema from './schema';

  const client = postgres(process.env.DATABASE_URL!);
  export const db = drizzle(client, { schema });
  ```

**Step 4: Expand `users` Table**
- Open `shared/schema.ts`.
- Replace the existing `users` table with the following:
  ```typescript
  export const users = pgTable("users", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    email: varchar("email", { length: 255 }).notNull().unique(),
    name: varchar("name", { length: 255 }),
    password: text("password").notNull(),
    role: varchar("role", { enum: ["user", "admin", "content_manager", "community_manager"] }).default("user"),
    profile_picture_url: varchar("profile_picture_url", { length: 255 }),
    nickname: varchar("nickname", { length: 255 }),
    secondary_email: varchar("secondary_email", { length: 255 }),
    selected_tracks: jsonb("selected_tracks"),
    level: integer("level"),
    sector: varchar("sector", { length: 255 }),
    subscription_status: varchar("subscription_status", { enum: ["free", "active", "canceled"] }).default("free"),
    stripe_customer_id: varchar("stripe_customer_id", { length: 255 }).unique(),
    created_at: timestamp("created_at").defaultNow(),
    updated_at: timestamp("updated_at").defaultNow(),
    last_login: timestamp("last_login"),
    theme: varchar("theme", { length: 255 }).default("system"),
    font_size: varchar("font_size", { length: 255 }).default("medium"),
    high_contrast: boolean("high_contrast").default(false),
    language: varchar("language", { length: 255 }).default("en"),
  });
  ```

**Step 5: Create New Tables**
- In `shared/schema.ts`, add the following new tables:
  ```typescript
  export const modules = pgTable("modules", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description"),
    content: jsonb("content"),
    track: varchar("track", { length: 255 }),
    level: integer("level"),
  });

  export const progress = pgTable("progress", {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    user_id: varchar("user_id").references(() => users.id),
    module_id: varchar("module_id").references(() => modules.id),
    completed_at: timestamp("completed_at").defaultNow(),
  });

  // ... add other tables for subscriptions, assessments, certificates
  ```

**Step 6: Run Database Migrations**
- Open your terminal and run:
  ```bash
  npm run db:push
  ```

### 1.2. Implement User Authentication

**Step 1: Install Dependencies**
  ```bash
  npm install bcrypt jsonwebtoken @types/bcrypt @types/jsonwebtoken
  ```

**Step 2: Create Authentication API**
- Create `server/api/auth.ts`.
- Add the following code for registration:
  ```typescript
  import { db } from "../../shared/db";
  import { users } from "../../shared/schema";
  import bcrypt from "bcrypt";
  import jwt from "jsonwebtoken";

  // ... (in your express route handler)
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await db.insert(users).values({ email, password: hashedPassword }).returning();
  const token = jwt.sign({ userId: newUser[0].id }, process.env.JWT_SECRET!);
  res.json({ token });
  ```

**Step 3: Create Authentication Middleware**
- Create `server/middleware/auth.ts`:
  ```typescript
  import { Request, Response, NextFunction } from "express";
  import jwt from "jsonwebtoken";

  export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!));
      // Attach user to request
      next();
    } catch (error) {
      res.status(401).json({ message: "Unauthorized" });
    }
  };
  ```

## Phase 2: Connecting Frontend to Backend (2 Weeks)

### 2.1. Implement User-Facing Features

**Step 1: Create Login Page**
- Create `client/src/pages/Login.tsx`.
- Use `react-hook-form` to build the login form.
- On submit, make a POST request to `/api/auth/login`.
- Save the returned JWT to local storage.

**Step 2: Create Profile Page**
- Create `client/src/pages/Profile.tsx`.
- Fetch user data from a new `/api/profile` endpoint (protected by `authMiddleware`).
- Create a form to update user profile information.

### 2.2. Content System Migration

**Step 1: Create Seed Script**
- Create `script/seed.ts`.
- Write code to read the hardcoded content from the React components.
- Use `db.insert(modules).values(...)` to populate the `modules` table.

**Step 2: Create Content API**
- Create `server/api/modules.ts`.
- Implement `GET /api/modules` and `GET /api/modules/:slug` endpoints.

**Step 3: Refactor Frontend**
- In the content pages, use `useQuery` from TanStack Query to fetch data from the new API.
- Render the content dynamically.

## Phase 3: Payments and Admin Portal (2-3 Weeks)

### 3.1. Stripe Payment Integration

**Step 1: Install Stripe SDK**
  ```bash
  npm install stripe
  ```

**Step 2: Create Payment API**
- Create `server/api/payments.ts`.
- Implement `POST /api/payments/create-subscription` to create a Stripe Checkout session.
- Implement `POST /api/payments/webhooks` to handle Stripe events.

## Phase 4: Testing and Production Deployment (2-3 Weeks)

### 4.1. Implement Testing

**Step 1: Install Testing Dependencies**
  ```bash
  npm install -D vitest @vitest/ui supertest @testing-library/react
  ```

**Step 2: Write Tests**
- Create `*.test.ts` files for unit and integration tests.
- Use Vitest for unit tests and Supertest for API integration tests.

### 4.2. AWS Deployment

**Step 1: Create Dockerfile**
- Create a `Dockerfile` in the root of the project.

**Step 2: Set up AWS CDK**
- Initialize a new CDK project.
- Define your infrastructure stack (ECS, RDS, S3, etc.) in TypeScript.

**Step 3: Create CI/CD Pipeline**
- Create a `.github/workflows/deploy.yml` file.
- Define jobs for building, testing, and deploying the application.
