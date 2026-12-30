import { Router } from "express";
import { authLimiter } from "../middlewares/rateLimit.js";
import * as c from "../controller/auth.js";
import { validate } from "../middlewares/validate.js";
import { login, register } from "../validation/auth.js";
export const authRouter = Router();
authRouter.use(authLimiter);
authRouter.post("/register", validate(register), c.register);
authRouter.post("/login", validate(login), c.login);
