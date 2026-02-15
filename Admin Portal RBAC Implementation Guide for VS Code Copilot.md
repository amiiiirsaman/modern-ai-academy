# Admin Portal RBAC Implementation Guide for VS Code Copilot

This guide provides specific prompts for VS Code Copilot to implement role-based access control (RBAC) for the Admin Portal, ensuring only Super Admin users can access admin features.

---

## 1. Backend: Role-Based Middleware

### File: `server/middleware/checkRole.ts`

**Copilot Prompt:**
```
// Create an Express middleware function called checkRole that:
// 1. Takes an array of allowed roles as a parameter
// 2. Checks if the authenticated user's role is in the allowed roles array
// 3. Returns 403 Forbidden if the user's role is not allowed
// 4. Calls next() if the role is allowed
// The user object should be available on req.user from the auth middleware
```

---

## 2. Backend: Admin Portal API Routes

### File: `server/api/admin/users.ts`

**Copilot Prompt:**
```
// Create Express route handlers for admin user management:
// GET /api/admin/users - Returns a paginated list of all users with filters
// Protected by authMiddleware and checkRole(['super_admin'])
// Include user id, email, name, role, subscription_status, created_at
// Support query parameters: page, limit, role, subscription_status

// GET /api/admin/users/:id - Returns detailed information for a single user
// Protected by authMiddleware and checkRole(['super_admin'])

// PATCH /api/admin/users/:id - Updates a user's information
// Protected by authMiddleware and checkRole(['super_admin'])
// Allow updating: role, subscription_status, name, email

// DELETE /api/admin/users/:id - Soft deletes a user
// Protected by authMiddleware and checkRole(['super_admin'])
```

### File: `server/api/admin/roles.ts`

**Copilot Prompt:**
```
// Create Express route handlers for role management:
// GET /api/admin/roles - Returns all available roles
// Protected by authMiddleware and checkRole(['super_admin'])
// Return: [{ id: 'super_admin', name: 'Super Admin', permissions: [...] }, ...]

// POST /api/admin/roles/assign - Assigns a role to a user
// Protected by authMiddleware and checkRole(['super_admin'])
// Request body: { userId: string, role: string }
// Validate that the role exists before assigning
```

### File: `server/api/admin/finance.ts`

**Copilot Prompt:**
```
// Create Express route handlers for finance management:
// GET /api/admin/finance/overview - Returns financial overview
// Protected by authMiddleware and checkRole(['super_admin'])
// Calculate and return: MRR, ARR, active subscriptions count, churn rate, LTV

// GET /api/admin/finance/transactions - Returns paginated transaction history
// Protected by authMiddleware and checkRole(['super_admin'])
// Include: transaction_id, user_email, amount, status, created_at
// Support query parameters: page, limit, status, startDate, endDate

// GET /api/admin/finance/export - Exports transactions as CSV
// Protected by authMiddleware and checkRole(['super_admin'])
// Generate CSV file with all transaction data
```

---

## 3. Frontend: Admin Portal Layout with Conditional Rendering

### File: `client/src/components/AdminLayout.tsx`

**Copilot Prompt:**
```
// Create a React component called AdminLayout that:
// 1. Fetches the current user's profile from /api/profile
// 2. Checks if the user's role is 'super_admin'
// 3. If not super_admin, redirects to the home page
// 4. If super_admin, renders a layout with:
//    - A sidebar with navigation links to: Dashboard, User Management, Role Management, Finance Management
//    - A main content area that renders child components
// Use react-router-dom for navigation
// Use TanStack Query for fetching user data
```

### File: `client/src/components/Navigation.tsx` (Update existing)

**Copilot Prompt:**
```
// Update the existing Navigation component to:
// 1. Fetch the current user's profile from /api/profile
// 2. If the user's role is 'super_admin', add an "Admin Portal" tab to the navigation
// 3. The "Admin Portal" tab should link to /admin
// 4. If the user's role is not 'super_admin', do not show the "Admin Portal" tab
// Use conditional rendering based on user.role === 'super_admin'
```

---

## 4. Frontend: Admin Portal Pages

### File: `client/src/pages/admin/Dashboard.tsx`

**Copilot Prompt:**
```
// Create a React component for the Admin Dashboard that:
// 1. Fetches financial overview data from /api/admin/finance/overview
// 2. Displays key metrics in cards: MRR, ARR, Active Subscriptions, Churn Rate, LTV
// 3. Uses Recharts to display a line chart of revenue over time
// 4. Shows a summary of recent user registrations
// Use TanStack Query for data fetching
// Use Recharts for data visualization
// Use Radix UI components for the card layout
```

### File: `client/src/pages/admin/UserManagement.tsx`

**Copilot Prompt:**
```
// Create a React component for User Management that:
// 1. Fetches a paginated list of users from /api/admin/users
// 2. Displays users in a table with columns: Email, Name, Role, Subscription Status, Created At, Actions
// 3. Includes filters for role and subscription status
// 4. Includes pagination controls
// 5. Each row has action buttons: Edit, View Details, Delete
// 6. Clicking Edit opens a modal to update user information
// 7. Clicking Delete shows a confirmation dialog
// Use TanStack Query for data fetching and mutations
// Use Radix UI Dialog for modals
// Use Radix UI AlertDialog for confirmations
```

