import type { Localized } from '@/lib/i18n';
import type { ContactReason } from '@/lib/contact';

export interface ReasonCopy {
  label: string;
  hint: string;
  messageLabel: string;
  messagePlaceholder: string;
  /** Prefijo del asunto del correo. */
  subject: string;
}

export interface ContactCopy {
  title: string;
  intro: string;
  reasonLegend: string;
  reasons: Record<ContactReason, ReasonCopy>;
  nameLabel: string;
  emailLabel: string;
  emailHelp: string;
  submit: string;
  errors: { required: string; invalid: string; tooLong: string };
  status: {
    openedTitle: string;
    openedBody: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    tooLongTitle: string;
    tooLongBody: string;
    destination: string;
  };
  copy: string;
  copied: string;
  copyFailed: string;
  messagePreview: string;
  channelsTitle: string;
  channelLinkedIn: string;
  channelGitHub: string;
  channelBehance: string;
  channelWhatsApp: string;
}

export const contactCopy: Localized<ContactCopy> = {
  es: {
    title: 'Contacto',
    intro: 'Elegí el motivo y contame en pocas líneas. Te respondo por correo.',
    reasonLegend: 'Motivo del mensaje',
    reasons: {
      project: {
        label: 'Tengo un proyecto',
        hint: 'Web, producto, email marketing o un prototipo interactivo.',
        messageLabel: 'Contame del proyecto',
        messagePlaceholder: 'Qué querés lograr, para quién y en qué plazos.',
        subject: 'Proyecto',
      },
      job: {
        label: 'Oportunidad laboral',
        hint: 'Un puesto o un equipo en el que pueda sumar.',
        messageLabel: 'Contame del puesto',
        messagePlaceholder: 'Equipo, rol y cómo trabajan.',
        subject: 'Oportunidad laboral',
      },
    },
    nameLabel: 'Tu nombre',
    emailLabel: 'Tu correo',
    emailHelp: 'Solo para responderte.',
    submit: 'Abrir en mi correo',
    errors: {
      required: 'Este campo es obligatorio.',
      invalid: 'Revisá el formato del correo.',
      tooLong: 'El mensaje es demasiado largo.',
    },
    status: {
      openedTitle: 'Se abrió tu cliente de correo',
      openedBody: 'Revisá el mensaje y envialo desde ahí. Si no se abrió nada, copialo y mandalo a mano.',
      notConfiguredTitle: 'Falta configurar el correo de destino',
      notConfiguredBody: 'Definí NEXT_PUBLIC_CONTACT_EMAIL (ver .env.example). Mientras tanto podés copiar el mensaje.',
      tooLongTitle: 'El mensaje es muy largo para abrirlo en el correo',
      tooLongBody: 'Copialo y pegalo en un correo nuevo.',
      destination: 'Destino',
    },
    copy: 'Copiar mensaje',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar. Seleccioná el texto a mano.',
    messagePreview: 'Mensaje',
    channelsTitle: 'Otros canales',
    channelLinkedIn: 'LinkedIn',
    channelGitHub: 'GitHub',
    channelBehance: 'Behance (portfolio UX)',
    channelWhatsApp: 'WhatsApp',
  },
  en: {
    title: 'Contact',
    intro: 'Pick a reason and tell me in a few lines. I reply by email.',
    reasonLegend: 'Reason for your message',
    reasons: {
      project: {
        label: 'I have a project',
        hint: 'Web, product, email marketing or an interactive prototype.',
        messageLabel: 'Tell me about the project',
        messagePlaceholder: 'What you want to achieve, for whom and on what timeline.',
        subject: 'Project',
      },
      job: {
        label: 'Job opportunity',
        hint: 'A role or a team where I could contribute.',
        messageLabel: 'Tell me about the role',
        messagePlaceholder: 'Team, role and how you work.',
        subject: 'Job opportunity',
      },
    },
    nameLabel: 'Your name',
    emailLabel: 'Your email',
    emailHelp: 'Only to reply to you.',
    submit: 'Open in my email app',
    errors: {
      required: 'This field is required.',
      invalid: 'Check the email format.',
      tooLong: 'The message is too long.',
    },
    status: {
      openedTitle: 'Your email app should have opened',
      openedBody: 'Review the message and send it from there. If nothing opened, copy it and send it manually.',
      notConfiguredTitle: 'The destination email is not configured',
      notConfiguredBody: 'Set NEXT_PUBLIC_CONTACT_EMAIL (see .env.example). Meanwhile you can copy the message.',
      tooLongTitle: 'The message is too long to open in your email app',
      tooLongBody: 'Copy it and paste it into a new email.',
      destination: 'To',
    },
    copy: 'Copy message',
    copied: 'Copied',
    copyFailed: 'Could not copy. Select the text by hand.',
    messagePreview: 'Message',
    channelsTitle: 'Other channels',
    channelLinkedIn: 'LinkedIn',
    channelGitHub: 'GitHub',
    channelBehance: 'Behance (UX portfolio)',
    channelWhatsApp: 'WhatsApp',
  },
};

export const contactChannels = {
  // Perfiles públicos. Las URLs coinciden con las de tu sitio actual y los enlaces de tus CV 2026.
  linkedIn: 'https://www.linkedin.com/in/lucianofritschy/',
  gitHub: 'https://github.com/luabfr',
  behance: 'https://www.behance.net/luabfr',
};

export const contactPending: Localized[] = [
  {
    es: 'Definir NEXT_PUBLIC_CONTACT_EMAIL (y, si querés, NEXT_PUBLIC_CONTACT_WHATSAPP) en .env.local. No quedan datos personales en el código.',
    en: 'Set NEXT_PUBLIC_CONTACT_EMAIL (and, optionally, NEXT_PUBLIC_CONTACT_WHATSAPP) in .env.local. No personal data is stored in the code.',
  },
  {
    es: 'Decidir si el envío pasa a un servicio de correo (ADR-004).',
    en: 'Decide whether sending moves to an email service (ADR-004).',
  },
];
