# Portfolio de Luciano Fritschy · v0.1

Sitio nuevo construido sobre el **concepto A** (instrumento), con la **historia fijada del concepto B** en la portada.
El concepto C queda archivado para futuros proyectos maker, IoT y educativos (no se usa aquí).
Las decisiones están en [`docs/adr`](docs/adr): empezá por **ADR-007** (dirección) y **ADR-008** (stack y transiciones).

## Jerarquía de perfiles

- **Principal:** Frontend y UX/UI (color ámbar, pad grande, aparece primero).
- **Extra:** maker, IoT y arte interactivo (color menta, pad chico con la etiqueta «extra», página «Laboratorio»).

## Cómo correrlo

Requiere Node.js con soporte para Next.js 16.

```powershell
npm install
npm run dev        # http://localhost:3300
npm run typecheck  # tsc --noEmit
npm run build      # genera 8 páginas estáticas (4 rutas × es/en)
npm run start      # sirve la compilación en el puerto 3300
```

Variables de entorno: copiá `.env.example` a `.env.local` y completá los marcadores. **No guardes datos reales en el repositorio.**
Sin `NEXT_PUBLIC_CONTACT_EMAIL` el formulario de contacto muestra el aviso «aún no configurado» en lugar de fallar.

Parámetro de prueba: `?nolag` desactiva el suavizado de frames de GSAP (solo para navegadores muy lentos o automatizados).

## Estructura

| Ruta | Contenido |
| --- | --- |
| `/es`, `/en` | Portada con nombre «fader», historia fijada (token → botón → pantalla → servo), resultados, quién soy, cierre |
| `/work` | Casos de Frontend y UX/UI como pistas que se expanden, con filtro por perfil |
| `/lab` | Extra: proyectos maker, IoT y arte interactivo (con boceto de partículas) y nota de docencia |
| `/contact` | Formulario que abre el cliente de correo (ADR-004) y otros canales |

```
src/app/[locale]/   layout y páginas (generación estática por idioma)
src/components/     Shell (barra, pads, cortina), Hero, Story, Numbers, Tracks, ParticleSketch, SceneHead
src/content/        textos y datos: dictionary.ts, work.ts, lab.ts, contact.ts
src/lib/            motion (movimiento reducido), gsap, transition, sound, routes, i18n
```

## Cómo funciona el movimiento

- Un script en `<head>` fija `data-motion="full|reduced"` antes del primer pintado (preferencia del sistema o botón de la barra).
- El CSS base es la versión **estática y segura**: la historia se ve como lista. El diseño animado solo se activa con `data-motion="full"`.
- Las transiciones entre páginas usan una cortina de celdas coordinada con el router (ver ADR-008). Con atrás/adelante del navegador o con movimiento reducido se navega sin cortina.
- Atajos: teclas **1 a 4** para ir a cada página.

## Publicación (GitHub Pages)

El sitio se publica como exportación estática (`output: 'export'`) desde `.github/workflows/pages.yml`, en cada push a `main`.
Queda en `https://<usuario>.github.io/<repositorio>/`, por eso la compilación usa `basePath` (variable `SITE_BASE_PATH`).

```powershell
# Prueba local de la exportación (en Windows, Git Bash puede reescribir la subruta: usá PowerShell o MSYS_NO_PATHCONV=1)
$env:SITE_URL = "https://<usuario>.github.io/<repositorio>"
node scripts/build-pages.mjs "/<repositorio>"   # genera ./out
```

- Con `output: 'export'` no hay redirecciones de servidor: la raíz elige el idioma en el navegador (`out/index.html`).
- `trailingSlash: true` es necesario en Pages: sin él, `/es` redirige a `/es/` y da 404.
- `scripts/build-pages.mjs` corrige un defecto de Next 16.5.3 en Windows (los payloads de prefetch salen en carpetas); en Linux no hace nada.
- El 404 es propio (`src/app/global-not-found.tsx`, ES y EN juntos). Usa un flag experimental de Next (ADR-009): `build-pages.mjs` falla si `out/404.html` no es esa página.
- Correo y WhatsApp de contacto son opcionales: se definen como variables del repositorio (`CONTACT_EMAIL`, `CONTACT_WHATSAPP`) y **quedan visibles en el HTML publicado**.

## Reglas de contenido

- **No se nombran clientes ni productos de clientes** (ADR-006). Solo empleadores, y solo con su consentimiento.
- Un caso con `visible: false` en `src/content/work.ts` no se renderiza ni se exporta. Un caso a la espera de permiso del cliente **no debe subirse a este repositorio público**.
- Teléfono y correo nunca van en el código: solo por variables de entorno.

## Imágenes de los casos (Trabajo)

Cada caso de `src/content/work.ts` puede llevar `visual` (imagen) y `metric` (cifra destacada), que se ven con el caso cerrado.

- Las imágenes viven en `public/work/`, en proporción **16:10** (960×600 alcanza; otra proporción se recorta desde el centro).
- **Hoy son placeholders** de placehold.co, guardados como archivos locales: el sitio no hace pedidos a terceros.
- Para reemplazar una: copiar la imagen nueva con el **mismo nombre**. Si cambia la extensión (jpg, webp…), actualizar `src` en `work.ts`.
- Escribir el `alt` real de cada imagen (hoy es genérico: `PLACEHOLDER_ALT`).
- Casos de clientes o empleadores: solo ilustraciones propias o capturas con permiso expreso (ADR-006).
- Sin `visual`, la fila vuelve al medidor decorativo (como en Laboratorio). `metric` debe salir del texto del caso: no se inventan cifras.

## Pendientes conocidos (v0.1)

- Reemplazar los placeholders de `public/work/` por imágenes reales y escribir sus `alt`.
- Licencia de GSAP («Standard no charge license»): su texto vigente (revisado el 2026-12-21) permite usarlo en un sitio público sin costo ni atribución; no se quitan las cabeceras de copyright de sus archivos. Los Términos de Servicio de Webflow, que la licencia incorpora por referencia, no se revisaron. Volver a leerla si cambia.
- Revisar la traducción al inglés (la redactó el asistente) y la clasificación de casos por perfil (`lenses` en `work.ts`).
- Medir rendimiento real (LCP, INP, Android de gama baja) y accesibilidad con lector de pantalla.
- Decidir dominio y redirecciones (las políticas de privacidad y `app-ads.txt` del sitio viejo deben seguir respondiendo).
- No incluidos todavía: páginas de detalle por caso, «Sobre mí» extendida, archivo/Behance, descargas de CV.
