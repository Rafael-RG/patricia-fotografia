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

**Estado: Portfolio, Servicios y Contacto implementados en primera versión visual.** Se construyeron `/portfolio`, `/servicios` y las páginas `/portfolio/xv`, `/portfolio/bodas` y `/portfolio/etapas-de-la-vida` con datos centralizados, layouts editoriales reutilizables, composiciones asimétricas, bloques inmersivos, navegación entre categorías y recursos provisionales identificados. `/servicios` comunica la experiencia de contratación, proceso, servicios asociados y FAQ por temática. `/contacto` cuenta con formulario adaptativo conectado a la API SMTP existente, canales directos y FAQ específica. Pendiente de validar dirección visual, contenidos comerciales, credenciales SMTP e incorporar la selección fotográfica definitiva.

## Etapa 5 — Revisión y preparación de publicación

Auditoría SEO técnica y de contenidos; pruebas responsive, teclado, contraste, reduced motion, imágenes, enlaces, datos estructurados, sitemap, robots, canonicals y rendimiento. Confirmar datos comerciales y aprobación del sitio.

## Etapa 6 — Despliegue

**Estado: desplegado en entorno temporal; validación final pendiente.** Hostinger quedó vinculado a `Rafael-RG/patricia-fotografia`, rama `main`, en `rare-darkslateblue-termite-61.hostingersite.com`. Tras incorporar la estrategia `workerThreads` en Next.js, el build completó y la home fue verificada visualmente. Falta revisar responsive en el entorno online, rutas internas, HTTPS, SEO técnico y reemplazar las fotografías provisionales antes de una publicación definitiva.

## Fuera de esta fase

No implementar interfaces, publicación, galerías privadas, autenticación, backend complejo ni sistema privado de entrega en la etapa documental.
