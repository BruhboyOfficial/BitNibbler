# Overview

This is a classic Snake game built as a web application with a modern tech stack. The game features retro-styled graphics, sound effects, lives system, high score tracking, and both touch (D-pad) and keyboard controls for cross-platform play.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React with TypeScript
- Single-page application built with Vite as the build tool
- Component-based architecture with functional components and hooks
- Type-safe development using TypeScript with strict mode enabled

**State Management**: Zustand with middleware
- `useSnakeGame` store: Manages game state including snake position, food, score, lives, and game phase
- `useAudio` store: Handles sound effects and mute state
- `useGame` store: Generic game phase management (appears to be from a template, not actively used)
- Uses `subscribeWithSelector` middleware for granular state subscriptions

**UI Components**: Radix UI primitives with shadcn/ui
- Comprehensive component library including buttons, cards, dialogs, tooltips, and form elements
- Tailwind CSS for styling with custom theme configuration
- CSS custom properties for theming (colors, border radius)

**Game Rendering**: Canvas 2D API
- Custom game board rendered on HTML5 canvas
- Grid-based rendering system (20x20 grid by default)
- Visual feedback with distinct colors for snake, food, and grid lines

**3D Graphics Support**: React Three Fiber ecosystem
- `@react-three/fiber`: React renderer for three.js
- `@react-three/drei`: Helpful abstractions and components
- `@react-three/postprocessing`: Post-processing effects
- GLSL shader support via vite-plugin-glsl
- Note: 3D libraries are present but not actively used in the current Snake game implementation

**Game Loop**: Custom interval-based system
- `GameLoop` component manages the main game tick using `setInterval`
- Variable speed based on game state (adjustable via `gameSpeed`)
- Runs only during "playing" phase

**Input Handling**: Multi-input support
- Keyboard: Arrow keys and WASD for desktop
- Touch: Custom D-pad component for mobile devices
- Input debouncing via direction queue system

## Backend Architecture

**Server Framework**: Express.js
- ESM module system (type: "module" in package.json)
- RESTful API structure with `/api` prefix convention
- Middleware for JSON parsing and URL-encoded bodies
- Custom logging middleware for request/response tracking

**Development Setup**: Vite integration in dev mode
- Vite dev server runs in middleware mode for HMR
- Production builds serve static assets from `dist/public`
- Runtime error overlay for development (@replit/vite-plugin-runtime-error-modal)

**API Routes**: Placeholder structure in `server/routes.ts`
- Currently minimal implementation
- Designed to use storage abstraction layer for data operations
- Returns HTTP server instance for potential WebSocket upgrades

**Storage Layer**: Abstraction with in-memory default
- `IStorage` interface defines CRUD contract
- `MemStorage` class provides in-memory implementation for development
- User model defined but not actively used (username, password fields)
- Prepared for database integration via Drizzle ORM

## Data Storage Solutions

**ORM**: Drizzle with PostgreSQL dialect
- Schema defined in `shared/schema.ts` for code sharing between client/server
- Type-safe query building with Drizzle-Zod integration
- Migration system configured (output to `./migrations`)
- Current schema: Users table with id, username, password

**Database**: PostgreSQL via Neon serverless driver
- Connection via `DATABASE_URL` environment variable
- `@neondatabase/serverless` package for serverless-friendly connections
- Database operations abstracted through storage interface

**Local Storage**: Browser localStorage
- Used for high score persistence
- Helper utilities in `client/src/lib/utils.ts` for get/set operations

## Authentication and Authorization

**Current State**: Placeholder implementation
- User schema defined with username/password fields
- No active authentication flow implemented
- Session management dependencies present (`connect-pg-simple` for PostgreSQL session store)
- Ready for implementation when needed

## External Dependencies

**UI Framework**:
- Radix UI: Accessible component primitives
- Tailwind CSS: Utility-first styling
- class-variance-authority: Component variant management
- clsx/tailwind-merge: Conditional class composition

**State and Data**:
- Zustand: Lightweight state management
- TanStack Query: Server state management (included but not actively used)
- React Hook Form: Form state management (included but not actively used)

**Build Tools**:
- Vite: Frontend build tool and dev server
- esbuild: Backend bundling for production
- TypeScript: Type checking and compilation
- PostCSS with Autoprefixer: CSS processing

**Database**:
- Drizzle ORM: Type-safe database operations
- Drizzle Kit: Schema migrations and pushing
- Neon Serverless: PostgreSQL driver optimized for edge/serverless
- Zod: Schema validation

**3D Graphics** (Included but not used):
- Three.js via React Three Fiber
- GLSL shader support
- Post-processing effects

**Development**:
- tsx: TypeScript execution for development
- @replit/vite-plugin-runtime-error-modal: Enhanced error display

**Assets**:
- @fontsource/inter: Self-hosted Inter font
- Support for 3D models (.gltf, .glb) and audio files (.mp3, .ogg, .wav)