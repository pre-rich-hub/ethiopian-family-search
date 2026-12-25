import type { Dict } from '@/lib/dict';
import { srcSetFor } from '@/lib/photos';

/** Full-width photo with a quote. */
export default function Quote({ t }: { t: Dict }) {
  const h = t.home;

  return (
    <section className="still">
      <div className="still__bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/img-5251.jpg" srcSet={srcSetFor('/photos/img-5251.jpg')} sizes="100vw" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="wrap still__inner">
        <blockquote data-reveal>
          <p>{h.quote}</p>
        </blockquote>
        <p className="still__by" data-reveal="2">{h.quoteBy}</p>
      </div>
    </section>
  );
}
