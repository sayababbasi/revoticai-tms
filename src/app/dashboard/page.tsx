import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { fetchTasksForUser } from "@/lib/tasks";
import { db } from "@/db";
import { users, projects, tasks, teams, team_members } from "@/db/schema";
import { DashboardClient } from "./DashboardClient";
import { eq, sql, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Fetch tasks with query-level RBAC
  const userTasks = await fetchTasksForUser(session);

  // Fetch user list
  const allUsers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(users);

  // Fetch projects and calculate progress
  const projectsData = await db
    .select({
      id: projects.id,
      name: projects.name,
      type_description: projects.type_description,
      status: projects.status,
      due_date: projects.due_date,
      created_by: projects.created_by,
      total_tasks: sql<number>`count(${tasks.id})::int`,
      completed_tasks: sql<number>`sum(case when ${tasks.status} = 'done' then 1 else 0 end)::int`,
    })
    .from(projects)
    .leftJoin(tasks, eq(tasks.project_id, projects.id))
    .groupBy(projects.id)
    .orderBy(desc(projects.created_at));

  const projectsWithProgress = projectsData.map((p) => {
    const total = p.total_tasks || 0;
    const completed = p.completed_tasks || 0;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return {
      id: p.id,
      name: p.name,
      type_description: p.type_description,
      status: p.status,
      due_date: p.due_date,
      progress,
    };
  });

  // Fetch teams and their members
  const allTeams = await db
    .select({
      id: teams.id,
      name: teams.name,
      created_at: teams.created_at,
    })
    .from(teams)
    .orderBy(desc(teams.created_at));

  const allMembers = await db
    .select({
      team_id: team_members.team_id,
      user: {
        id: users.id,
        name: users.name,
        email: users.email,
      },
    })
    .from(team_members)
    .innerJoin(users, eq(users.id, team_members.user_id));

  const teamsWithMembers = allTeams.map((t) => {
    const members = allMembers.filter((m) => m.team_id === t.id).map((m) => m.user);
    return {
      id: t.id,
      name: t.name,
      members,
    };
  });

  return (
    <DashboardClient
      user={session}
      initialTasks={userTasks}
      allUsers={allUsers}
      initialProjects={projectsWithProgress}
      initialTeams={teamsWithMembers}
    />
  );
}
