# Project Overview

## Description
Revotic TMS is a custom Task Management System designed to handle task assignment, progress tracking, time logging, screen-time monitoring, and intra-team communication.

## Tech Stack
- **Framework**: Next.js 16.3 (App Router)
- **Frontend Library**: React 19
- **Styling**: Tailwind CSS v4, Framer Motion, Lucide React
- **Database**: PostgreSQL (Neon Serverless)
- **ORM**: Drizzle ORM
- **Authentication**: Custom JWT (Jose) + bcryptjs
- **Tooling**: TypeScript, ESLint

## Key Capabilities Discovered
1. **Task Tracking**: Table and Kanban board views.
2. **Time & Presence**: Live presence indicators and screen time tracking.
3. **Administration**: Executive Admin Control Console for managing users, tasks, deliverables, and tags.
4. **Communication**: Task comments and a Direct Messaging system (`ChatDrawer.tsx`).

## Core Missing Modules
- **Projects**: No database tables or UI for grouping tasks into Projects.
- **Teams**: No database tables or UI for Team management.
- **Native Notifications**: No notification system in the schema.
- **File Uploads**: Deliverables rely on external URL links (`submission_link`) rather than native file uploads.
