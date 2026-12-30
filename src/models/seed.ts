import bcrypt from "bcryptjs";
import { initSchema } from "./index.js";
import { pool } from "../dal/db.js";
import { env } from "../config/env.js";
import { userDal } from "../dal/user.js";
import { postDal } from "../dal/post.js";
if (env.NODE_ENV === "production") throw new Error("Refusing to seed production");
await initSchema();
const hash = await bcrypt.hash("password123", 12);
for (const name of ["Asha", "Ravi", "Meera"]) {
  const user = await userDal.add(name, `${name.toLowerCase()}@example.com`, hash);
  if (user) for (let i = 1; i <= 5; i++) await postDal.add(user.id, { title: `${name}'s blog ${i}`, content: "Sample content for local development.", tag: i % 2 ? "tech" : "life" });
}
await pool.end();
