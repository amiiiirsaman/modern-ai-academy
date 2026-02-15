import { Pool } from "pg";
import bcrypt from "bcryptjs";
import 'dotenv/config';

async function seed() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    console.log("🌱 Seeding database...");

    // Hash passwords
    const adminPassword = await bcrypt.hash("Admin@2026!", 12);
    const userPassword = await bcrypt.hash("User@2026!", 12);

    // Create super_admin user
    await pool.query(`
      INSERT INTO users (email, username, password, name, role, subscription_status, selected_tracks, email_verified)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT (email) DO UPDATE SET password = $3, role = $5, name = $4
    `, [
      "admin@aiacademy.com",
      "superadmin",
      adminPassword,
      "Super Admin",
      "super_admin",
      "active",
      JSON.stringify(["genai", "agentic", "ml", "executive"]),
      true,
    ]);
    console.log("✅ Super admin created: admin@aiacademy.com / Admin@2026!");

    // Create regular user
    await pool.query(`
      INSERT INTO users (email, username, password, name, role, subscription_status, selected_tracks, email_verified)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT (email) DO UPDATE SET password = $3, role = $5, name = $4
    `, [
      "user@aiacademy.com",
      "testuser",
      userPassword,
      "Test User",
      "user",
      "free",
      JSON.stringify(["genai"]),
      true,
    ]);
    console.log("✅ Regular user created: user@aiacademy.com / User@2026!");

    // Create content_manager user
    await pool.query(`
      INSERT INTO users (email, username, password, name, role, subscription_status, selected_tracks, email_verified)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT (email) DO UPDATE SET password = $3, role = $5, name = $4
    `, [
      "content@aiacademy.com",
      "contentmgr",
      await bcrypt.hash("Content@2026!", 12),
      "Content Manager",
      "content_manager",
      "active",
      JSON.stringify(["genai", "agentic"]),
      true,
    ]);
    console.log("✅ Content manager created: content@aiacademy.com / Content@2026!");

    console.log("\n🎉 Seeding complete!");
    console.log("\n📋 Login Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Super Admin:      admin@aiacademy.com    / Admin@2026!");
    console.log("Regular User:     user@aiacademy.com     / User@2026!");
    console.log("Content Manager:  content@aiacademy.com  / Content@2026!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    throw error;
  } finally {
    await pool.end();
  }
}

seed();
