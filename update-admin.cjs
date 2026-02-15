const{Pool}=require("pg");
new Pool({connectionString:process.env.DATABASE_URL})
  .query("UPDATE users SET role=$1 WHERE email=$2",["admin","admin@aiacademy.com"])
  .then(r=>console.log("Rows updated:",r.rowCount))
  .catch(e=>console.error(e))
  .finally(()=>process.exit(0));
