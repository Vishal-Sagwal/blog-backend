import pg from "pg";
import { env } from "../config/env.js";
import { logger } from "../logger/logger.js";
export const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 10, connectionTimeoutMillis: 5000 });
pool.on("error", (err) => logger.error({ err }, "idle database client failed"));
export const query = async <T extends pg.QueryResultRow>(sql: string, args: unknown[] = []) => (await pool.query<T>(sql, args)).rows;
