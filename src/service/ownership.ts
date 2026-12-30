import { postDal, postWrite } from "../dal/post.js";
import { commentWrite } from "../dal/comment.js";
import { AppError } from "../utils/AppError.js";
import type { PostInput } from "../types/query.js";
async function ownPost(me: number, id: number) {
  const post = await postDal.byId(me, id);
  if (!post) throw new AppError(404, "Blog not found");
  if (post.author_id !== me) throw new AppError(403, "You can only change your own blog");
}
async function comment(id: number) {
  const found = await commentWrite.find(id);
  if (!found) throw new AppError(404, "Comment not found");
  return found;
}
export const ownership = {
  async updatePost(me: number, id: number, d: PostInput) { await ownPost(me, id); await postWrite.update(id, d); },
  async deletePost(me: number, id: number) { await ownPost(me, id); await postWrite.remove(id); },
  async updateComment(me: number, id: number, body: string) {
    if ((await comment(id)).user_id !== me) throw new AppError(403, "You can only edit your own comment");
    await commentWrite.update(id, body);
  },
  async deleteComment(me: number, id: number) {
    const c = await comment(id);
    if (c.user_id !== me && c.post_owner !== me) throw new AppError(403, "Not allowed to delete this comment");
    await commentWrite.remove(id);
  },
};
