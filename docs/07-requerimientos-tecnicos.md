# 07 — Requerimientos técnicos

## Stack previsto

- Next.js con App Router.
- React y TypeScript.
- Tailwind CSS.
- Componentes reutilizables.
- CSS para animaciones y, solo si hace falta, una biblioteca compatible.
- GitHub para control de versiones.
- Hostinger para despliegue, sujeto a verificación del plan.

## Límites técnicos confirmados

No utilizar inicialmente MySQL ni Prisma. No agregar backend complejo sin necesidad funcional concreta. No incorporar autenticación, bases de datos ni almacenamiento privado para clientes.

Antes de definir despliegue hay que verificar compatibilidad y configuración del plan de Hostinger. El entorno de desarrollo no debe indexarse antes de la aprobación final.

## Rendimiento y responsive

Diseño responsive real, imágenes optimizadas, lazy loading cuando corresponda, dimensiones reservadas para prevenir layout shift, dependencias mínimas y animaciones que no deterioren rendimiento. No incorporar originales fotográficos de gran tamaño; usar versiones web optimizadas.

## Accesibilidad

HTML semántico, textos alternativos, contraste, teclado, foco visible, compatibilidad móvil y respeto de `prefers-reduced-motion`.

## SEO prioritario

El SEO es una prioridad transversal del proyecto. Como mínimo se debe implementar:

- Estrategia de palabras clave e intención de búsqueda por página.
- Metadatos únicos por ruta: `title`, description y Open Graph.
- URLs amigables, canónicas y estables.
- Sitemap y `robots.txt` correctamente configurados.
- Jerarquía semántica de encabezados.
- Enlaces internos relevantes entre servicios, categorías y contacto.
- Textos alternativos descriptivos para imágenes.
- Datos estructurados cuando correspondan, sin inventar información.
- SEO local orientado a Uruguay, sujeto a confirmar ciudad, zona, dirección y datos comerciales.
- Prevención de indexación para desarrollo, staging y recursos provisionales.
- Medición posterior mediante Search Console y analítica, cuando las cuentas estén disponibles.

No inventar dirección, ciudad, reseñas, certificaciones ni información comercial.

## Criterios de calidad SEO

El sitio debe ser rastreable, indexable cuando se apruebe, rápido, accesible, mobile-first y útil para la persona que busca. La optimización no debe deteriorar la experiencia editorial, la legibilidad ni la naturalidad de los textos.

## Estado

- **Confirmado:** stack general, límites de backend, requisitos de rendimiento, accesibilidad y prioridad estratégica del SEO.
- **Propuesta preliminar:** estructura exacta de carpetas, estrategia de imágenes y biblioteca de movimiento.
- **Pendiente:** plan real de Hostinger, dominio, datos SEO y elección final de dependencias.
