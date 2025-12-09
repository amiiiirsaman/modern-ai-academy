# AWS Agentic AI Learning Platform - Design Guidelines

## Design Approach

**Reference-Based Design**: This project replicates the visual style of the reference website (agenticai-vda65x3b.manus.space) with a modern, premium learning platform aesthetic. The design emphasizes technical sophistication while maintaining accessibility and clarity for complex AI/cloud concepts.

**Key Visual References**: Modern SaaS platforms with gradient-heavy designs (Linear, Vercel, Stripe) combined with educational platform clarity (AWS Skill Builder, Coursera).

## Core Design Principles

1. **Technical Premium**: Convey enterprise-grade sophistication through refined gradients, precise spacing, and polished interactions
2. **Information Clarity**: Dense technical content presented with clear hierarchy and breathing room
3. **Progressive Disclosure**: Guide users from high-level concepts to detailed technical implementation
4. **Consistency**: Unified visual language across all learning paths and topic areas

## Typography System

**Font Stack**: System font stack for optimal performance
- Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- Code/Technical: 'Monaco', 'Courier New', monospace

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-bold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, font-normal
- Small Text/Labels: text-sm, font-medium
- Badge/Tags: text-xs uppercase tracking-wide

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section padding: py-16 md:py-24 lg:py-32
- Card gaps: gap-6 md:gap-8
- Element spacing: space-y-4, space-y-6, space-y-8

**Container Widths**:
- Full-width sections: w-full with max-w-7xl mx-auto px-6
- Content sections: max-w-6xl mx-auto
- Text content: max-w-4xl for readability

**Grid System**:
- Learning Path Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Topic Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Content Sections: Two-column layouts for comparison tables and feature lists

## Component Library

### Navigation
- Fixed header with backdrop blur (backdrop-blur-md bg-opacity-90)
- Logo left, nav links center, CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Active state: Subtle underline or colored text indicator

### Hero Section
- Full-width gradient background (purple-to-blue gradient)
- Badge component: "Updated for re:Invent 2025" with rounded pill style
- Large headline with gradient text effect
- Subheading with clear value proposition
- Two CTA buttons: Primary (solid gradient) + Secondary (outlined/ghost)
- Hero should occupy 70-80vh, not force 100vh

### Card Components
**Learning Path Cards**:
- Rounded borders (rounded-xl)
- Subtle shadow (shadow-lg hover:shadow-2xl transition)
- Header with icon or colored accent bar
- Title + description (3-4 bullet points)
- CTA button at bottom
- Hover: Lift effect (transform scale-105)

**Topic Cards**:
- Compact design for 4-column grid
- Icon at top (or small colored badge)
- Title only (no description)
- Click area entire card
- Hover: Background color shift or border glow

### Content Pages
**Section Structure**:
- Page header with breadcrumb
- Side navigation for long pages (sticky positioned)
- Content blocks with clear visual separation
- Code blocks with syntax highlighting
- Comparison tables with alternating row colors
- Callout boxes for tips, warnings, important notes

### Buttons
- Primary: Gradient background with solid text
- Secondary: Transparent with border, hover fills
- Sizes: Small (px-4 py-2), Medium (px-6 py-3), Large (px-8 py-4)
- All buttons: rounded-lg with smooth transitions

### Footer
- Dark background matching header
- Multi-column layout: Logo + Links + Resources + Attribution
- "Made with Manus" attribution as per reference
- Social links if applicable

## Images

**Hero Background Image**: 
- Large gradient mesh or abstract tech pattern background
- Position: Full-width behind hero content
- Style: Semi-transparent overlay to ensure text readability
- Suggested: Abstract neural network visualization, flowing data streams, or gradient mesh

**Section Accent Images**: None required - focus on clean layouts with gradients and iconography

**Diagrams/Architecture**:
- Use placeholder SVG boxes for architecture diagrams (AgentCore stack, Multi-agent workflow)
- Comments indicating diagram content: `<!-- DIAGRAM: AgentCore Architecture -->`
- Clean, minimal line diagrams with labeled boxes and arrows

## Animations

Use sparingly:
- Fade-in on scroll for major sections (once)
- Subtle hover transforms on cards (scale, shadow)
- Smooth page transitions
- No auto-playing animations or carousels

## Accessibility

- Maintain WCAG AA contrast ratios throughout
- Focus states visible on all interactive elements
- Semantic HTML structure with proper heading hierarchy
- ARIA labels for navigation and interactive components

## Responsive Behavior

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Stacked layouts on mobile, multi-column on tablet/desktop
- Touch-friendly tap targets (min 44x44px)
- Readable text without zooming on all devices

This design system creates a cohesive, premium learning platform that matches the reference while accommodating the comprehensive AWS Agentic AI content across all sessions and topics.