# 09 — Registro de decisiones

## 2026-12-14 — Consolidación inicial

- **Estado del repositorio:** repositorio Git inicializado, sin commits locales y sin archivos de aplicación visibles. La rama local `main` no tiene un upstream remoto operativo (`origin/main` figura como gone).
- **Decisión:** crear documentación permanente antes de programar.
- **Decisión:** mantener tres categorías exactas: XV, Bodas y Etapas de la vida.
- **Decisión:** no desarrollar interfaces ni publicar durante la primera tarea.
- **Decisión:** centralizar tokens, contenidos, configuración y recursos reemplazables.
- **Decisión:** no implementar sistema privado de entrega, autenticación, base de datos, MySQL ni Prisma inicialmente.
- **Decisión:** usar recursos provisionales claramente identificados hasta contar con material real.
- **Decisión:** respetar la identidad abierta; no diseñar un logotipo nuevo.
- **Decisión:** documentar movimiento accesible, rendimiento, SEO básico y compatibilidad con Hostinger antes del despliegue.
- **Decisión:** tratar el SEO y el posicionamiento orgánico como prioridad estratégica transversal, desde la arquitectura y los contenidos hasta la publicación y medición.

## Pendientes de validación

- Arquitectura definitiva y jerarquía de páginas.
- Selección fotográfica y recursos de portada.
- Logotipo y uso concreto del San Antonio.
- Formulario de contacto.
- Datos de contacto, dominio y Hostinger.
- Testimonios y textos finales.
- Técnica concreta de revelado/parallax y biblioteca de movimiento, si fuera necesaria.
- Públicos, intención de búsqueda, palabras clave, ciudad/zona de servicio y datos para SEO local.
- Herramientas de medición disponibles, incluyendo Search Console y analítica.

## 2026-12-14 — Fundación técnica inicial

- **Tipo:** avance.
- **Contexto:** inicio de la primera etapa de implementación.
- **Decisión o hallazgo:** se inicializó Next.js 16.5.1 con App Router, TypeScript, Tailwind CSS 4 y ESLint.
- **Impacto:** el repositorio queda preparado para desarrollar interfaces modulares y escalables.
- **Validación requerida:** no.
- **Implementado:** tokens cromáticos centralizados, Manrope 400/600, Zilla Slab para titulares, estilos globales responsive, navegación, header, footer, configuración centralizada y rutas de la arquitectura.
- **SEO y accesibilidad:** metadatos por página, Open Graph base, `robots.txt` no indexable, `sitemap.xml`, HTML semántico, skip link, foco visible y `prefers-reduced-motion`.
- **Recursos:** se creó `public/photos/` con instrucciones para incorporar fotografías optimizadas.
- **Comprobaciones:** `npm run lint`, `npm run build`, respuestas HTTP `200` en `/` y `/portfolio/bodas`, y verificación de `robots.txt`.
- **Pendientes:** reemplazar contenidos provisionales, incorporar fotografías y logotipo validados, completar textos, datos de contacto, SEO local, formulario y verificar la estrategia de despliegue en Hostinger.

## 2026-12-14 — Primera dirección visual del Home

- **Tipo:** avance / decisión visual.
- **Contexto:** desarrollo de la primera versión visual de la página de inicio.
- **Decisión o hallazgo:** se reemplazó el placeholder inicial por una experiencia editorial de página completa, con hero fotográfico, bloques asimétricos, espacios de contemplación, revelado vinculado al scroll y acentos carmín.
- **Impacto:** el Home ya expresa tiempo, memoria, vínculos y celebración sin utilizar una estructura de landing tecnológica ni una grilla repetitiva.
- **Implementado:** presentación de Patricia, categorías XV/Bodas/Etapas de la vida, sección inmersiva, trayectoria desde 2006, diferencial de dos fotógrafos, espacio para testimonios, CTA y footer.
- **Recursos provisionales:** cuatro imágenes locales en `public/photos/provisional/`, marcadas visualmente y documentadas como temporales. No representan trabajos de Patricia.
- **Responsive:** se incorporaron ajustes específicos para desktop, tablet y celular, incluyendo escalas tipográficas, composición de imágenes, navegación y alturas de secciones.
- **Movimiento:** se incorporó revelado sutil basado en scroll y deriva lenta del hero, con fallback y respeto de `prefers-reduced-motion`.
- **Validación requerida:** sí. Revisar dirección de arte, selección real de fotografías, tono de textos, comportamiento del revelado, proporciones de imágenes y contenido de los diferenciales.
- **Limitación de comprobación:** el host de navegador automatizado no estuvo disponible para una inspección visual interactiva en tres anchos; lint, build, assets locales y estructura responsive sí fueron verificados.

