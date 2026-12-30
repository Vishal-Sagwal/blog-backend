import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import { logger } from "./logger.js";
export const requestLogger: RequestHandler = (req, res, next) => {
  const requestId = randomUUID(), start = Date.now(), path = req.path;
  res.setHeader("X-Request-Id", requestId);
  res.on("finish", () => logger[res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info"](
    { requestId, method: req.method, path, status: res.statusCode, ms: Date.now() - start }, "request"));
  next();
};
