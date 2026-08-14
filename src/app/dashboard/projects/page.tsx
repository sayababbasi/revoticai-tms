import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { projects, tasks } from "@/db/schema";
import { eq, sql, desc } from "drizzle-orm";
import { ProjectsClient } from "./ProjectsClient";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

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
      ...p,
      progress,
    };
  });

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-y-auto p-8">
        <ProjectsClient initialProjects={projectsWithProgress} userRole={session.role} />
      </div>
    </div>
  );
}