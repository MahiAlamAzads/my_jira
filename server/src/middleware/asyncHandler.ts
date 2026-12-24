import type { RequestHandler } from "express";

/** Forward rejected async route handlers to Express error middleware. */
export const asyncHandler = (handler: RequestHandler): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
};
