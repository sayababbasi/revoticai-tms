import { NextResponse } from "next/server";
import { db } from "@/db";
import { 
  messages, 
  users, 
  team_messages, 
  company_messages, 
  project_messages, 
  chat_group_messages,
  chat_group_members,
  chat_groups 
} from "@/db/schema";
import { getSession, isValidUUID, MAX_MESSAGE_LENGTH } from "@/lib/auth";
import { eq, or, and, asc } from "drizzle-orm";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type"); // "company", "project", "team", "direct", "group"
  const id = searchParams.get("id"); // ID associated with the type (except for company)

  try {
    if (type === "company") {
      const chatMessages = await db
        .select({
          id: company_messages.id,
          sender_id: company_messages.sender_id,
          content: company_messages.content,
          created_at: company_messages.created_at,
          sender: { id: users.id, name: users.name, role: users.role },
        })
        .from(company_messages)
        .innerJoin(users, eq(company_messages.sender_id, users.id))
        .orderBy(asc(company_messages.created_at));
      return NextResponse.json({ messages: chatMessages });
    }

    if (type === "project" && id && isValidUUID(id)) {
      const chatMessages = await db
        .select({
          id: project_messages.id,
          sender_id: project_messages.sender_id,
          project_id: project_messages.project_id,
          content: project_messages.content,
          created_at: project_messages.created_at,
          sender: { id: users.id, name: users.name, role: users.role },
        })
        .from(project_messages)
        .innerJoin(users, eq(project_messages.sender_id, users.id))
        .where(eq(project_messages.project_id, id))
        .orderBy(asc(project_messages.created_at));
      return NextResponse.json({ messages: chatMessages });
    }

    if (type === "team" && id && isValidUUID(id)) {
      const chatMessages = await db
        .select({
          id: team_messages.id,
          sender_id: team_messages.sender_id,
          team_id: team_messages.team_id,
          content: team_messages.content,
          created_at: team_messages.created_at,
          sender: { id: users.id, name: users.name, role: users.role },
        })
        .from(team_messages)
        .innerJoin(users, eq(team_messages.sender_id, users.id))
        .where(eq(team_messages.team_id, id))
        .orderBy(asc(team_messages.created_at));
      return NextResponse.json({ messages: chatMessages });
    }

    if (type === "direct" && id && isValidUUID(id)) {
      const chatMessages = await db
        .select({
          id: messages.id,
          sender_id: messages.sender_id,
          receiver_id: messages.receiver_id,
          content: messages.content,
          created_at: messages.created_at,
          sender: { id: users.id, name: users.name, role: users.role },
        })
        .from(messages)
        .innerJoin(users, eq(messages.sender_id, users.id))
        .where(
          or(
            and(eq(messages.sender_id, session.id), eq(messages.receiver_id, id)),
            and(eq(messages.sender_id, id), eq(messages.receiver_id, session.id))
          )
        )
        .orderBy(asc(messages.created_at));
      return NextResponse.json({ messages: chatMessages });
    }

    if (type === "group" && id && isValidUUID(id)) {
      // Verify user is in group
      const [membership] = await db
        .select()
        .from(chat_group_members)
        .where(and(eq(chat_group_members.group_id, id), eq(chat_group_members.user_id, session.id)));
      
      if (!membership) return NextResponse.json({ error: "Access denied to this group" }, { status: 403 });

      const chatMessages = await db
        .select({
          id: chat_group_messages.id,
          sender_id: chat_group_messages.sender_id,
          group_id: chat_group_messages.group_id,
          content: chat_group_messages.content,
          created_at: chat_group_messages.created_at,
          sender: { id: users.id, name: users.name, role: users.role },
        })
        .from(chat_group_messages)
        .innerJoin(users, eq(chat_group_messages.sender_id, users.id))
        .where(eq(chat_group_messages.group_id, id))
        .orderBy(asc(chat_group_messages.created_at));
      return NextResponse.json({ messages: chatMessages });
    }

    // Default: fetch contacts
    let contactsQuery;
    if (session.role === "employee") {
      contactsQuery = await db.select({ id: users.id, name: users.name, email: users.email, role: users.role })
        .from(users).where(or(eq(users.role, "admin"), eq(users.role, "manager")));
    } else {
      contactsQuery = await db.select({ id: users.id, name: users.name, email: users.email, role: users.role }).from(users);
    }
    const filteredContacts = contactsQuery.filter((u) => u.id !== session.id);
    return NextResponse.json({ contacts: filteredContacts });

  } catch (error: any) {
    console.error("Messages fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { type, id, content } = await request.json(); // type: company, project, team, direct, group

    if (!type || !["company", "project", "team", "direct", "group"].includes(type)) {
      return NextResponse.json({ error: "Valid chat type required" }, { status: 400 });
    }
    if (type !== "company" && (!id || !isValidUUID(id))) {
      return NextResponse.json({ error: "Valid ID required for this chat type" }, { status: 400 });
    }
    if (!content || typeof content !== "string" || !content.trim()) {
      return NextResponse.json({ error: "Message content is required" }, { status: 400 });
    }
    if (content.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json({ error: `Message exceeds ${MAX_MESSAGE_LENGTH} character limit` }, { status: 400 });
    }

    // Insert according to type
    let newMessageObj;

    if (type === "company") {
      const [inserted] = await db.insert(company_messages).values({ sender_id: session.id, content: content.trim() }).returning();
      newMessageObj = inserted;
    } 
    else if (type === "project") {
      const [inserted] = await db.insert(project_messages).values({ sender_id: session.id, project_id: id, content: content.trim() }).returning();
      newMessageObj = inserted;
    }
    else if (type === "team") {
      const [inserted] = await db.insert(team_messages).values({ sender_id: session.id, team_id: id, content: content.trim() }).returning();
      newMessageObj = inserted;
    }
    else if (type === "direct") {
      if (id === session.id) return NextResponse.json({ error: "Cannot send messages to yourself" }, { status: 400 });
      const [receiver] = await db.select({ id: users.id }).from(users).where(eq(users.id, id));
      if (!receiver) return NextResponse.json({ error: "Recipient not found" }, { status: 404 });
      const [inserted] = await db.insert(messages).values({ sender_id: session.id, receiver_id: id, content: content.trim() }).returning();
      newMessageObj = inserted;
    }
    else if (type === "group") {
      const [membership] = await db.select().from(chat_group_members).where(and(eq(chat_group_members.group_id, id), eq(chat_group_members.user_id, session.id)));
      if (!membership) return NextResponse.json({ error: "Access denied" }, { status: 403 });
      const [inserted] = await db.insert(chat_group_messages).values({ sender_id: session.id, group_id: id, content: content.trim() }).returning();
      newMessageObj = inserted;
    }

    // Fetch sender info to return back
    const [sender] = await db.select({ id: users.id, name: users.name, role: users.role }).from(users).where(eq(users.id, session.id));

    return NextResponse.json({ message: { ...newMessageObj, sender } }, { status: 201 });
  } catch (error: any) {
    console.error("Message send error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
