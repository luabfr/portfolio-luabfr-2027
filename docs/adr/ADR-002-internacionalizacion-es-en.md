# ADR-002: Internacionalización ES/EN

- **Estado:** Propuesta. La maqueta usa la opción A; la librería para producción se confirma al migrar.
- **Fecha:** 2026-12-15

## Contexto

El portfolio será bilingüe (decisión del 2026-12-15) y apunta a empleo y freelance. Se necesitan:

- Rutas con prefijo de idioma (`/es`, `/en`) y metadatos `hreflang` y canonical por página.
- Redirección de `/` según el idioma del navegador.
- Textos de interfaz y contenido de proyectos en ambos idiomas, sin mezclar.

## Opciones consideradas

- **A. Diccionarios propios tipados** (lo que usa la maqueta: `src/content/dictionary.ts` y campos `Localized` en los datos).
  Sin dependencias; el compilador avisa si falta una traducción. No cubre plurales ni formatos de fecha o número, y la detección de idioma queda a mano.
- **B. `next-intl`.** Según npm (versión 4.17.3, consultada el 2026-12-15), declara compatibilidad con
  `next ^16` y `react ^19`. Aporta mensajes con formato ICU, plurales y utilidades de rutas localizadas.
  Agrega una dependencia y un modelo de configuración propio.
- **C. Otras librerías (por ejemplo, basadas en `react-i18next`).** No se evaluaron en detalle.

## Decisión propuesta

Mantener **A** mientras la maqueta y el contenido sean chicos. Pasar a **B** al migrar al repo definitivo si aparece alguna de
estas necesidades: plurales, fechas o números localizados, o traducciones gestionadas fuera del código.

## Pendiente de verificar antes de adoptar B

- Su integración con el renombre de `middleware` a `proxy` de Next 16 (no la revisé).
- Que su API actual cubra la redirección por `Accept-Language` que hoy resuelve `next.config.ts`.

## Consecuencias

- La maqueta no depende de ninguna librería de i18n.
- Cambiar de A a B es acotado porque los textos están centralizados en `dictionary.ts` y `projects.ts`.
- El contenido de los proyectos sigue siendo datos propios aunque se adopte B para los textos de interfaz.
