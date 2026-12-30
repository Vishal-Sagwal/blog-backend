import { expect, test, vi } from "vitest";
import { ownership } from "../src/service/ownership.js";
import { postWrite } from "../src/dal/post.js";
vi.mock("../src/dal/post.js", () => ({ postDal: { byId: vi.fn(async () => ({ author_id: 1 })) }, postWrite: { remove: vi.fn() } }));
vi.mock("../src/dal/comment.js", () => ({ commentWrite: { find: vi.fn(async () => ({ user_id: 1, post_owner: 2 })), remove: vi.fn() } }));
test("others cannot delete a blog", async () => {
  await expect(ownership.deletePost(9, 5)).rejects.toMatchObject({ status: 403 });
  expect(postWrite.remove).not.toHaveBeenCalled();
});
test("the author can delete a blog", async () => { await ownership.deletePost(1, 5); expect(postWrite.remove).toHaveBeenCalledWith(5); });
test("a stranger cannot delete a comment", async () => { await expect(ownership.deleteComment(9, 5)).rejects.toMatchObject({ status: 403 }); });
