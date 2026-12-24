import type { Response } from "express";

interface SuccessResponseOptions<T> {
  message: string;
  data?: T;
  statusCode?: number;
  meta?: Record<string, unknown>;
}

interface ErrorResponseOptions {
  message: string;
  statusCode?: number;
  errors?: unknown;
}

export function sendSuccess<T>(
  res: Response,
  { message, data, statusCode = 200, meta }: SuccessResponseOptions<T>,
) {
  return res.status(statusCode).json({
    success: true,
    message,
    ...(data === undefined ? {} : { data }),
    ...(meta === undefined ? {} : { meta }),
  });
}

export function sendError(
  res: Response,
  { message, statusCode = 500, errors }: ErrorResponseOptions,
) {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors === undefined ? {} : { errors }),
  });
}
