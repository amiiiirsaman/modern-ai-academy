# Admin Portal RBAC Implementation Guide for Claude Opus 4.5

This guide provides detailed prompts for Claude Opus 4.5 to implement role-based access control (RBAC) for the Admin Portal, ensuring only Super Admin users can access admin features.

---

## 1. Backend: Role-Based Middleware

### File: `server/middleware/checkRole.ts`

**Claude Opus Prompt:**
```
I am building a role-based access control system for my application. I need to create a middleware function that checks if a user has the required role to access certain routes.

Please generate an Express middleware function called `checkRole` that:
1. Takes an array of allowed roles as a parameter (e.g., ['super_admin', 'admin'])
2. Checks if the authenticated user's role (available on req.user.role from a previous auth middleware) is in the allowed roles array
3. Returns a 403 Forbidden response with an error message if the user's role is not in the allowed array
4. Calls next() to proceed to the next middleware if the role is allowed

The middleware should be reusable and type-safe with TypeScript.
```

---

## 2. Backend: Admin Portal API Routes

### File: `server/api/admin/users.ts`

**Claude Opus Prompt:**
```
I am building an admin portal for my application and need to create API endpoints for user management. I am using Express.js, Drizzle ORM, and TypeScript.

Please generate the following Express route handlers for admin user management:

1. GET /api/admin/users
   - Returns a paginated list of all users
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Include fields: id, email, name, role, subscription_status, created_at
   - Support query parameters: page (default 1), limit (default 20), role (filter), subscription_status (filter)
   - Return format: { users: [...], total: number, page: number, limit: number }

2. GET /api/admin/users/:id
   - Returns detailed information for a single user
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Include all user fields and related data (progress, subscriptions)

3. PATCH /api/admin/users/:id
   - Updates a user's information
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Allow updating: role, subscription_status, name, email
   - Validate input with Zod
   - Return the updated user

4. DELETE /api/admin/users/:id
   - Soft deletes a user (sets a deleted_at timestamp)
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Return a success message

Include proper error handling and TypeScript types for all handlers.
```

### File: `server/api/admin/roles.ts`

**Claude Opus Prompt:**
```
I am building an admin portal for my application and need to create API endpoints for role management. I am using Express.js and TypeScript.

Please generate the following Express route handlers for role management:

1. GET /api/admin/roles
   - Returns all available roles with their permissions
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Return format: [{ id: 'super_admin', name: 'Super Admin', description: '...', permissions: [...] }, ...]

2. POST /api/admin/roles/assign
   - Assigns a role to a user
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Request body: { userId: string, role: string }
   - Validate that the role exists before assigning
   - Validate that the user exists
   - Update the user's role in the database
   - Return the updated user

Include proper error handling and TypeScript types.
```

### File: `server/api/admin/finance.ts`

**Claude Opus Prompt:**
```
I am building an admin portal for my application and need to create API endpoints for finance management. I am using Express.js, Drizzle ORM, and TypeScript. I have a subscriptions table with fields: id, user_id, stripe_subscription_id, amount, status, current_period_start, current_period_end, created_at.

Please generate the following Express route handlers for finance management:

1. GET /api/admin/finance/overview
   - Returns a financial overview with key metrics
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Calculate and return:
     - MRR (Monthly Recurring Revenue): Sum of all active subscription amounts
     - ARR (Annual Recurring Revenue): MRR * 12
     - Active subscriptions count
     - Churn rate: (canceled subscriptions this month / active subscriptions last month) * 100
     - LTV (Lifetime Value): Average revenue per user over their lifetime
   - Return format: { mrr: number, arr: number, activeSubscriptions: number, churnRate: number, ltv: number }

2. GET /api/admin/finance/transactions
   - Returns a paginated list of all transactions
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Include fields: transaction_id, user_email, amount, status, created_at
   - Support query parameters: page, limit, status (filter), startDate (filter), endDate (filter)
   - Return format: { transactions: [...], total: number, page: number, limit: number }

3. GET /api/admin/finance/export
   - Exports all transactions as a CSV file
   - Protected by authMiddleware and checkRole(['super_admin'])
   - Generate a CSV file with columns: Transaction ID, User Email, Amount, Status, Date
   - Set the response headers for CSV download
   - Stream the CSV data to the response

Include proper error handling and TypeScript types.
```

