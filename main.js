// El contenido de demostración se concentra aquí para poder sustituirlo por datos reales.
const services = [
  { slug: "entrenamiento-personal", title: "Entrenamiento personal", description: "Sesiones adaptadas a tu punto de partida y a lo que quieres conseguir.", image: "cnEam6l0NkEj6PNZaTi6h1ifk.jpg" },
  { slug: "orientacion-nutricional", title: "Orientación nutricional", description: "Aprende a construir hábitos de alimentación que acompañen tu actividad.", image: "RQXbMRr4JxbitXSa9Y2KPqwvc4g.jpg" },
  { slug: "entrenamiento-online", title: "Entrenamiento online", description: "Un acompañamiento flexible para entrenar donde mejor te venga.", image: "gbwiU24B6OxcC5eDJSrKXIVhSVE.jpg" },
  { slug: "entrenamiento-en-grupo", title: "Entrenamiento en grupo", description: "Comparte el movimiento y la motivación con otras personas.", image: "H2SeQniYnjucWitA7luW9RHVGAM.jpg" }
];

const articles = [
  { slug: "crear-una-rutina", title: "Cómo crear una rutina que puedas mantener", description: "Pequeños pasos para convertir el movimiento en parte de tu semana.", paragraphs: ["Una rutina sostenible empieza por encontrar un horario y una actividad que encajen en tu vida.", "Empieza con objetivos realistas, deja espacio para descansar y ajusta la intensidad según cómo te sientas. La constancia importa más que hacerlo todo perfecto."] },
  { slug: "fuerza-para-empezar", title: "Entrenamiento de fuerza para empezar", description: "Ideas sencillas para acercarte al entrenamiento de fuerza.", paragraphs: ["El entrenamiento de fuerza puede adaptarse a diferentes niveles de experiencia.", "Aprender la técnica, progresar poco a poco y respetar los tiempos de recuperación son buenos puntos de partida. Si tienes dudas de salud, consulta con un profesional cualificado."] },
  { slug: "descanso-y-progreso", title: "El descanso también es parte del progreso", description: "Por qué recuperar energía merece un lugar en tu planificación.", paragraphs: ["Descansar es una parte importante de cualquier plan de actividad física.", "Escucha a tu cuerpo y combina el entrenamiento con sueño suficiente, alimentación adecuada y días de recuperación."] }
];

const faq = [
  ["¿Cómo elijo la opción adecuada?", "Una primera conversación ayuda a valorar tus objetivos, experiencia y disponibilidad antes de decidir."],
  ["¿Puedo entrenar si estoy empezando?", "Sí. La propuesta se puede adaptar a tu nivel y evolucionar a medida que avances."],
  ["¿Hay opciones de entrenamiento online?", "Sí, puedes consultar la disponibilidad de acompañamiento a distancia."],
  ["¿Qué ocurre si necesito cambiar una sesión?", "Las condiciones y la disponibilidad deben acordarse directamente antes de contratar."],
  ["¿Cómo puedo obtener más información?", "Visita la página de contacto. Los datos del negocio deberán configurarse antes de publicar."]
];

const main = document.querySelector("#contenido");
const nav = document.querySelector("#navigation");
const menuButton = document.querySelector(".menu-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const languageButton = document.querySelector(".language-toggle");
const themeButton = document.querySelector(".theme-toggle");
const themeMessage = document.querySelector(".theme-message");
const themeConfirm = document.querySelector(".theme-confirm");
const originals = new WeakMap();
const themeMessages = {
  light: [
    "¡Advertencia: el modo claro emite muchísima luz!",
    "¡Atención: se aproxima el modo claro! No lo intentes en casa.",
    "Solo profesionales pueden soportar tanto brillo. ¡Usa gafas de sol!",
    "¡Prepárate! El modo claro hará que todo brille más que tu futuro.",
    "Activando el modo claro... ¿Tus ojos están preparados?"
  ],
  dark: [
    "¿Modo claro? Pensé que habías perdido la cabeza... ¡Bienvenido de nuevo al lado oscuro!",
    "Cambiando al modo oscuro... ¿Cómo era la vida del lado luminoso?",
    "¡Modo oscuro activado! Te lo agradezco de corazón, y mis ojos también.",
    "Bienvenido de nuevo a las sombras. ¿Cómo era la vida bajo la luz?",
    "¡Modo oscuro activado! Alguien que entiende la verdadera sofisticación."
  ]
};
let language = "es";
let theme = "dark";
let themeMessageType = null;
let themeMessageIndex = 0;
let pageTitle = "Inicio";
let lenis = null;

try {
  language = localStorage.getItem("impulso-language") === "en" ? "en" : "es";
  theme = localStorage.getItem("impulso-theme") === "light" ? "light" : "dark";
} catch (error) {
  console.warn("No se pudieron cargar las preferencias.", error);
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("No se pudo guardar la preferencia.", error);
  }
}

