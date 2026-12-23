(() => {
  "use strict";

  const grid = document.getElementById("mgc-social-feed-grid");
  const status = document.getElementById("mgc-social-feed-status");
  if (!grid || !status) return;

  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url : null;
    } catch (_) { return null; }
  };

  const isFacebookHost = (url) =>
    url && (url.hostname === "facebook.com" || url.hostname.endsWith(".facebook.com"));

  const isFacebookPostUrl = (url) =>
    isFacebookHost(url) &&
    (/\/posts\//i.test(url.pathname) ||
      /\/permalink\.php$/i.test(url.pathname) ||
      /\/videos\//i.test(url.pathname) ||
      /\/reel\//i.test(url.pathname) ||
      /\/photo(?:\.php)?$/i.test(url.pathname));

  const safeFacebookImage = (value) => {
    const url = safeUrl(value);
    return url && /(^|\.)fbcdn\.net$|(^|\.)fbsbx\.com$/i.test(url.hostname) ? url.href : "";
  };

  const isPlaceholder = (value) =>
    /^(this content isn't available right now|when this happens, it's usually because the owner only shared it with a small group of people, changed who can see it or it's been deleted\.?|motley gravel crew updated their (status|profile picture|cover photo)\.?|view this update on facebook\.?)$/i.test(value.trim());

  const cleanText = (...values) =>
    values.find((value) => typeof value === "string" && value.trim() && !isPlaceholder(value.trim()))?.trim() || "";

  const renderPost = (post) => {
    const card = document.createElement("article");
    card.className = "mgc-social-post";
    const body = document.createElement("div");
    body.className = "mgc-social-post-body";

    const sharedUrl = safeUrl(post.shared_url);
    const pagePostUrl = safeUrl(post.permalink_url);
    const sharedFacebookPost = isFacebookPostUrl(sharedUrl);

    // Embed the original publisher's public Facebook post, while retaining
    // the MGC share caption and link to the MGC Page post.
    if (sharedFacebookPost) {
      const embed = document.createElement("iframe");
      embed.src = "https://www.facebook.com/plugins/post.php?href=" +
        encodeURIComponent(sharedUrl.href) + "&show_text=true&width=500";
      embed.title = "Original shared Facebook post";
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
        image.alt = cleanText(post.attachment_title) || "Image from a Motley Gravel Crew Facebook post";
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

    const titleText = cleanText(post.attachment_title);
    const messageText = cleanText(post.message, post.attachment_description, post.story);

    if (titleText && !/^motley gravel crew$/i.test(titleText) && titleText !== messageText) {
      const title = document.createElement("h3");
      title.className = "mgc-social-post-title";
      title.textContent = titleText;
      body.appendChild(title);
    }

    if (messageText) {
      const message = document.createElement("p");
      message.className = "mgc-social-post-message";
      message.textContent = messageText;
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
      link.textContent = "VIEW MGC POST ON FACEBOOK ↗";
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
        ? payload.posts.filter((post) => {
            const story = typeof post.story === "string" ? post.story : "";
            const title = typeof post.attachment_title === "string" ? post.attachment_title : "";
            const message = typeof post.message === "string" ? post.message : "";
            const routineActivity = /updated their (status|profile picture|cover photo)\.?$/i.test(story) ||
              /^motley gravel crew$/i.test(title);
            const unavailableOnly = [message, title, post.attachment_description, story]
              .filter((value) => typeof value === "string" && value.trim())
              .every((value) => isPlaceholder(value.trim()));
            return !routineActivity && !unavailableOnly;
          }).slice(0, 3)
        : [];

      if (!posts.length) {
        status.textContent = "There are no recent crew updates to display. Visit the MGC Facebook page for the latest.";
        return;
      }

      posts.forEach((post) => grid.appendChild(renderPost(post)));
      status.textContent = "Three recent updates from MGC and the cycling community";
    })
    .catch(() => {
      status.textContent = "The Facebook feed is temporarily unavailable. You can still catch up on the MGC Facebook page.";
    });
})();
