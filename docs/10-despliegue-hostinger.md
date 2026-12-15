# 10 — Despliegue en Hostinger

## Estado actual

**Preparación local completada. Despliegue online pendiente de confirmación manual en Hostinger.**

El repositorio tiene un remoto exclusivo para este proyecto:

- **Repositorio:** `https://github.com/Rafael-RG/patricia-fotografia.git`
- **Rama prevista:** `main`
- **Framework:** Next.js 16.5.1 con App Router
- **Build:** aplicación Node.js, no exportación estática por defecto

El commit inicial `eacc1b3` ya fue publicado en `origin/main`. Todavía no se confirmó el plan de Hostinger, la disponibilidad de Node.js ni la modalidad de despliegue desde GitHub.

## Estrategia recomendada

Usar una aplicación Node.js de Hostinger si el plan contratado la ofrece. Esta opción conserva la compatibilidad con Next.js App Router, metadata dinámica, `robots.txt`, `sitemap.xml` y futuras necesidades del proyecto.

No se recomienda convertir a exportación estática sin verificar antes el impacto en las funciones actuales y futuras. La arquitectura no se modificó para forzar ese modelo.

## Configuración técnica prevista

Estos valores deben confirmarse en el panel de Hostinger antes de guardarlos:

| Parámetro | Valor previsto | Estado |
|---|---|---|
| Repositorio | `Rafael-RG/patricia-fotografia` | Confirmado localmente |
| Rama | `main` | Confirmada; commit inicial publicado |
| Framework | Next.js | Confirmado |
| Node.js | `20.9.0` o superior compatible con Hostinger | Pendiente de confirmar en el plan |
| Directorio raíz | raíz del repositorio | Previsto |
| Instalación | `npm ci` | Previsto |
| Compilación | `npm run build` | Confirmado en local |
| Inicio | `npm start` | Previsto para aplicación Node.js |
| Directorio de salida | no corresponde en modo Node.js | Pendiente de confirmar |
| Variable pública | `NEXT_PUBLIC_SITE_URL` | Pendiente; usar URL temporal al crearla |

## Dominio temporal

No se seleccionó ningún dominio temporal todavía. En la revisión del panel aparecieron dominios temporales asociados a otros sitios; no se reutilizarán ni se modificarán.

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

La activación del despliegue automático depende de que la opción GitHub/auto-deploy esté disponible para el plan.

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

- Plan de Hostinger y soporte de Node.js no confirmados.
- Dominio temporal todavía no seleccionado.
- Integración GitHub–Hostinger todavía no configurada.
- El commit inicial ya está publicado en GitHub; falta comprobar que Hostinger pueda consumirlo.
- No se ejecutó una prueba de despliegue ni de auto-deploy.
- No se configuró protección adicional de acceso.
- No se incorporaron credenciales ni secretos.