## 2026-12-14 — Preparación de despliegue

- **Tipo:** avance / pendiente externo.
- **Contexto:** inicio de la etapa de configuración y despliegue en entorno temporal.
- **Hallazgo:** el repositorio tiene remoto exclusivo `Rafael-RG/patricia-fotografia`, pero aún no tiene commits locales ni publicados.
- **Decisión:** conservar la aplicación como Next.js Node.js y no forzar exportación estática hasta comprobar la compatibilidad real del plan de Hostinger.
- **Implementado:** `.env.example`, requisito mínimo de Node.js `>=20.9.0` y `docs/10-despliegue-hostinger.md`.
- **Comprobación externa:** la cuenta de Hostinger está autenticada y contiene sitios existentes; se evitó modificar dominios o proyectos ajenos. El flujo abierto correspondía a `buroagencia.com` y fue cancelado.
- **Estado del repositorio:** commit inicial `eacc1b3` publicado en `origin/main`.
- **Pendientes:** seleccionar dominio temporal exclusivo, confirmar plan y soporte Node.js, conectar GitHub, configurar auto-deploy, probar HTTPS y comprobar el sitio online.

## 2026-12-14 — Primer build en Hostinger y ajuste de Turbopack

- **Tipo:** problema / decisión técnica / pendiente.
- **Hallazgo:** Hostinger consumió correctamente `Rafael-RG/patricia-fotografia` en `main`, pero el build falló al procesar `src/app/globals.css` porque los procesos de Turbopack no pudieron conectarse por loopback (`ECONNREFUSED 127.0.0.1`).
- **Decisión:** configurar `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` en `next.config.ts`, usando la recomendación incluida en el log de Hostinger y el Node.js 20.x detectado en ese entorno.
- **Estado:** corrección local lista; falta publicar el commit y reintentar el build en `dazzling-greenyellow-snake-90.hostingersite.com`.
- **Validación requerida:** sí; comprobar build, runtime, HTTPS, rutas, assets, robots y que la indexación permanezca bloqueada.

## 2026-12-14 — Despliegue temporal completado

- **Tipo:** avance / validación externa.
- **Resultado:** Hostinger desplegó correctamente el commit `cdfc9eb` desde `Rafael-RG/patricia-fotografia`, rama `main`, en `rare-darkslateblue-termite-61.hostingersite.com`.
- **Configuración verificada:** Next.js, Node.js 20.x, runtime Node.js, raíz `./`, `npm run build`, salida `.next` y `NEXT_PUBLIC_SITE_URL` configurada.
- **Comprobación:** la home publicada carga correctamente y se verificó visualmente el header, hero, navegación, tipografías, fotografía provisional y CTA en escritorio.
- **Pendientes:** validar tablet y celular sobre el dominio temporal, revisar rutas internas/HTTPS/robots/sitemap, confirmar auto-deploy y sustituir recursos provisionales antes de publicar definitivamente.

## Formato para futuras entradas

## 2026-12-15 — Ajuste de sobriedad visual

- **Tipo:** decisión visual / refinamiento.
- **Contexto:** la primera versión presentaba titulares demasiado grandes y una presencia cromática percibida como infantil.
- **Decisión:** reducir la escala de titulares y citas, usar marrón tostado y marfil como base, reservar el carmín para estados puntuales y reemplazar el fondo carmín del CTA por marrón tostado.
- **Impacto:** composición más contenida, editorial y sofisticada sin incorporar colores nuevos ni modificar la dirección creativa documentada.
- **Validación requerida:** sí; revisar desktop, tablet y celular en el dominio temporal.

## 2026-12-15 — Simplificación del Home

