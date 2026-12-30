import { postDal } from "../dal/post.js";
import { commentDal } from "../dal/comment.js";
import { AppError } from "../utils/AppError.js";
import { paged } from "../utils/paginate.js";
import type { ListQuery, PostInput } from "../types/query.js";
async function get(me: number, id: number) {
  const post = await postDal.byId(me, id);
  if (!post) throw new AppError(404, "Blog not found");
  return post;
}
export const postService = {
  get,
  list: async (me: number, q: ListQuery, feed = false) => paged(await postDal.list(me, q, feed), await postDal.count(me, q, feed), q),
  create: (me: number, d: PostInput) => postDal.add(me, d),
  async like(me: number, id: number, on: boolean) { await get(me, id); await (on ? postDal.like(me, id) : postDal.unlike(me, id)); },
  async comments(me: number, id: number, q: ListQuery) { await get(me, id); return paged(await commentDal.list(id, q), await commentDal.count(id), q); },
  async comment(me: number, id: number, body: string) { await get(me, id); await commentDal.add(me, id, body); },
};
