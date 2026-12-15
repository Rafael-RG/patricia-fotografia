# 08 — Roadmap

## Etapa 0 — Documentación y base del proyecto

**Estado: completada en esta tarea.** Inspeccionar repositorio, crear `AGENTS.md`, consolidar brief, dirección, sistema visual, referencias, arquitectura, contenidos, requerimientos, roadmap y registro de decisiones.

## Etapa 1 — Validación de materiales y decisiones

Obtener selección fotográfica, retrato, logotipo o confirmación de solución temporal, datos de contacto, dominio, testimonios, material de dos perspectivas y material de continuidad familiar. Validar arquitectura y textos base. Definir públicos, intenciones de búsqueda, zonas geográficas confirmadas y mapa inicial de palabras clave.

## Etapa 2 — Fundación técnica

**Estado: completada en esta etapa.** Inicializar Next.js 16 con App Router, TypeScript y Tailwind CSS; configurar tipografías, tokens, estructura modular, metadatos por ruta, SEO no indexable y sistema reemplazable de recursos. Verificar lint, build y servidor local.

## Etapa 3 — Diseño y prototipo

**Estado: primera versión implementada, pendiente de validación visual.** Se desarrolló el Home con dirección editorial, hero fotográfico, composiciones asimétricas, categorías, sección inmersiva vinculada al scroll, trayectoria, diferencial de dos fotógrafos, espacio para testimonios y CTA. La interfaz utiliza recursos fotográficos provisionales y está preparada para escritorio, tablet y celular. Falta validarla visualmente con la responsable y reemplazar los recursos temporales.

## Etapa 4 — Implementación incremental

Construir primero layout y una página representativa; luego Inicio, Sobre mí, Portfolio, categorías, Servicios y Contacto. Incorporar accesibilidad, rendimiento y contenido real progresivamente.

## Etapa 5 — Revisión y preparación de publicación

Auditoría SEO técnica y de contenidos; pruebas responsive, teclado, contraste, reduced motion, imágenes, enlaces, datos estructurados, sitemap, robots, canonicals y rendimiento. Confirmar datos comerciales y aprobación del sitio.

## Etapa 6 — Despliegue

**Estado: primer intento ejecutado; corrección técnica pendiente de redeploy.** Hostinger quedó vinculado a `Rafael-RG/patricia-fotografia`, rama `main`, en el temporal `dazzling-greenyellow-snake-90.hostingersite.com`. El primer build falló porque el sandbox de Hostinger no pudo conectar los procesos secundarios de Turbopack por loopback. Se incorporó la estrategia `workerThreads` en Next.js; falta publicar la corrección y reintentar el despliegue, además de probar HTTPS, rutas y recursos.

## Fuera de esta fase

No implementar interfaces, publicación, galerías privadas, autenticación, backend complejo ni sistema privado de entrega en la etapa documental.
