import { Router } from "express";
import * as o from "../controller/ownership.js";
import { validate } from "../middlewares/validate.js";
import { commentBody } from "../validation/post.js";
export const commentRouter = Router();
commentRouter.route("/:id").put(validate(commentBody), o.updateComment).delete(o.deleteComment);
