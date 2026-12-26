import { Router } from "express";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import { mail } from "./mail.controller.js";


const router = Router();

router.post("/", asyncHandler(mail));


export default router;