function translate(text) {
  if (language === "es") return text;
  if (english[text]) return english[text];
  const image = text.match(/^Imagen ilustrativa de transformación (\d+)$/);
  if (image) return `Illustrative transformation image ${image[1]}`;
  const detail = " La duración, modalidad y disponibilidad se acuerdan según tus necesidades.";
  if (text.endsWith(detail)) {
    const description = text.slice(0, -detail.length);
    return `${english[description] || description} ${english[detail.trim()]}`;
  }
  return text;
}

function updateMenuLabel() {
  menuButton.setAttribute("aria-label", translate(menuButton.getAttribute("aria-expanded") === "true" ? "Cerrar menú" : "Abrir menú"));
}

function updatePreferences() {
  document.documentElement.lang = language;
  document.documentElement.dataset.theme = theme;
  languageButton.textContent = language === "es" ? "ES / EN" : "EN / ES";
  languageButton.setAttribute("aria-label", language === "es" ? "Cambiar idioma a inglés" : "Change language to Spanish");
  themeButton.setAttribute("aria-label", language === "es" ? "Cambiar tema" : "Change theme");
  if (themeMessageType) {
    themeMessage.querySelector("p").textContent = translate(themeMessages[themeMessageType][themeMessageIndex]);
  }
  themeConfirm.textContent = language === "es" ? "Activar modo claro" : "Use light mode";
  themeConfirm.hidden = themeMessageType !== "light";
  updateMenuLabel();
}

function showThemeMessage(type) {
  themeMessageType = type;
  themeMessageIndex = Math.floor(Math.random() * themeMessages[type].length);
  themeMessage.hidden = false;
  themeButton.setAttribute("aria-expanded", "true");
  updatePreferences();
}

function closeThemeMessage() {
  themeMessageType = null;
  themeMessage.hidden = true;
  themeButton.setAttribute("aria-expanded", "false");
}

function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("[data-no-translate], script, style")) continue;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const original = originals.get(node);
    const text = original.trim();
    if (text) node.nodeValue = original.replace(text, translate(text));
  }
  document.querySelectorAll("[alt], [aria-label], meta[name='description']").forEach(element => {
    if (element === menuButton || element.closest("[data-no-translate]")) return;
    const attribute = element.matches("meta") ? "content" : element.hasAttribute("alt") ? "alt" : "aria-label";
    let attributes = originals.get(element);
    if (!attributes) {
      attributes = {};
      originals.set(element, attributes);
    }
    if (!(attribute in attributes)) attributes[attribute] = element.getAttribute(attribute);
    element.setAttribute(attribute, translate(attributes[attribute]));
  });
  document.title = `${translate(pageTitle)} | Impulso`;
  updatePreferences();
}

languageButton.addEventListener("click", () => {
  language = language === "es" ? "en" : "es";
  savePreference("impulso-language", language);
  translatePage();
});
themeButton.addEventListener("click", () => {
  if (theme === "light") {
    theme = "dark";
    savePreference("impulso-theme", theme);
    showThemeMessage("dark");
  } else if (themeMessageType === "light") {
    closeThemeMessage();
  } else {
    showThemeMessage("light");
  }
});
themeConfirm.addEventListener("click", () => {
  theme = "light";
  savePreference("impulso-theme", theme);
  closeThemeMessage();
  updatePreferences();
  themeButton.focus();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".theme-control")) {
    closeThemeMessage();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !themeMessage.hidden) {
    closeThemeMessage();
    themeButton.focus();
  }
});

