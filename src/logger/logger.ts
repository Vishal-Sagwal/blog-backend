import pino from "pino";
import { env } from "../config/env.js";
const dev = env.NODE_ENV === "development";
export const logger = pino({
  level: dev ? "debug" : "info",
  redact: ["password", "token", "*.password", "*.token", "headers.authorization"],
  ...(dev && { transport: { target: "pino-pretty" } }),
});
