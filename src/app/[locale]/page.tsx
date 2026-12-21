import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/Hero';
import { Numbers } from '@/components/Numbers';
import { TLink } from '@/components/Shell';
import { Story } from '@/components/Story';
import { getDictionary } from '@/content/dictionary';
import { alternatesFor, isLocale } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return { title: { absolute: dictionary.meta.title }, description: dictionary.meta.description, alternates: alternatesFor(locale) };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home } = getDictionary(locale);

  return (
    <div className="home">
      <Hero
        firstName="Luciano"
        lastName="Fritschy"
        tagline={home.tagline}
        rolesLabel={home.rolesLabel}
        roles={home.roles}
        extraLabel={home.extraLabel}
        extras={home.extras}
        hint={home.hint}
        cue={home.cue}
      />
      <div className="home-flow">
        <Story heading={home.story.heading} progressLabel={home.story.progressLabel} steps={home.story.steps} cta={home.story.cta} ctaHref={`/${locale}/lab`} />
        <Numbers title={home.numbers.title} items={home.numbers.items} locale={locale} />
        <section className="about" aria-labelledby="about-h">
          <h2 id="about-h" className="block-h">
            {home.about.title}
          </h2>
          <p>{home.about.text}</p>
        </section>
        <section className="closing" aria-label={home.closing.work.label}>
          <TLink href={`/${locale}/work`} className="cta cta--main" data-tone="amber">
            <span className="cta-label">{home.closing.work.label} →</span>
            <span className="cta-text">{home.closing.work.text}</span>
          </TLink>
          <TLink href={`/${locale}/lab`} className="cta cta--extra" data-tone="mint">
            <span className="cta-label">{home.closing.lab.label} →</span>
            <span className="cta-text">{home.closing.lab.text}</span>
          </TLink>
        </section>
      </div>
    </div>
  );
}
