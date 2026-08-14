# Roles & Permissions

The system currently supports 3 roles: `admin`, `manager`, and `employee`.

## Admin (`role === "admin"`)
- Full access to the entire system.
- Can view the `/admin` Executive Console.
- Can create, edit, delete any user.
- Can override any task's status and priority.
- Can view Team workload metrics in Dashboard.
- Can create and delete Tags.
- Can delete tasks.

## Manager (`role === "manager"`)
- Can view Team workload metrics in Dashboard.
- Can view all company tasks.
- Can create tasks and assign any user.
- Cannot access `/admin`.
- Cannot manage users or tags.

## Employee (`role === "employee"`)
- Isolated view: Can only see tasks they created OR tasks assigned to them.
- Cannot see Team Workload metrics.
- Cannot access `/admin`.
- Can log time, change status to "in_progress" or "review".
- Can submit deliverable links.
