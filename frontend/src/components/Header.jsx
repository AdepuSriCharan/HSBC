import React from "react";

export default function Header({ user, onLogout }) {
  return (
    <header className="app-header">
      <div className="logo">&lt;LikeSystem /&gt;</div>
      {user && (
        <div className="user-status">
          <span>
            Logged in as <strong>{user.name}</strong>
          </span>
          <button className="btn btn-secondary" onClick={onLogout} style={{ padding: "6px 12px" }}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
