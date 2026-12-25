import { Router } from "express";
import { register } from "./register.controller";
import { asyncHandler } from "../../../middleware/asyncHandler";

const router = Router();

router.post("/", asyncHandler(register));

export default router;
