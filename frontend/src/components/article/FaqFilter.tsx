'use client';

import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';

/** Lower case without accents, so "reunion" also finds "réunion". */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function FaqFilter({ t, contact }: { t: { label: string; placeholder: string; none: string }; contact: string }) {
  const [empty, setEmpty] = useState(false);

  const filter = (value: string) => {
    const q = plain(value.trim());
    const prose = document.querySelector('[data-prose]');
    if (!prose) return;
    let shown = 0;
    prose.querySelectorAll('details').forEach((d) => {
      const hit = !q || plain(d.textContent!).includes(q);
      d.hidden = !hit;
      if (hit) shown++;
      d.open = !!q && hit;
    });
    prose.querySelectorAll<HTMLElement>('h2').forEach((h) => {
      let el = h.nextElementSibling;
      let any = false;
      while (el && el.tagName !== 'H2') {
        if (el.tagName === 'DETAILS' && !(el as HTMLElement).hidden) any = true;
        el = el.nextElementSibling;
      }
      h.hidden = !!q && !any;
    });
    setEmpty(shown === 0);
  };

  return (
    <div className="faqsearch">
      <label htmlFor="faq-filter">{t.label}</label>
      <div className="faqsearch__box">
        <Icon name="search" />
        <input id="faq-filter" type="search" placeholder={t.placeholder} autoComplete="off" onChange={(e) => filter(e.target.value)} />
      </div>
      {empty && (
        <p><Rich text={t.none} links={{ contact }} /></p>
      )}
    </div>
  );
}
