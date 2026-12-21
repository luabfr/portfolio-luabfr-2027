# ADR-001: Navegación por rutas reales en lugar de SPA por estado

- **Estado:** Propuesta, implementada en la maqueta.
- **Fecha:** 2026-12-15

## Contexto

El sitio actual vive en una sola ruta (`/`) y cambia de vista con estado de Redux. Consecuencias medidas en el análisis:

- No hay URL por proyecto ni por sección: no se puede compartir un trabajo y el botón "atrás" no funciona.
- Una sola página para buscadores, con título y descripción genéricos.
- La navegación son elementos `div` con `onClick`, sin foco de teclado.

Además, el repo sirve dos URLs que hay que conservar: la política de privacidad de la app
(`/projects/anotador-de-truco/privacy-policy-v2`) y `/app-ads.txt`.

## Opciones consideradas

1. **Mantener la SPA** y animar los cambios de vista.
2. **Rutas reales con el App Router de Next.js**, con el contenido de cada proyecto en datos tipados.
3. **Sitio estático generado desde archivos de contenido**, sin servidor.

## Decisión

Opción 2. Cada sección y cada proyecto tienen su URL (`/[locale]/work/[slug]`). El contenido vive en
`src/content/projects.ts` (en producción puede pasar a MDX o JSON), no dentro de componentes.

## Consecuencias

- Los proyectos se comparten y cada uno tiene su propia metadata y canonical.
- Sumar un proyecto es agregar un objeto.
- Las transiciones animadas entre rutas siguen siendo posibles, pero requieren más trabajo que en una SPA.
- Hay que migrar el contenido y mantener las dos URLs heredadas (o redirigirlas con 301).
- El build genera páginas estáticas (32 en la maqueta), lo que simplifica el despliegue.
