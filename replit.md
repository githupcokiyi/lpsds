# CHES Software - Roblox Server Scanner

## Overview

CHES Software is a cyberpunk-themed web application that scans and displays Roblox game servers. The application features a terminal-inspired interface with Matrix-style visual effects, allowing users to input Roblox game URLs and view active server information with real-time statistics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for component-based UI
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query for server state management

**Design System:**
- shadcn/ui component library with "new-york" style preset
- Tailwind CSS for utility-first styling with custom cyberpunk/hacker theme
- Radix UI primitives for accessible component foundations
- Monospace fonts (Fira Code/JetBrains Mono) for terminal aesthetic

**UI/UX Patterns:**
- Single-page application with centered layout (max-width: 900px)
- Cyberpunk/hacker terminal aesthetic with Matrix rain background effect
- Animated components with progressive reveal (typing effects, counters)
- Dark mode optimized with custom HSL color variables
- Custom elevation system for hover/active states

**Key Components:**
- `MatrixRain`: Background canvas animation with falling characters
- `TerminalOutput`: Animated terminal-style log display
- `ServerCard`: Displays individual Roblox server information
- `StatCard`: Animated statistics display with icons
- `ProgressBar`: Animated progress indicators

### Backend Architecture

**Runtime & Framework:**
- Node.js with Express.js server
- TypeScript throughout for type safety
- ESM module system

**API Design:**
- RESTful endpoint structure
- Roblox Games API integration for fetching server data
- URL pattern matching to extract Roblox place IDs
- Proxy pattern for external API calls

**Development Setup:**
- Vite middleware integration in development mode
- HMR (Hot Module Replacement) support
- Custom logging middleware for API requests
- Production build uses esbuild for server bundling

**Key Features:**
- URL parsing to extract Roblox game IDs from various formats
- Server data fetching from Roblox public API
- Response formatting and error handling

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structures
- User data schema defined with Drizzle ORM
- Session management with connect-pg-simple

**Database Schema (Defined but not actively used):**
- PostgreSQL dialect configured via Drizzle
- Users table with id, username, password fields
- UUID primary keys with auto-generation
- Zod schema validation for inserts

**Rationale:**
The application currently uses in-memory storage for simplicity. Database infrastructure is prepared for future features requiring persistent user authentication and data storage.

### External Dependencies

**Third-Party Services:**
- **Roblox Games API**: Public API endpoint at `games.roblox.com/v1/games/{placeId}/servers/Public`
  - Used to fetch active server information
  - No authentication required for public server data
  - Returns server list with player counts, IDs, and performance metrics

**Database Services:**
- **Neon Database**: Serverless PostgreSQL via `@neondatabase/serverless`
  - Configured but not actively used in current implementation
  - Connection string expected via `DATABASE_URL` environment variable
  - Drizzle ORM configured for schema management and migrations

**UI Component Libraries:**
- **Radix UI**: Complete set of accessible primitives (@radix-ui/react-*)
- **shadcn/ui**: Pre-built component system built on Radix
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-enabled carousel functionality

**Utility Libraries:**
- **TanStack Query**: Server state synchronization and caching
- **React Hook Form**: Form state management with Zod validation
- **date-fns**: Date formatting and manipulation
- **class-variance-authority**: Type-safe variant styling
- **tailwind-merge**: Intelligent Tailwind class merging

**Development Tools:**
- **Replit Plugins**: Development banner, error overlay, and cartographer for Replit environment
- **TypeScript**: Full type safety across frontend and backend
- **ESBuild**: Fast production bundling
- **PostCSS**: CSS processing with Tailwind and Autoprefixer