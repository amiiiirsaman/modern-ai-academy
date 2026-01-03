# Modern AI Academy

## Overview

This is an educational learning platform covering four pillars of modern AI technologies. The application provides comprehensive documentation and learning paths for building intelligent AI systems - from foundation models to autonomous agents, machine learning, and executive leadership.

The platform covers:
- **Generative AI**: Foundation models, fine-tuning, RAG, prompt engineering, LLM applications
- **Agentic AI**: Agent frameworks, orchestration, multi-agent systems, memory systems, knowledge graphs
- **Machine Learning**: Supervised/unsupervised learning, deep learning, reinforcement learning, MLOps
- **Executive AI Leadership**: 75 chapters across 5 books on AI strategy, governance, and leadership

The platform is designed as a modern SaaS-style documentation site with premium visual design (gradient-heavy, similar to Linear/Vercel) combined with educational platform clarity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with CSS variables for theming (dark mode first)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: REST API with `/api` prefix for all routes
- **Build**: esbuild for production bundling with selective dependency bundling

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)
- **Current Storage**: In-memory storage implementation (can be swapped to PostgreSQL)

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend server
- `shared/` - Shared types and schema definitions
- `script/` - Build scripts

### Design System
- Dark mode primary theme with purple/blue gradient accents
- Typography: System font stack with monospace for code
- Component library based on shadcn/ui (New York style)
- Responsive grid layouts with Tailwind breakpoints

## External Dependencies

### Database
- PostgreSQL (via `DATABASE_URL` environment variable)
- Drizzle ORM for database operations
- connect-pg-simple for session storage (available but not currently active)

### UI Framework Dependencies
- Radix UI primitives (dialog, accordion, tabs, tooltips, etc.)
- Lucide React for icons
- react-icons for brand icons (GitHub, Jira, Slack)
- embla-carousel-react for carousels
- react-day-picker for calendar components
- cmdk for command palette
- class-variance-authority for component variants

### Development Tools
- Replit-specific plugins for development (cartographer, dev-banner, runtime-error-modal)
- TypeScript with strict mode
- PostCSS with Tailwind and Autoprefixer