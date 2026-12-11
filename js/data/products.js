/* =====================================================
   TIENDA (PRÓXIMAMENTE)
   -----------------------------------------------------
   SHOP_ENABLED = false  → la tienda se ve, pero los
   botones dicen "Próximamente" y no se puede comprar.

   Cuando Lale quiera vender:
   1. Cambiar SHOP_ENABLED a true.
   2. Poner precio real (en MXN) a cada foto.
   3. Conectar un sistema de pago (ver README:
      Stripe Payment Links, Shopify Buy Button, etc.).

   Las fotos de abajo son EJEMPLOS tomados de sus
   series; ella decide cuáles se venden.
===================================================== */

const SHOP_ENABLED = false;
const CURRENCY = "MXN";

const PRODUCTS = [
  {
    id: "callejera-01",
    title: "Calle I",
    series: "Fotografía callejera",
    image: CDN + "3fa65f0f-2a24-40fb-8a3a-a6748b3bc765_rw_3840.jpg?h=2b31dbfa8027e248c15ad389689a62f2",
    price: null, // ej. 1200
    sizes: ["A4", "A3", "50×70 cm"],
  },
  {
    id: "callejera-02",
    title: "Calle II",
    series: "Fotografía callejera",
    image: CDN + "c16eb2c1-c973-4eaa-a579-01519724df29_rw_1920.jpg?h=688c2e2b29606eebe1e1ae3c393ce73b",
    price: null,
    sizes: ["A4", "A3", "50×70 cm"],
  },
  {
    id: "callejera-03",
    title: "Calle III",
    series: "Fotografía callejera",
    image: CDN + "e9a0947c-3f77-4bb7-b7e6-3c40e788d2b0_rw_3840.JPG?h=edee250f1fcfd73f8c876a1b151c69e6",
    price: null,
    sizes: ["A4", "A3", "50×70 cm"],
  },
  {
    id: "luz-01",
    title: "Luz I",
    series: "Sin título",
    image: "assets/images/hero/hero-1.jpg.jpeg",
    price: null,
    sizes: ["A4", "A3", "50×70 cm"],
  },
  {
    id: "luz-02",
    title: "Luz II",
    series: "Sin título",
    image: "assets/images/hero/hero-2.jpg.jpeg",
    price: null,
    sizes: ["A4", "A3", "50×70 cm"],
  },
  {
    id: "callejera-04",
    title: "Calle IV",
    series: "Fotografía callejera",
    image: CDN + "621f471c-80a4-415a-98ab-66a0a6312296_rw_3840.JPG?h=32c45fffbf4a4f7e10a7703a3c37c08d",
    price: null,
    sizes: ["A4", "A3", "50×70 cm"],
  },
];
