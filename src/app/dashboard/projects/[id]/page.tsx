import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { projects, tasks, task_assignees, users } from "@/db/schema";
import { eq, sql, inArray } from "drizzle-orm";
import { ProjectDetailClient } from "./ProjectDetailClient";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Fetch project details
  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, params.id));

  if (!project) {
    redirect("/dashboard/projects");
  }

  // Fetch tasks
  const projectTasks = await db
    .select()
    .from(tasks)
    .where(eq(tasks.project_id, params.id));

  // Fetch members assigned to those tasks
  let members = [];
  if (projectTasks.length > 0) {
    const taskIds = projectTasks.map((t) => t.id);
    const assignees = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      })
      .from(task_assignees)
      .innerJoin(users, eq(users.id, task_assignees.user_id))
      .where(inArray(task_assignees.task_id, taskIds));
    
    // deduplicate members
    const uniqueMap = new Map();
    assignees.forEach(a => uniqueMap.set(a.id, a));
    members = Array.from(uniqueMap.values());
  }

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-y-auto p-8">
        <ProjectDetailClient 
          project={project} 
          tasks={projectTasks} 
          members={members}
          userRole={session.role}
        />
      </div>
    </div>
  );
}
