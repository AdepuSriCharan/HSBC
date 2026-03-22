import React from "react";

export default function AuthForm({ 
  authMode, 
  setAuthMode, 
  name, setName, 
  email, setEmail, 
  password, setPassword, 
  onSubmit 
}) {
  return (
    <div className="auth-container card">
      <div className="auth-tabs">
        <button 
          className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
          onClick={() => setAuthMode('login')}
        >
          Login
        </button>
        <button 
          className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
          onClick={() => setAuthMode('register')}
        >
          Register
        </button>
      </div>

      <form onSubmit={onSubmit}>
        {authMode === "register" && (
          <input
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
          />
        )}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
          {authMode === "register" ? "Create Account" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
