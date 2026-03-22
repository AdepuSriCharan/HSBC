import { Router } from "express";
import {
  listPosts,
  getPost,
  createPost,
} from "../controllers/postController.js";
import { authRequired, authOptional } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const r = Router();
r.get("/", authOptional, asyncHandler(listPosts));
r.get("/:postId", authOptional, asyncHandler(getPost));
r.post("/", authRequired, asyncHandler(createPost));
export default r;
