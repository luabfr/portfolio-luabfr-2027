'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import type { ContactCopy } from '@/content/contact';
import {
  buildMailtoUrl,
  buildMessage,
  buildSubject,
  MAILTO_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactReason,
  type ContactValues,
} from '@/lib/contact';

interface ContactFormProps {
  copy: ContactCopy;
  /** Correo de destino. Si falta, el formulario valida y ofrece copiar el mensaje. */
  contactEmail?: string;
}

type Status =
  | { kind: 'idle' }
  | { kind: 'opened'; message: string }
  | { kind: 'not-configured'; message: string }
  | { kind: 'too-long'; message: string };

type CopyState = 'idle' | 'copied' | 'failed';

const REASONS: ContactReason[] = ['project', 'job'];
const FIELD_ORDER: ContactField[] = ['name', 'email', 'message'];

export function ContactForm({ copy, contactEmail }: ContactFormProps) {
  const baseId = useId();
  const [values, setValues] = useState<ContactValues>({ reason: 'project', name: '', email: '', message: '' });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const reasonCopy = copy.reasons[values.reason];

  const update = <K extends keyof ContactValues>(key: K, value: ContactValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (key !== 'reason') setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const focusField = (field: ContactField) => {
    const refs = { name: nameRef, email: emailRef, message: messageRef };
    refs[field].current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopyState('idle');

    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus({ kind: 'idle' });
      focusField(firstInvalid);
      return;
    }

    const message = buildMessage(values);
    const url = contactEmail ? buildMailtoUrl(contactEmail, buildSubject(reasonCopy.subject, values.name), message) : null;

    if (!url) {
      setStatus({ kind: 'not-configured', message });
      return;
    }
    if (url.length > MAILTO_MAX_LENGTH) {
      setStatus({ kind: 'too-long', message });
      return;
    }
    setStatus({ kind: 'opened', message });
    window.location.href = url;
  };

  const handleCopy = async (message: string) => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState('copied');
    } catch {
      // Sin permiso o sin contexto seguro: se pide copiar a mano desde la vista previa.
      setCopyState('failed');
    }
  };

  const errorText = (field: ContactField): string | undefined => {
    const kind = errors[field];
    return kind ? copy.errors[kind] : undefined;
  };

  const statusTitle =
    status.kind === 'opened'
      ? copy.status.openedTitle
      : status.kind === 'not-configured'
        ? copy.status.notConfiguredTitle
        : status.kind === 'too-long'
          ? copy.status.tooLongTitle
          : '';
  const statusBody =
    status.kind === 'opened'
      ? copy.status.openedBody
      : status.kind === 'not-configured'
        ? copy.status.notConfiguredBody
        : status.kind === 'too-long'
          ? copy.status.tooLongBody
          : '';

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <fieldset className="reason-options">
        <legend className="form__legend">{copy.reasonLegend}</legend>
        {REASONS.map((reason) => (
          <label key={reason} className="reason-option">
            <input
              type="radio"
              name={`${baseId}-reason`}
              value={reason}
              checked={values.reason === reason}
              onChange={() => update('reason', reason)}
            />
            <span className="reason-option__text">
              <span className="reason-option__label">{copy.reasons[reason].label}</span>
              <span className="reason-option__hint">{copy.reasons[reason].hint}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="form__row">
        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-name`}>
            {copy.nameLabel}
          </label>
          <input
            ref={nameRef}
            id={`${baseId}-name`}
            className="field__input"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
          />
          {errorText('name') ? (
            <p id={`${baseId}-name-error`} className="field__error">
              {errorText('name')}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-email`}>
            {copy.emailLabel}
          </label>
          <input
            ref={emailRef}
            id={`${baseId}-email`}
            className="field__input"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={`${baseId}-email-help${errors.email ? ` ${baseId}-email-error` : ''}`}
          />
          <p id={`${baseId}-email-help`} className="field__help">
            {copy.emailHelp}
          </p>
          {errorText('email') ? (
            <p id={`${baseId}-email-error`} className="field__error">
              {errorText('email')}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${baseId}-message`}>
          {reasonCopy.messageLabel}
        </label>
        <textarea
          ref={messageRef}
          id={`${baseId}-message`}
          className="field__input field__input--area"
          rows={6}
          maxLength={MESSAGE_MAX_LENGTH + 200}
          placeholder={reasonCopy.messagePlaceholder}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
        />
        {errorText('message') ? (
          <p id={`${baseId}-message-error`} className="field__error">
            {errorText('message')}
          </p>
        ) : null}
      </div>

      <button type="submit" className="button button--primary">
        {copy.submit} →
      </button>

      <div className="status-region" aria-live="polite">
        {status.kind !== 'idle' ? (
          <div className="status-panel">
            <h3 className="status-panel__title">{statusTitle}</h3>
            <p>{statusBody}</p>
            {status.kind === 'opened' && contactEmail ? (
              <p className="muted">
                {copy.status.destination}: {contactEmail}
              </p>
            ) : null}
            <label className="field__label" htmlFor={`${baseId}-preview`}>
              {copy.messagePreview}
            </label>
            <textarea id={`${baseId}-preview`} className="field__input field__input--area" rows={6} readOnly value={status.message} />
            <div className="status-panel__actions">
              <button type="button" className="button button--ghost button--small" onClick={() => handleCopy(status.message)}>
                {copyState === 'copied' ? copy.copied : copy.copy}
              </button>
              {copyState === 'failed' ? <span className="field__error">{copy.copyFailed}</span> : null}
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
