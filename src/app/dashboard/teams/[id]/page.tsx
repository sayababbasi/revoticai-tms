import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { teams, team_members, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { TeamDetailClient } from "./TeamDetailClient";

export const dynamic = "force-dynamic";

export default async function TeamDetailPage({ params }: { params: { id: string } }) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  // Fetch team details
  const [team] = await db
    .select()
    .from(teams)
    .where(eq(teams.id, params.id));

  if (!team) {
    redirect("/dashboard/teams");
  }

  // Fetch team members
  const members = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(team_members)
    .innerJoin(users, eq(users.id, team_members.user_id))
    .where(eq(team_members.team_id, params.id));

  const allUsers = await db.select({ id: users.id, name: users.name, role: users.role }).from(users);

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-[#FAFAF9]">
      <div className="flex-1 overflow-y-auto p-8">
        <TeamDetailClient 
          team={team} 
          initialMembers={members} 
          allUsers={allUsers}
          userRole={session.role}
        />
      </div>
    </div>
  );
}
