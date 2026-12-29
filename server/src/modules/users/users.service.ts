import { pool } from "../../db.js";

const USER_PUBLIC_FIELDS = `
  id,
  name,
  email,
  created_at,
  updated_at
`;

interface UserFilters {
  name?: string | undefined;
  email?: string | undefined;
  limit?: number | undefined;
  offset?: number | undefined;
}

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

const getUsers = async ({
  name,
  email,
  limit = 50,
  offset = 0,
}: UserFilters = {}) => {
  const safeLimit =
    typeof limit === "number" &&
    Number.isInteger(limit) &&
    limit > 0 &&
    limit <= 100
      ? limit
      : 50;
  const safeOffset =
    typeof offset === "number" && Number.isInteger(offset) && offset >= 0
      ? offset
      : 0;

  const searchName = name?.trim() || null;
  const searchEmail = email?.trim() || null;

  const result = await pool.query(
    `SELECT ${USER_PUBLIC_FIELDS}
     FROM users
     WHERE deleted_at IS NULL
       AND ($1::text IS NULL OR name ILIKE '%' || $1 || '%')
       AND ($2::text IS NULL OR email ILIKE '%' || $2 || '%')
     ORDER BY created_at DESC, id DESC
     LIMIT $3 OFFSET $4`,
    [searchName, searchEmail, safeLimit, safeOffset],
  );

  return result.rows;
};

export { getUserById, getUsers };
