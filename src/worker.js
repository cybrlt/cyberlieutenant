// Cyber Lieutenant — Worker: serves the static site and a tiny anonymous easter-egg counter.
// Privacy: no IP is stored. A one-way hash of (salt + day + IP + egg) is kept for one day
// only, to stop the same visitor counting the same egg twice. Old hashes are deleted daily.

const EGGS = ["recon", "lost", "konami", "bunker", "vault", "signal"];
const ORIGINS = ["https://cyberlieutenant.com", "https://www.cyberlieutenant.com", "http://localhost:1313"];
let ready = false;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff", ...extra },
  });

async function init(env) {
  if (ready) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS eggs (id TEXT PRIMARY KEY, found INTEGER NOT NULL DEFAULT 0)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS seen (h TEXT PRIMARY KEY, day TEXT NOT NULL)"),
  ]);
  ready = true;
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function claim(request, env) {
  const origin = request.headers.get("Origin") || "";
  if (!ORIGINS.includes(origin)) return json({ error: "forbidden" }, 403);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad request" }, 400); }
  const id = typeof body?.id === "string" ? body.id : "";
  if (!EGGS.includes(id)) return json({ error: "unknown egg" }, 400);

  await init(env);
  const day = new Date().toISOString().slice(0, 10);
  const ip = request.headers.get("CF-Connecting-IP") || "";
  const h = await sha256(`${env.SALT || "cylt-change-me"}|${day}|${ip}|${id}`);

  const res = await env.DB.prepare("INSERT OR IGNORE INTO seen (h, day) VALUES (?, ?)").bind(h, day).run();
  const isNew = (res.meta?.changes || 0) > 0;
  if (isNew) {
    await env.DB.batch([
      env.DB.prepare("INSERT INTO eggs (id, found) VALUES (?, 1) ON CONFLICT(id) DO UPDATE SET found = found + 1").bind(id),
      env.DB.prepare("DELETE FROM seen WHERE day < ?").bind(day),
    ]);
  }
  return json({ ok: true, counted: isNew }, 200, { "access-control-allow-origin": origin });
}

async function stats(env) {
  await init(env);
  const { results } = await env.DB.prepare("SELECT id, found FROM eggs").all();
  const counts = Object.fromEntries(EGGS.map((e) => [e, 0]));
  for (const r of results || []) if (r.id in counts) counts[r.id] = r.found;
  return json({ total: EGGS.length, counts }, 200, { "cache-control": "public, max-age=60" });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    try {
      if (pathname === "/api/egg" && request.method === "POST") return await claim(request, env);
      if (pathname === "/api/eggs" && request.method === "GET") return await stats(env);
      if (pathname.startsWith("/api/")) return json({ error: "not found" }, 404);
    } catch (e) {
      return json({ error: "server error" }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};
