const GRAPH_VERSION = "v27.0";
const PAGE_ID = "189209124281476";
const CACHE_SECONDS = 900;

export async function onRequestGet({ env }) {
  const token = env.MGC_FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!token) {
    return json({ error: "Facebook feed is not configured." }, 503, { "Cache-Control": "no-store" });
  }

  const cacheKey = new Request("https://motleygravelcrew.com/api/facebook-feed?schema=shared-v2");
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  // /feed includes Page shares/reposts; /posts can omit important shared-feed content.
  const graphUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${PAGE_ID}/feed`);
  graphUrl.searchParams.set(
    "fields",
    "id,message,story,created_time,permalink_url,full_picture,attachments{media,type,url,title,description,subattachments{media,type,url,title,description}}"
  );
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

    const posts = (Array.isArray(payload.data) ? payload.data : []).map((post) => {
      const attachment = Array.isArray(post.attachments?.data) ? post.attachments.data[0] : null;
      const nested = Array.isArray(attachment?.subattachments?.data) ? attachment.subattachments.data : [];
      const imageCandidates = [
        post.full_picture,
        attachment?.media?.image?.src,
        ...nested.map((item) => item?.media?.image?.src)
      ];
      const image = imageCandidates.find((value) => typeof value === "string" && value.startsWith("https://")) || "";
      return {
        id: typeof post.id === "string" ? post.id : "",
        message: typeof post.message === "string" ? post.message : "",
        story: typeof post.story === "string" ? post.story : "",
        attachment_title: typeof attachment?.title === "string" ? attachment.title : "",
        attachment_description: typeof attachment?.description === "string" ? attachment.description : "",
        shared_url: typeof attachment?.target?.url === "string" ? attachment.target.url : (typeof attachment?.url === "string" ? attachment.url : ""),
        created_time: typeof post.created_time === "string" ? post.created_time : "",
        permalink_url: typeof post.permalink_url === "string" ? post.permalink_url : "",
        full_picture: image
      };
    });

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
