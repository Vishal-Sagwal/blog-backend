import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { logger } from "../logger/logger.js";
export const onError: ErrorRequestHandler = (err, _req, res, _next) => {
  const status: number = err instanceof ZodError ? 400 : err.status ?? 500;
  if (status >= 500) logger.error({ err, requestId: res.getHeader("X-Request-Id") }, "unhandled error");
  const message = err instanceof ZodError ? err.issues[0].message : status >= 500 ? "Something went wrong" : err.message;
  res.status(status).json({ message });
};
