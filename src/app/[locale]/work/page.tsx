import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SceneHead } from '@/components/SceneHead';
import { Tracks, type TrackView } from '@/components/Tracks';
import { getDictionary } from '@/content/dictionary';
import { visibleWorkItems } from '@/content/work';
import { assetUrl } from '@/lib/assets';
import { alternatesFor, isLocale } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return { title: dictionary.work.pageTitle, description: dictionary.work.lead, alternates: alternatesFor(locale, '/work') };
}

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { work } = getDictionary(locale);

  const items: TrackView[] = visibleWorkItems.map((item) => ({
    id: item.id,
    title: item.title[locale],
    kicker: item.kicker[locale],
    summary: item.summary[locale],
    details: item.details[locale],
    tags: item.tags,
    link: item.link ? { href: item.link.href, label: item.link.label[locale] } : undefined,
    visual: item.visual ? { src: assetUrl(item.visual.src), alt: item.visual.alt[locale] } : undefined,
    metric: item.metric ? { value: item.metric.value[locale], label: item.metric.label[locale] } : undefined,
    lenses: item.lenses,
  }));

  return (
    <div className="page page--work">
      <SceneHead kicker={work.kicker} title={work.title} lead={work.lead} />
      <Tracks
        items={items}
        lens={{
          label: work.lensLabel,
          options: [
            { key: 'all', label: work.lenses.all },
            { key: 'frontend', label: work.lenses.frontend },
            { key: 'ux', label: work.lenses.ux },
          ],
        }}
      />
      <p className="note-line">{work.hiddenNote}</p>
    </div>
  );
}
