import { Router } from "express";
import { login } from "./login.controller.js";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";

const router = Router();

router.post("/", asyncHandler(login));


export default router;
