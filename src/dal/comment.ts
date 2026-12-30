import { query } from "./db.js";
import { offset } from "../utils/paginate.js";
import type { ListQuery } from "../types/query.js";
export const commentDal = {
  list: (id: number, q: ListQuery) => query("SELECT c.id,c.body,c.user_id,u.name author FROM comments c JOIN users u ON u.id=c.user_id WHERE post_id=$1 ORDER BY c.id DESC LIMIT $2 OFFSET $3", [id, q.limit, offset(q)]),
  count: async (id: number) => (await query<{ n: number }>("SELECT COUNT(*)::int n FROM comments WHERE post_id=$1", [id]))[0].n,
  add: (me: number, id: number, body: string) => query("INSERT INTO comments(user_id,post_id,body) VALUES($1,$2,$3)", [me, id, body]),
};
export const commentWrite = {
  find: async (id: number) => (await query<{ user_id: number; post_owner: number }>("SELECT c.user_id, p.author_id post_owner FROM comments c JOIN posts p ON p.id=c.post_id WHERE c.id=$1", [id]))[0],
  update: (id: number, body: string) => query("UPDATE comments SET body=$2 WHERE id=$1", [id, body]),
  remove: (id: number) => query("DELETE FROM comments WHERE id=$1", [id]),
};
