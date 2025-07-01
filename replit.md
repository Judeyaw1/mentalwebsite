# HealthCare Plus - Healthcare Landing Page

## Overview

This is a modern, responsive healthcare landing page built with React and TypeScript. The application serves as a marketing website for "HealthCare Plus," a healthcare provider, featuring comprehensive information about services, team members, wellness tips, and a contact form for patient inquiries.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth transitions and interactions
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Server**: Express.js with TypeScript
- **API Design**: RESTful API endpoints
- **Request Handling**: Express middleware for JSON parsing and logging
- **Error Handling**: Centralized error handling middleware

### Build System
- **Build Tool**: Vite for fast development and optimized production builds
- **Development**: Hot Module Replacement (HMR) with Vite dev server
- **TypeScript**: Strict type checking across client, server, and shared code
- **Module System**: ESM (ES Modules) throughout the application

## Key Components

### Client-Side Components
1. **Navigation**: Fixed navigation with smooth scrolling to sections
2. **Hero Section**: Landing area with call-to-action buttons and statistics
3. **Services Section**: Grid display of healthcare services with icons
4. **About Section**: Team member profiles and company features
5. **Wellness Section**: Health tips and BMI calculator tool
6. **Contact Section**: Contact form with validation and company information
7. **Footer**: Site links, contact details, and social media links

### UI Component Library
- **shadcn/ui**: Comprehensive set of accessible, customizable components
- **Radix UI**: Headless UI primitives for complex interactions
- **Custom Components**: Specialized cards for services, team members, and wellness tips

### Server-Side Endpoints
- `POST /api/contact`: Handle contact form submissions
- `GET /api/contact-messages`: Retrieve all contact messages (admin endpoint)

## Data Flow

### Contact Form Submission
1. User fills out contact form with personal information and message
2. Form data is validated client-side using Zod schema
3. Validated data is sent to server via POST request
4. Server validates data again and stores in memory storage
5. Success/error response is returned and displayed to user via toast notifications

### Data Validation
- **Shared Schema**: Common Zod schemas between client and server
- **Type Safety**: TypeScript interfaces ensure type consistency
- **Form Validation**: Real-time validation with error messages

## External Dependencies

### Core Dependencies
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for smooth transitions
- **react-hook-form**: Form state management and validation
- **wouter**: Lightweight routing solution
- **zod**: Schema validation and type inference

### UI Dependencies
- **@radix-ui/***: Accessible headless UI components
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library with consistent styling

### Database Configuration
- **Drizzle ORM**: Type-safe database toolkit
- **PostgreSQL**: Configured for production database
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite development server with HMR
- **TypeScript Checking**: Real-time type checking during development
- **Asset Serving**: Static assets served through Vite middleware

### Production Build
- **Client Build**: Vite builds optimized React application
- **Server Build**: esbuild bundles Express server for Node.js
- **Static Serving**: Express serves built client files in production
- **Environment Variables**: Database configuration through environment variables

### Database Setup
- **Schema Location**: `shared/schema.ts` contains Drizzle schema definitions
- **Migrations**: Generated in `./migrations` directory
- **Current Storage**: In-memory storage for development (MemStorage class)
- **Production Ready**: Configured for PostgreSQL with environment-based connection

## Changelog

```
Changelog:
- July 01, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```