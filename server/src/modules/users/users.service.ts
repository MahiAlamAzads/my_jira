import { pool } from "../../db.js";

const USER_PUBLIC_FIELDS = `id, name, email, created_at, updated_at`;

const getUserById = async (userId: string) => {
  const result = await pool.query(
    `SELECT ${USER_PUBLIC_FIELDS}
     FROM users
     WHERE id = $1
       AND deleted_at IS NULL
     LIMIT 1`,
    [userId],
  );

  return result.rows[0] ?? null;
};

const getAllUsers = async (limit = 50, offset = 0) => {
  const result = await pool.query(
    `SELECT ${USER_PUBLIC_FIELDS}
     FROM users
     WHERE deleted_at IS NULL
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset],
  );

  return result.rows;
};

export { getUserById, getAllUsers };
