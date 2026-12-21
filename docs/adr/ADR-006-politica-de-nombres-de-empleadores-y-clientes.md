# ADR-006: Política de nombres de empleadores y clientes

- **Estado:** Decidida por Luciano ("Solo empleadores", 2026-12-16) e implementada en la maqueta.
- **Fecha:** 2026-12-16

## Contexto

El sitio es público y mezcla trabajo propio con trabajo hecho para terceros. Luciano ya publicó nombres en otros lugares
(CV, LinkedIn y Behance), pero el sitio nuevo necesita una regla clara y única:

- Los CV 2026 nombran a los empleadores y, en el caso del CV UX/UI, también a clientes de esos empleadores y a productos con nombre propio.
- Los títulos de Behance nombran clientes y productos de clientes.
- La URL de un proyecto de Behance incluye el nombre en su ruta, y el embed oficial muestra el título y la portada, que pueden traer el logo.
  Por eso, ocultar un nombre en el sitio no alcanza si se deja el enlace o la portada.
- Una descripción puede identificar al cliente aunque no lo nombre (por ejemplo, el tipo de entidad y su tamaño).
- Los nombres y los detalles de los proyectos de clientes son información confidencial, salvo permiso expreso.
- Lo que está en el repositorio puede terminar siendo público: el sitio actual de Luciano tiene un repositorio público.

## Opciones consideradas

1. **Nombrar todo** (empleadores, clientes y productos). Da la mayor prueba social, pero expone a Luciano y a sus empleadores
   a reclamos contractuales, y no se puede deshacer una vez publicado.
2. **Anonimizar todo**, incluidos los empleadores. Es lo más prudente, pero quita verificabilidad: quien contrata cruza el CV
   con LinkedIn y espera ver las empresas. Ya figuran en sus CV.
3. **Empleadores con nombre, clientes anónimos** (elegida).
4. **Decidir cliente por cliente** según permiso. Es lo más fino, pero exige gestionar permisos por caso antes de publicar nada.
   Se conserva como excepción de la opción 3.

## Decisión

Opción 3, con la opción 4 como excepción explícita.

- **Se nombran:** los empleadores tal como figuran en el CV UX/UI y las instituciones educativas.
- **No se nombran:** los clientes de los empleadores, los clientes freelance, y los productos con nombre propio de esos clientes.
  Se describen por tipo (por ejemplo, "plataforma B2B de gestión de tarjetas").
- **Proyectos propios** (por ejemplo, Anotador de Truco) se nombran y se enlazan.
- En `/archive`, cada proyecto tiene `disclosure: 'named' | 'anonymous'`:
  - `anonymous`: título genérico, sin enlace a Behance y sin vista previa. El dato tampoco guarda el nombre real, el ID ni la URL.
  - `named`: se nombra, se enlaza y permite la vista previa. Exige `behanceId` y `url`; el tipo lo impide si faltan.
- La URL solo se usa si es `https` y del dominio `www.behance.net`; un dato mal cargado no genera un enlace.
- Las descripciones se generalizan cuando podrían identificar al cliente. Quien edite el contenido puede restituir el detalle caso por caso.
- Para nombrar un caso, hace falta el permiso del cliente. Se cambia `disclosure` a `named` y se completan sus datos.

## Consecuencias

- `/archive` ofrece menos "salida" a Behance: solo los casos nombrados enlazan. El resto invita a escribir a Luciano
  ("Pedir detalle de un caso"), lo que además alimenta el contacto.
- **La política cubre el sitio, no Behance.** Los títulos del perfil de Behance, que el sitio enlaza,
  se ajustan por separado para que la política sea consistente.
- Nombrar a los empleadores obliga a confirmar que cada uno acepta figurar y que se puede describir el trabajo.
- La regla se aplica a datos, no a un filtro automático: no hay una lista de nombres prohibidos en el repositorio (esa lista
  sería ella misma una filtración). Antes de publicar, conviene una revisión manual del contenido nuevo.
- Reemplaza la recomendación pendiente de ADR-005 sobre los títulos que nombran clientes.
