import { z } from "zod";
export const postBody = z.object({ title: z.string().trim().min(3).max(150), content: z.string().trim().min(10).max(20000), tag: z.string().trim().toLowerCase().max(30).default("") });
export const commentBody = z.object({ body: z.string().trim().min(1).max(1000) });
