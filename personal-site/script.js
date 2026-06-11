let lang = localStorage.getItem("site-lang") || "en";

function applyI18n() {
  const dict = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("lang-toggle").textContent =
    lang === "en" ? "中文" : "EN";
}

function renderAboutFacts() {
  const ul = document.getElementById("about-facts");
  ul.innerHTML = "";
  ABOUT_FACTS.forEach((fact) => {
    const li = document.createElement("li");
    li.textContent = fact[lang];
    ul.appendChild(li);
  });
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";
  const statusLabel = {
    live: { en: "Live", zh: "已上线" },
    beta: { en: "Beta", zh: "内测中" },
    building: { en: "Building", zh: "开发中" },
  };
  PRODUCTS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";

    const head = document.createElement("div");
    head.className = "card-head";
    const h3 = document.createElement("h3");
    h3.textContent = p.name;
    const badge = document.createElement("span");
    badge.className = `badge badge-${p.status}`;
    badge.textContent = statusLabel[p.status][lang];
    head.append(h3, badge);

    const tagline = document.createElement("p");
    tagline.className = "card-tagline";
    tagline.textContent = p.tagline[lang];

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = p.description[lang];

    card.append(head, tagline, desc);

    if (p.link) {
      const a = document.createElement("a");
      a.className = "card-link";
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = lang === "en" ? "Visit →" : "访问 →";
      card.appendChild(a);
    }

    grid.appendChild(card);
  });
}

function renderTravelPoints() {
  const wrap = document.getElementById("travel-points");
  wrap.innerHTML = "";
  TRAVEL_POINTS.forEach((pt) => {
    const div = document.createElement("div");
    div.className = "travel-point";
    const h3 = document.createElement("h3");
    h3.textContent = pt.title[lang];
    const p = document.createElement("p");
    p.textContent = pt.text[lang];
    div.append(h3, p);
    wrap.appendChild(div);
  });
}

function renderVideos() {
  const grid = document.getElementById("video-grid");
  grid.innerHTML = "";
  VIDEOS.forEach((v) => {
    const card = document.createElement("article");
    card.className = "video-card";

    const frame = document.createElement("div");
    frame.className = "frame";
    if (v.id && !v.id.startsWith("VIDEO_ID")) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${v.id}`;
      iframe.title = v.title[lang];
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
    } else {
      const ph = document.createElement("div");
      ph.className = "placeholder";
      ph.textContent = lang === "en" ? "Video coming soon" : "视频即将上线";
      frame.appendChild(ph);
    }

    const title = document.createElement("p");
    title.className = "video-title";
    title.textContent = v.title[lang];

    card.append(frame, title);
    grid.appendChild(card);
  });
}

function renderAll() {
  applyI18n();
  renderAboutFacts();
  renderProducts();
  renderTravelPoints();
  renderVideos();
  document.getElementById("channel-link").href = SITE.channelUrl;
  document.getElementById("contact-email").href = `mailto:${SITE.email}`;
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "zh" : "en";
  localStorage.setItem("site-lang", lang);
  renderAll();
});

renderAll();
