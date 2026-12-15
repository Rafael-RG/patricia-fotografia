# 05 — Arquitectura web

## Rutas propuestas

`/`, `/sobre-mi`, `/portfolio`, `/portfolio/xv`, `/portfolio/bodas`, `/portfolio/etapas-de-la-vida`, `/servicios`, `/contacto`.

Esta arquitectura es una base de trabajo y debe validarse durante el diseño.

## Estructura de páginas

### Inicio

Header y navegación; hero fotográfico; presentación breve; acceso a las tres categorías; bloque inmersivo con revelado en scroll; trayectoria; diferencial de dos fotógrafos; testimonios cuando estén disponibles; invitación a contactar; footer.

### Sobre Patricia

Presentación personal, historia desde 2006, evolución, formación, filosofía, continuidad con familias y equipo profesional.

### Portfolio

Introducción a las tres categorías y composición inmersiva para descubrir fotografías durante el scroll.

### Categorías

Fotografía protagonista, frase superpuesta, introducción, galería editorial, escalas variadas, pausas visuales, CTA y navegación hacia otras categorías.

### Servicios

XV, bodas, etapas de la vida, segundo fotógrafo cuando corresponde, filmación, álbumes y productos fotográficos, metodología, preguntas frecuentes y contacto.

### Contacto

WhatsApp, correo, redes sociales y posible formulario. El formulario queda pendiente de definición.

## Categorías definitivas

1. **XV:** exteriores, retratos, preparativos, detalles, vestuario, celebraciones, familiares, invitados, espontaneidad y emociones.
2. **Bodas:** parejas, preparativos, ceremonias, celebraciones, detalles, familiares, invitados, espontaneidad y vínculos.
3. **Etapas de la vida:** books de bebés, primer añito, bautismos y books de embarazo.

No agregar fotografía empresarial ni otras categorías. Las galerías serán selecciones transversales de distintos eventos, nunca organizadas por nombres de clientes, parejas, fechas o lugares.

## Arquitectura de información propuesta

Separar páginas/rutas, layout, interfaz, galerías, animaciones, contenido, configuración, tokens, recursos y documentación. Mantener textos y datos centralizados. Las imágenes deben sustituirse sin reescribir componentes.

## Criterios SEO de arquitectura

- Cada página debe responder a una intención de búsqueda clara y tener un propósito diferenciado.
- Las rutas deben ser descriptivas, estables y legibles en español.
- Las tres categorías definitivas deben contar con páginas indexables y contenido propio suficiente, no ser únicamente filtros visuales.
- La navegación interna debe conectar Inicio, Sobre mí, categorías, Servicios y Contacto de forma natural.
- No crear páginas artificiales por cliente, pareja, fecha o lugar.
- Evitar duplicación de textos, títulos y metadatos entre categorías.
- La arquitectura debe permitir incorporar datos estructurados y enlaces internos sin rehacer los componentes.

## Estado

- **Confirmado:** categorías y sus límites; rutas base; estructura general de contenidos.
- **Propuesta preliminar:** jerarquía definitiva de cada página, módulos reutilizables y composición inmersiva.
- **Pendiente:** validación durante diseño, formulario y selección fotográfica.
