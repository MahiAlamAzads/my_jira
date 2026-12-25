import { Router } from "express";
import { register } from "./register.controller";
import { asyncHandler } from "../../../middleware/asyncHandler";
import { sendSuccess } from "../../../utils/apiResponse";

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
