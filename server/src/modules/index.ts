import { Router } from "express";
import loginRoute from "./auth/login/login.route"
import registerRoute from "./auth/register/register.route"

const router = Router();

router.use("/auth/login", loginRoute);
router.use("/auth/register", registerRoute);

export default router;
