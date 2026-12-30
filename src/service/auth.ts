import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { userDal } from "../dal/user.js";
import { AppError } from "../utils/AppError.js";
const session = (id: number, name: string) => ({ token: jwt.sign({ id }, env.JWT_SECRET, { expiresIn: "1d" }), user: { id, name } });
export const authService = {
  async register(d: { name: string; email: string; password: string }) {
    const user = await userDal.add(d.name, d.email, await bcrypt.hash(d.password, 12));
    if (!user) throw new AppError(409, "Email already registered");
    return session(user.id, d.name);
  },
  async login(d: { email: string; password: string }) {
    const u = await userDal.byEmail(d.email);
    if (!u || !(await bcrypt.compare(d.password, u.password))) throw new AppError(401, "Wrong email or password");
    return session(u.id, u.name);
  },
};
