# API Structure

The API utilizes Next.js Route Handlers (`src/app/api/...`).

## Existing Modules (To be expanded)
- `/api/auth`: Login, Logout, Session validation
- `/api/projects`: CRUD for Projects
- `/api/tasks`: CRUD for Tasks
- `/api/teams`: CRUD for Teams
- `/api/messages`: Chat messaging routes

## Conventions
- Always return standard JSON: `{ success: boolean, data?: any, error?: string }`
- Validate sessions for protected routes.
- Enforce permissions before executing destructive actions.
