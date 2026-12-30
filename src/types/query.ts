import type { z } from "zod";
import type { listQuery } from "../validation/common.js";
import type { postBody } from "../validation/post.js";
export type ListQuery = z.infer<typeof listQuery>;
export type PostInput = z.infer<typeof postBody>;
