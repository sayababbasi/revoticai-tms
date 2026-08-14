# UI Status & Design System

## Global Styling
- Uses Tailwind CSS v4.
- Theme leans heavily on `stone` (e.g. `bg-[#FAFAF9]`, `text-stone-900`) and `rose`/`emerald` accents.
- Uses standard sans-serif system fonts.
- Includes `framer-motion` for subtle animations (modal open/close, drag-and-drop ghosting, page transitions).

## Key Components (`src/components`)
- `Navbar.tsx`: Global top navigation with user context and buttons for "Create Task" and "Invite User". Contains the `ChatDrawer`.
- `CreateTaskModal.tsx`: Slide-over/modal for creating tasks with dynamic user assignment.
- `InviteUserModal.tsx`: Used by admins/managers to add new users to the system.
- `TaskTableView.tsx`: List view of tasks with status/priority badges.
- `KanbanBoard.tsx`: Uses `@dnd-kit/core` for drag-and-drop columns (To Do, In Progress, In Review, Done).
- `ScreenTimeTracker.tsx`: Invisible tracker component mounted in `layout.tsx` to handle heartbeat API polling.

## UI Needs / Gaps
- **Pagination**: The UI currently renders all users and all tasks in a single DOM block. This will have performance issues as the data grows.
- **Responsiveness**: Some tables might clip horizontally on mobile devices.
- **Settings Layout**: No UI component exists for user profile settings.
