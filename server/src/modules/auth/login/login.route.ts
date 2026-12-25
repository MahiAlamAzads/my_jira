import { Router } from "express";
import { login } from "./login.controller";
import { asyncHandler } from "../../../middleware/asyncHandler";
import { sendSuccess } from "../../../utils/apiResponse";

const router = Router();

router.post("/", asyncHandler(login));


export default router;
