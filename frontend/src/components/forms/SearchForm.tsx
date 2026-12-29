'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import messages from '@/messages/en.json';
import type { Dict } from '@/lib/dict';
import { fill, type Lang } from '@/lib/i18n';
import { site } from '@/lib/site';
import { WEB3FORMS_KEY, sendForm } from '@/lib/web3forms';

/** Choices are shown in the visitor's language; the email to the office always gets the English wording. */
const en = messages.searchForm;

export default function SearchForm({ lang, t, common }: { lang: Lang; t: Dict['searchForm'] & { badEmail: string; notConnected: string }; common: Dict['common'] }) {
  const steps = t.steps;
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const fail = (msg: string, el?: HTMLElement | null) => {
    setError(msg);
    el?.focus();
    return false;
  };

  const validate = () => {
    const f = form.current!;
    const fs = f.querySelector(`[data-step="${step}"]`)!;
    for (const el of fs.querySelectorAll<HTMLInputElement>('input[required], textarea[required]')) {
      if (el.type === 'radio') {
        if (!f.querySelector(`input[name="${el.name}"]:checked`)) return fail(t.chooseOption, el);
      } else if (el.type === 'checkbox') {
        if (!el.checked) return fail(t.confirmConsent, el);
      } else if (!el.value.trim()) {
        return fail(fill(t.needed, { field: el.dataset.label ?? '' }), el);
      } else if (el.type === 'email' && !el.checkValidity()) {
        return fail(t.badEmail, el);
      }
    }
    setError('');
    return true;
  };

  const go = (n: number) => {
    setStep(n);
    setError('');
    form.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    if (!WEB3FORMS_KEY) {
      fail(t.notConnected);
      return;
    }
    setSending(true);
    try {
      await sendForm(form.current!);
      setDone(true);
    } catch {
      fail(t.failed);
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="sf sf--done" tabIndex={-1} ref={(el) => el?.focus()}>
        <span className="sf__tick"><Icon name="check" /></span>
        <h3>{t.doneTitle}</h3>
        <p><Rich text={fill(t.doneText, { email: site.email })} links={{ mail: `mailto:${site.email}` }} /></p>
      </div>
    );
  }

  return (
    <form ref={form} className="sf" noValidate onSubmit={onSubmit}>
      <input type="hidden" name="subject" value="New search request from the website" />
      <input type="hidden" name="from_name" value="Ethiopian Family Search website" />
      <input type="hidden" name="website_language" value={lang} />
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <ol className="sf__progress" aria-label={t.progress}>
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} data-complete={i < step || undefined}>
            <span className="sf__dot">{i < step ? <Icon name="check" /> : i + 1}</span>
            <span className="sf__step-label">{s}</span>
          </li>
        ))}
      </ol>

      <fieldset data-step="0" hidden={step !== 0}>
        <legend>{steps[0]}</legend>
        <div className="sf__grid">
          <label className="field">{t.name}<input name="name" autoComplete="name" required data-label={t.name} /></label>
          <label className="field">{common.email}<input name="email" type="email" autoComplete="email" required data-label={common.email} /></label>
          <label className="field"><span>{t.phone} <small>{t.optional}</small></span><input name="phone" type="tel" autoComplete="tel" /></label>
          <label className="field">{t.country}<input name="country" autoComplete="country-name" required data-label={t.country} /></label>
        </div>
        <div className="field" role="radiogroup" aria-labelledby="who-label">
          <span id="who-label">{t.who}</span>
          <div className="sf__choices">
            {t.relationships.map((o, i) => (
              <label key={o} className="choice"><input type="radio" name="relationship" value={en.relationships[i]} required={i === 0} /> {o}</label>
            ))}
          </div>
        </div>
      </fieldset>

      <fieldset data-step="1" hidden={step !== 1}>
        <legend>{steps[1]}</legend>
        <div className="field">
          <span>{t.lookingLabel}</span>
          <div className="sf__choices sf__choices--two">
            {t.looking.map((o, i) => <label key={o} className="choice"><input type="checkbox" name="looking_for" value={en.looking[i]} /> {o}</label>)}
          </div>
        </div>
        <label className="field"><span>{t.names} <small>{t.namesHint}</small></span><textarea name="known_names" rows={3} /></label>
        <div className="sf__grid">
          <label className="field"><span>{t.places} <small>{t.placesHint}</small></span><input name="places" /></label>
          <label className="field"><span>{t.years} <small>{t.yearsHint}</small></span><input name="years" /></label>
        </div>
        <div className="field" role="radiogroup" aria-label={t.previousLabel}>
          <span>{t.previousLabel}</span>
          <div className="sf__choices sf__choices--row">
            {t.previous.map((o, i) => <label key={o} className="choice"><input type="radio" name="previous_search" value={en.previous[i]} /> {o}</label>)}
          </div>
        </div>
      </fieldset>

      <fieldset data-step="2" hidden={step !== 2}>
        <legend>{steps[2]}</legend>
        <div className="field">
          <span>{t.docsLabel}</span>
          <div className="sf__choices sf__choices--two">
            {t.docs.map((o, i) => <label key={o} className="choice"><input type="checkbox" name="documents" value={en.docs[i]} /> {o}</label>)}
          </div>
        </div>
        <label className="field">{t.message}<textarea name="message" rows={5} placeholder={t.messageHint} /></label>
        <p className="sf__hint">{t.attach}</p>
        <label className="choice sf__consent">
          <input type="checkbox" name="consent" value="yes" required />
          {t.consent}
        </label>
      </fieldset>

      {error && <p className="form-msg sf__error" role="alert">{error}</p>}

      <div className="sf__nav">
        {step > 0 && (
          <button type="button" className="btn btn--outline" onClick={() => go(step - 1)}>
            <Icon name="arrow-left" /> {t.back}
          </button>
        )}
        {step < steps.length - 1 ? (
          <button type="button" className="btn btn--amber" onClick={() => validate() && go(step + 1)}>
            {t.continue} <Icon name="arrow" />
          </button>
        ) : (
          <button type="submit" className="btn btn--amber" disabled={sending}>
            {sending ? common.sending : t.send}
          </button>
        )}
      </div>
    </form>
  );
}
