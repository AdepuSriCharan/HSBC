import { Router } from "express";
import { register, login, me } from "../controllers/authController.js";
import { authRequired } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const r = Router();
r.post("/register", asyncHandler(register));
r.post("/login", asyncHandler(login));
r.get("/me", authRequired, asyncHandler(me));
export default r;
