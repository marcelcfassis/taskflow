import { pool } from "./db.js";

const result = await pool.query("SELECT 1 as ok");
console.log(result.rows);
await pool.end();
