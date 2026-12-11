/* =====================================================
   IDIOMAS (ES / EN / FR)
   -----------------------------------------------------
   Cada texto de la página tiene un atributo
   data-i18n="clave". Este archivo busca esa clave en el
   diccionario del idioma elegido y cambia el texto.
   El idioma elegido se guarda en el navegador
   (localStorage) para que se mantenga entre páginas.
===================================================== */

const LANGS = ["es", "en", "fr"];

const TRANSLATIONS = {
  es: {
    "nav.home": "Inicio",
    "nav.portfolio": "Portafolio",
    "nav.about": "Sobre mí",
    "nav.shop": "Tienda",
    "nav.contact": "Contacto",
    "nav.language": "Idioma",
    "nav.cart": "Carrito",
    "nav.menu": "Menú",

    "home.eyebrow": "Dirección audiovisual · Fotografía · Documental · Edición",
    "home.title": "Hola, soy Lale Hernández",
    "home.subtitle": "y este es mi trabajo.",
    "home.cta": "Ver portafolio",
    "home.reel": "Demo reel",
    "home.selected": "Trabajo seleccionado",
    "home.all": "Ver todo el trabajo",
    "home.about.eyebrow": "Sobre mí",
    "home.about.text": "Estudiante de Artes Audiovisuales en el ITESO. Desde hace seis años fotografío la calle, un ejercicio que ha formado mi mirada y mi manera de acercarme al mundo.",
    "home.about.cta": "Conóceme",
    "home.shop.eyebrow": "Tienda",
    "home.shop.title": "Impresiones de mis fotografías",
    "home.shop.text": "Muy pronto podrás llevarte a casa algunas de mis fotos en impresiones de edición limitada.",

    "portfolio.title": "Portafolio",
    "portfolio.subtitle": "Cine documental y fotografía",
    "filter.all": "Todo",
    "filter.film": "Cine",
    "filter.photo": "Fotografía",

    "project.roles": "Rol",
    "project.awards": "Premios",
    "project.back": "Volver al portafolio",
    "project.next": "Siguiente proyecto",
    "project.notfound": "No encontramos este proyecto.",

    "about.title": "Sobre mí",
    "about.p1": "Soy Lale Hernández, estudiante de Artes Audiovisuales en el ITESO, con un interés especial en la fotografía documental y la creación de imágenes que dialogan con lo social y lo cotidiano. Desde hace seis años fotografío la calle, un ejercicio que ha formado mi mirada y mi manera de acercarme al mundo, cultivando una sensibilidad hacia la compasión, la empatía y el entendimiento humano.",
    "about.p2": "Mi trabajo busca capturar instantes que revelen historias, identidades y emociones, explorando la diversidad y cuestionando lo normativo desde una mirada personal. Me interesa construir narrativas visuales que generen reflexión y conexión con quien observa, prestando atención a los pequeños gestos, las relaciones humanas y las historias que suelen pasar desapercibidas.",
    "about.p3": "A través de la fotografía y la creación audiovisual, exploro distintas formas de narrar y comprender la experiencia humana, combinando la observación, la experimentación técnica y la sensibilidad estética.",
    "about.cv": "Descargar CV",
    "about.pdf": "Portafolio en PDF",
    "about.awards": "Reconocimientos",

    "contact.title": "Contacto",
    "contact.subtitle": "¿Tienes un proyecto en mente? Escríbeme.",
    "contact.name": "Nombre",
    "contact.email": "Correo electrónico",
    "contact.message": "Mensaje",
    "contact.send": "Enviar",
    "contact.thanks": "¡Gracias! Te responderé pronto.",
    "contact.or": "O escríbeme directamente a",

    "shop.title": "Tienda",
    "shop.subtitle": "Impresiones fotográficas de edición limitada",
    "shop.soon": "Próximamente",
    "shop.soonText": "La tienda está en preparación. Muy pronto podrás comprar impresiones de mis fotografías. Si te interesa alguna, escríbeme.",
    "shop.notify": "Quiero que me avisen",
    "shop.add": "Agregar al carrito",
    "shop.size": "Tamaño",
    "shop.price": "Precio por definir",

    "cart.title": "Tu carrito",
    "cart.empty": "Tu carrito está vacío.",
    "cart.closed": "La tienda abrirá pronto. ¡Gracias por tu paciencia!",
    "cart.total": "Total",
    "cart.checkout": "Pagar",
    "cart.remove": "Quitar",
    "cart.close": "Cerrar",

    "footer.rights": "Todos los derechos reservados.",
    "footer.top": "Volver arriba",
  },

  en: {
    "nav.home": "Home",
    "nav.portfolio": "Portfolio",
    "nav.about": "About",
    "nav.shop": "Shop",
    "nav.contact": "Contact",
    "nav.language": "Language",
    "nav.cart": "Cart",
    "nav.menu": "Menu",

    "home.eyebrow": "Film direction · Photography · Documentary · Editing",
    "home.title": "Hi, I’m Lale Hernández",
    "home.subtitle": "and this is my work.",
    "home.cta": "View portfolio",
    "home.reel": "Demo reel",
    "home.selected": "Selected work",
    "home.all": "See all work",
    "home.about.eyebrow": "About",
    "home.about.text": "Audiovisual Arts student at ITESO. For six years I have photographed the street, a practice that has shaped the way I see and approach the world.",
    "home.about.cta": "Get to know me",
    "home.shop.eyebrow": "Shop",
    "home.shop.title": "Prints of my photographs",
    "home.shop.text": "Soon you’ll be able to take some of my photographs home as limited-edition prints.",

    "portfolio.title": "Portfolio",
    "portfolio.subtitle": "Documentary film and photography",
    "filter.all": "All",
    "filter.film": "Film",
    "filter.photo": "Photography",

    "project.roles": "Role",
    "project.awards": "Awards",
    "project.back": "Back to portfolio",
    "project.next": "Next project",
    "project.notfound": "We couldn’t find this project.",

    "about.title": "About",
    "about.p1": "I’m Lale Hernández, an Audiovisual Arts student at ITESO, with a special interest in documentary photography and in creating images that dialogue with the social and the everyday. For six years I have photographed the street, a practice that has shaped my gaze and my way of approaching the world, cultivating a sensitivity towards compassion, empathy and human understanding.",
    "about.p2": "My work seeks to capture moments that reveal stories, identities and emotions, exploring diversity and questioning the normative from a personal point of view. I’m interested in building visual narratives that spark reflection and connection with the viewer, paying attention to small gestures, human relationships and the stories that often go unnoticed.",
    "about.p3": "Through photography and audiovisual creation, I explore different ways of telling and understanding the human experience, combining observation, technical experimentation and aesthetic sensitivity.",
    "about.cv": "Download CV",
    "about.pdf": "Portfolio PDF",
    "about.awards": "Recognition",

    "contact.title": "Contact",
    "contact.subtitle": "Have a project in mind? Write to me.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send",
    "contact.thanks": "Thank you! I’ll get back to you soon.",
    "contact.or": "Or write to me directly at",

    "shop.title": "Shop",
    "shop.subtitle": "Limited-edition photographic prints",
    "shop.soon": "Coming soon",
    "shop.soonText": "The shop is being prepared. Very soon you’ll be able to buy prints of my photographs. If one catches your eye, write to me.",
    "shop.notify": "Notify me",
    "shop.add": "Add to cart",
    "shop.size": "Size",
    "shop.price": "Price to be announced",

    "cart.title": "Your cart",
    "cart.empty": "Your cart is empty.",
    "cart.closed": "The shop opens soon. Thank you for your patience!",
    "cart.total": "Total",
    "cart.checkout": "Checkout",
    "cart.remove": "Remove",
    "cart.close": "Close",

    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top",
  },

  fr: {
    "nav.home": "Accueil",
    "nav.portfolio": "Portfolio",
    "nav.about": "À propos",
    "nav.shop": "Boutique",
    "nav.contact": "Contact",
    "nav.language": "Langue",
    "nav.cart": "Panier",
    "nav.menu": "Menu",

    "home.eyebrow": "Réalisation · Photographie · Documentaire · Montage",
    "home.title": "Bonjour, je suis Lale Hernández",
    "home.subtitle": "et voici mon travail.",
    "home.cta": "Voir le portfolio",
    "home.reel": "Bande démo",
    "home.selected": "Travaux choisis",
    "home.all": "Voir tout le travail",
    "home.about.eyebrow": "À propos",
    "home.about.text": "Étudiante en Arts audiovisuels à l’ITESO. Depuis six ans, je photographie la rue, une pratique qui a façonné mon regard et ma manière d’aborder le monde.",
    "home.about.cta": "Me découvrir",
    "home.shop.eyebrow": "Boutique",
    "home.shop.title": "Tirages de mes photographies",
    "home.shop.text": "Bientôt, vous pourrez emporter certaines de mes photos sous forme de tirages en édition limitée.",

    "portfolio.title": "Portfolio",
    "portfolio.subtitle": "Cinéma documentaire et photographie",
    "filter.all": "Tout",
    "filter.film": "Cinéma",
    "filter.photo": "Photographie",

    "project.roles": "Rôle",
    "project.awards": "Prix",
    "project.back": "Retour au portfolio",
    "project.next": "Projet suivant",
    "project.notfound": "Ce projet est introuvable.",

    "about.title": "À propos",
    "about.p1": "Je suis Lale Hernández, étudiante en Arts audiovisuels à l’ITESO, avec un intérêt particulier pour la photographie documentaire et la création d’images qui dialoguent avec le social et le quotidien. Depuis six ans, je photographie la rue, une pratique qui a façonné mon regard et ma manière d’aborder le monde, en cultivant une sensibilité envers la compassion, l’empathie et la compréhension humaine.",
    "about.p2": "Mon travail cherche à saisir des instants qui révèlent des histoires, des identités et des émotions, en explorant la diversité et en questionnant la norme à partir d’un regard personnel. Je m’intéresse à construire des récits visuels qui suscitent la réflexion et le lien avec celui qui regarde, en prêtant attention aux petits gestes, aux relations humaines et aux histoires qui passent souvent inaperçues.",
    "about.p3": "À travers la photographie et la création audiovisuelle, j’explore différentes façons de raconter et de comprendre l’expérience humaine, en combinant l’observation, l’expérimentation technique et la sensibilité esthétique.",
    "about.cv": "Télécharger le CV",
    "about.pdf": "Portfolio PDF",
    "about.awards": "Distinctions",

    "contact.title": "Contact",
    "contact.subtitle": "Vous avez un projet en tête ? Écrivez-moi.",
    "contact.name": "Nom",
    "contact.email": "E-mail",
    "contact.message": "Message",
    "contact.send": "Envoyer",
    "contact.thanks": "Merci ! Je vous répondrai bientôt.",
    "contact.or": "Ou écrivez-moi directement à",

    "shop.title": "Boutique",
    "shop.subtitle": "Tirages photographiques en édition limitée",
    "shop.soon": "Bientôt disponible",
    "shop.soonText": "La boutique est en préparation. Très bientôt, vous pourrez acheter des tirages de mes photographies. Si l’une d’elles vous plaît, écrivez-moi.",
    "shop.notify": "Me prévenir",
    "shop.add": "Ajouter au panier",
    "shop.size": "Format",
    "shop.price": "Prix à venir",

    "cart.title": "Votre panier",
    "cart.empty": "Votre panier est vide.",
    "cart.closed": "La boutique ouvrira bientôt. Merci de votre patience !",
    "cart.total": "Total",
    "cart.checkout": "Payer",
    "cart.remove": "Retirer",
    "cart.close": "Fermer",

    "footer.rights": "Tous droits réservés.",
    "footer.top": "Haut de page",
  },
};

/* ---------- Funciones ---------- */

function getLang() {
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) return saved;
  return "es"; // español por defecto
}

// t("clave") → texto traducido
function t(key) {
  const lang = getLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.es[key] || key;
}

// Para textos que vienen de los datos: { es, en, fr }
function tr(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[getLang()] || obj.es || "";
}

function applyTranslations(root = document) {
  document.documentElement.lang = getLang();
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  root.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  localStorage.setItem("lang", lang);
  applyTranslations();
  // Avisamos a las páginas que tienen contenido dinámico
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}