- **Tipo:** decisión de estructura.
- **Contexto:** la sección intermedia “Una mirada cercana” agregaba un bloque de presentación con retrato provisional entre el hero y las categorías.
- **Decisión:** eliminarla por completo para que el Home pase del hero directamente a la presentación del portfolio.
- **Impacto:** recorrido inicial más directo, menor dependencia de fotografías provisorias y mayor concentración en las categorías de servicio.
- **Pendientes:** revisar si la presentación personal se desarrolla posteriormente en `/sobre-mi` con material real validado.

## 2026-12-15 — Ajuste de sección de trayectoria

- **Tipo:** decisión visual / recurso pendiente.
- **Contexto:** se solicitó una sección de trayectoria con fondo blanco y el reemplazo de la imagen floral provisional por un retrato real de Patricia.
- **Decisión:** aplicar el fondo blanco cálido existente (`--color-paper`) y mantener pendiente el cambio de imagen hasta recibir el archivo original del retrato.
- **Pendientes:** incorporar la fotografía real, actualizar el texto alternativo y retirar la etiqueta de imagen provisional cuando el archivo esté validado.

## 2026-12-15 — Incorporación del retrato de Patricia

- **Tipo:** avance / contenido validado.
- **Decisión:** reemplazar la imagen floral provisional de la sección de trayectoria por `public/photos/patricia.jpg`.
- **Accesibilidad y SEO:** se incorporó texto alternativo descriptivo y se retiró la etiqueta visible de recurso provisional para esta imagen.
- **Pendientes:** validar encuadre final y optimización fotográfica antes de la publicación definitiva.

## 2026-12-15 — Limpieza de indicación de scroll

- **Tipo:** ajuste de interfaz.
- **Decisión:** retirar el texto “Deslizá para descubrir” del hero para simplificar la composición.
- **Restricción mantenida:** conservar “Imagen provisional” mientras existan recursos temporales sin reemplazar.

## 2026-12-15 — Iconografía para categorías

- **Tipo:** decisión visual / componente.
- **Decisión:** recuperar la frase introductoria del portfolio y sumar iconos SVG lineales para las tres categorías: vestido para XV, dos anillos para Bodas y corazón/rostro de bebé para Etapas de la vida.
- **Criterio:** mantener trazos sobrios, sin dependencias externas, con estados de foco y hover discretos.

## 2026-12-15 — Datos de contacto en footer

- **Tipo:** contenido confirmado / accesibilidad.
- **Decisión:** centralizar teléfono, correo e Instagram en `src/content/site.ts` y mostrarlos en el footer mediante enlaces funcionales e íconos SVG accesibles.
- **Impacto:** el footer deja de mostrar datos pendientes y facilita contacto directo desde cualquier página.
- **Pendientes:** confirmar si se incorpora WhatsApp como canal independiente.

## 2026-12-15 — Formulario de contacto preparado para SMTP

- **Tipo:** avance técnico / decisión de infraestructura.
- **Decisión:** utilizar un Route Handler de Next.js con Nodemailer y preparar SMTP de Hostinger mediante variables de entorno privadas.
- **Implementado:** formulario en el CTA del Home, validación cliente/servidor, `Reply-To` validado, honeypot, límite temporal básico anti-abuso y respuestas explícitas cuando SMTP no está configurado.
- **Seguridad:** no se incorporan credenciales al repositorio, no se exponen secretos al frontend y no se registran datos personales innecesariamente.
- **Compatibilidad:** el despliegue actual usa aplicación Node.js 20.x en Hostinger, compatible con Next.js y Route Handlers según la documentación de Hostinger; la salida SMTP debe validarse con una cuenta real.
- **Pendientes:** crear la cuenta de correo profesional cuando exista el dominio definitivo, cargar variables en Hostinger, probar entrega y completar SPF, DKIM y DMARC.

## 2026-12-15 — Refinamiento visual del formulario

- **Tipo:** decisión visual / accesibilidad de contenido.
- **Decisión:** presentar el formulario como una tarjeta marfil (`#f2e9d8`) sobre fondo blanco, con campos blancos y bordes rectos, manteniendo una estética delicada y contemporánea.
- **Contenido:** retirar la palabra “opcional” de teléfono, fecha y lugar; esos campos continúan siendo no obligatorios en la validación.

## 2026-12-15 — Ajuste de jerarquía del CTA de contacto

