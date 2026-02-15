# AI Academy: VS Code Copilot Implementation Guide

This guide provides specific prompts for VS Code Copilot to help you build each component of the AI Academy platform. Use these prompts in your IDE to accelerate development.

## Phase 1: Backend and Database Foundation

### 1.1. Database Schema

**File:** `shared/schema.ts`

**Prompt:**
```
// Create a pgTable for users with the following fields:
// id (uuid, primary key)
// email (varchar, not null, unique)
// name (varchar)
// password (text, not null)
// role (enum: user, admin, content_manager, community_manager)
// profile_picture_url (varchar)
// nickname (varchar)
// secondary_email (varchar)
// selected_tracks (jsonb)
// level (integer)
// sector (varchar)
// subscription_status (enum: free, active, canceled)
// stripe_customer_id (varchar, unique)
// created_at (timestamp, default now)
// updated_at (timestamp, default now)
// last_login (timestamp)
// theme (varchar, default: system)
// font_size (varchar, default: medium)
// high_contrast (boolean, default: false)
// language (varchar, default: en)
```

### 1.2. User Authentication

**File:** `server/api/auth.ts`

**Prompt for Registration:**
```
// Create an Express route handler for POST /api/auth/register
// 1. Validate request body for email and password using Zod
// 2. Hash the password with bcrypt
// 3. Insert the new user into the database using Drizzle ORM
// 4. Generate a JWT token with the user ID
// 5. Return the JWT token
```

**Prompt for Login:**
```
// Create an Express route handler for POST /api/auth/login
// 1. Validate request body for email and password
// 2. Find the user by email in the database
// 3. Compare the provided password with the hashed password using bcrypt
// 4. If passwords match, generate a JWT token
// 5. Return the JWT token
```

## Phase 2: Connecting Frontend to Backend

### 2.1. Login Page

**File:** `client/src/pages/Login.tsx`

**Prompt:**
```
// Create a React component for a login page
// Use react-hook-form for form management
// Use Zod for form validation (email and password)
// On submit, make a POST request to /api/auth/login
// If successful, save the JWT to local storage and redirect to /dashboard
// Display an error message on failure
```

### 2.2. Content API

**File:** `server/api/modules.ts`

**Prompt:**
```
// Create an Express route handler for GET /api/modules/:slug
// 1. Get the slug from the request parameters
// 2. Fetch the module from the database using Drizzle ORM where slug matches
// 3. Return the module content
```

## Phase 3: Payments and Admin Portal

### 3.1. Stripe Integration

**File:** `server/api/payments.ts`

**Prompt:**
```
// Create an Express route handler for POST /api/payments/create-subscription
// 1. Get the plan ID from the request body
// 2. Get the user ID from the authenticated user
// 3. Create a Stripe Checkout session with the plan and user details
// 4. Return the session ID
```

## Phase 4: Testing

### 4.1. API Integration Test

**File:** `server/api/auth.test.ts`

**Prompt:**
```
// Write an integration test for the POST /api/auth/register endpoint using Vitest and Supertest
// 1. It should return a 200 status code with a valid request
// 2. It should return a JWT token in the response body
// 3. It should return a 400 status code if the email is invalid
```
