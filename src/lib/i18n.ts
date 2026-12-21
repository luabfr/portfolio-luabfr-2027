// Utilidades de internacionalización (ES/EN) sin dependencias externas.
// Decisión de librería para producción: ver ADR-002 (pendiente de confirmar al implementar).

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

/** Texto disponible en ambos idiomas. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Construye una ruta interna con prefijo de idioma.
 * Ejemplo: localizedPath('en', '/work') -> '/en/work'
 */
export function localizedPath(locale: Locale, path = ''): string {
  if (path === '' || path === '/') return `/${locale}`;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Metadatos SEO de idiomas alternos (hreflang) para una ruta dada.
 * Cada página los declara con su propia ruta para que el canonical sea correcto.
 */
export function alternatesFor(locale: Locale, path = '') {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      es: localizedPath('es', path),
      en: localizedPath('en', path),
      'x-default': localizedPath(defaultLocale, path),
    },
  };
}

/**
 * Cambia el prefijo de idioma de una ruta existente conservando el resto.
 * Si la ruta no empieza con un idioma válido, devuelve la raíz del idioma destino.
 */
export function swapLocaleInPath(pathname: string, target: Locale): string {
  const [, first, ...rest] = pathname.split('/');
  if (!first || !isLocale(first)) return localizedPath(target);
  return rest.length > 0 ? `/${target}/${rest.join('/')}` : `/${target}`;
}
