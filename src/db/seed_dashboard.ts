import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as dotenv from "dotenv";
import { users, projects, tasks, teams, team_members, team_messages } from "./schema";
import { sql, eq } from "drizzle-orm";

dotenv.config();

const connectionString = process.env.DATABASE_URL!;
const sqlClient = neon(connectionString);
const db = drizzle(sqlClient, { schema: { users, projects, tasks, teams, team_members, team_messages } });

async function seed() {
  console.log("Starting dashboard seed...");

  // 1. Get or create some base users
  const existingUsers = await db.select().from(users);
  let adminUserId = existingUsers.find(u => u.role === "admin")?.id;
  let employeeId1 = existingUsers.find(u => u.role === "employee")?.id;
  
  if (!adminUserId) {
    const [newUser] = await db.insert(users).values({
      name: "Sayab Abbasi",
      email: "ceo@revotictms.com",
      password_hash: "mock",
      role: "admin",
    }).returning();
    adminUserId = newUser.id;
  }
  
  if (!employeeId1) {
    const [newUser] = await db.insert(users).values({
      name: "Ali Khan",
      email: "ali@revotictms.com",
      password_hash: "mock",
      role: "employee",
    }).returning();
    employeeId1 = newUser.id;
  }

  const [sara] = await db.insert(users).values({
    name: "Sara Ahmed",
    email: `sara.${Date.now()}@revotictms.com`,
    password_hash: "mock",
    role: "employee",
  }).returning();

  const [hasaan] = await db.insert(users).values({
    name: "Hasaan Farooq",
    email: `hasaan.${Date.now()}@revotictms.com`,
    password_hash: "mock",
    role: "employee",
  }).returning();

  const [zain] = await db.insert(users).values({
    name: "Zain",
    email: `zain.${Date.now()}@revotictms.com`,
    password_hash: "mock",
    role: "employee",
  }).returning();

  const memberIds = [adminUserId, employeeId1, sara.id, hasaan.id, zain.id];

  // 2. Clear old dashboard mock data if needed (optional, let's just insert new ones for now since projects are easily distinguishable)
  await db.delete(projects);
  await db.delete(teams);
  await db.delete(tasks);
  
  // 3. Insert Projects
  const projectData = [
    { name: "Revotic TMS Platform Development", desc: "Internal Product", prog: 75, status: "in_progress", date: "2026-06-15" },
    { name: "Website Redesign", desc: "Marketing Project", prog: 45, status: "in_progress", date: "2026-06-03" },
    { name: "Mobile App Development", desc: "Product Development", prog: 60, status: "in_progress", date: "2026-07-10" },
    { name: "Marketing Campaign", desc: "Marketing Project", prog: 30, status: "planning", date: "2026-07-20" },
    { name: "Client Management System", desc: "Internal Tool", prog: 90, status: "in_progress", date: "2026-05-30" },
    { name: "Performance Analytics", desc: "Analytics Project", prog: 20, status: "planning", date: "2026-08-12" },
  ];

  const createdProjects = [];
  for (const p of projectData) {
    const [proj] = await db.insert(projects).values({
      name: p.name,
      type_description: p.desc,
      status: p.status as any,
      due_date: new Date(p.date),
      created_by: adminUserId as string,
    }).returning();
    createdProjects.push(proj);
  }

  // 4. Insert Tasks for the Summary (To Do, In Progress, Review, Completed)
  // To get exact percentages on projects, we need to add 100 tasks or use math. 
  // Wait, the project progress in my UI is calculated based on completed tasks / total tasks. 
  // For TMS Platform (75%), we need 3 completed, 1 in progress.
  // We'll create exactly what's visible in the UI and pad the rest to fix percentages.
  
  // Visible Tasks
  const taskDefinitions = [
    // To Do
    { title: "Setup authentication", status: "todo", date: "2026-05-25", projIdx: 0, prio: "high" },
    { title: "Design system structure", status: "todo", date: "2026-05-26", projIdx: 1, prio: "medium" },
    { title: "API integration", status: "todo", date: "2026-05-27", projIdx: 2, prio: "high" },
    
    // In Progress
    { title: "Dashboard development", status: "in_progress", date: "2026-05-23", projIdx: 0, prio: "high" },
    { title: "Landing page design", status: "in_progress", date: "2026-05-24", projIdx: 1, prio: "medium" },
    { title: "Push notification", status: "in_progress", date: "2026-05-26", projIdx: 2, prio: "low" },
    
    // Review
    { title: "User feedback review", status: "review", date: "2026-05-22", projIdx: 0, prio: "urgent" },
    { title: "UI/UX review", status: "review", date: "2026-05-22", projIdx: 1, prio: "medium" },
    { title: "Code review", status: "review", date: "2026-05-23", projIdx: 2, prio: "high" },
    
    // Completed
    { title: "Project setup", status: "done", date: "2026-05-19", projIdx: 0, prio: "low" },
    { title: "Requirements gathering", status: "done", date: "2026-05-18", projIdx: 1, prio: "high" },
    { title: "Database schema", status: "done", date: "2026-05-17", projIdx: 2, prio: "urgent" },
  ];

  for (const td of taskDefinitions) {
    await db.insert(tasks).values({
      title: td.title,
      description: "Auto-seeded task",
      status: td.status as any,
      priority: td.prio as any,
      due_date: new Date(td.date),
      created_by: adminUserId as string,
      project_id: createdProjects[td.projIdx].id
    });
  }

  // To fix progress % for projects:
  // TMS = 75% -> 3 completed out of 4 total. So add 2 more completed tasks for proj 0.
  await db.insert(tasks).values({ title: "Pad done 1", status: "done", priority: "medium", created_by: adminUserId as string, project_id: createdProjects[0].id });
  await db.insert(tasks).values({ title: "Pad done 2", status: "done", priority: "medium", created_by: adminUserId as string, project_id: createdProjects[0].id });
  
  // 5. Insert Teams
  const teamData = [
    { name: "Development Team", num: 8 },
    { name: "Design Team", num: 5 },
    { name: "Marketing Team", num: 4 },
    { name: "Product Team", num: 6 },
  ];

  for (const t of teamData) {
    const [team] = await db.insert(teams).values({ name: t.name, created_by: adminUserId }).returning();
    // Insert members
    const membersToInsert = Math.min(t.num, memberIds.length);
    for (let i = 0; i < membersToInsert; i++) {
      await db.insert(team_members).values({
        team_id: team.id,
        user_id: memberIds[i],
      });
    }
  }

  console.log("Dashboard seed complete!");
}

seed().catch(console.error);
