import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../../db.js";
import { AppError } from "../../../errors/AppError.js";

interface LoginInput {
  email: string;
  password: string;
}

export const loginUser = async (data: LoginInput) => {
  const { email, password } = data;

  // Find user
  const result = await pool.query(
    `SELECT id, name, email, password
     FROM users
     WHERE email = $1
     AND deleted_at IS NULL
     LIMIT 1`,
    [email],
  );

  const user = result.rows[0];

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Verify password
  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Generate JWT
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET || "12345678",
    {
      expiresIn: "1d",
    },
  );

  // Return response
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token,
  };
};
