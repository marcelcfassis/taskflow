import { pool } from "../db.js";

export async function createDeliverable(
  title: string,
  description: string | null,
) {
  const result = await pool.query(
    `INSERT INTO deliverables (title, description)
     VALUES ($1, $2)
     RETURNING id, title, description, status, created_at, updated_at`,
    [title, description],
  );
  return result.rows[0];
}

export async function listDeliverables() {
  const result = await pool.query(
    `SELECT id, title, description, status, created_at, updated_at
     FROM deliverables
     ORDER BY created_at DESC`,
  );

  return result.rows;
}
