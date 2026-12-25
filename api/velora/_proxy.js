const windows = new Map();
const LIMIT = 20;
const WINDOW_MS = 60_000;

module.exports = async function proxy(req, res, resource) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const allowed = resource === "menu" ? ["GET"] : ["POST"];
  if (!allowed.includes(req.method || "GET")) {
    res.setHeader("Allow", allowed.join(", "));
    return res.status(405).json({ error: "Method not allowed." });
  }
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  const now = Date.now();
  const current = windows.get(ip);
  if (!current || current.until <= now) windows.set(ip, { count: 1, until: now + WINDOW_MS });
  else if (current.count >= LIMIT) return res.status(429).json({ error: "Too many requests. Please try again shortly." });
  else current.count += 1;

  const base = process.env.RESTAURANT_OS_API_URL;
  const secret = process.env.VELORA_INTEGRATION_SECRET;
  if (!base || !secret) return res.status(503).json({ error: "Restaurant integration is not configured." });

  let body;
  if (req.method === "POST") {
    body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    if (Buffer.byteLength(body, "utf8") > 12_000) return res.status(413).json({ error: "Request is too large." });
  }

  try {
    const upstream = await fetch(base.replace(/\/$/, "") + "/api/integrations/velora/" + resource, {
      method: req.method,
      headers: {
        Authorization: "Bearer " + secret,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body } : {}),
      cache: "no-store",
    });
    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.send(text || "{}");
  } catch (error) {
    console.error("[VELORA_RESTAURANT_PROXY]", error);
    return res.status(502).json({ error: "Restaurant system is temporarily unreachable." });
  }
};
