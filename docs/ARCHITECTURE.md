# Revotic TMS Architecture

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Database**: PostgreSQL (Neon Serverless)
- **ORM**: Drizzle ORM
- **Authentication**: Custom JWT/Session based

## Structure
- `/src/app`: Next.js App Router endpoints and pages
- `/src/components`: Reusable UI components
- `/src/db`: Drizzle schema, connection, migrations, and seeders
- `/src/lib`: Shared utilities

## Data Flow
- Frontend pages fetch data securely through Server Components (where possible) or App Router API routes (`/api/...`).
- Client components maintain local state using React Hooks.
- Drizzle handles typed database querying.
