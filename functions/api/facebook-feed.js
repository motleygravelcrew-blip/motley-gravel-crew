const GRAPH_VERSION = "v27.0";
const PAGE_ID = "189209124281476";
const CACHE_SECONDS = 900;

export async function onRequestGet({ env }) {
  const token = env.MGC_FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!token) {
    return json({ error: "Facebook feed is not configured." }, 503, { "Cache-Control": "no-store" });
  }

  const cacheKey = new Request("https://motleygravelcrew.com/api/facebook-feed");
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const graphUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${PAGE_ID}/posts`);
  graphUrl.searchParams.set("fields", "id,message,created_time,permalink_url,full_picture");
  graphUrl.searchParams.set("limit", "10");
  graphUrl.searchParams.set("access_token", token);

  try {
    const upstream = await fetch(graphUrl.toString(), {
      headers: { "Accept": "application/json" }
    });
    const payload = await upstream.json();
    if (!upstream.ok || payload.error) {
      return json({ error: "Facebook feed could not be retrieved." }, 502, { "Cache-Control": "no-store" });
    }

    const posts = (Array.isArray(payload.data) ? payload.data : []).map((post) => ({
      id: typeof post.id === "string" ? post.id : "",
      message: typeof post.message === "string" ? post.message : "",
      created_time: typeof post.created_time === "string" ? post.created_time : "",
      permalink_url: typeof post.permalink_url === "string" ? post.permalink_url : "",
      full_picture: typeof post.full_picture === "string" ? post.full_picture : ""
    }));

    const response = json({ posts, fetched_at: new Date().toISOString() }, 200, {
      "Cache-Control": `public, max-age=${CACHE_SECONDS}`
    });
    await cache.put(cacheKey, response.clone());
    return response;
  } catch (_) {
    return json({ error: "Facebook feed is temporarily unavailable." }, 502, { "Cache-Control": "no-store" });
  }
}

function json(body, status, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}
