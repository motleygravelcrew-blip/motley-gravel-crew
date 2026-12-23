(() => {
  "use strict";

  const grid = document.getElementById("mgc-social-feed-grid");
  const status = document.getElementById("mgc-social-feed-status");
  if (!grid || !status) return;

  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url : null;
    } catch (_) {
      return null;
    }
  };

  const isFacebookHost = (url) =>
    url && (url.hostname === "facebook.com" || url.hostname.endsWith(".facebook.com"));

  const isFacebookPostUrl = (url) =>
    isFacebookHost(url) &&
    (/\/posts\//i.test(url.pathname) ||
      /\/permalink\.php$/i.test(url.pathname) ||
      /\/videos\//i.test(url.pathname) ||
      /\/reel\//i.test(url.pathname));

  const safeFacebookImage = (value) => {
    const url = safeUrl(value);
    return url && /(^|\.)fbcdn\.net$|(^|\.)fbsbx\.com$/i.test(url.hostname) ? url.href : "";
  };

  const isPlaceholder = (value) =>
    /^(this content isn't available right now|when this happens, it's usually because the owner only shared it with a small group of people, changed who can see it or it's been deleted\.?|motley gravel crew updated their (status|profile picture|cover photo)\.?|view this update on facebook\.?)$/i.test(value.trim());

  const renderPost = (post) => {
    const card = document.createElement("article");
    card.className = "mgc-social-post";
    const body = document.createElement("div");
    body.className = "mgc-social-post-body";

    const sharedUrl = safeUrl(post.shared_url);
    const sharedFacebookPost = isFacebookPostUrl(sharedUrl);
    const pagePostUrl = safeUrl(post.permalink_url);

    // Embed the MGC share itself, not just the source URL. This preserves
    // the MGC caption and lets Facebook render the original shared post/media.
    if (sharedFacebookPost && isFacebookPostUrl(pagePostUrl)) {
      const embed = document.createElement("iframe");
      embed.src = "https://www.facebook.com/plugins/post.php?href=" +
        encodeURIComponent(pagePostUrl.href) + "&show_text=true&width=500";
      embed.title = "Motley Gravel Crew shared Facebook post";
      embed.loading = "lazy";
      embed.referrerPolicy = "strict-origin-when-cross-origin";
      embed.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share");
      embed.className = "mgc-social-post-embed";
      card.appendChild(embed);
      card.classList.add("mgc-social-post-shared");
    } else {
      const imageUrl = safeFacebookImage(post.full_picture);
      if (imageUrl) {
        const image = document.createElement("img");
        image.src = imageUrl;
        image.alt = post.attachment_title
          ? "Facebook post image: " + post.attachment_title
          : "Image from a Motley Gravel Crew Facebook post";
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
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Australia/Perth"
      }).format(parsedDate);
    } else {
      date.textContent = "MGC Facebook";
    }
    date.className = "mgc-social-post-date";
    body.appendChild(date);

    const messageText = [post.message, post.attachment_description, post.story]
      .find((value) => typeof value === "string" && value.trim() && !isPlaceholder(value.trim()));

    if (typeof post.attachment_title === "string" &&
        post.attachment_title.trim() &&
        !/^motley gravel crew$/i.test(post.attachment_title.trim()) &&
        post.attachment_title.trim() !== messageText) {
      const title = document.createElement("h3");
      title.className = "mgc-social-post-title";
      title.textContent = post.attachment_title.trim();
      body.appendChild(title);
    }

    if (messageText) {
      const message = document.createElement("p");
      message.className = "mgc-social-post-message";
      message.textContent = messageText.trim();
      body.appendChild(message);
    } else if (!sharedFacebookPost && !safeFacebookImage(post.full_picture)) {
      const message = document.createElement("p");
      message.className = "mgc-social-post-message mgc-social-post-no-message";
      message.textContent = "Open this update on Facebook to view the full post.";
      body.appendChild(message);
    }

    if (sharedUrl && !isFacebookHost(sharedUrl)) {
      const sourceLink = document.createElement("a");
      sourceLink.href = sharedUrl.href;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.className = "mgc-social-post-link mgc-social-post-source-link";
      sourceLink.textContent = "OPEN SHARED LINK ↗";
      body.appendChild(sourceLink);
    }

    if (pagePostUrl && isFacebookHost(pagePostUrl)) {
      const link = document.createElement("a");
      link.href = pagePostUrl.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "mgc-social-post-link";
      link.textContent = "VIEW ON FACEBOOK ↗";
      body.appendChild(link);
    }

    card.appendChild(body);
    return card;
  };

  fetch("/api/facebook-feed", {
    headers: { "Accept": "application/json" },
    credentials: "same-origin"
  })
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
