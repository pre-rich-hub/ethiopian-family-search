'use client';

import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { initial } from '@/lib/site';

type Quote = { quote: string; name: string; country: string; lang?: string };

const tones = ['#7a4fb5', '#2f5d3a', '#a24a26', '#2d6a86', '#8a6d1f', '#6d3b52'];

/** Review cards in a sideways-scrolling row with previous / next buttons. */
export default function Testimonials({ quotes, prev, next }: { quotes: Quote[]; prev: string; next: string }) {
  const track = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    el.scrollBy({ left: d * ((card?.clientWidth ?? 320) + 20), behavior: 'smooth' });
  };
  return (
    <div className="reviews">
      <button type="button" className="reviews__btn reviews__btn--prev" onClick={() => go(-1)} aria-label={prev}>
        <Icon name="arrow-left" />
      </button>
      <ul className="reviews__track" ref={track}>
        {quotes.map((q, i) => (
          <li key={i} className="review" lang={q.lang}>
            <div className="review__who">
              <span className="review__avatar" style={{ background: tones[i % tones.length] }} aria-hidden="true">
                {initial(q.name)}
              </span>
              <span>
                <strong>{q.name}</strong>
                <small>{q.country}</small>
              </span>
            </div>
            <blockquote><p>{q.quote}</p></blockquote>
          </li>
        ))}
      </ul>
      <button type="button" className="reviews__btn reviews__btn--next" onClick={() => go(1)} aria-label={next}>
        <Icon name="arrow" />
      </button>
    </div>
  );
}
