import type { ErrorRequestHandler } from "express";
import { sendError } from "../utils/apiResponse.js";

type HttpError = Error & { status?: number; statusCode?: number };

export const errorHandler: ErrorRequestHandler = (error: HttpError, _req, res, _next) => {
  const statusCode = error.statusCode ?? error.status ?? 500;
  const safeStatusCode = statusCode >= 400 && statusCode < 600 ? statusCode : 500;

  if (safeStatusCode >= 500) {
    console.error("Unhandled request error:", error);
  }

  return sendError(res, {
    statusCode: safeStatusCode,
    message:
      safeStatusCode === 500
        ? "Internal server error"
        : error.message || "Request failed",
  });
};  
