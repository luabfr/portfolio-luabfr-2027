// Las cuatro páginas del sitio y su "tono" (ADR-007): el color indica el nivel del perfil.
// ámbar = perfil principal (Trabajo) · menta = extra (Laboratorio) · coral = contacto · crema = inicio.

export type Tone = 'cream' | 'amber' | 'mint' | 'coral';
export type RouteKey = 'home' | 'work' | 'lab' | 'contact';

export interface RouteDef {
  key: RouteKey;
  /** Segmento tras el idioma. '' = portada. */
  path: '' | '/work' | '/lab' | '/contact';
  tone: Tone;
  level: 'main' | 'extra';
}

export const routes: readonly RouteDef[] = [
  { key: 'home', path: '', tone: 'cream', level: 'main' },
  { key: 'work', path: '/work', tone: 'amber', level: 'main' },
  { key: 'lab', path: '/lab', tone: 'mint', level: 'extra' },
  { key: 'contact', path: '/contact', tone: 'coral', level: 'main' },
];

/** Devuelve la página según la ruta completa (con prefijo de idioma). */
/** Quita las barras finales ("/es/work/" → "/es/work"); la raíz queda como "/". Con la exportación estática las rutas terminan en "/". */
export function stripTrailingSlash(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function routeFromPathname(pathname: string): RouteDef {
  const [, , ...rest] = stripTrailingSlash(pathname).split('/');
  const segment = rest.length > 0 ? `/${rest[0]}` : '';
  return routes.find((route) => route.path === segment) ?? routes[0]!;
}

/** Colores de las celdas de la cortina por tono: dominan los del destino y se mezclan con los demás. */
export const toneColors: Record<Tone, string> = {
  cream: '#f2ede4',
  amber: '#ffb020',
  mint: '#5df2c0',
  coral: '#ff6a4d',
};