- **Tipo:** ajuste de contenido y escala visual.
- **Decisión:** reemplazar el encabezado por “Me encantaría conocer tu historia” y “Hablemos de ese momento tan especial.”, usando una escala menor para la segunda frase.
- **Interfaz:** adelgazar campos y botón para una presencia más delicada.

## 2026-12-15 — Reequilibrio de trayectoria

- **Tipo:** ajuste de composición.
- **Decisión:** mover “desde 2006” por encima del bloque textual y reducir el tamaño del año para que la narrativa y el retrato de Patricia tengan mayor protagonismo.
- **Responsive:** en celular el dato conserva su posición editorial antes del texto y la imagen continúa debajo.

## 2026-12-15 — Simplificación de trayectoria

- **Tipo:** ajuste de contenido.
- **Decisión:** retirar por completo el indicador “desde 2006” de la composición visual; la trayectoria permanece comunicada en el texto editorial validado.
- **Impacto:** el bloque queda más limpio y concentra la atención en la narrativa y el retrato.

## 2026-12-15 — Simplificación del hero

- **Tipo:** ajuste de contenido.
- **Decisión:** retirar “Fotografía desde 2006” del hero y eliminar el espacio superior asociado.
- **Impacto:** el mensaje principal entra de forma más directa y limpia.

## 2026-12-15 — Fondo fijo del hero

- **Tipo:** decisión de movimiento / composición.
- **Decisión:** fijar la primera imagen del Home como fondo del hero durante el desplazamiento en pantallas mayores a 800px.
- **Responsive:** en celular se mantiene el desplazamiento normal de la imagen para preservar rendimiento y control táctil.
- **Accesibilidad:** se conserva el texto alternativo de la imagen y el efecto no añade movimiento continuo.

## 2026-12-15 — Primera versión del Portfolio

- **Tipo:** avance / arquitectura de componentes.
- **Decisión:** implementar una página introductoria inmersiva y un sistema compartido para XV, Bodas y Etapas de la vida, alimentado desde `src/content/portfolio.ts`.
- **Implementado:** hero fotográfico, frases superpuestas, mosaicos asimétricos, pausas editoriales, bloque preparado para dos perspectivas, navegación entre categorías y CTA de contacto.
- **Recursos:** se utilizaron fotografías provisionales locales, siempre identificadas como tales; no se presentan como trabajos reales de Patricia.
- **SEO y accesibilidad:** rutas descriptivas, metadatos existentes por categoría, encabezados semánticos, enlaces internos y textos alternativos.
- **Comprobaciones:** lint, TypeScript y build de producción con Webpack correctos. El build Turbopack del entorno falló por una restricción de procesos/puertos al procesar CSS.
- **Pendientes:** validar composición en desktop/tablet/celular, incorporar selección real, revisar textos SEO específicos y completar el formulario de contacto.

## 2026-12-15 — Más aire bajo el hero

- **Tipo:** ajuste de composición responsive.
- **Decisión:** elevar visualmente el bloque de título, descripción y enlace del hero mediante un mayor espacio inferior.
- **Impacto:** el mensaje principal queda más arriba y la imagen conserva mayor presencia antes de la siguiente sección, sin modificar el contenido.
- **Responsive:** se mantiene un margen inferior controlado en móvil para evitar que el bloque quede demasiado pegado al borde.
- **Validación requerida:** sí.

## 2026-12-15 — Introducción de Portfolio más compacta

- **Tipo:** ajuste de ritmo editorial.
- **Decisión:** reducir el espacio vertical de la introducción del Portfolio para anticipar la aparición de las categorías y sus imágenes.
- **Impacto:** la sección conserva el título y la descripción, pero ocupa menos pantalla y mejora el ritmo del recorrido.
- **Validación requerida:** sí.

## 2026-12-15 — Categorías del Portfolio en una franja

- **Tipo:** ajuste de composición y navegación.
- **Decisión:** presentar XV, Bodas y Etapas de la vida en tres bloques contiguos dentro de una misma franja en escritorio.
- **Impacto:** la selección se percibe como un conjunto y las tres opciones quedan disponibles en una sola mirada.
- **Responsive:** en pantallas pequeñas los bloques vuelven a apilarse verticalmente para conservar legibilidad y área táctil.
- **Validación requerida:** sí.

