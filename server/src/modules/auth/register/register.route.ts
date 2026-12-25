import { Router } from "express";
import { register } from "./register.controller.js";
import { asyncHandler } from "../../../middleware/asyncHandler.js";
import { sendSuccess } from "../../../utils/apiResponse.js";

const router = Router();

router.post("/", asyncHandler(register));
router.get("/", (req,res)=>{
    sendSuccess(res,{
        statusCode: 201,
        data: "hu",
        message: "good"
    })
});

export default router;
