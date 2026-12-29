import { Request, Response } from "express";
import { AuthRequest } from "../../types/auth.js";
import { getUsers, getUserById } from "./users.service.js";
import { sendError, sendSuccess } from "../../utils/apiResponse.js";

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return sendError(res, {
      statusCode: 401,
      message: "Unauthorized",
    });
  }

  const user = await getUserById(userId);
  if (!user) {
    return sendError(res, {
      statusCode: 404,
      message: "User not found",
    });
  }

  return sendSuccess(res, {
    message: "User profile retrieved successfully",
    data: user,
  });
};

export const findUserById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const userId = req.params?.id;

  const user = await getUserById(userId);
  if (!user) {
    return sendError(res, {
      statusCode: 401,
      message: "User not found",
    });
  }

  return sendSuccess(res, {
    message: "User profile retrieved successfully",
    data: user,
  });
};

export const findAllUsers = async (req: Request, res: Response) => {
  const name = typeof req.query.name === "string" ? req.query.name : undefined;
  const email =
    typeof req.query.email === "string" ? req.query.email : undefined;
  const limit =
    typeof req.query.limit === "string" ? Number(req.query.limit) : undefined;
  const offset =
    typeof req.query.offset === "string" ? Number(req.query.offset) : undefined;
  const users = await getUsers({
    name,
    email,
    limit,
    offset,
  });

  return sendSuccess(res, {
    message: "Users retrieved successfully",
    data: users,
  });
};
