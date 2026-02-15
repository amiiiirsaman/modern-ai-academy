const { Pool } = require("pg");
const bcrypt = require("bcrypt");

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adminPassword = await bcrypt.hash("Admin@2026!", 12);
  
  try {
    await pool.query(
      `INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING`,
      ["admin@aiacademy.com", adminPassword, "Super Admin", "admin"]
    );
    console.log("Admin user created: admin@aiacademy.com / Admin@2026!");
  } catch (e) {
    console.error(e);
  } finally {
    await pool.end();
  }
}

seed();