## 2026-12-15 — Recorrido ampliado del Portfolio

- **Tipo:** avance de contenido y composición.
- **Decisión:** sumar debajo de las categorías una mini galería, un texto breve sobre la forma de trabajo de Patricia y el formulario de contacto.
- **Impacto:** el Portfolio ofrece una vista rápida de los universos fotográficos y un punto de contacto directo sin depender de otra página.
- **Recursos:** la mini galería reutiliza imágenes provisionales locales, identificadas como tales y reemplazables por fotografías definitivas.
- **Validación requerida:** sí.

## 2026-12-15 — Servicios destacados en el Home

- **Tipo:** avance de contenido y navegación.
- **Decisión:** incorporar una franja de servicios en el Home con cuatro prestaciones basadas en la documentación: XV años, bodas, etapas de la vida y segundo fotógrafo cuando el evento lo requiere.
- **Impacto:** la propuesta de trabajo queda visible antes del recorrido inmersivo y se evita presentar como confirmados servicios no documentados.
- **Diseño:** título editorial centrado e iconografía lineal sobria, sin tarjetas ni sombras decorativas.
- **Validación requerida:** sí.

## 2026-12-15 — Nueva maquetación del formulario

- **Tipo:** ajuste visual y de conversión.
- **Decisión:** reorganizar el contacto en dos columnas, con mensaje editorial a la izquierda y formulario vertical a la derecha.
- **Diseño:** fondo tinta, campos claros de bordes suaves y botón de acción en arena cálida, adaptados a la paleta existente.
- **Responsive:** en celular las columnas se apilan y el formulario conserva campos amplios y cómodos para tocar.
- **Funcionalidad:** se mantiene la validación cliente/servidor y el envío preparado mediante SMTP; no se modifica la lógica de seguridad.
- **Validación requerida:** sí.

## 2026-12-15 — Separación entre categorías y servicios

- **Tipo:** corrección de contenido.
- **Decisión:** mantener como categorías del portfolio únicamente XV, Bodas y Etapas de la vida; la franja “Nuestros servicios” queda reservada para Cobertura completa, Edición y video, Entrega digital y Entrega física e impresa.
- **Impacto:** la arquitectura de contenidos diferencia con claridad los tipos de historias fotografiadas de las prestaciones ofrecidas.
- **Validación requerida:** sí.

## 2026-12-15 — Formulario más contenido

- **Tipo:** ajuste visual.
- **Decisión:** presentar el formulario sobre una tarjeta `#f2e9d8` dentro de una sección blanca, con ancho máximo reducido, campos finos y una jerarquía tipográfica más delicada.
- **Impacto:** el contacto deja de dominar visualmente la página y conserva una presencia moderna y editorial.
- **Responsive:** la grilla de campos pasa a una columna en pantallas pequeñas.
- **Validación requerida:** sí.

## 2026-12-15 — Orden y título de categorías

- **Tipo:** ajuste de contenido y navegación.
- **Decisión:** reemplazar el título del bloque de categorías por “Tres momentos de la vida en donde quiero acompañarte.” y ordenar las categorías como Bodas, XV y Etapas de la vida.
- **Impacto:** el Home y el Portfolio comparten la misma secuencia editorial y diferencian mejor los momentos acompañados.
- **Validación requerida:** sí.

## 2026-12-15 — Alineación de iconografía de servicios

- **Tipo:** ajuste visual.
- **Decisión:** centrar cada icono respecto del título y la descripción de su servicio, con una columna flex de alineación uniforme.
- **Impacto:** la franja de servicios gana equilibrio y consistencia entre sus cuatro elementos.
- **Validación requerida:** sí.

## 2026-12-15 — Preguntas frecuentes

- **Tipo:** avance de contenido y accesibilidad.
- **Decisión:** agregar las preguntas frecuentes compartidas por Patricia al final del Home y en la página “Sobre mí”.
- **Diseño:** acordeón nativo con `details/summary`, para mantener la sección compacta y permitir navegar las respuestas sin sobrecargar la página.
- **Contenido:** las preguntas y respuestas quedan centralizadas en `src/content/faq.ts` para facilitar su revisión y actualización.
- **Validación requerida:** sí.

