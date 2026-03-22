import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";

if (!process.env.JWT_SECRET?.trim()) {
  if (process.env.NODE_ENV === "production") {
    console.error("FATAL: Set JWT_SECRET in the environment (or in backend/.env).");
    process.exit(1);
  }
  process.env.JWT_SECRET = "dev-only-insecure-jwt-secret-replace-in-env";
  console.warn(
    "[auth] JWT_SECRET missing; using insecure dev default. Add JWT_SECRET to backend/.env (see .env.example)."
  );
}

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/likes", likeRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/like-system";

mongoose
  .connect(uri)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API http://localhost:${PORT}`);
    });
  })
  .catch((e) => {
    console.error("MongoDB connection failed:", e.message);
    process.exit(1);
  });
