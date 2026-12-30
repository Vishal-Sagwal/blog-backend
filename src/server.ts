import { env } from "./config/env.js";
import { logger } from "./logger/logger.js";
import { startDbHealth } from "./tasks/dbHealth.js";
import { initSchema } from "./models/index.js";
import { pool } from "./dal/db.js";
import { app } from "./app.js";

await initSchema();
const server = app.listen(env.PORT, () => logger.info(`API on ${env.PORT}`));
const task = startDbHealth();
const stop = (code: number) => {
  clearInterval(task);
  setTimeout(() => process.exit(1), 10_000).unref();
  server.close(() => pool.end().then(() => process.exit(code)));
};
process.on("SIGTERM", () => stop(0));
process.on("SIGINT", () => stop(0));
process.on("uncaughtException", (err) => { logger.fatal({ err }, "uncaught exception"); stop(1); });
process.on("unhandledRejection", (err) => { logger.fatal({ err }, "unhandled rejection"); stop(1); });