---

## 3. Frontend: Admin Portal Layout with Conditional Rendering

### File: `client/src/components/AdminLayout.tsx`

**Claude Opus Prompt:**
```
I am building an admin portal for my application and need to create a layout component that only allows Super Admin users to access it. I am using React, TypeScript, TanStack Query, and react-router-dom.

Please generate a React component called `AdminLayout` that:
1. Fetches the current user's profile from the /api/profile endpoint using TanStack Query
2. Checks if the user's role is 'super_admin'
3. If the user is not authenticated or not a super_admin, redirects to the home page (/)
4. If the user is a super_admin, renders a layout with:
   - A sidebar on the left with navigation links to:
     - Dashboard (/admin/dashboard)
     - User Management (/admin/users)
     - Role Management (/admin/roles)
     - Finance Management (/admin/finance)
   - A main content area on the right that renders child components using <Outlet /> from react-router-dom
5. The sidebar should highlight the active link based on the current route
6. Use Radix UI components for the layout and navigation

Include proper TypeScript types and error handling.
```

### File: `client/src/components/Navigation.tsx` (Update existing)

**Claude Opus Prompt:**
```
I need to update my existing Navigation component to conditionally show an "Admin Portal" tab only for Super Admin users. I am using React, TypeScript, and TanStack Query.

Please provide the code to:
1. Fetch the current user's profile from the /api/profile endpoint using TanStack Query
2. Check if the user's role is 'super_admin'
3. If the user's role is 'super_admin', add an "Admin Portal" navigation tab that links to /admin
4. If the user's role is not 'super_admin', do not show the "Admin Portal" tab
5. Use conditional rendering based on user?.role === 'super_admin'

The Navigation component should handle loading and error states gracefully.
```

---

## 4. Frontend: Admin Portal Pages

### File: `client/src/pages/admin/Dashboard.tsx`

**Claude Opus Prompt:**
```
I am building an admin dashboard for my application. I need to create a dashboard page that displays key financial metrics and charts. I am using React, TypeScript, TanStack Query, Recharts, and Radix UI.

Please generate a React component for the Admin Dashboard that:
1. Fetches financial overview data from /api/admin/finance/overview using TanStack Query
2. Displays the following key metrics in cards:
   - MRR (Monthly Recurring Revenue)
   - ARR (Annual Recurring Revenue)
   - Active Subscriptions
   - Churn Rate
   - LTV (Lifetime Value)
3. Uses Recharts to display a line chart showing revenue over the past 12 months
4. Shows a summary of recent user registrations (fetch from /api/admin/users?limit=5&sort=created_at:desc)
5. Handles loading and error states
6. Uses Radix UI Card components for the metric cards

Include proper TypeScript types and responsive design.
```

### File: `client/src/pages/admin/UserManagement.tsx`

**Claude Opus Prompt:**
```
I am building a user management page for my admin portal. I need to create a page that displays a list of users with filtering, pagination, and CRUD operations. I am using React, TypeScript, TanStack Query, react-hook-form, Zod, and Radix UI.

Please generate a React component for User Management that:
1. Fetches a paginated list of users from /api/admin/users using TanStack Query
2. Displays users in a table with columns: Email, Name, Role, Subscription Status, Created At, Actions
3. Includes filter dropdowns for role and subscription status
4. Includes pagination controls (previous, next, page numbers)
5. Each row has action buttons:
   - Edit: Opens a modal with a form to update user information (name, email, role, subscription_status)
   - View Details: Opens a modal showing full user details
   - Delete: Shows a confirmation dialog, then soft deletes the user
6. Uses react-hook-form with Zod validation for the edit form
7. Uses TanStack Query mutations for update and delete operations
8. Uses Radix UI Dialog for modals and AlertDialog for confirmations
9. Handles loading and error states
10. Shows success/error toast messages after operations

Include proper TypeScript types and responsive design.
```

### File: `client/src/pages/admin/RoleManagement.tsx`

