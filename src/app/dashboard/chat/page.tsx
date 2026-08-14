import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users, teams, team_members, projects, chat_groups, chat_group_members } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { ChatPageClient } from "./ChatPageClient";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Fetch user list
  const allUsers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(users);

  // Fetch teams and their members
  const allTeams = await db
    .select({
      id: teams.id,
      name: teams.name,
      created_at: teams.created_at,
    })
    .from(teams)
    .orderBy(desc(teams.created_at));

  const allTeamMembers = await db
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
    const members = allTeamMembers.filter((m) => m.team_id === t.id).map((m) => m.user);
    return {
      id: t.id,
      name: t.name,
      members,
    };
  });

  // Fetch projects
  const allProjects = await db
    .select({
      id: projects.id,
      name: projects.name,
    })
    .from(projects)
    .orderBy(desc(projects.created_at));

  // Fetch user's ad-hoc groups
  const userGroups = await db
    .select({
      id: chat_groups.id,
      name: chat_groups.name,
    })
    .from(chat_group_members)
    .innerJoin(chat_groups, eq(chat_group_members.group_id, chat_groups.id))
    .where(eq(chat_group_members.user_id, session.id))
    .orderBy(desc(chat_groups.created_at));

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-hidden p-0 w-full">
        <ChatPageClient 
          currentUser={session} 
          allUsers={allUsers} 
          teams={teamsWithMembers} 
          projects={allProjects}
          initialGroups={userGroups}
        />
      </div>
    </div>
  );
}
