// Lógica pura del formulario de contacto: validación y armado del mensaje.
// Está separada del envío para poder reemplazar `mailto:` por un servicio de correo (ver ADR-004).

export type ContactReason = 'project' | 'job';

export interface ContactValues {
  reason: ContactReason;
  name: string;
  email: string;
  message: string;
}

export type ContactField = 'name' | 'email' | 'message';
export type ContactErrorKind = 'required' | 'invalid' | 'tooLong';
export type ContactErrors = Partial<Record<ContactField, ContactErrorKind>>;

export const MESSAGE_MAX_LENGTH = 3000;
/** Muchos clientes de correo cortan los `mailto:` largos; por encima de esto se ofrece copiar el mensaje. */
export const MAILTO_MAX_LENGTH = 1800;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.trim() === '') errors.name = 'required';

  const email = values.email.trim();
  if (email === '') errors.email = 'required';
  else if (!isValidEmail(email)) errors.email = 'invalid';

  const message = values.message.trim();
  if (message === '') errors.message = 'required';
  else if (message.length > MESSAGE_MAX_LENGTH) errors.message = 'tooLong';

  return errors;
}

/** Quita saltos de línea del asunto para evitar inyección de encabezados. */
export function buildSubject(reasonSubject: string, name: string): string {
  const cleanName = name.replace(/[\r\n]+/g, ' ').trim();
  return `${reasonSubject} — ${cleanName}`;
}

export function buildMessage(values: ContactValues): string {
  const name = values.name.replace(/[\r\n]+/g, ' ').trim();
  const email = values.email.trim();
  return `${values.message.trim()}\n\n—\n${name}\n${email}`;
}

/**
 * Devuelve la URL `mailto:` o null si el destino no es un correo válido.
 * `encodeURIComponent` impide que el contenido agregue parámetros (cc, bcc) a la URL.
 */
export function buildMailtoUrl(to: string, subject: string, body: string): string | null {
  const recipient = to.trim();
  if (!isValidEmail(recipient)) return null;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
