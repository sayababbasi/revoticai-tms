import { NextResponse } from "next/server";
import { db } from "@/db";
import { chat_groups, chat_group_members, users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Get all groups the user is a member of
    const memberships = await db
      .select({
        id: chat_groups.id,
        name: chat_groups.name,
      })
      .from(chat_group_members)
      .innerJoin(chat_groups, eq(chat_group_members.group_id, chat_groups.id))
      .where(eq(chat_group_members.user_id, session.id));

    return NextResponse.json({ groups: memberships });
  } catch (error) {
    console.error("Fetch groups error:", error);
    return NextResponse.json({ error: "Failed to fetch groups" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, memberIds } = await request.json();

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Group name is required" }, { status: 400 });
    }

    // Insert the group
    const [newGroup] = await db.insert(chat_groups).values({
      name: name.trim(),
      created_by: session.id
    }).returning();

    // Insert members (including creator)
    const allMembers = new Set([session.id, ...(memberIds || [])]);
    
    for (const userId of Array.from(allMembers)) {
      // Basic check if user exists could be added, but relying on foreign key constraint
      await db.insert(chat_group_members).values({
        group_id: newGroup.id,
        user_id: userId as string
      });
    }

    return NextResponse.json({ group: newGroup }, { status: 201 });
  } catch (error) {
    console.error("Create group error:", error);
    return NextResponse.json({ error: "Failed to create group" }, { status: 500 });
  }
}
