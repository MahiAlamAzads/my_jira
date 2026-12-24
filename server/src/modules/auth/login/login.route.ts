import { Router } from "express";
import { login } from "./login.controller";
import { asyncHandler } from "../../../middleware/asyncHandler";


const router = Router();

router.post("/login", asyncHandler(login));

export default router;
