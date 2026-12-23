(() => {
  "use strict";
  const grid = document.getElementById("mgc-social-feed-grid");
  const status = document.getElementById("mgc-social-feed-status");
  if (!grid || !status) return;

  const safeFacebookImage = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && /(^|\.)fbcdn\.net$|(^|\.)fbsbx\.com$/i.test(url.hostname) ? url.href : "";
    } catch (_) { return ""; }
  };

  const renderPost = (post) => {
    const card = document.createElement("article");
    card.className = "mgc-social-post";
    const body = document.createElement("div");
    body.className = "mgc-social-post-body";

    let hasSharedEmbed = false;
    if (typeof post.shared_url === "string" && post.shared_url) {
      try {
        const sharedUrl = new URL(post.shared_url);
        if (sharedUrl.protocol === "https:" && (sharedUrl.hostname === "facebook.com" || sharedUrl.hostname.endsWith(".facebook.com"))) {
          const embed = document.createElement("iframe");
          embed.src = "https://www.facebook.com/plugins/post.php?href=" + encodeURIComponent(sharedUrl.href) + "&show_text=true&width=500";
          embed.title = "Original shared Facebook post";
          embed.loading = "lazy";
          embed.referrerPolicy = "strict-origin-when-cross-origin";
          embed.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share");
          embed.className = "mgc-social-post-embed";
          card.appendChild(embed);
          hasSharedEmbed = true;
        }
      } catch (_) {}
    }

    if (post.full_picture && !hasSharedEmbed) {
      const imageUrl = safeFacebookImage(post.full_picture);
      if (imageUrl) {
        const image = document.createElement("img");
        image.src = imageUrl;
        image.alt = "Image from a Motley Gravel Crew Facebook post";
        image.loading = "lazy";
        image.decoding = "async";
        image.className = "mgc-social-post-image";
        card.appendChild(image);
      }
    }

    const date = document.createElement("time");
    const parsedDate = new Date(post.created_time);
    if (!Number.isNaN(parsedDate.getTime())) {
      date.dateTime = parsedDate.toISOString();
      date.textContent = new Intl.DateTimeFormat("en-AU", {
        day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Perth"
      }).format(parsedDate);
    } else {
      date.textContent = "MGC Facebook";
    }
    date.className = "mgc-social-post-date";
    body.appendChild(date);

    const candidates = [post.message, post.attachment_description, post.attachment_title, post.story];
    const displayMessage = candidates.find((value) =>
      typeof value === "string" &&
      value.trim() &&
      !/^(this content isn't available right now|when this happens, it's usually because the owner only shared it with a small group of people, changed who can see it or it's been deleted\.?|motley gravel crew updated their (status|profile picture|cover photo)\.?$)/i.test(value.trim())
    ) || "";
    if (displayMessage) {
      const message = document.createElement("p");
      message.className = "mgc-social-post-message";
      message.textContent = displayMessage;
      body.appendChild(message);
    } else {
      const message = document.createElement("p");
      message.className = "mgc-social-post-message mgc-social-post-no-message";
      message.textContent = "View this update on Facebook.";
      body.appendChild(message);
    }

    if (post.permalink_url) {
      try {
        const linkUrl = new URL(post.permalink_url);
        if (linkUrl.protocol === "https:" && (linkUrl.hostname === "facebook.com" || linkUrl.hostname.endsWith(".facebook.com"))) {
          const link = document.createElement("a");
          link.href = linkUrl.href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.className = "mgc-social-post-link";
          link.textContent = "VIEW ON FACEBOOK ↗";
          body.appendChild(link);
        }
      } catch (_) {}
    }
    card.appendChild(body);
    return card;
  };

  fetch("/api/facebook-feed", { headers: { "Accept": "application/json" }, credentials: "same-origin" })
    .then((response) => {
      if (!response.ok) throw new Error("Feed unavailable");
      return response.json();
    })
    .then((payload) => {
      const posts = Array.isArray(payload.posts)
        ? payload.posts.filter((post) =>
          !/updated their (status|profile picture|cover photo)\.?$/i.test(post.story || "") &&
          !/^motley gravel crew$/i.test(post.attachment_title || "")
        ).slice(0, 6)
        : [];
      if (!posts.length) {
        status.textContent = "There are no recent Facebook posts to display. Visit the MGC Facebook page for the latest.";
        return;
      }
      posts.forEach((post) => grid.appendChild(renderPost(post)));
      status.textContent = "Latest MGC Facebook updates";
    })
    .catch(() => {
      status.textContent = "The Facebook feed is temporarily unavailable. You can still catch up on the MGC Facebook page.";
    });
})();
