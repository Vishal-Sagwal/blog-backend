import { z } from "zod";
export const id = z.coerce.number().int().positive().max(2147483647);
export const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(50).default(10),
  search: z.string().trim().max(100).default(""), tag: z.string().trim().toLowerCase().default(""),
  sort: z.enum(["newest", "oldest", "popular"]).default("newest"), author: id.optional(),
});
