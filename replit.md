# Real Estate Platform - Realify

## Overview

Realify is a modern real estate platform built with React, Express.js, and PostgreSQL. The application enables property management with user authentication, property listings, and administrative capabilities. It features a full-stack architecture with a React frontend, Express backend, and Drizzle ORM for database operations.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Authentication**: Replit Auth with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL store
- **File Uploads**: Local file storage system

### Database Architecture
- **Database**: PostgreSQL with Neon serverless
- **Schema Management**: Drizzle migrations
- **Connection**: Connection pooling with @neondatabase/serverless
- **Tables**: Users, properties, categories, images, favorites, activity logs, sessions

## Key Components

### Authentication System
- Replit Auth integration with OpenID Connect
- Session-based authentication with PostgreSQL storage
- Role-based access control (user, seller, admin)
- JWT token handling and refresh mechanism

### Property Management
- CRUD operations for property listings
- Image upload and management
- Property categorization (arsa, arazi, ev, daire)
- Listing types (satılık, kiralık)
- Status management (pending, active, inactive, sold, rented)
- Featured property system

### User Management
- User profile management
- Role assignment and permissions
- Activity logging and tracking
- Admin dashboard for user oversight

### UI/UX Components
- Responsive design with mobile-first approach
- Dark/light theme support
- Accessible components with Radix UI
- Form validation with real-time feedback
- Loading states and error handling

## Data Flow

1. **Authentication Flow**:
   - User initiates login via Replit Auth
   - OpenID Connect handles authentication
   - Session created and stored in PostgreSQL
   - User data synchronized with local database

2. **Property Management Flow**:
   - User creates/edits property through form
   - Data validated with Zod schemas
   - Images uploaded to local storage
   - Property saved to database with relationships
   - Real-time updates via React Query

3. **Admin Operations Flow**:
   - Admin accesses management panels
   - Role-based route protection
   - Bulk operations on properties/users
   - Activity logging for audit trails

## External Dependencies

### Core Dependencies
- **Database**: Neon PostgreSQL serverless
- **Authentication**: Replit Auth service
- **UI Library**: Radix UI primitives
- **Validation**: Zod schema validation
- **Date Handling**: date-fns library
- **File Processing**: Sharp for image optimization

### Development Dependencies
- **Build Tools**: Vite, esbuild, TypeScript
- **Code Quality**: ESLint, Prettier
- **Database Tools**: Drizzle Kit for migrations

## Deployment Strategy

### Development Environment
- Vite dev server for frontend hot reloading
- tsx for TypeScript execution in development
- File watching and auto-restart capabilities
- Development-specific error overlays

### Production Build
- Frontend: Vite build with optimization
- Backend: esbuild bundling for Node.js
- Static file serving from Express
- Environment-based configuration

### Database Migration Strategy
- Drizzle migrations with version control
- Schema-first development approach
- Automatic migration detection
- Safe schema evolution practices

## Changelog

- June 27, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.