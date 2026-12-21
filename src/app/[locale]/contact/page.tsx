import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactForm } from '@/components/ContactForm';
import { SceneHead } from '@/components/SceneHead';
import { contactChannels, contactCopy } from '@/content/contact';
import { getDictionary } from '@/content/dictionary';
import { alternatesFor, isLocale } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return { title: dictionary.contact.pageTitle, description: dictionary.contact.lead, alternates: alternatesFor(locale, '/contact') };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { contact } = getDictionary(locale);
  const copy = contactCopy[locale];

  // Los datos de contacto viven en variables de entorno, no en el código (ADR-004).
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const whatsappDigits = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? '';
  const whatsapp = /^\d{8,15}$/.test(whatsappDigits) ? `https://wa.me/${whatsappDigits}` : null;

  const channels = [
    { label: copy.channelLinkedIn, href: contactChannels.linkedIn },
    { label: copy.channelGitHub, href: contactChannels.gitHub },
    { label: copy.channelBehance, href: contactChannels.behance },
    ...(whatsapp ? [{ label: copy.channelWhatsApp, href: whatsapp }] : []),
  ];

  return (
    <div className="page page--contact">
      <SceneHead kicker={contact.kicker} title={contact.title} lead={contact.lead} />
      <div className="contact-grid">
        <div>
          <p className="form-intro">{copy.intro}</p>
          <ContactForm copy={copy} contactEmail={contactEmail} />
        </div>
        <aside aria-labelledby="channels-h">
          <h2 id="channels-h" className="block-h">
            {copy.channelsTitle}
          </h2>
          <ul className="channels">
            {channels.map((channel) => (
              <li key={channel.href}>
                <a href={channel.href} target="_blank" rel="noopener noreferrer">
                  {channel.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
