import mongoose from "mongoose";
import { REACTION_TYPES } from "../constants/reactions.js";

const reactionCountsShape = Object.fromEntries(
  REACTION_TYPES.map((key) => [key, { type: Number, default: 0, min: 0 }])
);

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, default: "" },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reactionCounts: {
      type: new mongoose.Schema(reactionCountsShape, { _id: false }),
      default: () =>
        Object.fromEntries(REACTION_TYPES.map((k) => [k, 0])),
    },
  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);
