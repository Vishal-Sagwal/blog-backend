import { z } from "zod";
export const env = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.coerce.number().default(4000), JWT_SECRET: z.string().min(32),
  DATABASE_URL: z.url(), CORS_ORIGIN: z.string(),
}).parse(process.env);
