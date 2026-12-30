import { pool } from "../dal/db.js";
import { usersModel } from "./users.model.js";
import { postsModel } from "./posts.model.js";
import { commentsModel } from "./comments.model.js";
import { likesModel } from "./likes.model.js";
import { followsModel } from "./follows.model.js";
export const initSchema = async () => { for (const sql of [usersModel, postsModel, commentsModel, likesModel, followsModel]) await pool.query(sql); };
