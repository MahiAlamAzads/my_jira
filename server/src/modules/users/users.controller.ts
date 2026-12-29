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
  const { name, email, limit, offset } = req.query;
  const users = await getUsers({
    name: name as string,
    email: email as string,
    limit: limit ? parseInt(limit as string, 10) : undefined,
    offset: offset ? parseInt(offset as string, 10) : undefined,
  });
  if (users.length === 0) {
    return sendSuccess(res, {
      message: "Users retrieved successfully",
      data: [],
    });
  }

  return sendSuccess(res, {
    message: "Users retrieved successfully",
    data: users,
  });
};
