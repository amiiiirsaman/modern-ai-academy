import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@shared/schema";
import 'dotenv/config';

// Create PostgreSQL connection pool with SSL support for AWS RDS
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' && process.env.PGSSLMODE !== 'disable' ? {
    rejectUnauthorized: false // Required for AWS RDS connections
  } : undefined,
});

// Create Drizzle ORM instance
export const db = drizzle(pool, { schema });

// Test connection function
export async function testConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
    console.log('✅ Database connection successful');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

/** Idempotent schema additions, run on every start so local and production need no manual migration. */
export async function ensureSchema(): Promise<void> {
  // A brand-new database has no base tables yet (they come from `drizzle-kit push`); skip rather than crash-loop.
  const { rows } = await pool.query(`SELECT to_regclass('public.users') IS NOT NULL AS ok`);
  if (!rows[0]?.ok) {
    console.warn("[schema] users table missing: run the base schema first (see deploy/lightsail/README.md). Skipping additions.");
    return;
  }
  await pool.query(`
    ALTER TABLE users ADD COLUMN IF NOT EXISTS approval_status varchar(20) NOT NULL DEFAULT 'approved';
    CREATE TABLE IF NOT EXISTS page_marks (
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      route varchar(200) NOT NULL,
      reviewed boolean NOT NULL DEFAULT false,
      reviewed_at timestamp,
      flagged boolean NOT NULL DEFAULT false,
      flag_note text,
      flagged_at timestamp,
      updated_at timestamp NOT NULL DEFAULT now(),
      PRIMARY KEY (user_id, route)
    );
  `);
}

export { pool };
