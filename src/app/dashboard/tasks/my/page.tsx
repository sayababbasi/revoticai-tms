import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { fetchTasksForUser } from "@/lib/tasks";
import { db } from "@/db";
import { users, projects } from "@/db/schema";
import { TasksClient } from "../all/TasksClient";

export const dynamic = "force-dynamic";

export default async function MyTasksPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const allUserTasks = await fetchTasksForUser(session);
  // Filter out only tasks where the user is an assignee
  const myTasks = allUserTasks.filter((t: any) => 
    t.assignees && t.assignees.some((a: any) => a.id === session.id)
  );

  const allUsers = await db.select({ id: users.id, name: users.name, role: users.role }).from(users);
  const allProjects = await db.select({ id: projects.id, name: projects.name }).from(projects);

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-y-auto p-8">
        <TasksClient 
          initialTasks={myTasks} 
          allUsers={allUsers}
          allProjects={allProjects}
          userRole={session.role} 
        />
      </div>
    </div>
  );
}