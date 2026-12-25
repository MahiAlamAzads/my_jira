import { Request, Response } from "express";
import { loginUser } from "./login.service.js";
import { sendSuccess, sendError } from "../../../utils/apiResponse.js";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, {
      statusCode: 400,
      message: "Email and password are required",
    });
  }

  const result = await loginUser({ email, password });

  return sendSuccess(res, {
    message: "Login successful",
    data: result,
  });
};
