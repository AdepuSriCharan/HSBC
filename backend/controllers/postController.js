import Post from "../models/Post.js";
import Like from "../models/Like.js";
import { serializePostPayload } from "./postSerialize.js";

export async function listPosts(req, res) {
  const userId = req.user?.id;
  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .populate("author", "name email")
    .lean();

  let myByPost = new Map();
  if (userId && posts.length) {
    const ids = posts.map((p) => p._id);
    const likes = await Like.find({
      userId,
      postId: { $in: ids },
    }).lean();
    myByPost = new Map(likes.map((l) => [l.postId.toString(), l.reaction]));
  }

  return res.json(
    posts.map((p) =>
      serializePostPayload(p, myByPost.get(p._id.toString()) ?? null)
    )
  );
}

export async function getPost(req, res) {
  const { postId } = req.params;
  const post = await Post.findById(postId).populate("author", "name email");
  if (!post) return res.status(404).json({ message: "Post not found" });

  let myReaction = null;
  if (req.user?.id) {
    const like = await Like.findOne({ userId: req.user.id, postId });
    myReaction = like?.reaction ?? null;
  }

  return res.json(serializePostPayload(post, myReaction));
}

export async function createPost(req, res) {
  const { title, content } = req.body;
  if (!title) {
    return res.status(400).json({ message: "title required" });
  }
  const post = await Post.create({
    title,
    content: content ?? "",
    author: req.user.id,
  });
  await post.populate("author", "name email");
  return res.status(201).json(serializePostPayload(post, null));
}
