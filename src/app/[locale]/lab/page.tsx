import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SceneHead } from '@/components/SceneHead';
import { Tracks, type TrackView } from '@/components/Tracks';
import { getDictionary } from '@/content/dictionary';
import { labItems } from '@/content/lab';
import { alternatesFor, isLocale } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return { title: dictionary.lab.pageTitle, description: dictionary.lab.lead, alternates: alternatesFor(locale, '/lab') };
}

export default async function LabPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { lab } = getDictionary(locale);

  const items: TrackView[] = labItems.map((item) => ({
    id: item.id,
    title: item.title[locale],
    kicker: item.kicker[locale],
    summary: item.summary[locale],
    details: item.details[locale],
    tags: item.tags,
    link: item.link ? { href: item.link.href, label: item.link.label[locale] } : undefined,
    sketch: item.sketch,
  }));

  return (
    <div className="page page--lab">
      <SceneHead kicker={lab.kicker} title={lab.title} lead={lab.lead} />
      <Tracks items={items} sketch={{ label: lab.sketchLabel, caption: lab.sketchCaption }} />
      <section className="teaching" aria-labelledby="teaching-h">
        <h2 id="teaching-h" className="block-h">
          {lab.teachingTitle}
        </h2>
        <p>{lab.teachingText}</p>
      </section>
      <p className="note-line">{lab.apartNote}</p>
    </div>
  );
}
