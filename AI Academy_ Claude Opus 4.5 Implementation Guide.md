# AI Academy: Claude Opus 4.5 Implementation Guide

This guide provides specific prompts for Claude Opus 4.5 to help you build each component of the AI Academy platform. Use these prompts with the Claude API or in a chat interface to generate the required code.

## Phase 1: Backend and Database Foundation

### 1.1. Database Schema

**File:** `shared/schema.ts`

**Prompt:**
```
I am building a new feature for my application and need to create a database schema for it. The feature is a user management system with learning and subscription tracking. I am using Drizzle ORM with PostgreSQL.

Please generate the Drizzle schema for a `users` table with the following fields:
- id (uuid, primary key)
- email (varchar, not null, unique)
- name (varchar)
- password (text, not null)
- role (enum: user, admin, content_manager, community_manager)
- profile_picture_url (varchar)
- nickname (varchar)
- secondary_email (varchar)
- selected_tracks (jsonb)
- level (integer)
- sector (varchar)
- subscription_status (enum: free, active, canceled)
- stripe_customer_id (varchar, unique)
- created_at (timestamp, default now)
- updated_at (timestamp, default now)
- last_login (timestamp)
- theme (varchar, default: system)
- font_size (varchar, default: medium)
- high_contrast (boolean, default: false)
- language (varchar, default: en)
```

### 1.2. User Authentication

**File:** `server/api/auth.ts`

**Prompt for Registration:**
```
I am building a new feature for my application and need to create a user registration endpoint. I am using Express.js, Drizzle ORM, and bcrypt for password hashing.

Please generate the code for an Express route handler for `POST /api/auth/register` that does the following:
1. Validates the request body for `email` and `password` using Zod.
2. Hashes the password with bcrypt.
3. Inserts the new user into the database using Drizzle ORM.
4. Generates a JWT token containing the user ID.
5. Returns the JWT token in the response.
```

**Prompt for Login:**
```
I am building a new feature for my application and need to create a user login endpoint. I am using Express.js, Drizzle ORM, and bcrypt.

Please generate the code for an Express route handler for `POST /api/auth/login` that does the following:
1. Validates the request body for `email` and `password`.
2. Finds the user by email in the database.
3. Compares the provided password with the hashed password using bcrypt.
4. If the passwords match, generates a JWT token.
5. Returns the JWT token in the response.
```

## Phase 2: Connecting Frontend to Backend

### 2.1. Login Page

**File:** `client/src/pages/Login.tsx`

**Prompt:**
```
I am building a new feature for my application and need to create a login page. I am using React, `react-hook-form`, and Zod for validation.

Please generate a React component for a login page that:
- Uses `react-hook-form` for form management.
- Uses Zod for form validation (email and password).
- On submit, makes a POST request to `/api/auth/login`.
- If the request is successful, saves the returned JWT to local storage and redirects the user to the `/dashboard` page.
- Displays an error message if the login fails.
```

### 2.2. Content API

**File:** `server/api/modules.ts`

**Prompt:**
```
I am building a new feature for my application and need to create an API endpoint to fetch content. I am using Express.js and Drizzle ORM.

Please generate the code for an Express route handler for `GET /api/modules/:slug` that:
1. Gets the `slug` from the request parameters.
2. Fetches the module from the database using Drizzle ORM where the slug matches.
3. Returns the full module content in the response.
```

## Phase 3: Payments and Admin Portal

### 3.1. Stripe Integration

**File:** `server/api/payments.ts`

**Prompt:**
```
I am building a new feature for my application and need to integrate Stripe for subscriptions. I am using Express.js and the Stripe Node.js library.

Please generate the code for an Express route handler for `POST /api/payments/create-subscription` that:
1. Gets the plan ID from the request body.
2. Gets the user ID from the authenticated user (from a middleware).
3. Creates a Stripe Checkout session with the plan ID and user details.
4. Returns the session ID in the response.
```

## Phase 4: Testing

### 4.1. API Integration Test

**File:** `server/api/auth.test.ts`

**Prompt:**
```
I am building a new feature for my application and need to write an integration test for the registration endpoint. I am using Vitest and Supertest.

Please generate an integration test for the `POST /api/auth/register` endpoint that checks the following:
1. It should return a 200 status code with a valid request.
2. It should return a JWT token in the response body.
3. It should return a 400 status code if the email is invalid or missing.
```
