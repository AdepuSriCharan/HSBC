import React from "react";

export default function PostForm({ 
  newTitle, setNewTitle, 
  newContent, setNewContent, 
  onSubmit 
}) {
  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Create Post</h3>
      <form onSubmit={onSubmit}>
        <input
          placeholder="What's on your mind? (Title)"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Optional content..."
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          rows={3}
          style={{ resize: "vertical" }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary">
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
}
