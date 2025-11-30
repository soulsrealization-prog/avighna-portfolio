# Avighna Infra & Interiors - Portfolio Website

## Overview

This is a modern, full-stack portfolio website for Avighna Infra & Interiors, a premium interior design and construction firm. The application showcases the company's projects, services, and brand through a sophisticated, image-focused design. It features a public-facing website for client engagement and an administrative dashboard for content management.

The site emphasizes visual storytelling with high-quality project photography, generous whitespace, and refined typography to convey elegance and professionalism in the architecture and interior design space.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR (Hot Module Replacement)
- Client-side routing via Wouter (lightweight alternative to React Router)
- Single-page application (SPA) architecture with code splitting

**UI Component Strategy:**
- shadcn/ui component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system based on premium architecture firm aesthetics (inspired by Studio McGee, Renzo Piano Building Workshop)
- Typography system using Playfair Display (serif, for headings) and Inter (sans-serif, for body text)
- Generous spacing and whitespace for premium feel (24px-32px section padding)

**State Management:**
- TanStack Query (React Query) for server state management and data fetching
- Local React state for UI interactions
- Session-based authentication state managed through Express sessions

**Design Philosophy:**
- Mobile-first responsive design
- Image-heavy layouts with masonry grids for project galleries
- Asymmetric layouts for visual interest while maintaining balance
- Dark/light theme support via ThemeProvider context

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API endpoints and static file serving
- HTTP server wrapped around Express for WebSocket support capability
- Session management using express-session with configurable storage

**API Design:**
- RESTful API pattern for CRUD operations on projects
- Simple session-based admin authentication (password-protected)
- Routes organized by domain: `/api/projects`, `/api/admin/*`

**Authentication & Authorization:**
- Session-based authentication for admin panel (no JWT complexity)
- Simple password authentication for admin access
- Middleware-based route protection for admin endpoints
- Session data stores admin status flag

**Development vs Production:**
- Development mode: Vite middleware integration for HMR
- Production mode: Pre-built static assets served from `dist/public`
- Environment-based configuration for database URLs and session secrets

### Data Storage

**Database:**
- PostgreSQL via Neon serverless platform (@neondatabase/serverless)
- WebSocket-based connection for serverless environments
- Connection pooling for efficient database access

**ORM & Schema:**
- Drizzle ORM for type-safe database queries
- Schema-first approach with TypeScript inference
- Content tables (all editable via admin):
  - `users`: Admin user accounts (username, password)
  - `projects`: Portfolio projects with metadata (title, description, category, location, year, images array, featured flag)
  - `homepage_sections`: Section titles and descriptions for homepage (Browse By Room, Featured Projects, How It Works, Services, About section titles and paragraphs)
  - `room_categories`: Room types for Browse By Room section (name, slug, image, order, isActive)
  - `homepage_about_highlights`: Achievement highlights for About section (icon, label, order, isActive)
  - `homepage_about_images`: Image gallery for About section (image URL, alt text)
  - `hero_content`: Hero section content (title, subtitle, CTA button text/link, background image)
  - `company_info`: Company contact and social information
  - `footer_content`: Footer text, links, and copyright
  - `services`: Service offerings (title, description, icon, order)
  - `testimonials`: Client testimonials (client name, company, quote, rating)
  - `about_page_content`: About page specific content
  - `milestones`: Company milestones/timeline
  - `values`: Company values/principles

**Data Validation:**
- Zod schemas for runtime validation
- drizzle-zod integration for automatic schema generation from Drizzle tables
- Validation on both client and server sides

**Database Migrations:**
- Drizzle Kit for schema migrations
- Migrations stored in `/migrations` directory
- Push-based workflow (no manual migration files)

### External Dependencies

**UI & Styling:**
- Radix UI (@radix-ui/*): Headless UI component primitives for accessibility
- Tailwind CSS: Utility-first CSS framework
- class-variance-authority: Type-safe variant styling
- Lucide React: Icon library
- Embla Carousel: Touch-friendly carousel component

**Forms & Validation:**
- React Hook Form: Form state management
- @hookform/resolvers: Zod integration for form validation
- Zod: Schema validation library

**Data Fetching:**
- TanStack Query: Async state management and caching
- Native Fetch API for HTTP requests

**Database:**
- @neondatabase/serverless: PostgreSQL client for Neon
- Drizzle ORM: Type-safe database toolkit
- pg (via Neon): PostgreSQL driver

**Date Handling:**
- date-fns: Modern date utility library

**Development Tools:**
- tsx: TypeScript execution for development
- esbuild: Fast JavaScript bundler for production builds
- Replit-specific plugins for development environment integration

**Session Management:**
- express-session: Server-side session middleware
- connect-pg-simple: PostgreSQL session store (prepared but not actively configured)

**Styling Utilities:**
- clsx & tailwind-merge: Conditional class name utilities
- PostCSS & Autoprefixer: CSS processing

**Asset Management:**
- Static assets stored in `attached_assets/generated_images/` directory
- Vite alias `@assets` for importing images
- Image placeholders for project galleries when database is empty