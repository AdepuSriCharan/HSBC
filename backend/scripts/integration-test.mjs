/**
 * End-to-end API checks. Run with API + MongoDB already up:
 *   MONGODB_URI=... JWT_SECRET=... PORT=5055 node server.js
 *   node scripts/integration-test.mjs
 */
const BASE = process.env.TEST_API_URL || "http://127.0.0.1:5055";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function j(res) {
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error(`Non-JSON response ${res.status}: ${text.slice(0, 200)}`);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  const email = `t_${Date.now()}@test.local`;
  const password = "testpass123";

  // Register
  let r = await fetch(`${BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Tester", email, password }),
  });
  let reg = await j(r);
  assert(reg.token && reg.user?.id, "register should return token + user");
  const token = reg.token;

  const auth = { Authorization: `Bearer ${token}` };

  // Me
  r = await fetch(`${BASE}/api/auth/me`, { headers: auth });
  const me = await j(r);
  assert(me.email === email, "me email");

  // List posts (empty ok)
  r = await fetch(`${BASE}/api/posts`, { headers: auth });
  const list1 = await j(r);
  assert(Array.isArray(list1), "posts list array");

  // Create post
  r = await fetch(`${BASE}/api/posts`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Hello", content: "Body" }),
  });
  const created = await j(r);
  assert(created.id && created.title === "Hello", "create post");
  const postId = created.id;

  // Get one
  r = await fetch(`${BASE}/api/posts/${postId}`, { headers: auth });
  const one = await j(r);
  assert(one.myReaction === null, "no reaction yet");
  assert(one.reactionCounts.heart === 0, "heart 0");

  // React heart
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "heart" }),
  });
  const like1 = await j(r);
  assert(like1.action === "added", "first like added");
  assert(like1.post.reactionCounts.heart === 1, "heart count 1");
  assert(like1.post.myReaction === "heart", "my heart");

  // Toggle off same reaction
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "heart" }),
  });
  const like2 = await j(r);
  assert(like2.action === "removed", "toggle off");
  assert(like2.post.reactionCounts.heart === 0, "heart 0 again");

  // Fire then switch to thumbs_up
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "fire" }),
  });
  await j(r);
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "thumbs_up" }),
  });
  const like3 = await j(r);
  assert(like3.action === "changed", "switch reaction");
  assert(like3.post.reactionCounts.fire === 0, "fire decremented");
  assert(like3.post.reactionCounts.thumbs_up === 1, "thumbs up 1");

  // DELETE removes
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "DELETE",
    headers: auth,
  });
  const del = await j(r);
  assert(del.action === "removed", "delete");
  assert(del.post.reactionCounts.thumbs_up === 0, "thumbs 0");

  // Invalid reaction
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "nope" }),
  });
  assert(r.status === 400, "invalid reaction 400");

  // Unauth like
  r = await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "heart" }),
  });
  assert(r.status === 401, "unauth 401");

  // List with token shows myReaction after re-like
  await fetch(`${BASE}/api/likes/${postId}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ reaction: "clap" }),
  });
  r = await fetch(`${BASE}/api/posts`, { headers: auth });
  const list2 = await j(r);
  const mine = list2.find((p) => p.id === postId);
  assert(mine?.myReaction === "clap", "list includes myReaction");

  console.log("All integration checks passed.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
