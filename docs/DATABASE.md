# Database Schema

Located in `src/db/schema.ts`, running on Neon Postgres via Drizzle ORM.

## Key Tables
- `users`: Core user accounts with roles.
- `projects`: High-level initiatives containing tasks.
- `tasks`: Actionable items linked to projects and assigned to users.
- `teams`: Logical groups of users.
- `team_members`: Join table for users and teams.
- `task_assignees`: Join table for tasks and users.
- `messages`: Direct 1-1 chat.
- `team_messages`: Group chat for teams.

## Migrations
Use Drizzle-kit `db:generate` and `db:push` or `db:migrate`.
