/* =====================================================
   CARRITO
   -----------------------------------------------------
   Guarda los productos en el navegador (localStorage).
   Mientras SHOP_ENABLED sea false, el carrito sólo
   muestra el aviso de "la tienda abrirá pronto".
   El botón "Pagar" está listo para conectarse a un
   sistema de pago (ver README).
===================================================== */

const Cart = {
  KEY: "lale-cart",

  items() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch {
      return [];
    }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.render();
  },

  add(id, size) {
    if (!SHOP_ENABLED) return;
    const items = this.items();
    const found = items.find((i) => i.id === id && i.size === size);
    if (found) found.qty += 1;
    else items.push({ id, size, qty: 1 });
    this.save(items);
    this.open();
  },

  remove(index) {
    const items = this.items();
    items.splice(index, 1);
    this.save(items);
  },

  total() {
    return this.items().reduce((sum, i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return sum + (p && p.price ? p.price * i.qty : 0);
    }, 0);
  },

  open() {
    document.querySelector(".cart-drawer").classList.add("is-open");
    document.querySelector(".cart-drawer").setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  },

  close() {
    document.querySelector(".cart-drawer").classList.remove("is-open");
    document.querySelector(".cart-drawer").setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  },

  render() {
    const items = this.items();
    const count = items.reduce((n, i) => n + i.qty, 0);
    const badge = document.querySelector(".cart-count");
    if (badge) {
      badge.textContent = count;
      badge.hidden = count === 0;
    }

    const body = document.querySelector(".cart-body");
    const foot = document.querySelector(".cart-foot");
    if (!body) return;

    if (!SHOP_ENABLED) {
      body.innerHTML = `<p class="cart-msg" data-i18n="cart.closed"></p>`;
      foot.innerHTML = "";
    } else if (!items.length) {
      body.innerHTML = `<p class="cart-msg" data-i18n="cart.empty"></p>`;
      foot.innerHTML = "";
    } else {
      body.innerHTML = items
        .map((i, idx) => {
          const p = PRODUCTS.find((x) => x.id === i.id) || {};
          return `
          <div class="cart-item">
            <img src="${p.image}" alt="" />
            <div>
              <p class="cart-item-title">${p.title}</p>
              <p class="cart-item-meta">${i.size} · ×${i.qty}</p>
              <button class="link-btn" data-remove="${idx}" data-i18n="cart.remove"></button>
            </div>
          </div>`;
        })
        .join("");
      foot.innerHTML = `
        <p class="cart-total"><span data-i18n="cart.total"></span> <strong>$${this.total().toLocaleString()} ${CURRENCY}</strong></p>
        <button class="btn btn-full cart-checkout" data-i18n="cart.checkout"></button>`;
    }
    applyTranslations(document.querySelector(".cart-drawer"));
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // layout.js ya dibujó el header y el panel del carrito
  document.querySelector(".cart-toggle").addEventListener("click", () => Cart.open());
  document.querySelector(".cart-close").addEventListener("click", () => Cart.close());
  document.querySelector(".cart-backdrop").addEventListener("click", () => Cart.close());
  document.addEventListener("keydown", (e) => e.key === "Escape" && Cart.close());

  document.querySelector(".cart-body").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (btn) Cart.remove(Number(btn.dataset.remove));
  });

  document.querySelector(".cart-foot").addEventListener("click", (e) => {
    if (e.target.closest(".cart-checkout")) {
      // TODO: aquí se conecta el pago (Stripe, Shopify, Mercado Pago...)
      alert("Pago pendiente de configurar");
    }
  });

  Cart.render();
});
