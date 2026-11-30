# Análisis de la referencia FitCoach

## Alcance y limitaciones

Se revisaron `view.html`, varias capturas locales y las páginas públicas de inicio, presentación, clases, blog, contacto y paquetes. El HTML local corresponde a la portada; no es una exportación completa de las páginas interiores. Los recursos JavaScript externos son numerosos y algunos superan el límite de recuperación de la herramienta: no se han recuperado ni auditado íntegramente todos los módulos. Por tanto, este informe no afirma cubrir todos los efectos o dependencias internas.

El proyecto contiene 19 capturas PNG, pero no fotografías individuales. El usuario indica que dispone de permiso para utilizar las imágenes del sitio de referencia. Los archivos de imagen identificados se sirven desde Framer y su disponibilidad dependerá de ese servicio.

## Arquitectura y páginas

El sitio está publicado con Framer y utiliza React, el runtime de Framer y un módulo de Motion. El CSS principal está embebido en el HTML y existen 30 precargas de módulos y un módulo principal adicional. Hay código de analítica de Framer. El HTML contiene reglas de Lenis, indicio de integración de desplazamiento suave, pero las reglas por sí solas no prueban su activación en ejecución. No se ha comprobado el uso de GSAP o ScrollTrigger y no se debe asumir que estén presentes.

- Inicio: hero, carrusel de servicios, presentación y credenciales, bloque audiovisual, testimonios, precios, transformaciones y preguntas frecuentes.
- Sobre mí: presentación, experiencia, misión, visión, cifras, especialidades, credenciales y artículos.
- Clases: listado con tarjetas y enlaces a páginas de detalle; aparece una opción para cargar más.
- Blog: artículo destacado y listado de publicaciones con enlaces a detalle.
- Contacto: información de contacto, formulario y preguntas frecuentes.
- Paquetes: tres opciones, beneficios y preguntas frecuentes.
- En el pie aparecen además política de privacidad y página de error.

## Sistema visual

La referencia combina blanco con verde azulado oscuro `#063434`, verde lima `#b8fe22`, texto casi negro `#1e2222`, gris `#4e5151`, fondo gris claro `#f5f5f5` y verde claro `#eef1e8`. Las fuentes declaradas incluyen DM Sans y General Sans, además de Inter y Geist en componentes. Se usan titulares grandes y pesados, párrafos de interlineado generoso, contenedores centrados y espacios verticales amplios.

Las tarjetas presentan grandes esquinas redondeadas, fotografías recortadas con `object-fit: cover` y botones circulares con flechas. Los botones principales son pastillas con un círculo adicional. La portada combina una fotografía de fondo, una textura geométrica y un degradado oscuro para mejorar la legibilidad. Los precios resaltan la opción central mediante fondo oscuro y acento lima.

Los puntos de ruptura declarados son escritorio desde 1200 px, tableta de 810 a 1199,98 px y móvil por debajo de 810 px. La navegación cambia a menú compacto en pantallas pequeñas.

## Efectos y comportamiento observados

- **Entrada escalonada:** datos de animación de Framer indican opacidad inicial cercana a cero y desplazamientos verticales de 20 o 50 px hacia su posición final; aparecen transiciones de 0,4 s, curva `cubic-bezier(0.44, 0, 0.56, 1)` y retrasos escalonados.
- **Entrada al desplazarse:** el módulo principal inspeccionado contiene componentes con animación de entrada y ejecución única. El HTML no permite verificar exhaustivamente todos sus disparadores.
- **Interacción:** se ven controles anterior/siguiente para servicios y testimonios, acordeones de preguntas y menú móvil. Los cambios de color y las variantes de Framer implementan estados de interacción.
- **Composición de imagen:** las capas del hero son imágenes y gradientes superpuestos; una captura muestra también un bloque audiovisual con control de reproducción.
- **Sombras:** el código contiene sombras de varias capas en algunos componentes; no hay evidencia suficiente para afirmar que reaccionen dinámicamente al movimiento.
- **Parallax:** no se ha verificado un efecto parallax ni su implementación. Tampoco se ha probado que Lenis esté activo o que todas las animaciones funcionen en cada página.

## Recursos necesarios

Fotografía principal horizontal, fotografías de los servicios, retratos o fotografía del entrenador, imágenes para artículos y transformaciones, imágenes para testimonios, material audiovisual, iconos, fuentes y marca propia. Las capturas son referencias visuales y no sustituyen por sí mismas a estos recursos separados. Para producción conviene alojar las imágenes autorizadas en el proyecto y verificar las licencias y derechos de imagen.

## Criterios para la versión propuesta

Crear una implementación original en español con navegación a las secciones y páginas principales, diseño adaptable, controles accesibles y soporte para movimiento reducido. No se copiarán los módulos externos de Framer. Los textos comerciales, precios, testimonios, datos de contacto y contenido legal requieren datos reales del negocio antes de publicar; los ejemplos deben identificarse como provisionales.

## Comparativa de la implementación

Se comparó la portada generada en navegador con las capturas locales de la portada y las secciones de servicios y planes. La nueva versión conserva una fotografía protagonista, el contraste verde/lima, las tarjetas redondeadas y las secciones espaciosas, pero utiliza una marca, textos y composición propios.

La portada ahora contiene ocho secciones: hero, servicios, presentación, misión, testimonios, planes, transformaciones y preguntas frecuentes. La galería admite arrastre con ratón o lápiz, desplazamiento táctil y controles de navegación; utiliza imágenes de referencia identificadas como ilustrativas. El espacio de testimonios está pendiente de reseñas reales. El bloque de misión emplea una imagen fija en lugar del vídeo. La cuadrícula de servicios sustituye al carrusel. No se muestran cifras comerciales ni precios inventados. La navegación usa rutas con `#` y el contenido es de demostración; tampoco hay formulario conectado ni política de privacidad definitiva. Las imágenes se cargan desde Framer, no desde archivos locales.

El desplazamiento con rueda se suaviza con Lenis 1.3.17, cargado desde jsDelivr. Si la biblioteca no está disponible se informa en la consola y se mantiene el desplazamiento nativo. En dispositivos táctiles se conserva el desplazamiento nativo y se respeta la preferencia de movimiento reducido.

Para completar la versión de producción: añadir marca e información profesional reales; facilitar fotografías y testimonios autorizados; confirmar servicios, precios y condiciones; incorporar una galería y un vídeo propios si se desean; conectar un canal de contacto o reservas; redactar la política de privacidad aplicable y alojar localmente los recursos autorizados. Después conviene contrastar todas las páginas y tamaños de pantalla con nuevas capturas.
