# ADR-003: Render del hero con React Three Fiber y carga diferida

- **Estado:** Reemplazada por ADR-007 (2026-12-19): el hero ya no usa WebGL; la dirección elegida es el concepto A.
- **Fecha:** 2026-12-15

## Contexto

El hero es un campo de puntos que responde al puntero y expresa la tesis del portfolio ("interfaces que responden").
La hoja de ruta incluye 3D real: el repo `brazo-robot-por-gestos` ya tiene piezas del robot en 3D.

Medición del build de producción de la maqueta (`next build`, gzip):

| Concepto | Peso |
|---|---|
| JavaScript base de cualquier página (React + Next) | ~178 KB |
| Chunk de three.js (carga diferida, solo en el home) | 901 KB sin comprimir, ~237 KB gzip |

## Opciones consideradas

1. **React Three Fiber + three.js, con `dynamic import` solo en el cliente** (lo implementado).
   Escena declarativa y camino directo a modelos 3D; costo de ~237 KB gzip en el home.
2. **WebGL directo o una librería mínima.** Mucho más liviano para un solo campo de puntos, pero cargar y mostrar modelos 3D reales exigiría reescribir.
3. **Canvas 2D.** Más simple, pero sin relieve ni perspectiva reales.

## Decisión propuesta

Opción 1 mientras el 3D real siga en la hoja de ruta, con estas reglas:

- three.js solo se carga en el home y en el Lab, nunca en `/work` ni en los casos.
- El contenido de texto no depende del canvas: el primer render pinta HTML y CSS.
- Presupuesto: el chunk diferido no debe superar ~250 KB gzip sin una decisión explícita.
- Respeta `prefers-reduced-motion`, pausa fuera de pantalla y tiene respaldo estático sin WebGL.

Si el 3D real no se concreta, pasar a la opción 2 recorta unos 200 KB en el home.

## Consecuencias

- El home carga más JavaScript que el resto, aunque de forma diferida.
- Cada pieza 3D nueva se suma sin cambiar de tecnología.
- React Three Fiber muestra hoy la advertencia `THREE.Clock deprecated` en consola; viene de la librería, no del código del proyecto.
