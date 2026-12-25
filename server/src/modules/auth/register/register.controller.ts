import { Request, Response } from "express";
import { registerUser } from "./register.service.js";
import { sendSuccess, sendError } from "../../../utils/apiResponse.js";

export const register = async (req: Request, res: Response) => {
  const { email, password, name, username } = req.body;
  // trying to find the bug which prevent the api to succeed
  console.log(req.body);
  if (!email || !password || !name || !username) {
    return sendError(res, {
      statusCode: 400,
      message: "Email ,password and name are required",
    });
  }

  const result = await registerUser({ name, email, password, username });
  return sendSuccess(res, {
    message: "Login successful",
    data: result,
  });
};
