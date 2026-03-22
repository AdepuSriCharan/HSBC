/** Allowed reaction keys (stored in DB). UI maps these to emoji/labels. */
export const REACTION_TYPES = [
  "heart",
  "thumbs_up",
  "fire",
  "clap",
  "think",
];

export function isValidReaction(value) {
  return typeof value === "string" && REACTION_TYPES.includes(value);
}
