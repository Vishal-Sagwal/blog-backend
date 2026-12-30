import { pool } from "../dal/db.js";
import { logger } from "../logger/logger.js";
export const startDbHealth = () => setInterval(() => {
  pool.query("SELECT 1").catch((err) => logger.error({ err }, "database health check failed"));
}, 60_000);
