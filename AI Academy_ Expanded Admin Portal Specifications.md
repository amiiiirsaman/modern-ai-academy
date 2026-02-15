# AI Academy: Expanded Admin Portal Specifications

## Introduction

This document provides expanded specifications for the AI Academy Admin Portal, a critical component for managing content, users, and finances. The Admin Portal will be a secure, web-based interface accessible only to authorized administrators. It will provide the tools necessary to scale the platform, manage the community, and monitor business performance.

## 1. Admin Authentication and Role Management

**Objective:** To provide secure access to the Admin Portal with granular control over what different types of administrators can see and do.

### 1.1. Admin Roles

We will implement a role-based access control (RBAC) system with three distinct admin roles:

| Role | Permissions | Use Case |
| :--- | :--- | :--- |
| **Super Admin** | Full access to all admin features, including content, users, finance, and settings. Can create and manage other admin accounts. | The platform owner (you) and trusted senior team members. |
| **Content Manager** | Access to the Content Management section only. Can create, edit, publish, and delete modules. Cannot access user or financial data. | Content creators, curriculum developers, and subject matter experts. |
| **Community Manager** | Access to the User Management section only. Can view user profiles, manage subscriptions, and respond to support requests. Cannot edit content or view financial data. | Customer support staff and community managers. |

### 1.2. Admin Authentication

- **Secure Login:** Admins will log in through the same login page as regular users. Upon successful login, they will be redirected to the Admin Portal based on their role.
- **Two-Factor Authentication (2FA):** 2FA will be mandatory for all Super Admin accounts to enhance security. We will use an authenticator app (e.g., Google Authenticator) for 2FA.
- **Session Management:** Admin sessions will have a shorter expiration time (e.g., 8 hours) than regular user sessions. Inactivity timeouts will automatically log out admins after a period of inactivity (e.g., 30 minutes).

## 2. Dashboard

**Objective:** To provide a high-level overview of platform health and key metrics.

- **Key Metrics:** The dashboard will display key performance indicators (KPIs) in real-time, including:
  - **Total Users:** Total number of registered users.
  - **Paying Users:** Total number of active subscribers.
  - **Monthly Recurring Revenue (MRR):** Current MRR.
  - **Recent Sign-ups:** A list of the 10 most recent user sign-ups.
  - **Recent Subscriptions:** A list of the 10 most recent subscription purchases.
- **Visualizations:** The dashboard will include charts and graphs to visualize trends over time, such as user growth, revenue growth, and user engagement.

## 3. Content Management

**Objective:** To provide a user-friendly interface for creating, editing, and managing all learning content.

- **Module List:** A sortable and filterable table of all modules, showing title, track, level, status (published/draft), and last updated date.
- **Module Editor:** A rich text editor (e.g., a Markdown editor with preview) for creating and editing module content. The editor will support:
  - Formatting (headings, bold, italics, lists)
  - Code blocks with syntax highlighting
  - Image uploads (to S3)
  - Embedding videos (from YouTube/Vimeo)
- **Module Metadata:** Form fields for editing module metadata, including title, description, track, level, estimated time, and topics.
- **Sector-Specific Examples:** A dedicated section in the module editor for adding and editing examples for each of the 8 industry sectors.
- **Publishing Workflow:** The ability to save modules as drafts, preview them as a user would see them, and publish them to make them live.

## 4. User Management

**Objective:** To provide tools for managing users, supporting the community, and resolving customer issues.

- **User List:** A searchable and filterable list of all registered users, showing name, email, registration date, last login, and subscription status.
- **User Profile View:** A detailed view of each user, including:
  - **Profile Information:** Name, email, selected tracks, level, and sector.
  - **Progress:** A list of all completed modules and progress percentage by track.
  - **Subscription Details:** Current subscription plan, status, and renewal date.
  - **Activity Log:** A log of key user actions (e.g., login, module completion, subscription purchase).
- **User Actions:** The ability for admins (with appropriate permissions) to:
  - **Reset Password:** Send a password reset email to a user.
  - **Verify Email:** Manually verify a user's email address.
  - **Impersonate User:** Temporarily log in as a user to troubleshoot issues (Super Admin only).

## 5. Finance Management

**Objective:** To provide a clear view of financial performance and manage subscriptions and payments.

- **Financial Dashboard:** A dedicated dashboard with key financial metrics:
  - **MRR and ARR:** Monthly and Annual Recurring Revenue.
  - **Revenue Growth:** Chart showing revenue trends over time.
  - **Churn Rate:** Percentage of subscribers who cancel each month.
  - **Customer Lifetime Value (LTV):** Average total revenue generated per customer.
- **Subscription Management:**
  - A list of all active subscriptions with search and filtering.
  - The ability to manually **grant a subscription** to a user (e.g., for a giveaway or partnership).
  - The ability to **cancel a subscription** on behalf of a user.
  - The ability to **issue a refund** through the Stripe dashboard (with a link from the Admin Portal).
- **Transaction History:** A log of all payment transactions, including date, amount, user, and status.
- **Reporting:** The ability to export financial data (e.g., revenue, subscriptions) to CSV for accounting and analysis.

## 6. Settings

**Objective:** To provide a central place for configuring platform-wide settings.

- **Admin Account Management (Super Admin only):**
  - Create new admin accounts.
  - Assign roles to administrators.
  - Deactivate admin accounts.
- **Application Settings:**
  - Configure site-wide announcements or banners.
  - Manage email templates for transactional emails (e.g., welcome email, password reset).
  - Configure integrations with third-party services (e.g., Google Analytics, Sentry).

## Conclusion

The Admin Portal is a critical component of the AI Academy platform, enabling efficient management and scaling. By implementing these detailed specifications, we will create a powerful and user-friendly tool that empowers administrators to deliver a world-class learning experience.
