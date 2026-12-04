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

export async function updateDeliverableStatus(id: string, status: string) {
  const result = await pool.query(
    `UPDATE deliverables
     SET status = $2, updated_at = now()
     WHERE id = $1
     RETURNING id, title, description, status, created_at, updated_at`,
    [id, status],
  );
  return result.rows[0] ?? null;
}