**Claude Opus Prompt:**
```
I am building a role management page for my admin portal. I need to create a page that displays available roles and allows assigning roles to users. I am using React, TypeScript, TanStack Query, react-hook-form, Zod, and Radix UI.

Please generate a React component for Role Management that:
1. Fetches all available roles from /api/admin/roles using TanStack Query
2. Displays roles in a grid or list with their name, description, and permissions
3. Includes a form to assign a role to a user:
   - Input field for user email (with validation)
   - Dropdown to select a role
   - Submit button
4. Uses react-hook-form with Zod validation for the form
5. Uses TanStack Query mutation to submit the role assignment
6. Shows a success toast message when a role is assigned
7. Handles loading and error states

Include proper TypeScript types and responsive design.
```

### File: `client/src/pages/admin/FinanceManagement.tsx`

**Claude Opus Prompt:**
```
I am building a finance management page for my admin portal. I need to create a page that displays financial metrics and transaction history. I am using React, TypeScript, TanStack Query, date-fns, and Radix UI.

Please generate a React component for Finance Management that:
1. Fetches financial overview data from /api/admin/finance/overview using TanStack Query
2. Displays key metrics in cards: MRR, ARR, Active Subscriptions, Churn Rate, LTV
3. Fetches paginated transaction history from /api/admin/finance/transactions
4. Displays transactions in a table with columns: Transaction ID, User Email, Amount, Status, Date
5. Includes filter dropdowns for:
   - Status (all, active, canceled, past_due)
   - Date range (start date and end date pickers)
6. Includes pagination controls
7. Includes a button to export transactions as CSV (calls /api/admin/finance/export)
8. Uses date-fns to format dates
9. Handles loading and error states

Include proper TypeScript types and responsive design.
```

---

## 5. Frontend: Protected Route Component

### File: `client/src/components/ProtectedRoute.tsx`

**Claude Opus Prompt:**
```
I am building a role-based access control system for my application. I need to create a component that protects routes based on user roles. I am using React, TypeScript, TanStack Query, and react-router-dom.

Please generate a React component called `ProtectedRoute` that:
1. Takes props:
   - children: React.ReactNode (the content to render if access is allowed)
   - allowedRoles: string[] (array of roles that are allowed to access this route)
2. Fetches the current user's profile from /api/profile using TanStack Query
3. Checks if the user is authenticated (user exists)
4. Checks if the user's role is in the allowedRoles array
5. If the user is not authenticated, redirects to /login
6. If the user's role is not in allowedRoles, redirects to /dashboard and shows an error toast message
7. If the user is authenticated and has an allowed role, renders the children
8. Handles loading state (shows a loading spinner while fetching user data)

Include proper TypeScript types.
```

---

## 6. Frontend: Update App Routing

### File: `client/src/App.tsx` (Update existing)

**Claude Opus Prompt:**
```
I need to update my App.tsx file to add protected admin routes. I am using React, TypeScript, react-router-dom, and I have a ProtectedRoute component and AdminLayout component.

Please provide the code to:
1. Add a new route for /admin that uses the ProtectedRoute component with allowedRoles={['super_admin']}
2. The /admin route should render the AdminLayout component
3. Inside the AdminLayout, add nested routes for:
   - /admin/dashboard - renders the Dashboard component
   - /admin/users - renders the UserManagement component
   - /admin/roles - renders the RoleManagement component
   - /admin/finance - renders the FinanceManagement component
4. Set /admin/dashboard as the default route when navigating to /admin

Use react-router-dom v6 syntax with <Routes>, <Route>, and <Outlet>.
```

---

## Implementation Summary

This guide provides all the prompts needed to implement a complete role-based access control system for the Admin Portal. The implementation ensures that:

1. **Backend Protection:** All admin API endpoints are protected by authentication and role-checking middleware
2. **Frontend Protection:** Admin routes are protected by a ProtectedRoute component that checks user roles
3. **Conditional UI:** The "Admin Portal" tab only appears in the navigation for Super Admin users
4. **Comprehensive Features:** Full CRUD operations for users, role management, and finance tracking

Use these prompts with Claude Opus 4.5 to generate complete, production-ready code for each component.
