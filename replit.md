# GariSeba - Bangladesh Vehicle Management System

## Project Overview
GariSeba is a comprehensive vehicle information and management application specifically designed for Bangladesh (BRTA). The platform provides vehicle registration lookup, owner details verification, traffic fine management, insurance quotes, marketplace functionality, service history tracking, and real-time fuel price information.

## Recent Changes
- **January 4, 2025**: Enhanced landing page with premium UI design
  - Redesigned hero section with animated gradient backgrounds and floating elements
  - Added interactive visual elements, hover animations, and modern card designs
  - Implemented premium gradients, shadows, and backdrop blur effects throughout
  - Enhanced marketplace section with real application screenshots
  - Created engaging statistics section with animated counters and gradient backgrounds
  - Added comprehensive call-to-action section with trust indicators
  - Applied professional typography, spacing, and visual hierarchy
  - Integrated emojis and modern design patterns for better user engagement
- **December 24, 2025**: Authentication system implemented
  - Added complete login and registration functionality
  - Implemented session-based authentication with PostgreSQL storage
  - Created user authentication pages with form validation
  - Added protected routes and authentication middleware
  - Updated UI with user dropdown menu and logout functionality
- **December 23, 2025**: Database integration completed
  - Migrated from in-memory storage to PostgreSQL database
  - Created database schema with all required tables
  - Implemented DatabaseStorage class for data persistence
  - Added comprehensive seed data for testing
  - Fixed SelectItem component errors and nested anchor tag issues

## Project Architecture

### Backend
- **Express.js** server with TypeScript
- **PostgreSQL** database with Drizzle ORM
- **Neon Serverless** database connection
- RESTful API endpoints for all features
- Database-backed storage layer implementing IStorage interface

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling and development
- **TanStack Query** for data fetching and caching
- **Wouter** for client-side routing
- **Tailwind CSS** with shadcn/ui components
- **Dark mode** support with theme context

### Database Schema
- Users table with authentication and profile data
- Vehicles table with registration and ownership details
- Traffic fines table with violation tracking
- Vehicle listings table for marketplace functionality
- Service history table for maintenance records
- Fuel prices table with regional pricing data

### Key Features Implemented
- Professional landing page with feature showcase and call-to-action
- Complete user authentication system with login/registration
- Vehicle information lookup by registration number
- Traffic fine payment and status tracking
- Insurance quote comparison system
- Buy & sell marketplace with filtering and vehicle detail pages
- Service history management
- Real-time fuel price display by region
- Settings page with user preferences and privacy controls
- Responsive design with mobile navigation
- Session-based authentication with database storage

## User Preferences
- Clean, professional interface without emojis
- Focus on functionality over decorative elements
- Prefer concise, action-oriented communication
- Bengali language support for local users

## Technical Decisions
- Chose PostgreSQL over in-memory storage for data persistence
- Implemented comprehensive type safety with Drizzle schema
- Used shadcn/ui for consistent component library
- Applied proper error handling and loading states
- Fixed nested anchor tag issues for accessibility compliance

## Development Guidelines
- Always use DatabaseStorage instead of MemStorage
- Maintain type safety with proper schema definitions
- Follow React Query patterns for data fetching
- Implement proper error boundaries and loading states
- Use Tailwind utilities for styling consistency