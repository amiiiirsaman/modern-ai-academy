const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function updateAdmin() {
  try {
    const result = await pool.query(
      'UPDATE users SET role = $1 WHERE email = $2',
      ['admin', 'admin@aiacademy.com']
    );
    console.log('Updated rows:', result.rowCount);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

updateAdmin();
