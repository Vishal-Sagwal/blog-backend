import { userDal } from "../dal/user.js";
import { paged } from "../utils/paginate.js";
import type { ListQuery } from "../types/query.js";
export const userService = {
  list: async (me: number, q: ListQuery) => paged(await userDal.list(me, q), await userDal.count(me, q), q),
  follow: async (me: number, id: number, on: boolean) => { await (on ? userDal.follow(me, id) : userDal.unfollow(me, id)); },
};
