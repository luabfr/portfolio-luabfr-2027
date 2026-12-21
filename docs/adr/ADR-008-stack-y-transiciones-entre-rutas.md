# ADR-008: Pila técnica y transiciones animadas entre rutas reales

- **Estado:** Propuesta, implementada en el corte vertical v0.1. Luciano puede cambiarla antes de seguir construyendo.
- **Fecha:** 2026-12-19
- **Relacionada:** ADR-001 (rutas reales), ADR-002 (i18n), ADR-007 (dirección).

## Contexto

El prototipo A es HTML, CSS y JavaScript sin framework. Cambia de «escena» ocultando secciones de una sola página y usando el hash de la URL. Eso sirve para evaluar la sensación, pero no para publicar:

- Cada escena necesita **su propia URL y su propio HTML** para buscadores, vistas previas al compartir y el botón «atrás».
- El contenido se armaba con JavaScript; un sitio para conseguir trabajo tiene que ser legible sin ejecutarlo.
- El sitio es bilingüe (ES/EN) y ya existe infraestructura de la maqueta anterior: rutas por idioma, formulario de contacto y política de nombres (ADR-001, -002, -004, -006).
- El perfil principal de Luciano es Frontend con React; el repositorio puede ser leído por quien lo contrate.

## Opciones consideradas

1. **Mantener JavaScript sin framework y generar el HTML con un script propio.** Máximo control y mínimo peso, pero hay que reinventar rutas, i18n, metadatos y despliegue.
2. **Astro con su router de transiciones.** Es liviano y estático por defecto. No reutiliza lo ya hecho (hay que rehacer el i18n y el formulario) y deja de mostrar React como oficio principal. No se probó el comportamiento de GSAP con su router.
3. **Next.js (App Router) con TypeScript y GSAP** (elegida). Reutiliza la infraestructura, genera HTML estático por ruta y muestra React/TypeScript en el repositorio. A cambio, las transiciones entre rutas hay que coordinarlas a mano.
4. **View Transitions nativas** (`@view-transition`). Evita librerías, pero el informe (sección 5) las marca como recién disponibles, y la cortina de celdas con escalonado necesita GSAP igual.

## Decisión

Opción 3.

- **Marco:** Next.js 16 (App Router), React 19, TypeScript. Todas las páginas se generan de forma estática por idioma (`/es`, `/en`).
- **Movimiento:** GSAP 3.15.1 con los plugins ScrollTrigger y SplitText, importados desde el paquete npm `gsap`. Las animaciones se crean y se deshacen dentro de `gsap.context()` y de efectos de diseño (`useLayoutEffect`), para que React pueda desmontar el DOM sin que queden envoltorios que GSAP haya agregado.
- **Historia fijada sin `pin`:** la sección es alta y su contenido usa `position: sticky`; ScrollTrigger solo «scrubbea» la línea de tiempo. Así GSAP no envuelve nodos que React administra.
- **Transición entre rutas:** un componente de capa (`Shell`) permanente en el layout.
  1. Al navegar, cubre la pantalla con la cortina de celdas.
  2. Cuando está cubierta, llama a `router.push`.
  3. Espera a que cambie la ruta, enfoca el `h1` y anuncia la página.
  4. Libera la entrada de la página nueva y descubre la pantalla.

  Atrás y adelante del navegador navegan sin cortina (no se pueden interceptar antes de que ocurran).
- **Movimiento reducido:** un script en línea en `<head>` fija `data-motion` antes del primer pintado (preferencia del sistema o botón). Sin JavaScript y con movimiento reducido, la historia se ve como una lista; la cortina, el arrastre y el fader se desactivan.
- **Tipografía:** fuentes variables autoalojadas con `@fontsource-variable` (licencia OFL), sin pedidos a terceros.
- **i18n:** se mantiene la opción A del ADR-002 (diccionarios propios tipados).
- **Contacto:** se mantiene el ADR-004 (`mailto:` con el correo en una variable de entorno).

## Consecuencias

- Cada ruta devuelve HTML con el contenido real; el movimiento mejora la experiencia, no la hace posible.
- La coordinación de la cortina es código propio y hay que probarla: doble clic, navegación mientras se anima, atrás y adelante, cambio de idioma y fallo de la carga de la ruta (hay un temporizador de seguridad).
- El peso inicial depende de GSAP (ScrollTrigger y SplitText). Se carga solo en el cliente y se mide en cada entrega.
- **Pendiente de verificar:** los términos de la licencia de GSAP («Standard no charge» según npm) antes de publicar.
- **Pendiente de medir:** LCP, INP y consumo en un Android de gama media. Los números del prototipo no valen para esto.
- Cambiar a Astro más adelante es posible porque el contenido vive en datos tipados y los módulos de animación no dependen de Next.
