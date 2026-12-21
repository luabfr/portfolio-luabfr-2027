# ADR-007: Dirección creativa: concepto A, con la historia de B, y jerarquía de perfiles

- **Estado:** Decidida por Luciano (2026-12-19), tras ver los tres prototipos (`concepts`, etiqueta `concepts-v1`).
- **Fecha:** 2026-12-19
- **Reemplaza:** ADR-003 (hero con React Three Fiber).

## Contexto

La maqueta anterior se descartó por genérica. Se prototiparon tres conceptos con el mismo contenido de muestra:
A «El sitio es un instrumento», B «Del token al gesto» y C «El taller abierto».

Luciano eligió A y señaló qué le gustó de cada uno:

- **De A:** la simplicidad, el uso tipográfico, las transiciones y el uso del color.
- **De B:** la segunda sección animada (la historia fijada por scroll que convierte un token en un servo).
- **De C:** la estética, que quiere reservar para futuros proyectos maker, IoT y educativos.

Además fijó una jerarquía: los perfiles **Frontend y UX/UI son los principales**; maker, IoT y arte interactivo son un **extra de menor nivel**.

## Opciones consideradas

1. **Elegir A tal cual**, sin sumar nada de B ni C.
2. **Mezclar los tres** en un solo sitio. Diluye la idea: cada concepto tiene su propio lenguaje visual.
3. **A como base, con la historia de B incorporada y C archivado para otro sitio** (elegida).
4. **Mantener el reparto de tres puertas** (Contratame, Jugá, Aprendé) del informe. Pone lo maker al mismo nivel que lo profesional, contra lo que pidió Luciano.

## Decisión

Opción 3.

**Lenguaje visual (de A):** fondo negro cálido, tipografía variable Anybody para títulos y JetBrains Mono para etiquetas, nombre como «fader» que responde al puntero, navegación en pads con teclas 1 a 4, transición de escenas con una cortina de celdas, pistas que se expanden en el lugar. Sonido opcional, apagado por defecto.

**Historia de B:** sección fijada por scroll que ocupa el segundo lugar de la portada. Se reordena para respetar la jerarquía: los tres primeros pasos (token, componente, pantalla) son Frontend y UX/UI; el cuarto (el servo) es el extra y funciona como puerta al Laboratorio.

**Color con significado:** ámbar = perfil principal (Trabajo); menta = extra (Laboratorio); coral = contacto; crema = inicio. Los pads, las celdas de la cortina y los acentos de cada página usan ese código.

**Jerarquía en la navegación:** cuatro pads (Inicio, Trabajo, Laboratorio, Contacto). El pad de Trabajo es más ancho y tiene el LED ámbar. Laboratorio es más pequeño, con la etiqueta «extra».

**Arquitectura de información:**

| Ruta | Contenido | Nivel |
|---|---|---|
| `/` | Portada (nombre «fader»), historia fijada, cierre con dos salidas | Principal |
| `/work` | Casos de Frontend y UX/UI, con filtro por perfil | Principal |
| `/lab` | Obras maker, IoT y arte interactivo, más una nota de docencia | Extra |
| `/contact` | Formulario con motivo (proyecto u oportunidad laboral) y otros canales | Principal |

**Concepto C:** se conserva en el repositorio de conceptos como referencia de estética. No se usa en este sitio. El Laboratorio puede mencionar que habrá un espacio aparte, pero sin comprometer fechas.

## Consecuencias

- La portada comunica primero «Frontend y UX/UI» y deja lo maker como segunda línea, más tenue.
- El Laboratorio existe, pero no compite con Trabajo en el primer vistazo ni en el orden de la navegación.
- Docencia deja de ser una puerta propia y pasa a ser una nota dentro del Laboratorio. Es un cambio respecto del informe (sección 7.4) que Luciano puede revertir.
- Los prototipos B y C quedan archivados con su código; reutilizarlos exige portarlos, no importarlos.
- El sitio depende del código de color: cualquier página nueva debe asignarse a uno de los cuatro tonos.
