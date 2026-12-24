  import bcrypt from "bcrypt";
  import jwt from "jsonwebtoken";
  import { pool } from "../../../db";
  import { AppError } from "../../../errors/AppError";

  interface registerInput {
    email: string;
    password: string;
    name: string;
  }

  export const registerUser = async (data: registerInput) => {
    const { email, password, name } = data;

    // Find user
    const result = await pool.query(
      `SELECT id
      FROM users
      WHERE email = $1
      AND deleted_at IS NULL
      LIMIT 1`,
      [email],
    );

    const user = result.rows[0];

    if (user) {
      throw new AppError("email already exist", 409);
    }

    // Verify password
    const hashedPassword = await bcrypt.hash(password, 12);

    const writeUser = await pool.query(
      `INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, name, email`,
      [name, email, hashedPassword],
    );

    const newUser = writeUser.rows[0];

    // Generate JWT
    const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET!, {
      expiresIn: "1d",
    });

    // Return response
    return {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
      token,
    };
  };
