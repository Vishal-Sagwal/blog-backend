import type { RequestHandler } from "express";
import { userService } from "../service/user.js";
import { id, listQuery } from "../validation/common.js";
export const users: RequestHandler = async (req, res) => { res.json(await userService.list(req.userId, listQuery.parse(req.query))); };
export const follow: RequestHandler = async (req, res) => { await userService.follow(req.userId, id.parse(req.params.id), req.method === "PUT"); res.sendStatus(204); };
