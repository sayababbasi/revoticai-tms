import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config({ path: '.env' });

async function migrate() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
  }

  const sql = neon(process.env.DATABASE_URL);
  
  const migrationPath = path.join(process.cwd(), 'drizzle', '0001_red_stone_men.sql');
  const migrationSql = fs.readFileSync(migrationPath, 'utf8');

  // Split statements by statement-breakpoint
  const statements = migrationSql.split('--> statement-breakpoint').map(s => s.trim()).filter(s => s.length > 0);

  console.log(`Found ${statements.length} statements to execute.`);

  for (let i = 0; i < statements.length; i++) {
    try {
      console.log(`Executing statement ${i + 1}/${statements.length}...`);
      await sql(statements[i]);
    } catch (e: any) {
      console.error(`Error executing statement ${i + 1}:`, e.message);
    }
  }

  console.log('Migration execution finished.');
}

migrate().catch(console.error);
