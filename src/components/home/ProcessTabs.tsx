'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { fill, loc, type Lang } from '@/lib/i18n';
import type { Dict } from '@/lib/dict';
import { srcSetFor } from '@/lib/photos';

export type Phase = { title: string; text: string; detail: string; photo: string; alt: string; icon: 'heart' | 'doc' | 'route' | 'shield' };

/** The search process as tabs: choose a step to see what happens in it. */
export default function ProcessTabs({ phases, lang, t }: { phases: Phase[]; lang: Lang; t: Dict['home']['tabs'] }) {
  const [i, setI] = useState(0);
  const p = phases[i];
  return (
    <div className="ptabs">
      <div className="ptabs__list" role="tablist" aria-label={t.label}>
        {phases.map((ph, n) => (
          <button
            key={ph.title}
            type="button"
            role="tab"
            id={`ptab-${n}`}
            aria-selected={n === i}
            aria-controls="ptab-panel"
            className="ptabs__tab"
            onClick={() => setI(n)}
          >
            <span className="ptabs__n">{n + 1}</span> {ph.title}
          </button>
        ))}
      </div>
      <div className="ptabs__panel card" role="tabpanel" id="ptab-panel" aria-labelledby={`ptab-${i}`} key={i}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ptabs__photo" src={p.photo} srcSet={srcSetFor(p.photo)} sizes="(min-width: 900px) 55vw, 100vw" alt={p.alt} loading="lazy" decoding="async" />
        <div className="ptabs__body">
          <span className="badge-icon"><Icon name={p.icon} /></span>
          <p className="ptabs__step">{fill(t.step, { n: i + 1, total: phases.length })}</p>
          <h3>{p.title}</h3>
          <p className="ptabs__text">{p.text}</p>
          <p className="ptabs__detail">{p.detail}</p>
          <div className="actions">
            {i < phases.length - 1 ? (
              <button type="button" className="btn btn--dark" onClick={() => setI(i + 1)}>
                {t.next} <Icon name="arrow" />
              </button>
            ) : (
              <Link className="btn btn--amber" href={loc(lang, '/how-it-works/start-a-search/#request')}>{t.first} <Icon name="arrow" /></Link>
            )}
            <Link className="text-link" href={loc(lang, '/how-it-works/the-search-process/')}>{t.all}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