### File: `client/src/pages/admin/RoleManagement.tsx`

**Copilot Prompt:**
```
// Create a React component for Role Management that:
// 1. Fetches all available roles from /api/admin/roles
// 2. Displays roles in a list with their permissions
// 3. Includes a form to assign a role to a user by email
// 4. Shows a success message when a role is assigned
// Use TanStack Query for data fetching and mutations
// Use react-hook-form for the role assignment form
// Use Radix UI Toast for success messages
```

### File: `client/src/pages/admin/FinanceManagement.tsx`

**Copilot Prompt:**
```
// Create a React component for Finance Management that:
// 1. Fetches financial overview data from /api/admin/finance/overview
// 2. Displays key metrics: MRR, ARR, Active Subscriptions, Churn Rate, LTV
// 3. Fetches paginated transaction history from /api/admin/finance/transactions
// 4. Displays transactions in a table with columns: Transaction ID, User Email, Amount, Status, Date
// 5. Includes filters for status and date range
// 6. Includes a button to export transactions as CSV
// Use TanStack Query for data fetching
// Use Radix UI components for the layout
// Use date-fns for date formatting
```

---

## 5. Frontend: Protected Route Component

### File: `client/src/components/ProtectedRoute.tsx`

**Copilot Prompt:**
```
// Create a React component called ProtectedRoute that:
// 1. Takes props: children (React.ReactNode), allowedRoles (string[])
// 2. Fetches the current user's profile from /api/profile
// 3. Checks if the user's role is in the allowedRoles array
// 4. If the user is not authenticated, redirects to /login
// 5. If the user's role is not allowed, redirects to /dashboard with an error message
// 6. If the user is allowed, renders the children
// Use TanStack Query for fetching user data
// Use react-router-dom for navigation
```

---

## 6. Frontend: Update App Routing

### File: `client/src/App.tsx` (Update existing)

**Copilot Prompt:**
```
// Update the App.tsx routing to:
// 1. Add a new route for /admin that uses the ProtectedRoute component
// 2. The /admin route should only be accessible to users with role 'super_admin'
// 3. The /admin route should render the AdminLayout component
// 4. Inside AdminLayout, add nested routes for:
//    - /admin/dashboard - renders Dashboard component
//    - /admin/users - renders UserManagement component
//    - /admin/roles - renders RoleManagement component
//    - /admin/finance - renders FinanceManagement component
// Use the ProtectedRoute component with allowedRoles={['super_admin']}
```

---

## 7. Backend: Register Admin Routes

### File: `server/index.ts` (Update existing)

**Copilot Prompt:**
```
// Update server/index.ts to:
// 1. Import the admin route handlers from server/api/admin/
// 2. Register the admin routes with the Express app
// 3. All admin routes should be prefixed with /api/admin
// 4. Apply the authMiddleware to all admin routes
// Example: app.use('/api/admin/users', authMiddleware, adminUsersRouter);
```

---

## Implementation Checklist

Use this checklist to track your progress:

### Backend
- [ ] Create `server/middleware/checkRole.ts`
- [ ] Create `server/api/admin/users.ts` with all CRUD endpoints
- [ ] Create `server/api/admin/roles.ts` with role management endpoints
- [ ] Create `server/api/admin/finance.ts` with finance endpoints
- [ ] Register admin routes in `server/index.ts`
- [ ] Test all admin endpoints with Postman or similar

### Frontend
- [ ] Create `client/src/components/AdminLayout.tsx`
- [ ] Update `client/src/components/Navigation.tsx` to show Admin Portal tab
- [ ] Create `client/src/components/ProtectedRoute.tsx`
- [ ] Create `client/src/pages/admin/Dashboard.tsx`
- [ ] Create `client/src/pages/admin/UserManagement.tsx`
- [ ] Create `client/src/pages/admin/RoleManagement.tsx`
- [ ] Create `client/src/pages/admin/FinanceManagement.tsx`
- [ ] Update `client/src/App.tsx` with admin routes
- [ ] Test admin portal with super_admin and non-admin users

---

## Testing Instructions

### Test Super Admin Access:
1. Log in with a user that has role 'super_admin'
2. Verify that the "Admin Portal" tab appears in the navigation
3. Click on "Admin Portal" and verify you can access all admin pages
4. Test all admin features: user management, role management, finance management

### Test Non-Admin Access:
1. Log in with a user that has role 'user' or 'content_manager'
2. Verify that the "Admin Portal" tab does NOT appear in the navigation
3. Try to manually navigate to /admin in the browser
4. Verify that you are redirected to the dashboard with an error message

### Test API Protection:
1. Use Postman to make requests to admin endpoints
2. Try without authentication - should return 401 Unauthorized
3. Try with a non-admin user token - should return 403 Forbidden
4. Try with a super_admin user token - should return 200 OK with data

---

## Security Best Practices

1. **Always check roles on the backend** - Frontend checks are for UX only
2. **Use middleware consistently** - Apply authMiddleware and checkRole to all admin routes
3. **Validate role changes** - Don't allow users to change their own role
4. **Log admin actions** - Track all admin operations for audit purposes
5. **Use HTTPS in production** - Protect sensitive admin data in transit

---

This guide ensures that only Super Admin users can access the Admin Portal, with proper role-based access control on both frontend and backend.
