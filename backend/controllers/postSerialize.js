import { REACTION_TYPES } from "../constants/reactions.js";

export function serializePostPayload(doc, myReaction = null) {
  const o = doc.toObject ? doc.toObject() : doc;
  const counts = o.reactionCounts || {};
  const totalReactions = REACTION_TYPES.reduce(
    (sum, k) => sum + (counts[k] || 0),
    0
  );
  return {
    id: o._id,
    title: o.title,
    content: o.content,
    author: o.author,
    createdAt: o.createdAt,
    updatedAt: o.updatedAt,
    reactionCounts: Object.fromEntries(
      REACTION_TYPES.map((k) => [k, counts[k] ?? 0])
    ),
    totalReactions,
    myReaction,
  };
}
