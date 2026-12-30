import { query } from "./db.js";
import { offset } from "../utils/paginate.js";
import type { ListQuery, PostInput } from "../types/query.js";
const select = `SELECT p.*, u.name author,
 (SELECT COUNT(*)::int FROM likes WHERE post_id=p.id) likes,
 EXISTS(SELECT 1 FROM likes WHERE post_id=p.id AND user_id=$1) liked
 FROM posts p JOIN users u ON u.id=p.author_id`;
const order = { newest: "p.created_at DESC, p.id DESC", oldest: "p.created_at, p.id", popular: "likes DESC, p.id DESC" };
function filters(me: number, q: ListQuery, feed: boolean) {
  const args: unknown[] = [me, `%${q.search}%`];
  const where = ["$1::int IS NOT NULL", "(p.title ILIKE $2 OR p.content ILIKE $2)"];
  if (q.tag) where.push(`p.tag=$${args.push(q.tag)}`);
  if (q.author) where.push(`p.author_id=$${args.push(q.author)}`);
  if (feed) where.push("p.author_id IN (SELECT followee_id FROM follows WHERE follower_id=$1)");
  return { args, sql: ` WHERE ${where.join(" AND ")}` };
}
export const postDal = {
  list(me: number, q: ListQuery, feed: boolean) {
    const f = filters(me, q, feed), n = f.args.length;
    return query(`${select}${f.sql} ORDER BY ${order[q.sort]} LIMIT $${n + 1} OFFSET $${n + 2}`, [...f.args, q.limit, offset(q)]);
  },
  async count(me: number, q: ListQuery, feed: boolean) {
    const f = filters(me, q, feed);
    return (await query<{ n: number }>(`SELECT COUNT(*)::int n FROM posts p${f.sql}`, f.args))[0].n;
  },
  byId: async (me: number, id: number) => (await query(`${select} WHERE p.id=$2`, [me, id]))[0],
  add: async (me: number, d: PostInput) => (await query<{ id: number }>("INSERT INTO posts(author_id,title,content,tag) VALUES($1,$2,$3,$4) RETURNING id", [me, d.title, d.content, d.tag]))[0],
  like: (me: number, id: number) => query("INSERT INTO likes(user_id,post_id) VALUES($1,$2) ON CONFLICT DO NOTHING", [me, id]),
  unlike: (me: number, id: number) => query("DELETE FROM likes WHERE user_id=$1 AND post_id=$2", [me, id]),
};
export const postWrite = {
  update: (id: number, d: PostInput) => query("UPDATE posts SET title=$2,content=$3,tag=$4 WHERE id=$1", [id, d.title, d.content, d.tag]),
  remove: (id: number) => query("DELETE FROM posts WHERE id=$1", [id]),
};