// Suaviza la rueda sin modificar el desplazamiento táctil ni la preferencia de accesibilidad.
function updateSmoothScrolling() {
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  if (reducedMotion.matches) return;
  if (typeof window.Lenis !== "function") {
    console.error("No se pudo cargar Lenis; se utilizará el desplazamiento nativo.");
    return;
  }
  lenis = new window.Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, syncTouch: false });
}
updateSmoothScrolling();
reducedMotion.addEventListener("change", updateSmoothScrolling);
const imageUrl = name => `https://framerusercontent.com/images/${name}?width=800&height=600`;
const button = (label, href) => `<a class="button" href="${href}">${label}<span aria-hidden="true">↗</span></a>`;
const intro = (eyebrow, title, description) => `<section class="page-intro"><div class="container"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${description}</p></div></section>`;
const serviceCards = items => `<div class="cards">${items.map(item => `<a class="card" href="#/clases/${item.slug}"><div class="card-body"><h3>${item.title}</h3><p>${item.description}</p></div><div class="card-image"><img src="${imageUrl(item.image)}" alt="" loading="lazy"><span class="round-arrow" aria-hidden="true">↗</span></div></a>`).join("")}</div>`;
const articleCards = () => `<div class="cards">${articles.map(item => `<article class="article-card"><p class="eyebrow">Bienestar · Lectura</p><h3>${item.title}</h3><p>${item.description}</p><a href="#/blog/${item.slug}">Leer artículo ↗</a></article>`).join("")}</div>`;
const faqBlock = () => `<div class="faq-list">${faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>`;
const plans = () => `<div class="plans">
  <article class="plan"><p class="eyebrow">01 / Primer paso</p><h3>Consulta inicial</h3><p>Una conversación para conocer tus objetivos y explorar opciones.</p><a class="button-outline" href="#/contacto">Consultar disponibilidad <span>↗</span></a></article>
  <article class="plan"><p class="eyebrow">02 / A tu medida</p><h3>Acompañamiento personal</h3><p>Entrenamiento individual con una propuesta ajustada a tus necesidades.</p><a class="button-outline" href="#/contacto">Pedir información <span>↗</span></a></article>
  <article class="plan"><p class="eyebrow">03 / A tu ritmo</p><h3>Plan online</h3><p>Una alternativa flexible para incorporar el movimiento a tu semana.</p><a class="button-outline" href="#/contacto">Conocer el plan <span>↗</span></a></article>
</div><p class="notice">Planes y precios de ejemplo: confirma los servicios y tarifas reales antes de publicar.</p>`;
const callout = () => `<section class="section"><div class="container"><div class="band"><div><p class="eyebrow">Tu momento es ahora</p><h2>Empieza por un paso. Sigue a tu ritmo.</h2></div>${button("Hablemos", "#/contacto")}</div></div></section>`;
const galleryImages = ["mFCJ2WgdSjIkieofOPTbSNBmDA.jpg", "vpyMz7e3kymeCbCZM3SDp3E1o.jpg", "90eWgAyIdJT9wfl7RzQ6cFvRMw.jpg", "idFSnhj3ZQGw14WGdhz26gDBbQ.jpg"];

