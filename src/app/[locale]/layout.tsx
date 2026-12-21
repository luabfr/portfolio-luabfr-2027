import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '../globals.css';
import { Shell } from '@/components/Shell';
import { getDictionary } from '@/content/dictionary';
import { isLocale, locales } from '@/lib/i18n';
import { MOTION_INIT_SCRIPT } from '@/lib/motion-script';

const DEFAULT_SITE_URL = 'http://localhost:3300';

/** Usa NEXT_PUBLIC_SITE_URL si es una URL válida; con un marcador sin completar, cae al valor local. */
function resolveSiteUrl(): URL {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#0e0d0c',
  colorScheme: 'dark',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return {
    metadataBase: resolveSiteUrl(),
    title: { default: dictionary.meta.title, template: '%s · Luciano Fritschy' },
    description: dictionary.meta.description,
    openGraph: { title: dictionary.meta.title, description: dictionary.meta.description, type: 'website' },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Fija data-motion y la clase js-loading antes del primer pintado (ver lib/motion.ts). */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {dictionary.skipToContent}
        </a>
        <Shell
          locale={locale}
          copy={{ bar: dictionary.bar, tools: dictionary.tools, nav: dictionary.nav, announce: dictionary.announce, footer: dictionary.footer }}
        >
          {children}
        </Shell>
      </body>
    </html>
  );
}
