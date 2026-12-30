import { Router } from "express";
import { authors, profile } from "../controller/profile.js";
import * as c from "../controller/user.js";
export const userRouter = Router();
userRouter.get("/", c.users);
userRouter.get("/authors", authors);
userRouter.get("/:id", profile);
userRouter.route("/:id/follow").put(c.follow).delete(c.follow);