## 2026-12-15 — Jerarquía tipográfica de FAQ

- **Tipo:** ajuste visual.
- **Decisión:** aplicar Manrope a las preguntas, igual que al texto introductorio de la sección, y reducir el tamaño de preguntas y respuestas.
- **Impacto:** la sección queda más sobria y discreta, conservando los colores ya validados.
- **Validación requerida:** sí.

## 2026-12-15 — FAQ más compacta

- **Tipo:** ajuste de espaciado.
- **Decisión:** reducir el padding vertical de cada pregunta y el espacio final de las respuestas abiertas.
- **Impacto:** hay menos aire entre pregunta y pregunta, manteniendo la lectura y el foco visual.
- **Validación requerida:** sí.

## 2026-12-15 — Fotografía inmersiva fija y revelada en scroll

- **Tipo:** decisión de movimiento y composición.
- **Decisión:** utilizar la imagen de la sección inmersiva como fondo fijo en escritorio y revelar su presencia progresivamente al entrar en el viewport.
- **Responsive:** en móvil se conserva una imagen normal dentro de la sección para priorizar rendimiento y comportamiento táctil predecible.
- **Accesibilidad:** se respeta `prefers-reduced-motion`, mostrando la imagen sin animación para quienes lo soliciten.
- **Validación requerida:** sí.

## 2026-12-15 — Revelado del bloque de contacto

- **Tipo:** decisión de movimiento.
- **Decisión:** animar el bloque completo de contacto al entrar en el viewport: encabezado, texto y tarjeta del formulario se despliegan como una unidad.
- **Accesibilidad:** se reutiliza el sistema de revelado existente y se respeta `prefers-reduced-motion`.
- **Validación requerida:** sí.

## 2026-12-16 — Contacto con deslizamiento descendente

- **Tipo:** ajuste de movimiento.
- **Decisión:** reemplazar el revelado ascendente del bloque de contacto por una entrada descendente suave desde una posición ligeramente superior.
- **Alcance:** el cambio se aplica únicamente al bloque de contacto del Home y del Portfolio.
- **Accesibilidad:** se conserva la excepción para `prefers-reduced-motion`.
- **Validación requerida:** sí.

## 2026-12-16 — Fondo inmersivo sin revelado

- **Tipo:** ajuste de movimiento y composición.
- **Decisión:** quitar la aparición progresiva de la fotografía inmersiva y mantenerla fija como fondo, replicando el comportamiento de la primera imagen del Home.
- **Impacto:** el desplazamiento se concentra en el contenido editorial mientras la imagen permanece estable y visible.
- **Responsive:** en móvil se mantiene la imagen dentro del flujo normal.
- **Validación requerida:** sí.

## 2026-12-16 — Scroll reveal para el formulario

- **Tipo:** ajuste de movimiento.
- **Decisión:** aplicar el efecto `Scroll reveal` directamente a la tarjeta del formulario, manteniendo estáticos el título y el texto introductorio.
- **Impacto:** la tarjeta aparece progresivamente al entrar en el viewport, con una entrada editorial sutil y coherente con el resto del sitio.
- **Accesibilidad:** se conserva la desactivación de animaciones para `prefers-reduced-motion`.
- **Validación requerida:** sí.

## 2026-12-16 — Imagen bajo cada categoría

- **Tipo:** avance visual.
- **Decisión:** incorporar debajo de cada categoría del Home una fotografía referente a su universo: Bodas, XV y Etapas de la vida.
- **Movimiento:** cada imagen utiliza el mismo efecto `Scroll reveal` aplicado al formulario.
- **Recursos:** se reutilizan fotografías locales provisionales, identificadas como tales y reemplazables por material definitivo.
- **Validación requerida:** sí.

## 2026-12-16 — Recursos específicos para cada categoría

- **Tipo:** actualización de recursos visuales.
- **Decisión:** reemplazar las imágenes genéricas de las categorías por una escena de pareja besándose para Bodas, una joven con vestido de princesa para XV y una mujer embarazada para Etapas de la vida.
- **Origen:** recursos generados como imágenes provisionales para validar la dirección visual; no representan trabajos reales de Patricia.
- **Pendiente:** reemplazar estos archivos por fotografías definitivas validadas antes de publicar el portfolio.
- **Validación requerida:** sí.

