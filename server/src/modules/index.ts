import { Router } from "express";
import loginRoute from "./auth/login/login.route.js";
import registerRoute from "./auth/register/register.route.js";
import mailRoute from "./mail/mail.route.js";

const router = Router();

router.use("/auth/login", loginRoute);
router.use("/auth/register", registerRoute);
router.use("/mail", mailRoute);

export default router;
