import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { asyncHandler } from "./middleware/asyncHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRouter from "./modules/auth/login/login.route.js";
import { sendSuccess, sendError } from "./utils/apiResponse.js";


dotenv.config();

const app: Express = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }),
);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", asyncHandler((_req, res) => {
  return sendSuccess(res, {
    message: "Jira Clone API is running",
    data: { timestamp: new Date().toISOString() },
  });
}));

// API routes
app.get("/api/v1", asyncHandler((_req, res) => {
  return sendSuccess(res, {
    message: "Welcome to Jira Clone API",
  });
}));

app.use("/api/v1/auth", authRouter);

// 404 handler
app.use((_req, res) => {
  return sendError(res, {
    statusCode: 404,
    message: "Route not found",
  });
});

// Keep this after all routes and the 404 handler so forwarded errors are centralized.
app.use(errorHandler);

export default app;
