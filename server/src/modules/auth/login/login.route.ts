import { Router } from "express";
import { login } from "./login.controller";
import { asyncHandler } from "../../../middleware/asyncHandler";
import { sendSuccess } from "../../../utils/apiResponse";

const router = Router();

router.post("/login", asyncHandler(login));
router.get("/login", (req, res) => {
  sendSuccess(res, {
    message: "hi",
    statusCode: 201,
  });
});

export default router;
