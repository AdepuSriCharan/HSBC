import mongoose from "mongoose";
import Post from "../models/Post.js";
import Like from "../models/Like.js";
import { isValidReaction, REACTION_TYPES } from "../constants/reactions.js";
import { serializePostPayload } from "./postSerialize.js";

async function loadPost(postId) {
  if (!mongoose.isValidObjectId(postId)) return null;
  return Post.findById(postId).populate("author", "name email");
}

export async function reactToPost(req, res) {
  const { postId } = req.params;
  const { reaction } = req.body || {};
  const userId = req.user.id;

  if (!isValidReaction(reaction)) {
    return res.status(400).json({
      message: "Invalid reaction",
      allowed: REACTION_TYPES,
    });
  }

  const post = await loadPost(postId);
  if (!post) return res.status(404).json({ message: "Post not found" });

  try {
    const existing = await Like.findOne({ userId, postId: post._id });

    if (!existing) {
      await Like.create({ userId, postId: post._id, reaction });
      await Post.updateOne(
        { _id: post._id },
        { $inc: { [`reactionCounts.${reaction}`]: 1 } }
      );
      const fresh = await loadPost(post._id);
      return res.status(201).json({
        action: "added",
        reaction,
        post: serializePostPayload(fresh, reaction),
      });
    }

    if (existing.reaction === reaction) {
      await Like.deleteOne({ _id: existing._id });
      await Post.updateOne(
        { _id: post._id },
        { $inc: { [`reactionCounts.${reaction}`]: -1 } }
      );
      const fresh = await loadPost(post._id);
      return res.json({
        action: "removed",
        reaction: null,
        post: serializePostPayload(fresh, null),
      });
    }

    const previous = existing.reaction;
    existing.reaction = reaction;
    await existing.save();
    await Post.updateOne(
      { _id: post._id },
      {
        $inc: {
          [`reactionCounts.${previous}`]: -1,
          [`reactionCounts.${reaction}`]: 1,
        },
      }
    );
    const fresh = await loadPost(post._id);
    return res.json({
      action: "changed",
      reaction,
      previous,
      post: serializePostPayload(fresh, reaction),
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({
        message: "Duplicate reaction race; retry",
      });
    }
    throw e;
  }
}


export async function removeReaction(req, res) {
  const { postId } = req.params;
  const userId = req.user.id;

  const post = await loadPost(postId);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const existing = await Like.findOne({ userId, postId: post._id });
  if (!existing) {
    return res.status(400).json({ message: "No reaction to remove" });
  }

  const r = existing.reaction;
  await Like.deleteOne({ _id: existing._id });
  await Post.updateOne(
    { _id: post._id },
    { $inc: { [`reactionCounts.${r}`]: -1 } }
  );
  const fresh = await loadPost(post._id);
  return res.json({
    action: "removed",
    reaction: null,
    post: serializePostPayload(fresh, null),
  });
}
