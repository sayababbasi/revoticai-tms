import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";
dotenv.config();

const sql = neon(process.env.DATABASE_URL!);

async function main() {
  try {
    const res = await sql`SELECT column_name FROM information_schema.columns WHERE table_name = 'tasks'`;
    console.log("Columns in tasks table:", res.map(r => r.column_name));
  } catch (err) {
    console.error(err);
  }
}
main();
