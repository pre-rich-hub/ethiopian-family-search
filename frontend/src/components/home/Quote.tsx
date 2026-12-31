import type { Dict } from '@/lib/dict';
import Picture from '@/components/ui/Picture';

/** Full-width photo with a quote. */
export default function Quote({ t }: { t: Dict }) {
  const h = t.home;

  return (
    <section className="still">
      <div className="still__bg" aria-hidden="true">
        <Picture cover src="/photos/img-5251.jpg" sizes="(max-width: 700px) 55vw, 100vw" alt="" loading="lazy" />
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