const pages = {
  "/": () => `<section class="hero"><div class="hero-content"><p class="eyebrow">Entrenamiento personal</p><h1>Tu fuerza empieza <em>contigo.</em></h1><p>Encuentra una forma de moverte que encaje contigo, con acompañamiento y objetivos hechos a tu medida.</p>${button("Descubrir planes", "#/paquetes")}</div></section>
    <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Encuentra tu camino</p><h2>Tu objetivo, tu manera de entrenar</h2></div><a class="button-outline" href="#/clases">Ver todas las clases <span>↗</span></a></div>${serviceCards(services.slice(0, 3))}</div></section>
    <section class="section section-soft"><div class="container split"><img class="split-image" src="https://framerusercontent.com/images/PVZN5HIGKDkC7ny1EflzdAK7qAo.png?width=800&height=1000" alt="Entrenamiento acompañado" loading="lazy"><div class="copy"><p class="eyebrow">Una propuesta cercana</p><h2>El progreso se construye juntos</h2><p>No hay dos recorridos iguales. La idea es crear un espacio donde puedas aprender, ganar confianza y avanzar de forma sostenible.</p><ul class="ticks"><li>Entrenamiento adaptado a ti</li><li>Objetivos realistas</li><li>Hábitos que puedas mantener</li></ul>${button("Conoce mi enfoque", "#/sobre-mi")}</div></div></section>
    <section class="section"><div class="container"><div class="mission"><img src="https://framerusercontent.com/images/VWPZkIlrBLSe60RauXKD5Bk2KM.jpg?width=1280&height=720" alt="Sesión de entrenamiento acompañada" loading="lazy"><div class="mission-copy"><p class="eyebrow">Mi misión</p><h2>Ayudarte a descubrir de lo que eres capaz.</h2><p>Un acompañamiento pensado para que el bienestar forme parte de tu día a día.</p>${button("Hablemos", "#/contacto")}</div></div></div></section>
    <section class="section"><div class="container testimonial"><div><p class="eyebrow">Experiencias</p><h2>Lo que dicen mis clientes</h2><p class="testimonial-intro">Cada recorrido es diferente. Este espacio está reservado para compartir experiencias reales de quienes entrenan conmigo.</p><p class="testimonial-note">Testimonios pendientes de incorporar con autorización.</p></div><div class="testimonial-visual" aria-hidden="true"><div class="testimonial-circle"><span>Tu historia</span><strong>cuenta.</strong></div><span class="testimonial-orbit orbit-one">✦</span><span class="testimonial-orbit orbit-two">✦</span><span class="testimonial-orbit orbit-three">✦</span></div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div><p class="eyebrow">Encuentra tu plan</p><h2>Una opción para cada comienzo</h2></div><a class="button-outline" href="#/paquetes">Explorar planes <span>↗</span></a></div>${plans()}</div></section>
    <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Cada paso cuenta</p><h2>Historias de transformación</h2><p>Imágenes ilustrativas de la referencia, no resultados atribuidos a este servicio.</p></div><div class="gallery-controls"><button type="button" class="gallery-arrow" data-gallery-direction="-1" aria-label="Ver imágenes anteriores">←</button><button type="button" class="gallery-arrow" data-gallery-direction="1" aria-label="Ver imágenes siguientes">→</button></div></div><div class="transformation-gallery" aria-label="Galería de imágenes ilustrativas; arrastra o usa las flechas para navegar" tabindex="0">${galleryImages.map((image, index) => `<img src="${imageUrl(image)}" alt="Imagen ilustrativa de transformación ${index + 1}" loading="lazy" draggable="false">`).join("")}</div></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Para ayudarte</p><h2>Preguntas frecuentes</h2></div></div>${faqBlock()}</div></section>`,
  "/sobre-mi": () => `${intro("Sobre mí", "El bienestar empieza con un plan que se adapta a ti", "Un enfoque cercano para hacer del movimiento una parte de tu vida.")}<section class="section"><div class="container split"><img class="split-image" src="https://framerusercontent.com/images/PVZN5HIGKDkC7ny1EflzdAK7qAo.png?width=800&height=1000" alt="Una persona recibe acompañamiento durante un entrenamiento"><div class="copy"><p class="eyebrow">Mi enfoque</p><h2>Avanzar con intención</h2><p>La actividad física no tiene por qué seguir una única fórmula. El objetivo es encontrar una manera de entrenar que respete tus necesidades y te ayude a sentirte mejor.</p><p>Este espacio está preparado para añadir la historia, experiencia y certificaciones reales del profesional.</p>${button("Explorar clases", "#/clases")}</div></div></section>${callout()}`,
  "/clases": () => `${intro("Clases", "Encuentra una forma de moverte", "Explora distintas opciones para entrenar con orientación y a tu propio ritmo.")}<section class="section"><div class="container">${serviceCards(services)}</div></section>${callout()}`,
  "/blog": () => `${intro("El blog", "Ideas para sentirte mejor", "Consejos generales e inspiración para construir hábitos sostenibles.")}<section class="section"><div class="container">${articleCards()}</div></section>${callout()}`,
  "/paquetes": () => `${intro("Planes", "Un camino que se adapta a ti", "Descubre distintas formas de comenzar y consulta cuál encaja con tus objetivos.")}<section class="section"><div class="container">${plans()}</div></section><section class="section section-soft"><div class="container"><div class="section-head"><h2>Preguntas frecuentes</h2></div>${faqBlock()}</div></section>`,
  "/contacto": () => `${intro("Contacto", "Hablemos de tus objetivos", "El primer paso es una conversación. Cuéntanos qué necesitas y encuentra la opción adecuada para ti.")}<section class="section"><div class="container prose"><h2>Estamos preparando este espacio</h2><p>Para recibir consultas, añade aquí el correo, teléfono o enlace de reservas real de tu negocio.</p><p class="notice">Esta demostración aún no cuenta con un formulario conectado ni con datos de contacto configurados.</p><a class="button-outline" href="#/clases">Conocer las clases <span>↗</span></a></div></section><section class="section section-soft"><div class="container"><div class="section-head"><h2>Preguntas frecuentes</h2></div>${faqBlock()}</div></section>`,
  "/privacidad": () => `${intro("Información", "Privacidad", "Transparencia sobre el uso de este sitio.")}<section class="section"><div class="container prose"><p class="notice">Esta página es provisional y no constituye una política de privacidad. Antes de publicar, incorpora la información legal que corresponda a tu negocio y a los servicios utilizados.</p></div></section>`
};

