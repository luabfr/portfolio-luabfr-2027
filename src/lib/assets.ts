// Rutas de archivos estáticos de /public.
// Un <img> normal no recibe el basePath de Next (el sitio vive bajo /<repositorio>/ en GitHub Pages),
// así que se antepone aquí. next.config.ts expone el basePath ya validado como NEXT_PUBLIC_BASE_PATH.

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * "/work/caso.png" → "<basePath>/work/caso.png".
 * Se devuelven tal cual las URLs absolutas (https://…), las que empiezan con "//" y las rutas sin barra inicial.
 */
export function assetUrl(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${BASE_PATH}${path}` : path;
}
