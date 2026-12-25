import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../../db.js";
import { AppError } from "../../../errors/AppError.js";

interface registerInput {
  email: string;
  password: string;
  name: string;
  username: string;
}

export const registerUser = async (data: registerInput) => {
  const { email, password, name, username } = data;
  console.log(":1:");
  // Find user
  const result = await pool.query(
    `SELECT id
      FROM users
      WHERE email = $1
      AND deleted_at IS NULL
      LIMIT 1`,
    [email],
  );
  console.log(":2:");

  const user = result.rows[0];

  if (user) {
    throw new AppError("email already exist", 409);
  }
  console.log(":3:");
  // Verify password
  const hashedPassword = await bcrypt.hash(password, 12);
  console.log(":4:");

  const writeUser = await pool.query(
    `INSERT INTO users (name, email, password, username)
  VALUES ($1, $2, $3, $4)
  RETURNING id, name, email, username`,
    [name, email, hashedPassword, username],
  );
  console.log(":5:");

  const newUser = writeUser.rows[0];

  // Generate JWT
  const token = jwt.sign(
    { userId: newUser.id },
    process.env.JWT_SECRET || "12345678",
    {
      expiresIn: "1d",
    },
  );

  // Return response
  return {
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      username: newUser.username,
    },
    token,
  };
};
