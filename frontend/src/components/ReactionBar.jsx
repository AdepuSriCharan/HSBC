import { REACTIONS } from "../config/reactions";

export default function ReactionBar({
  postId,
  reactionCounts,
  myReaction,
  busy,
  onReact,
}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.35rem",
        alignItems: "center",
        marginTop: "0.75rem",
      }}
    >
      {REACTIONS.map(({ key, emoji, label }) => {
        const count = reactionCounts?.[key] ?? 0;
        const active = myReaction === key;
        return (
          <button
            key={key}
            type="button"
            disabled={busy}
            title={label}
            onClick={() => onReact(postId, key)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.25rem",
              padding: "0.35rem 0.55rem",
              borderRadius: "999px",
              border: active ? "2px solid #2563eb" : "1px solid #cbd5e1",
              background: active ? "#eff6ff" : "#fff",
              opacity: busy ? 0.6 : 1,
            }}
          >
            <span aria-hidden>{emoji}</span>
            <span style={{ fontSize: "0.85rem", color: "#475569" }}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
