import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
export const auth: RequestHandler = (req, _res, next) => {
  try {
    req.userId = (jwt.verify(req.headers.authorization?.split(" ")[1] ?? "", env.JWT_SECRET) as { id: number }).id;
    next();
  } catch { next(new AppError(401, "Please log in")); }
};
