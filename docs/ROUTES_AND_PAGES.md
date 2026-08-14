# Routes & Pages

The application utilizes Next.js App Router.

- `/` - Landing page (`src/app/page.tsx`).
- `/login` - Authentication page (`src/app/login/page.tsx`).
- `/dashboard` - Main task viewing interface (`src/app/dashboard/page.tsx`). Contains table, kanban, and team views.
- `/tasks/[id]` - Detailed task view (`src/app/tasks/[id]/page.tsx`). Shows description, comments, time tracking, and deliverables.
- `/admin` - System administration (`src/app/admin/page.tsx`). Protected. Only accessible to Admins.

*(Note: There are no dedicated routes for Profile, Settings, Teams, or Projects).*
