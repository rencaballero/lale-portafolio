/* =====================================================
   MENÚ DE CELULAR + HEADER AL HACER SCROLL
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  if (!header) return;

  const toggle = header.querySelector(".menu-toggle");
  const mobile = header.querySelector(".mobile-menu");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open);
    mobile.hidden = !open;
    document.body.classList.toggle("no-scroll", open);
  });

  // Agrega una línea fina debajo del header cuando bajas
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});
