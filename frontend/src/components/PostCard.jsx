import React from "react";

const REACTIONS = [
  { id: "heart", emoji: "❤️", label: "Heart" },
  { id: "fire", emoji: "🔥", label: "Fire" },
  { id: "thumbs_up", emoji: "👍", label: "Thumbs Up" },
  { id: "clap", emoji: "👏", label: "Clap" },
];

export default function PostCard({ post, busyId, onReact }) {
  const isBusy = busyId === post.id;

  return (
    <div className="card" style={{ opacity: isBusy ? 0.7 : 1 }}>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
          {post.title}
        </h2>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          by <span style={{ color: 'var(--accent)' }}>{post.author?.name || "Anonymous"}</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </p>
      </div>

      <div className="reactions">
        {REACTIONS.map((r) => {
          const count = post.reactionCounts?.[r.id] || 0;
          const isActive = post.myReaction === r.id;

          return (
            <button
              key={r.id}
              className={`reaction-btn ${isActive ? 'active' : ''}`}
              disabled={isBusy}
              onClick={() => onReact(post.id, r.id)}
            >
              <span>{r.emoji}</span>
              {count > 0 && <span className="reaction-count">{count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
