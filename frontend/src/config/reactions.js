/** Must match backend REACTION_TYPES order/keys */
export const REACTIONS = [
  { key: "heart", emoji: "❤️", label: "Love" },
  { key: "thumbs_up", emoji: "👍", label: "Like" },
  { key: "fire", emoji: "🔥", label: "Fire" },
  { key: "clap", emoji: "👏", label: "Clap" },
  { key: "think", emoji: "🤔", label: "Hmm" },
];

export const REACTION_KEYS = REACTIONS.map((r) => r.key);
