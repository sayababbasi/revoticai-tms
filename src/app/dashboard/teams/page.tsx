import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { teams, team_members, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { TeamsClient } from "./TeamsClient";

export const dynamic = "force-dynamic";

export default async function TeamsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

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
        role: users.role,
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

  const allUsers = await db.select({ id: users.id, name: users.name, role: users.role }).from(users);

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-y-auto p-8">
        <TeamsClient initialTeams={teamsWithMembers} allUsers={allUsers} userRole={session.role} />
      </div>
    </div>
  );
}