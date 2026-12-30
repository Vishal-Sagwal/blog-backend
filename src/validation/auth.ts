import { z } from "zod";
export const register = z.object({ name: z.string().trim().min(2).max(50), email: z.email().toLowerCase(), password: z.string().min(8).max(72) });
export const login = register.pick({ email: true, password: true });
