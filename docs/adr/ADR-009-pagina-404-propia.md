# ADR-009: Página 404 propia con `global-not-found`

- **Estado:** Propuesta, implementada en v0.1. Usa un flag experimental de Next.
- **Fecha:** 2026-12-21
- **Relacionada:** ADR-001 (rutas reales), ADR-002 (i18n), ADR-008 (stack y publicación estática).

## Contexto

- El layout raíz, el que define `<html>`, vive en `app/[locale]/layout.tsx` (ADR-002). No existe `app/layout.tsx`.
- Con esa estructura, una URL que no empieza por un idioma válido no entra en ningún layout y Next sirve su 404 por defecto:
  en inglés, sin la marca del sitio y sin ningún enlace para seguir.
- En GitHub Pages hay un único `404.html` para cualquier ruta inexistente, sea de `/es/...`, de `/en/...` o de cualquier otra.
  El servidor no puede saber en qué idioma estaba la persona.
- La documentación de Next prevé `global-not-found` para el caso de un layout raíz dentro de un segmento dinámico.
  Está marcada como **experimental** y se activa con `experimental.globalNotFound`.

## Opciones consideradas

1. **Dejar el 404 por defecto.** Sin riesgo técnico, pero la persona que llega a un enlace roto ve una pantalla ajena al sitio.
2. **`global-not-found` (experimental)** (elegida). Es la convención pensada para esta estructura y reutiliza las fuentes
   y el diseño del sitio. Riesgo: una versión futura de Next puede cambiarla o quitarla.
3. **Mover el layout raíz a `app/layout.tsx` y usar `not-found.tsx` (estable).** Obliga a rehacer cómo se fija `<html lang>`
   por idioma y toca todas las páginas. Es el plan de salida si la opción 2 deja de funcionar.
4. **Reescribir `404.html` a mano en `scripts/build-pages.mjs`.** No depende de nada experimental, pero duplica estilos
   fuera de la cadena de compilación y se desincroniza con el diseño. Es el segundo plan de salida.

## Decisión

Opción 2.

- `src/app/global-not-found.tsx` renderiza su propio `<html>`; sus estilos están en `src/app/not-found.css` y solo repiten
  los tokens que usan, para no cargar las reglas de todo el sitio.
- **Los dos idiomas se muestran a la vez**, cada uno en su bloque con `lang`, y cada bloque enlaza a su inicio y a Trabajo.
  Es la única forma de que sea correcto sin JavaScript. Los textos viven en `src/content/not-found.ts`.
- Los enlaces son `<a>` normales y Next no les aplica el `basePath`: `next.config.ts` expone el ya validado como
  `NEXT_PUBLIC_BASE_PATH` y la página lo antepone. Con `trailingSlash: true` terminan en `/`.
- Next agrega `noindex` a las páginas con estado 404; no hace falta declararlo.
- `scripts/build-pages.mjs` **falla** si `out/404.html` no contiene la página propia (`class="nf-code"`). Si una
  actualización de Next ignora el flag, el build lo avisa en lugar de publicar el 404 por defecto sin que nadie lo note.

## Consecuencias

- En cada actualización de Next hay que revisar este flag. Si cambia, migrar a la opción 3 o 4.
- La persona ve ES y EN juntos aunque haya llegado desde una sola página: aceptable para una pantalla de error.
  Adaptarlo al idioma exigiría JavaScript en cliente y un salto visible al cargar.
- La página carga el runtime de Next como el resto del sitio, aunque no use animaciones de GSAP ni el `Shell`.
- El "0" respira en ancho con CSS (`font-stretch`), como las letras de la portada; con movimiento reducido queda quieto.
- El flag también aplica en desarrollo (`next dev`) y en el build normal sin exportación.