## 2026-12-16 — Encuadre cuadrado de categorías

- **Tipo:** ajuste de composición fotográfica.
- **Decisión:** utilizar contenedores cuadrados para las imágenes bajo cada categoría y ajustar el punto focal de Bodas, XV y Etapas de la vida.
- **Impacto:** las tres imágenes adquieren una proporción uniforme y conservan los elementos principales al recortarse.
- **Validación requerida:** sí.

## 2026-12-16 — Simplificación de tarjetas de categorías

- **Tipo:** ajuste de contenido visual.
- **Decisión:** eliminar la fila superior con números e iconos de las tarjetas de categorías.
- **Impacto:** la composición queda más limpia y concentra la atención en el título, la descripción y la imagen de cada categoría.
- **Validación requerida:** sí.

## 2026-12-16 — Galería editorial de doce imágenes

- **Tipo:** avance de composición visual.
- **Decisión:** ampliar la galería del Portfolio a doce imágenes con diferentes proporciones dentro de una retícula compacta.
- **Composición:** separaciones uniformes de `0.35rem` en ambos ejes y un bloque cerrado mediante CSS Grid con flujo denso.
- **Recursos:** la selección actual combina imágenes provisionales generadas y recursos locales; deberá reemplazarse por fotografías definitivas validadas.
- **Validación requerida:** sí.

## 2026-12-16 — Página Sobre mí

- **Tipo:** avance de página editorial.
- **Decisión:** implementar `/sobre-mi` con presentación personal, trayectoria desde 2006, continuidad con familias, filosofía fotográfica, formación, equipo profesional y cierre con enlaces a contacto y portfolio.
- **Continuidad:** crear `ContinuityDiptych` como componente reutilizable; permanece en estado pendiente hasta contar con dos fotografías reales de la misma persona en etapas diferentes.
- **Recursos:** se utiliza el retrato validado de Patricia y se incorporan fotografías provisionales generadas para estudio y detrás de escena, claramente identificadas como temporales.
- **SEO y accesibilidad:** metadata única para la ruta, encabezados semánticos, textos alternativos y respeto de `prefers-reduced-motion`.
- **Validación requerida:** sí.

## 2026-12-16 — Ajuste de presentación y trayectoria

- **Tipo:** ajuste de contenido y superficie.
- **Decisión:** utilizar fondo blanco en la presentación personal y actualizar el título de trayectoria a “Hace más de 20 años, comencé fotografiando niños.”, manteniendo el desarrollo editorial validado.
- **Impacto:** la apertura gana luminosidad y la trayectoria comienza con una formulación más cercana y actual.
- **Validación requerida:** sí.

## 2026-12-16 — Trayectoria sin año destacado

- **Tipo:** ajuste de jerarquía editorial.
- **Decisión:** retirar el “2006” de gran escala y trasladar “Hace más de 20 años, comencé fotografiando niños…” al inicio del texto corrido de trayectoria.
- **Impacto:** la sección se vuelve más narrativa y evita que el año compita visualmente con la historia personal.
- **Validación requerida:** sí.

## 2026-12-16 — Ajuste de ritmo en Sobre mí

- **Tipo:** corrección de maquetación responsive.
- **Decisión:** reducir el padding vertical de la presentación personal y de la trayectoria, y ajustar levemente el ancho del retrato para evitar un vacío excesivo entre ambos bloques.
- **Impacto:** la transición hacia “Mi trayectoria” es más continua y la relación entre texto e imagen queda más equilibrada.
- **Validación requerida:** sí.

## 2026-12-16 — Frase de filosofía en una línea

- **Tipo:** ajuste tipográfico responsive.
- **Decisión:** mantener “Cada celebración es única.” en una sola línea en escritorio mediante una escala más contenida y `white-space: nowrap`.
- **Responsive:** en celular la frase vuelve a adaptarse para evitar desbordes horizontales.
- **Validación requerida:** sí.

### [AAAA-MM-DD] — [Título]

- **Tipo:** decisión / avance / problema / pendiente.
- **Contexto:**
- **Decisión o hallazgo:**
- **Impacto:**
- **Validación requerida:** sí/no.
