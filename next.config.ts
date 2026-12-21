import type { NextConfig } from 'next';

// Dos modos de compilación:
//  - Normal (desarrollo o servidor Node): la raíz "/" redirige según Accept-Language.
//  - Exportación estática para GitHub Pages (NEXT_EXPORT=1): sin servidor, así que no hay redirects;
//    la raíz la resuelve scripts/build-pages.mjs con una página que elige el idioma en el navegador.
//    El sitio vive bajo una subruta (https://<usuario>.github.io/<repositorio>/), por eso hace falta basePath.

const isExport = process.env.NEXT_EXPORT === '1';

/** Valida SITE_BASE_PATH: vacío, o "/segmento" sin barra final. Falla en la compilación si es inválido. */
function readBasePath(raw: string | undefined): string {
  const value = (raw ?? '').trim();
  if (value === '') return '';
  if (!/^\/[A-Za-z0-9._~-]+(\/[A-Za-z0-9._~-]+)*$/.test(value)) {
    throw new Error(`SITE_BASE_PATH inválido: "${value}". Usá el formato "/nombre-del-repositorio" (con barra inicial y sin barra final).`);
  }
  return value;
}

const basePath = readBasePath(process.env.SITE_BASE_PATH);

// Común a ambos modos.
//  - globalNotFound (experimental): el layout raíz vive dentro de [locale], así que sin esto una URL
//    sin idioma válido cae en el 404 por defecto de Next. Ver ADR-009.
//  - NEXT_PUBLIC_BASE_PATH: el basePath ya validado, para los enlaces <a> de la página 404 (Next no se lo aplica).
const common: NextConfig = {
  experimental: { globalNotFound: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

const nextConfig: NextConfig = isExport
  ? {
      ...common,
      output: 'export',
      // Genera es/index.html en lugar de es.html: GitHub Pages redirige "/es" a "/es/" y daría 404 si existiera la carpeta sin index.
      trailingSlash: true,
      ...(basePath ? { basePath } : {}),
      images: { unoptimized: true },
    }
  : {
      ...common,
      // La raíz "/" decide el idioma según el header Accept-Language.
      // Inglés si el navegador lo prefiere primero; español en cualquier otro caso.
      async redirects() {
        return [
          {
            source: '/',
            has: [{ type: 'header', key: 'accept-language', value: '^en.*' }],
            destination: '/en',
            permanent: false,
          },
          {
            source: '/',
            destination: '/es',
            permanent: false,
          },
        ];
      },
    };

export default nextConfig;
