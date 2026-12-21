# ADR-005: Integración del portfolio UX de Behance

- **Estado:** Propuesta, implementada en la maqueta. Luciano eligió integrar Behance al sitio (2026-12-16).
- **Fecha:** 2026-12-16

## Contexto

Los CV 2026 separan dos portfolios: este sitio ("Dev Portfolio") y Behance ("UX Portfolio").
Al revisar el perfil público de Behance aparece lo siguiente:

- Cada proyecto tiene enlace propio. El sitio propio no compite con Behance; lo complementa.
- Las fechas de publicación no son las fechas del trabajo: varios proyectos son anteriores.
- Algunos títulos nombran clientes y productos de clientes; el sitio nuevo sigue otra regla (ver ADR-006).

La API pública de Behance ya no se ofrece para cuentas nuevas, y los proyectos contienen imágenes de terceros
sobre las que hay que confirmar derechos antes de copiarlas.

## Opciones consideradas

1. **Solo enlazar** a Behance desde Contacto. Costo mínimo, pero el contenido UX queda fuera del sitio y no ayuda al SEO propio.
2. **Importar** textos e imágenes de cada proyecto como casos del sitio. Máximo control y SEO, pero exige descargar imágenes,
   confirmar derechos y mantener dos copias.
3. **Archivo curado en el sitio + enlace + vista previa bajo demanda** (elegida).
   Una página `/archive` lista los 12 proyectos con datos propios (título, tipo, herramientas, resumen) y enlaza a Behance
   para el caso completo. La portada oficial de Behance se carga solo cuando la persona la pide (`iframe` con carga diferida).
4. **Embeber siempre** las 12 portadas. Suma 12 iframes de terceros en una sola página, con cookies y peso que nadie pidió.

## Decisión

Opción 3.

- Los datos de los 12 proyectos viven en `src/content/archive.ts`. Los proyectos de clientes se muestran sin nombre, sin enlace
  y sin vista previa (ADR-006); solo los casos nombrados llevan su URL de Behance, verificada en el perfil.
- La vista previa usa el embed oficial `https://www.behance.net/embed/project/<id>`, que muestra la portada con el título y un enlace
  "View on Behance". Se probó con un proyecto real. Se carga solo al hacer clic.
- Los casos curados de `/work` que tienen un equivalente público en Behance suman un enlace (hoy, Anotador de Truco).
- Las fechas se muestran como "publicado en Behance", no como fecha del trabajo.
- Los servicios de Behance pasan a "Qué puedo hacer por vos". Sus precios no se muestran.

## Consecuencias

- El sitio muestra todo el trabajo UX sin duplicar imágenes ni descargar nada de Behance.
- El contenido sigue dependiendo de Behance para el detalle visual. Si un proyecto se borra o cambia de URL, hay que actualizar el dato.
- La vista previa carga contenido de un tercero solo con consentimiento de clic; no se agregan cookies al cargar la página.
- Pasar a la opción 2 para los 3 o 4 mejores casos sigue siendo posible, caso por caso, una vez confirmados los derechos de las imágenes.
- Qué hacer con los títulos que nombran clientes se resolvió en ADR-006: solo se nombran los empleadores.
