# 10 — Despliegue en Hostinger

## Estado actual

**Despliegue temporal completado y home verificada.**

El repositorio tiene un remoto exclusivo para este proyecto:

- **Repositorio:** `https://github.com/Rafael-RG/patricia-fotografia.git`
- **Rama prevista:** `main`
- **Framework:** Next.js 16.5.1 con App Router
- **Build:** aplicación Node.js, no exportación estática por defecto

El commit inicial `eacc1b3` ya fue publicado en `origin/main`. Hostinger confirmó la importación desde GitHub y detectó Node.js `20.x` para el sitio temporal.

## Estrategia recomendada

Usar una aplicación Node.js de Hostinger si el plan contratado la ofrece. Esta opción conserva la compatibilidad con Next.js App Router, metadata dinámica, `robots.txt`, `sitemap.xml` y futuras necesidades del proyecto.

No se recomienda convertir a exportación estática sin verificar antes el impacto en las funciones actuales y futuras. La arquitectura no se modificó para forzar ese modelo.

## Configuración técnica prevista

Estos valores quedaron configurados o detectados en el panel de Hostinger:

| Parámetro | Valor previsto | Estado |
|---|---|---|
| Repositorio | `Rafael-RG/patricia-fotografia` | Confirmado localmente |
| Rama | `main` | Confirmada; commit inicial publicado |
| Framework | Next.js | Confirmado |
| Node.js | `20.x` | Detectado en Hostinger |
| Directorio raíz | raíz del repositorio | Previsto |
| Instalación | `npm ci` | Previsto |
| Compilación | `npm run build` | Confirmado en local |
| Inicio | `npm start` | Previsto para aplicación Node.js |
| Directorio de salida | `.next` | Predeterminado de Next.js; revisar tras el redeploy |
| Variable pública | `NEXT_PUBLIC_SITE_URL` | Configurada con `https://rare-darkslateblue-termite-61.hostingersite.com` |

## Dominio temporal

El flujo asignó el dominio temporal exclusivo `rare-darkslateblue-termite-61.hostingersite.com`. No se modificaron dominios ni sitios ajenos.

La dirección temporal deberá crearse o asignarse desde el flujo específico de un nuevo sitio para Patricia. No contratar un dominio, modificar DNS existentes ni conectar un dominio de otro proyecto.

## Protección del entorno

El proyecto ya incluye:

- Metadata global `noindex, nofollow`.
- `robots.txt` con `Disallow: /`.
- Sitemap generado para comprobaciones técnicas, sin intención de indexación durante esta fase.
- URL configurable mediante `NEXT_PUBLIC_SITE_URL`.
- Sin secretos ni credenciales en el repositorio.

`robots.txt` y `noindex` no son una protección de acceso. Antes de incorporar material real no autorizado para publicación debe evaluarse una protección adicional disponible en Hostinger.

## Procedimiento de actualización

1. Trabajar y verificar cambios localmente.
2. Ejecutar `npm run lint` y `npm run build`.
3. Crear commit en la rama `main`.
4. Ejecutar `git push origin main`.
5. Confirmar que Hostinger detecte el push y ejecute la nueva compilación.
6. Revisar la URL temporal y los logs de despliegue.

La activación del despliegue automático depende de que la opción GitHub/auto-deploy esté disponible para el plan y todavía no fue validada.

## Variables de entorno

Consultar `.env.example`. No guardar valores secretos en el repositorio. La URL pública temporal debe configurarse en Hostinger como `NEXT_PUBLIC_SITE_URL` si el panel lo requiere.

## Recuperación ante errores

- Revisar los logs de build y runtime en Hostinger.
- Confirmar versión de Node.js y comandos configurados.
- Reproducir localmente con `npm ci`, `npm run lint` y `npm run build`.
- Corregir en una rama o commit nuevo y volver a desplegar desde `main`.
- No borrar sitios, dominios ni configuraciones existentes como forma de recuperación.

## Conectar el dominio definitivo en el futuro

Cuando Patricia apruebe el sitio:

1. Confirmar el dominio definitivo.
2. Configurarlo en Hostinger sin reconstruir la aplicación.
3. Actualizar `NEXT_PUBLIC_SITE_URL`.
4. Revisar metadata, sitemap, URLs canónicas y Open Graph.
5. Cambiar la política de indexación solo con aprobación explícita.
6. Verificar Search Console, HTTPS, enlaces y SEO local.

## Limitaciones y pendientes

- Plan exacto de Hostinger no documentado; Node.js 20.x e integración inicial sí fueron detectados.
- Dominio temporal asignado: `rare-darkslateblue-termite-61.hostingersite.com`.
- Integración GitHub–Hostinger configurada y desplegada.
- El commit inicial ya está publicado en GitHub y Hostinger consumió correctamente el repositorio.
- El primer build falló en `globals.css` con `ECONNREFUSED 127.0.0.1` al crear procesos de Turbopack para PostCSS.
- Se añadió `experimental.turbopackPluginRuntimeStrategy = "workerThreads"` en `next.config.ts`, siguiendo la recomendación del propio error de Hostinger.
- El commit `cdfc9eb` fue publicado en `main` y el segundo despliegue completó correctamente con Node.js 20.x.
- La URL temporal quedó activa y la home fue verificada visualmente en escritorio.
- El build local con Node.js 26 puede mostrar la limitación equivalente del entorno; la estrategia está orientada al Node.js 20.x configurado en Hostinger.
- No se configuró protección adicional de acceso.
- No se incorporaron credenciales ni secretos.
