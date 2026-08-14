import { NextResponse } from "next/server";
import { db } from "@/db";
import { teams, team_members, users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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
        }
      })
      .from(team_members)
      .innerJoin(users, eq(users.id, team_members.user_id));

    const teamsWithMembers = allTeams.map((t) => {
      const members = allMembers.filter((m) => m.team_id === t.id).map((m) => m.user);
      return {
        ...t,
        members,
      };
    });

    return NextResponse.json({ teams: teamsWithMembers });
  } catch (error) {
    console.error("Failed to fetch teams:", error);
    return NextResponse.json({ error: "Failed to fetch teams" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.role === "employee") {
    return NextResponse.json(
      { error: "Forbidden: Employees cannot create teams." },
      { status: 403 }
    );
  }

  try {
    const { name, member_ids } = await request.json();

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Team name is required" }, { status: 400 });
    }

    const [newTeam] = await db
      .insert(teams)
      .values({
        name: name.trim(),
        created_by: session.id,
      })
      .returning();

    if (Array.isArray(member_ids) && member_ids.length > 0) {
      await db.insert(team_members).values(
        member_ids.map((userId: string) => ({
          team_id: newTeam.id,
          user_id: userId,
        }))
      );
    }

    return NextResponse.json({ team: newTeam }, { status: 201 });
  } catch (error) {
    console.error("Failed to create team:", error);
    return NextResponse.json({ error: "Failed to create team" }, { status: 500 });
  }
}
