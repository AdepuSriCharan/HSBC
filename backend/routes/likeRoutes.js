import { Router } from "express";
import { reactToPost, removeReaction } from "../controllers/likeController.js";
import { authRequired } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const r = Router();
r.post("/:postId", authRequired, asyncHandler(reactToPost));
r.delete("/:postId", authRequired, asyncHandler(removeReaction));
export default r;
