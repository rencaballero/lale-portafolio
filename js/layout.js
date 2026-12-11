/* =====================================================
   HEADER Y FOOTER COMPARTIDOS
   -----------------------------------------------------
   Para no repetir el menú en cada página, este archivo
   lo dibuja dentro de <header id="site-header"> y
   <footer id="site-footer">.
   Cada página dice cuál es con <body data-page="...">
   para marcar el link activo.
===================================================== */

const ICONS = {
  globe: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 8h14l-1.2 12.5H6.2L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
};

function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const page = document.body.dataset.page;
  const link = (href, key, name) =>
    `<li><a href="${href}" class="nav-link${page === name ? " is-active" : ""}" data-i18n="${key}"></a></li>`;

  header.className = "site-header";
  header.innerHTML = `
    <div class="header-inner">
      <button class="menu-toggle" aria-expanded="false" data-i18n-aria="nav.menu">
        <span></span><span></span>
      </button>

      <nav class="nav nav-left" aria-label="principal">
        <ul>
          ${link("index.html", "nav.home", "home")}
          ${link("portafolio.html", "nav.portfolio", "portfolio")}
          ${link("sobre-mi.html", "nav.about", "about")}
        </ul>
      </nav>

      <a href="index.html" class="logo" aria-label="Lale Hernández — inicio">
        <img src="${SITE.logo}" alt="Lale Hernández" />
      </a>

      <div class="nav-right">
        <nav class="nav" aria-label="secundario">
          <ul>
            ${link("tienda.html", "nav.shop", "shop")}
            ${link("contacto.html", "nav.contact", "contact")}
          </ul>
        </nav>

        <div class="lang">
          <button class="icon-btn lang-toggle" aria-haspopup="true" aria-expanded="false" data-i18n-aria="nav.language">
            ${ICONS.globe}<span class="lang-current"></span>
          </button>
          <ul class="lang-menu" role="menu">
            <li><button role="menuitem" data-lang="es">Español</button></li>
            <li><button role="menuitem" data-lang="en">English</button></li>
            <li><button role="menuitem" data-lang="fr">Français</button></li>
          </ul>
        </div>

        <button class="icon-btn cart-toggle" data-i18n-aria="nav.cart">
          ${ICONS.cart}<span class="cart-count" hidden>0</span>
        </button>
      </div>
    </div>

    <!-- Menú para celular -->
    <div class="mobile-menu" hidden>
      <ul>
        ${link("index.html", "nav.home", "home")}
        ${link("portafolio.html", "nav.portfolio", "portfolio")}
        ${link("sobre-mi.html", "nav.about", "about")}
        ${link("tienda.html", "nav.shop", "shop")}
        ${link("contacto.html", "nav.contact", "contact")}
      </ul>
    </div>
  `;

  setupLangMenu(header);
}

function setupLangMenu(header) {
  const toggle = header.querySelector(".lang-toggle");
  const menu = header.querySelector(".lang-menu");
  const current = header.querySelector(".lang-current");

  const refresh = () => {
    current.textContent = getLang().toUpperCase();
    menu.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === getLang()));
  };

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang]");
    if (!btn) return;
    setLang(btn.dataset.lang);
    refresh();
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  });
  document.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  });
  refresh();
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-inner">
      <p class="footer-name">Lale Hernández</p>
      <ul class="footer-links">
        <li><a href="${SITE.links.instagram}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="${SITE.links.vimeo}" target="_blank" rel="noopener">Vimeo</a></li>
        <li><a href="${SITE.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
      </ul>
      <p class="footer-copy">© ${new Date().getFullYear()} Lale Hernández. <span data-i18n="footer.rights"></span></p>
      <a href="#" class="footer-top">↑ <span data-i18n="footer.top"></span></a>
    </div>
  `;
}

function renderCartDrawer() {
  const drawer = document.createElement("aside");
  drawer.className = "cart-drawer";
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `
    <div class="cart-backdrop"></div>
    <div class="cart-panel" role="dialog" aria-modal="true">
      <div class="cart-head">
        <h2 class="cart-title" data-i18n="cart.title"></h2>
        <button class="icon-btn cart-close" data-i18n-aria="cart.close">${ICONS.close}</button>
      </div>
      <div class="cart-body"></div>
      <div class="cart-foot"></div>
    </div>
  `;
  document.body.appendChild(drawer);
}

// Se ejecuta en cuanto carga la página
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderCartDrawer();
  applyTranslations();
});
