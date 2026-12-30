import { initSchema } from "./index.js";
import { pool } from "../dal/db.js";
await initSchema();
await pool.end();
