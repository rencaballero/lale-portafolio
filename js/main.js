/* =====================================================
   CONTENIDO DINÁMICO DE CADA PÁGINA
   -----------------------------------------------------
   Según <body data-page="...">, dibuja la cuadrícula de
   proyectos, el detalle de un proyecto, la tienda, etc.
   Se vuelve a dibujar cuando cambias de idioma.
===================================================== */

/* ---------- Tarjeta de proyecto (portada + título rojo) ---------- */
function projectCard(p) {
  return `
    <a class="card reveal" href="proyecto.html?p=${p.slug}" data-category="${p.category}">
      <div class="card-media">
        <img src="${p.cover}" alt="${p.title}" loading="lazy" />
      </div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-meta">${p.year} · <span data-i18n="filter.${p.category}"></span></p>
    </a>`;
}

/* ---------- INICIO ---------- */
function renderHome() {
  const grid = document.getElementById("home-grid");
  if (grid) grid.innerHTML = PROJECTS.slice(0, 6).map(projectCard).join("");

  const aboutPhoto = document.getElementById("home-about-photo");
  if (aboutPhoto) aboutPhoto.src = SITE.aboutPhoto;

  const reel = document.getElementById("home-reel");
  if (reel && !reel.dataset.ready) {
    reel.innerHTML = `<iframe src="${SITE.reel.embed}" title="Demo reel — Lale Hernández" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    reel.dataset.ready = "1";
  }
}

/* ---------- PORTAFOLIO ---------- */
function renderPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(projectCard).join("");

  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((btn) => {
    btn.onclick = () => {
      filters.forEach((b) => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      grid.querySelectorAll(".card").forEach((c) => {
        c.hidden = f !== "all" && c.dataset.category !== f;
      });
    };
  });
}

/* ---------- DETALLE DE PROYECTO ---------- */
function renderProject() {
  const root = document.getElementById("project");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("p");
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[index];

  if (!p) {
    root.innerHTML = `<p class="section-intro" data-i18n="project.notfound"></p>
      <p class="center"><a class="link-arrow" href="portafolio.html" data-i18n="project.back"></a></p>`;
    return;
  }

  document.title = `${p.title} | Lale Hernández`;
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  root.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">${p.year} · <span data-i18n="filter.${p.category}"></span></p>
      <h1 class="page-title">${p.title}</h1>
      ${tr(p.description) ? `<p class="page-subtitle project-desc">${tr(p.description)}</p>` : ""}
      <div class="project-facts">
        ${p.roles ? `<div><p class="fact-label" data-i18n="project.roles"></p><p>${tr(p.roles)}</p></div>` : ""}
        ${
          p.awards
            ? `<div><p class="fact-label" data-i18n="project.awards"></p>${p.awards.map((a) => `<p>${tr(a)}</p>`).join("")}</div>`
            : ""
        }
      </div>
    </header>

    ${p.video ? `<div class="video-wrap reveal"><iframe src="${p.video}" title="${p.title}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>` : ""}

    <div class="project-gallery">
      ${p.images.map((src, i) => `<figure class="reveal"><img src="${src}" alt="${p.title} — ${i + 1}" loading="lazy" data-lightbox="${i}" /></figure>`).join("")}
    </div>

    <nav class="project-nav">
      <a class="link-arrow back" href="portafolio.html">← <span data-i18n="project.back"></span></a>
      <a class="link-arrow" href="proyecto.html?p=${next.slug}"><span data-i18n="project.next"></span>: ${next.title} →</a>
    </nav>
  `;
  setupLightbox(p.images);
}

/* ---------- Visor de fotos en grande (lightbox) ---------- */
function setupLightbox(images) {
  let box = document.querySelector(".lightbox");
  if (!box) {
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `
      <button class="lb-btn lb-close" aria-label="cerrar">✕</button>
      <button class="lb-btn lb-prev" aria-label="anterior">←</button>
      <img alt="" />
      <button class="lb-btn lb-next" aria-label="siguiente">→</button>`;
    document.body.appendChild(box);
  }
  const img = box.querySelector("img");
  let current = 0;
  const show = (i) => {
    current = (i + images.length) % images.length;
    img.src = images[current];
  };
  const close = () => {
    box.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.onclick = () => {
      show(Number(el.dataset.lightbox));
      box.classList.add("is-open");
      document.body.classList.add("no-scroll");
    };
  });
  box.querySelector(".lb-close").onclick = close;
  box.querySelector(".lb-prev").onclick = () => show(current - 1);
  box.querySelector(".lb-next").onclick = () => show(current + 1);
  box.onclick = (e) => e.target === box && close();
  document.onkeydown = (e) => {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  };
}

/* ---------- TIENDA ---------- */
function renderShop() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(
    (p) => `
    <article class="product reveal${SHOP_ENABLED ? "" : " is-disabled"}">
      <div class="card-media product-media">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        ${SHOP_ENABLED ? "" : `<span class="badge" data-i18n="shop.soon"></span>`}
      </div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-meta">${p.series}</p>
      <p class="card-meta">${p.price ? `$${p.price.toLocaleString()} ${CURRENCY}` : `<span data-i18n="shop.price"></span>`}</p>
      <div class="product-actions">
        <label class="sr-only" for="size-${p.id}" data-i18n="shop.size"></label>
        <select id="size-${p.id}" ${SHOP_ENABLED ? "" : "disabled"}>
          ${p.sizes.map((s) => `<option>${s}</option>`).join("")}
        </select>
        <button class="btn btn-small" data-add="${p.id}" ${SHOP_ENABLED ? "" : "disabled"}
          data-i18n="${SHOP_ENABLED ? "shop.add" : "shop.soon"}"></button>
      </div>
    </article>`
  ).join("");

  grid.onclick = (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const size = document.getElementById(`size-${btn.dataset.add}`).value;
    Cart.add(btn.dataset.add, size);
  };

  const notify = document.getElementById("shop-notify");
  if (notify) notify.href = `mailto:${SITE.email}?subject=Tienda%20-%20Avísame`;
}

/* ---------- Visor de documentos (CV y portafolio, sólo ver) ---------- */
function openDocViewer(url, titleKey) {
  let box = document.querySelector(".doc-viewer");
  if (!box) {
    box = document.createElement("dialog"); // <dialog> cierra con Escape y devuelve el foco al botón
    box.className = "doc-viewer";
    box.innerHTML = `
      <button type="button" class="lb-btn lb-close" data-i18n-aria="viewer.close">✕</button>
      <iframe allow="fullscreen"></iframe>`;
    box.querySelector(".lb-close").onclick = () => box.close();
    box.onclick = (e) => e.target === box && box.close();
    box.onclose = () => {
      box.querySelector("iframe").remove(); // deja de cargar el documento
      box.remove();
      document.body.classList.remove("no-scroll");
    };
    document.body.appendChild(box);
  }
  const frame = box.querySelector("iframe");
  frame.title = `${t(titleKey)} — Lale Hernández`;
  frame.src = url;
  applyTranslations(box);
  document.body.classList.add("no-scroll");
  box.showModal();
}

/* ---------- SOBRE MÍ ---------- */
function renderAbout() {
  const photo = document.getElementById("about-photo");
  if (photo) photo.src = SITE.aboutPhoto;
  const cv = document.getElementById("about-cv");
  if (cv) cv.onclick = () => openDocViewer(SITE.links.cv, "about.cv");
  const pdf = document.getElementById("about-pdf");
  if (pdf) pdf.onclick = () => openDocViewer(SITE.links.portfolioPdf, "about.pdf");

  const awards = document.getElementById("about-awards");
  if (awards) {
    awards.innerHTML = PROJECTS.filter((p) => p.awards)
      .flatMap((p) => p.awards.map((a) => `<li><span>${tr(a)}</span><em>${p.title}</em></li>`))
      .join("");
  }
}

/* ---------- CONTACTO ---------- */
function renderContact() {
  const photo = document.getElementById("contact-photo");
  if (photo) photo.src = SITE.contactPhoto;
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    a.textContent = SITE.email;
  });

  const form = document.getElementById("contact-form");
  if (!form || form.dataset.ready) return;
  form.dataset.ready = "1";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const action = form.getAttribute("action");

    // Si todavía no hay servicio de formularios configurado (Formspree),
    // abrimos el correo de la persona con el mensaje ya escrito.
    if (!action || action.includes("TU_ID")) {
      const subject = encodeURIComponent(`Contacto web — ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} · ${data.get("email")}`);
      location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      return;
    }

    const res = await fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (res.ok) {
      form.reset();
      document.getElementById("contact-thanks").hidden = false;
    }
  });
}

/* ---------- Arranque ---------- */
function renderPage() {
  const page = document.body.dataset.page;
  ({
    home: renderHome,
    portfolio: renderPortfolio,
    project: renderProject,
    shop: renderShop,
    about: renderAbout,
    contact: renderContact,
  })[page]?.();
  applyTranslations();
  if (typeof observeReveals === "function") observeReveals();
}

document.addEventListener("DOMContentLoaded", renderPage);
document.addEventListener("langchange", () => {
  // Las páginas con texto que viene de los datos se redibujan
  const page = document.body.dataset.page;
  if (["project", "about"].includes(page)) renderPage();
});
