import { query } from "./db.js";
import { offset } from "../utils/paginate.js";
import type { ListQuery } from "../types/query.js";
export const userDal = {
  byEmail: async (email: string) => (await query<{ id: number; name: string; password: string }>("SELECT * FROM users WHERE email=$1", [email]))[0],
  add: async (name: string, email: string, hash: string) => (await query<{ id: number }>("INSERT INTO users(name,email,password) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id", [name, email, hash]))[0],
  list: (me: number, q: ListQuery) => query("SELECT id,name, EXISTS(SELECT 1 FROM follows WHERE follower_id=$1 AND followee_id=users.id) AS following FROM users WHERE id<>$1 AND name ILIKE $2 ORDER BY name,id LIMIT $3 OFFSET $4", [me, `%${q.search}%`, q.limit, offset(q)]),
  count: async (me: number, q: ListQuery) => (await query<{ n: number }>("SELECT COUNT(*)::int n FROM users WHERE id<>$1 AND name ILIKE $2", [me, `%${q.search}%`]))[0].n,
  follow: (me: number, id: number) => query("INSERT INTO follows SELECT $1::int,id FROM users WHERE id=$2 AND id<>$1 ON CONFLICT DO NOTHING", [me, id]),
  unfollow: (me: number, id: number) => query("DELETE FROM follows WHERE follower_id=$1 AND followee_id=$2", [me, id]),
};
export const profileDal = {
  authors: (search: string) => query("SELECT id,name FROM users u WHERE name ILIKE $1 AND EXISTS(SELECT 1 FROM posts WHERE author_id=u.id) ORDER BY name,id LIMIT 20", [`%${search}%`]),
  byId: async (me: number, id: number) => (await query(`SELECT id,name,
    (SELECT COUNT(*)::int FROM follows WHERE followee_id=u.id) followers,
    (SELECT COUNT(*)::int FROM follows WHERE follower_id=u.id) following_count,
    EXISTS(SELECT 1 FROM follows WHERE follower_id=$1 AND followee_id=u.id) AS following
    FROM users u WHERE id=$2`, [me, id]))[0],
};
