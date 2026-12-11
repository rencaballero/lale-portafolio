# Lale Hernández — Portafolio

Sitio web de **Lale Hernández**: dirección audiovisual, fotografía documental y edición.

Hecho con HTML, CSS y JavaScript puros (sin frameworks ni instalaciones), para que sea fácil de editar en VS Code.

## Páginas

| Archivo | Qué es |
| --- | --- |
| `index.html` | Inicio: título, demo reel, trabajo seleccionado, resumen "sobre mí" y aviso de la tienda |
| `portafolio.html` | Todos los proyectos, con filtro Cine / Fotografía |
| `proyecto.html?p=<slug>` | Detalle de cada proyecto (se arma solo con los datos) |
| `sobre-mi.html` | Biografía, CV, portafolio PDF y premios |
| `contacto.html` | Formulario de contacto y correo |
| `tienda.html` | Tienda de impresiones (**próximamente**, desactivada) |

Todas las páginas tienen el **mundito** para cambiar idioma (Español / English / Français) y el **carrito**.

## Cómo verlo en tu compu

1. Abre la carpeta `lale-portafolio` en VS Code.
2. Instala la extensión **Live Server** (VS Code te la sugiere sola).
3. Clic derecho en `index.html` → **Open with Live Server**.

También funciona con doble clic en `index.html`, pero Live Server recarga solo cuando guardas.

## Estructura

```
lale-portafolio/
├── index.html, portafolio.html, proyecto.html, sobre-mi.html, contacto.html, tienda.html
├── css/
│   ├── variables.css    ← colores, tipografías y espacios (empieza aquí)
│   ├── style.css        ← reset y estilos generales
│   ├── components.css   ← header, botones, tarjetas, carrito, footer
│   ├── sections.css     ← estilos de cada página
│   └── responsive.css   ← tablet y celular
├── js/
│   ├── data/
│   │   ├── projects.js  ← PROYECTOS: textos, fotos, videos, premios
│   │   └── products.js  ← TIENDA: fotos a la venta, precios, interruptor on/off
│   ├── i18n.js          ← traducciones ES / EN / FR
│   ├── layout.js        ← header y footer compartidos
│   ├── menu.js          ← menú de celular
│   ├── cart.js          ← carrito
│   ├── animations.js    ← aparición suave al hacer scroll
│   └── main.js          ← arma el contenido de cada página
└── assets/images/       ← fotos locales (hero, gallery, shop)
```

## Tareas comunes

**Agregar un proyecto:** en `js/data/projects.js` copia un bloque `{ ... }` de la lista `PROYECTOS` y cambia los datos. Aparece solo en el portafolio y en el inicio.

**Cambiar un texto:** busca la clave en `js/i18n.js` y cámbiala en los tres idiomas.

**Cambiar colores:** `css/variables.css` → `--color-red`, `--color-bg`, etc.

**Usar fotos locales:** guárdalas en `assets/images/gallery/<proyecto>/` y en `projects.js` pon la ruta, por ejemplo `"assets/images/gallery/enraizar/01.jpg"`.

> Por ahora las fotos se cargan desde el CDN de su Adobe Portfolio actual (`cdn.myportfolio.com`). Si un día ella cierra ese sitio, las fotos dejarían de verse, así que conviene pasar las originales a `assets/images/`.

## Tipografía (la misma de su portafolio)

Su sitio de Adobe Portfolio usa dos fuentes de **Adobe Fonts**:

- **Acumin Pro** → textos, menú y títulos de proyectos (en negritas y rojo).
- **Plunct** → el título escrito a mano ("Hola, soy Lale Hernández").

Mientras no se active Adobe Fonts, el sitio usa alternativas gratis de Google Fonts (**Archivo** y **Shadows Into Light Two**).

Para usar las fuentes reales (incluidas con la suscripción de Adobe Creative Cloud de Lale):

1. Entrar a [fonts.adobe.com](https://fonts.adobe.com) con su cuenta.
2. Buscar **Acumin Pro** y **Plunct** → "Agregar a proyecto web" → crear un proyecto llamado `lale-portafolio`.
3. Adobe da una línea como `<link rel="stylesheet" href="https://use.typekit.net/abc1234.css">`.
4. En cada `.html`, quitar el comentario de la línea `use.typekit.net/TU_KIT.css` y poner ese ID.
5. En el proyecto web de Adobe, agregar el dominio donde se publique la página.

No hay que cambiar el CSS: `variables.css` ya pide `acumin-pro` y `plunct` primero.

## Formulario de contacto

Ahora mismo, al enviar el formulario se abre el correo de la persona con el mensaje ya escrito para `alehernare@gmail.com`.

Para que los mensajes lleguen directo sin abrir el correo:

1. Crear una cuenta gratis en [formspree.io](https://formspree.io) con el correo de Lale.
2. Crear un formulario y copiar su ID (algo como `xayzabcd`).
3. En `contacto.html`, cambiar `https://formspree.io/f/TU_ID` por ese ID.

## Tienda (próximamente)

La tienda ya está armada pero **apagada**. En `js/data/products.js`:

- `SHOP_ENABLED = false` → se ve con la etiqueta "Próximamente" y no deja comprar.
- Cada producto tiene `title`, `series`, `image`, `price` (en MXN) y `sizes`.

Las fotos que aparecen son **ejemplos**; Lale decide cuáles vender y a qué precio.

Para activarla más adelante:

1. Poner precios y cambiar `SHOP_ENABLED` a `true`.
2. Elegir cómo cobrar. Opciones sencillas sin servidor:
   - **Stripe Payment Links** o **Mercado Pago** (un link de pago por foto).
   - **Shopify Starter / Buy Button** (maneja inventario y envíos).
3. Conectar el botón **Pagar** en `js/cart.js` (está marcado con `TODO`).

## Publicar en internet

Opciones gratis para un sitio estático como este: **GitHub Pages**, **Netlify** o **Vercel**. Después se puede conectar un dominio propio (por ejemplo `lalehernandez.com`).

## Pendientes

- [ ] Fotos originales en alta resolución (para no depender de Adobe Portfolio y para la tienda).
- [ ] Revisar las traducciones al inglés y francés.
- [ ] Descripción de "La vida de una DJ" (en su sitio actual no tiene texto).
- [ ] Activar las fuentes de Adobe (ver arriba).
- [ ] Configurar Formspree.
- [ ] Revisar si el reproductor de video de Adobe funciona fuera de su portafolio; si no, usar los videos de Vimeo.
