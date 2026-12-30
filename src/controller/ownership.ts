import type { RequestHandler } from "express";
import { ownership } from "../service/ownership.js";
import { id } from "../validation/common.js";
export const updatePost: RequestHandler = async (req, res) => { await ownership.updatePost(req.userId, id.parse(req.params.id), req.body); res.sendStatus(204); };
export const deletePost: RequestHandler = async (req, res) => { await ownership.deletePost(req.userId, id.parse(req.params.id)); res.sendStatus(204); };
export const updateComment: RequestHandler = async (req, res) => { await ownership.updateComment(req.userId, id.parse(req.params.id), req.body.body); res.sendStatus(204); };
export const deleteComment: RequestHandler = async (req, res) => { await ownership.deleteComment(req.userId, id.parse(req.params.id)); res.sendStatus(204); };
