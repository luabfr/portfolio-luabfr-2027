// Textos de la página 404. Se muestran los dos idiomas a la vez: el 404 es un único archivo estático
// que el hosting sirve para cualquier ruta inexistente, así que en el servidor no se sabe qué idioma usa la persona.

import type { Localized } from '@/lib/i18n';

export interface NotFoundCopy {
  kicker: string;
  title: string;
  body: string;
  home: string;
  work: string;
}

export const notFoundCopy: Localized<NotFoundCopy> = {
  es: {
    kicker: 'Error 404',
    title: 'Esta página no existe.',
    body: 'El enlace está roto o la página cambió de lugar. Podés volver al inicio o ver los casos de trabajo.',
    home: 'Ir al inicio',
    work: 'Ver trabajo',
  },
  en: {
    kicker: 'Error 404',
    title: "This page doesn't exist.",
    body: 'The link is broken or the page has moved. You can go back home or browse the work.',
    home: 'Go to home',
    work: 'See work',
  },
};

export const notFoundMeta = {
  title: '404',
  description: 'Página no encontrada · Page not found',
};
