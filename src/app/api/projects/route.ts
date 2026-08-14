import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, tasks } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, sql, desc } from "drizzle-orm";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Fetch projects and calculate task progress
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

    return NextResponse.json({ projects: projectsWithProgress });
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.role === "employee") {
    return NextResponse.json(
      { error: "Forbidden: Employees cannot create projects." },
      { status: 403 }
    );
  }

  try {
    const { name, type_description, status, due_date } = await request.json();

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Project name is required" }, { status: 400 });
    }

    const [newProject] = await db
      .insert(projects)
      .values({
        name: name.trim(),
        type_description: type_description || null,
        status: status || "planning",
        due_date: due_date ? new Date(due_date) : null,
        created_by: session.id,
      })
      .returning();

    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