function render() {
  const route = location.hash.slice(1) || "/";
  const service = services.find(item => route === `/clases/${item.slug}`);
  const article = articles.find(item => route === `/blog/${item.slug}`);
  if (service) {
    main.innerHTML = `${intro("Clase", service.title, service.description)}<section class="section"><div class="container split"><img class="split-image" src="${imageUrl(service.image)}" alt=""><div class="copy"><p class="eyebrow">Una propuesta para ti</p><h2>Entrena a tu manera</h2><p>${service.description} La duración, modalidad y disponibilidad se acuerdan según tus necesidades.</p>${button("Pedir información", "#/contacto")}</div></div></section>`;
  } else if (article) {
    main.innerHTML = `${intro("El blog", article.title, article.description)}<section class="section"><article class="container prose">${article.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}<a class="button-outline" href="#/blog">Volver al blog <span>↗</span></a></article></section>`;
  } else {
    main.innerHTML = pages[route] ? pages[route]() : `${intro("Página no encontrada", "No encontramos esta página", "Puedes volver al inicio y seguir explorando.")}<section class="section"><div class="container">${button("Volver al inicio", "#/")}</div></section>`;
  }
  pageTitle = service?.title || article?.title || ({ "/": "Inicio", "/sobre-mi": "Sobre mí", "/clases": "Clases", "/blog": "Blog", "/paquetes": "Planes", "/contacto": "Contacto", "/privacidad": "Privacidad" }[route] || "Página no encontrada");
  nav.querySelectorAll("a").forEach(link => {
    const active = link.dataset.route === route || (link.dataset.route !== "/" && route.startsWith(`${link.dataset.route}/`));
    if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  closeThemeMessage();
  translatePage();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // La animación es progresiva: sin IntersectionObserver el contenido permanece visible.
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    main.querySelectorAll(".section .container").forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }
}

// Las rutas mediante hash funcionan también al abrir el archivo localmente.
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  updateMenuLabel();
});
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus({ preventScroll: true });
  if (lenis) lenis.scrollTo(main, { immediate: true });
  else main.scrollIntoView();
});
// La galería usa desplazamiento nativo para admitir teclado, táctil y movimiento reducido.
main.addEventListener("click", event => {
  const control = event.target.closest("[data-gallery-direction]");
  if (!control) return;
  const gallery = main.querySelector(".transformation-gallery");
  gallery.scrollBy({ left: Number(control.dataset.galleryDirection) * gallery.clientWidth * 0.8, behavior: reducedMotion.matches ? "auto" : "smooth" });
});
// El ratón y el lápiz arrastran la galería; el gesto táctil mantiene el desplazamiento nativo.
let galleryDrag = null;
main.addEventListener("pointerdown", event => {
  const gallery = event.target.closest(".transformation-gallery");
  if (!gallery || !event.target.closest("img") || event.pointerType === "touch" || event.button !== 0 || galleryDrag) return;
  galleryDrag = { gallery, pointerId: event.pointerId, startX: event.clientX, startScroll: gallery.scrollLeft };
  gallery.classList.add("dragging");
  gallery.setPointerCapture(event.pointerId);
  event.preventDefault();
});
main.addEventListener("pointermove", event => {
  if (!galleryDrag || event.pointerId !== galleryDrag.pointerId) return;
  galleryDrag.gallery.scrollLeft = galleryDrag.startScroll - (event.clientX - galleryDrag.startX);
});
function endGalleryDrag(event) {
  if (!galleryDrag || event.pointerId !== galleryDrag.pointerId) return;
  galleryDrag.gallery.classList.remove("dragging");
  galleryDrag = null;
}
main.addEventListener("pointerup", endGalleryDrag);
main.addEventListener("pointercancel", endGalleryDrag);
main.addEventListener("lostpointercapture", endGalleryDrag);
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    updateMenuLabel();
  }
});
window.addEventListener("hashchange", render);
document.querySelector("#year").textContent = new Date().getFullYear();
render();
