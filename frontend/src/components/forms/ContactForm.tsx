'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import en from '@/messages/en.json';
import type { Dict } from '@/lib/dict';
import type { Lang } from '@/lib/i18n';
import { WEB3FORMS_KEY, sendForm } from '@/lib/web3forms';

export default function ContactForm({ lang, t, common }: { lang: Lang; t: Dict['contactForm']; common: Dict['common'] }) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<{ msg: string; ok?: boolean } | null>(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = form.current!;
    const missing = [...f.querySelectorAll<HTMLInputElement>('[required]')].find((el) => !el.value.trim() || !el.checkValidity());
    if (missing) {
      setStatus({ msg: missing.type === 'email' && missing.value ? t.badEmail : t.missing });
      missing.focus();
      return;
    }
    if (!WEB3FORMS_KEY) {
      setStatus({ msg: t.notConnected });
      return;
    }
    setSending(true);
    try {
      await sendForm(f);
      f.reset();
      setStatus({ msg: t.sent, ok: true });
    } catch {
      setStatus({ msg: t.failed });
    } finally {
      setSending(false);
    }
  };

  return (
    <form ref={form} className="cf" noValidate onSubmit={onSubmit}>
      <input type="hidden" name="subject" value="New message from the website" />
      <input type="hidden" name="website_language" value={lang} />
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="cf__row">
        <label className="field">{t.name}<input name="name" autoComplete="name" required /></label>
        <label className="field">{common.email}<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label className="field">{t.as}
        <select name="writing_as" defaultValue={en.contactForm.options[0]}>
          {/* The email to the office always shows the English option. */}
          {t.options.map((o, i) => <option key={o} value={en.contactForm.options[i]}>{o}</option>)}
        </select>
      </label>
      <label className="field">{t.message}<textarea name="message" rows={6} required /></label>
      {status && <p className={`form-msg${status.ok ? ' is-ok' : ''}`} role="status">{status.msg}</p>}
      <button className="btn btn--amber" type="submit" disabled={sending}>
        {sending ? common.sending : <>{t.send} <Icon name="arrow" /></>}
      </button>
    </form>
  );
}
