# Instrucciones del proyecto

## Contexto

Este repositorio contiene el sitio web portfolio de Patricia Idiartegaray, fotógrafa uruguaya con trayectoria profesional desde 2006. La documentación permanente del proyecto está en `docs/`.

## Consulta obligatoria antes de cambios

Antes de modificar código, contenido, estructura, estilos o configuración, consultar como mínimo:

1. `docs/01-brief.md`
2. `docs/02-direccion-creativa.md`
3. `docs/03-sistema-visual.md`
4. El documento específico del área que se vaya a modificar.
5. `docs/09-registro-de-decisiones.md`, para revisar decisiones ya tomadas.

Para cambios técnicos, consultar también `docs/05-arquitectura-web.md` y `docs/07-requerimientos-tecnicos.md`. Para cambios de alcance o planificación, consultar `docs/08-roadmap.md`.

## Reglas de trabajo

- Trabajar por etapas aprobables; no generar la web completa de forma indiscriminada.
- No implementar interfaces, funcionalidades o integraciones fuera del alcance confirmado.
- No eliminar ni sobrescribir archivos existentes sin inspeccionarlos antes.
- Mantener textos, datos de categorías y configuración centralizados y reemplazables.
- Tratar el SEO y el posicionamiento orgánico como un requisito prioritario desde la arquitectura y los contenidos, no como una tarea final.
- No presentar recursos provisionales como trabajos reales de Patricia.
- No inventar testimonios, clientes, premios, certificaciones, precios, plazos, datos de contacto ni condiciones comerciales.
- Mantener la identidad visual abierta para incorporar posteriormente el logotipo definitivo.
- No implementar galerías privadas, autenticación, panel de administración, base de datos, MySQL, Prisma ni sistema privado de entrega en esta etapa.
- Registrar avances, problemas, decisiones y pendientes en `docs/09-registro-de-decisiones.md`.

## Alcance de la primera etapa

La etapa documental inicial ya fue completada. La etapa actual establece la fundación técnica y visual: configuración del proyecto, tokens, tipografías, layout base, rutas, componentes compartidos, SEO técnico inicial y accesibilidad. No incluye todavía la implementación editorial completa, publicación ni configuración definitiva de Hostinger.

## Estado de la documentación

Los documentos distinguen explícitamente entre:

- **Confirmado:** definido por la responsable del proyecto o por la clienta.
- **Propuesta preliminar:** orientación de trabajo que requiere validación antes de cerrarse.
- **Pendiente:** información, recurso o decisión que todavía falta.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
