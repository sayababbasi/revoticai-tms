import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env" });

const sql = neon(process.env.DATABASE_URL!);

async function main() {
  try {
    console.log("Running manual migration...");

    // Create ENUM
    await sql`
      DO $$ BEGIN
        CREATE TYPE "public"."project_status" AS ENUM('planning', 'in_progress', 'on_hold', 'completed', 'at_risk');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `;
    console.log("Enum created.");

    // Create Projects
    await sql`
      CREATE TABLE IF NOT EXISTS "projects" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
        "name" text NOT NULL,
        "type_description" text,
        "status" "project_status" DEFAULT 'planning' NOT NULL,
        "due_date" timestamp,
        "created_by" uuid NOT NULL,
        "created_at" timestamp DEFAULT now() NOT NULL,
        "updated_at" timestamp DEFAULT now() NOT NULL,
        CONSTRAINT "projects_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action
      );
    `;
    console.log("Projects table created.");

    // Add project_id to tasks
    await sql`
      ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "project_id" uuid;
    `;
    await sql`
      DO $$ BEGIN
        ALTER TABLE "tasks" ADD CONSTRAINT "tasks_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `;
    console.log("Tasks updated.");

    // Create Teams
    await sql`
      CREATE TABLE IF NOT EXISTS "teams" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
        "name" text NOT NULL,
        "created_by" uuid NOT NULL,
        "created_at" timestamp DEFAULT now() NOT NULL,
        CONSTRAINT "teams_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action
      );
    `;
    console.log("Teams table created.");

    // Create Team Members
    await sql`
      CREATE TABLE IF NOT EXISTS "team_members" (
        "team_id" uuid NOT NULL,
        "user_id" uuid NOT NULL,
        CONSTRAINT "team_members_team_id_user_id_pk" PRIMARY KEY("team_id","user_id"),
        CONSTRAINT "team_members_team_id_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."teams"("id") ON DELETE cascade ON UPDATE no action,
        CONSTRAINT "team_members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action
      );
    `;
    console.log("Team_members table created.");

    // Create Team Messages
    await sql`
      CREATE TABLE IF NOT EXISTS "team_messages" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
        "sender_id" uuid NOT NULL,
        "team_id" uuid NOT NULL,
        "content" text NOT NULL,
        "created_at" timestamp DEFAULT now() NOT NULL,
        CONSTRAINT "team_messages_sender_id_users_id_fk" FOREIGN KEY ("sender_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action,
        CONSTRAINT "team_messages_team_id_teams_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."teams"("id") ON DELETE cascade ON UPDATE no action
      );
    `;
    console.log("Team_messages table created.");

    console.log("Migration successful!");
  } catch (err) {
    console.error("Migration failed:", err);
  }
}

main();
