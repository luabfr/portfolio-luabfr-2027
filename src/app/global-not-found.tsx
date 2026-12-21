// Página 404 de todo el sitio (convención experimental global-not-found, ver ADR-009).
// El layout raíz vive dentro de [locale], así que una URL sin idioma válido no pasa por él: esta página
// se renderiza completa (con su propio <html>) y por eso importa aquí sus fuentes y estilos.

import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './not-found.css';
import { notFoundCopy, notFoundMeta } from '@/content/not-found';
import { locales, localizedPath, type Locale } from '@/lib/i18n';

// Un <a> normal no aplica el basePath de Next: se antepone a mano (lo fija next.config.ts, '' si no hay).
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: `${notFoundMeta.title} · Luciano Fritschy`,
  description: notFoundMeta.description,
};

export const viewport: Viewport = {
  themeColor: '#0e0d0c',
  colorScheme: 'dark',
};

function href(locale: Locale, path = ''): string {
  // trailingSlash: true en la exportación; sin la barra final, Pages redirige.
  return `${BASE_PATH}${localizedPath(locale, path)}/`;
}

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <div className="nf">
          <a className="nf-brand" href={href('es')}>
            Luciano Fritschy
          </a>

          <main className="nf-main">
            <p className="nf-code" aria-hidden="true">
              <span>4</span>
              <span className="nf-zero">0</span>
              <span>4</span>
            </p>

            <div className="nf-langs">
              {locales.map((locale) => {
                const copy = notFoundCopy[locale];
                return (
                  <section className="nf-lang" lang={locale} key={locale}>
                    <p className="nf-kicker">{copy.kicker}</p>
                    <h1 className="nf-title">{copy.title}</h1>
                    <p className="nf-body">{copy.body}</p>
                    <div className="nf-links">
                      <a className="nf-link nf-link--main" href={href(locale)}>
                        {copy.home}
                      </a>
                      <a className="nf-link" href={href(locale, '/work')}>
                        {copy.work}
                      </a>
                    </div>
                  </section>
                );
              })}
            </div>
          </main>

          <p className="nf-foot">ES · EN</p>
        </div>
      </body>
    </html>
  );
}
