import { useCallback, useEffect, useState } from "react";
import api, { setAuthToken } from "./api";
import "./index.css";

import Header from "./components/Header";
import AuthForm from "./components/AuthForm";
import PostForm from "./components/PostForm";
import PostCard from "./components/PostCard";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [busyPostId, setBusyPostId] = useState(null);

  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const loadPosts = useCallback(async () => {
    setError("");
    try {
      const { data } = await api.get("/api/posts");
      setPosts(data);
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    setAuthToken(token);
    api
      .get("/api/auth/me")
      .then(({ data }) => setUser(data))
      .catch(() => {
        setAuthToken(null);
        setToken(null);
      });
  }, [token]);

  async function handleAuth(e) {
    e.preventDefault();
    setError("");
    try {
      if (authMode === "register") {
        const { data } = await api.post("/api/auth/register", {
          name,
          email,
          password,
        });
        setToken(data.token);
        setAuthToken(data.token);
        setUser(data.user);
      } else {
        const { data } = await api.post("/api/auth/login", { email, password });
        setToken(data.token);
        setAuthToken(data.token);
        setUser(data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  function logout() {
    setToken(null);
    setAuthToken(null);
    setUser(null);
    loadPosts();
  }

  async function createPost(e) {
    e.preventDefault();
    if (!token) return;
    setError("");
    try {
      await api.post("/api/posts", { title: newTitle, content: newContent });
      setNewTitle("");
      setNewContent("");
      await loadPosts();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  const onReact = async (postId, reaction) => {
    if (!token) {
      setError("Log in to react");
      return;
    }
    const prev = posts;
    setBusyPostId(postId);
    setError("");
    try {
      const { data } = await api.post(`/api/likes/${postId}`, { reaction });
      const updated = data.post;
      setPosts((list) =>
        list.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
      );
    } catch (err) {
      setPosts(prev);
      setError(err.response?.data?.message || err.message);
    } finally {
      setBusyPostId(null);
    }
  };

  if (!user && !token) {
    return (
      <div className="auth-page">
        <div className="logo" style={{ marginBottom: '2rem', fontSize: '2rem' }}>&lt;LikeSystem /&gt;</div>
        <div className="auth-content">
          {error && <div className="error-msg" role="alert">{error}</div>}
          <AuthForm 
            authMode={authMode}
            setAuthMode={setAuthMode}
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            password={password} setPassword={setPassword}
            onSubmit={handleAuth}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Header user={user} onLogout={logout} />

      {error && <div className="error-msg" role="alert">{error}</div>}

      {!user ? (
        <div className="auth-page" style={{ minHeight: 'auto' }}>
           <div className="auth-content">
            <AuthForm 
              authMode={authMode}
              setAuthMode={setAuthMode}
              name={name} setName={setName}
              email={email} setEmail={setEmail}
              password={password} setPassword={setPassword}
              onSubmit={handleAuth}
            />
          </div>
        </div>
      ) : (
        <>
          <PostForm 
            newTitle={newTitle} setNewTitle={setNewTitle}
            newContent={newContent} setNewContent={setNewContent}
            onSubmit={createPost}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {posts.length === 0 ? (
              <p style={{ color: "var(--text-secondary)", textAlign: 'center', padding: '2rem' }}>
                No posts yet. Be the first to publish!
              </p>
            ) : (
              posts.map((p) => (
                <PostCard key={p.id} post={p} busyId={busyPostId} onReact={onReact} />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
