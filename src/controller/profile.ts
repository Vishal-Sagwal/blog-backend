import type { RequestHandler } from "express";
import { profileDal } from "../dal/user.js";
import { AppError } from "../utils/AppError.js";
import { id, listQuery } from "../validation/common.js";
export const authors: RequestHandler = async (req, res) => { res.json(await profileDal.authors(listQuery.parse(req.query).search)); };
export const profile: RequestHandler = async (req, res) => {
  const user = await profileDal.byId(req.userId, id.parse(req.params.id));
  if (!user) throw new AppError(404, "User not found");
  res.json(user);
};
