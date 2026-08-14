# Questions for Owner

Before proceeding with any development or fixes, I need your decisions on the following ambiguities found during the audit.

### Q1 — Projects & Teams Module

What I found:
The prompt mentioned "Projects" and "Teams", but neither exist in the database schema, API routes, or UI components.

What is unclear:
I do not know if these were intentionally omitted for an MVP, or if they are the primary features you want built next.

Possible interpretations:
1. They need to be built from scratch (new tables, new APIs, new UI).
2. They are out of scope for the current phase.
3. The system is meant to be flat (workspace-level only) and the prompt mentioning them was just a generic list.

My recommendation:
If you need multi-tenant or team-specific isolation, we should build a `teams` and `projects` table first, and migrate existing tasks to belong to a project.

Owner decision required:
**Do you want me to build the Projects and Teams features, or should we skip them for now?**

---

### Q2 — Notifications

What I found:
The prompt mentioned "Notifications", but there is no notification system in place (no schema, no push mechanics).

What is unclear:
Whether you want in-app notifications (bell icon), email notifications, or both.

Possible interpretations:
1. Implement a `notifications` table for in-app alerts (e.g., "Task Assigned", "New Comment").
2. Integrate an email service provider (e.g., Resend, SendGrid).

My recommendation:
Start with in-app notifications via a new database table and a bell icon in the `Navbar`.

Owner decision required:
**How should notifications be handled? In-app only, or with emails as well?**

---

### Q3 — File Attachments

What I found:
Currently, task submissions use a `submission_link` (a string URL field) rather than native file uploads.

What is unclear:
Is this intentional to save storage and rely on Google Drive / Figma, or do you need actual file uploads?

Possible interpretations:
1. Keep it as links only.
2. Implement S3 / Vercel Blob / AWS for native file uploads on tasks and comments.

My recommendation:
If links work for your workflow, keep it as is to save on cloud storage costs.

Owner decision required:
**Should we implement native file uploads, or keep relying on external links?**

---

### Q4 — Settings Page

What I found:
There is no Settings page for configuring profiles, passwords, or system-wide preferences.

What is unclear:
Whether this was intentionally left out for now.

Possible interpretations:
1. Build a `/settings` page for changing passwords and names.
2. Build an Admin settings page for configuring system variables (like time tracking limits).

My recommendation:
At minimum, a basic user profile settings page should be added so users can update their passwords securely.

Owner decision required:
**Should I build a Settings page next?**
