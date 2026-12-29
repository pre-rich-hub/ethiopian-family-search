'use client';

/**
 * Full-screen opening film for the homepage, made from photos. Every shot has its own camera move (push in, pull
 * back, track sideways, tilt up) that never stops, not even while the next shot dissolves in over it. On top of that
 * the whole picture sways a little like a hand-held camera, with moving light and fine film grain (see home.css).
 * People who ask for reduced motion see the first photo, still.
 */
import { useEffect, useRef, useState } from 'react';
import { coverSizes, srcSetFor } from '@/lib/photos';

export type Slide = { src: string; alt: string; move: 'push' | 'pull' | 'left' | 'right' | 'up'; focus: string };

const SHOT = 5000;

export default function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [ready, setReady] = useState(1);
  const images = useRef<(HTMLImageElement | null)[]>([]);

  // The second photo waits until the page itself has loaded.
  useEffect(() => {
    const more = () => setReady((r) => Math.max(r, 2));
    if (document.readyState === 'complete') more();
    else window.addEventListener('load', more, { once: true });
    return () => window.removeEventListener('load', more);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const next = (index + 1) % slides.length;
    const cut = () => {
      // On a slow connection, hold this shot until the next photo has arrived.
      const img = images.current[next];
      if (!img?.complete) {
        timer = setTimeout(cut, 250);
        return;
      }
      setPrev(index);
      setIndex(next);
      setReady((r) => Math.max(r, Math.min(next + 2, slides.length)));
    };
    timer = setTimeout(cut, SHOT);
    return () => clearTimeout(timer);
  }, [index, slides.length]);

  return (
    <div className="hero__film">
      <div className="hero__camera">
        {slides.map((s, i) => (
          <figure
            key={s.src}
            className={`shot shot--${s.move}${i === index ? ' is-active' : i === prev ? ' is-leaving' : ''}`}
            aria-hidden={i !== index}
          >
            {i < ready && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={(el) => { images.current[i] = el; }}
                src={s.src}
                srcSet={srcSetFor(s.src)}
                sizes={coverSizes(s.src)}
                alt={s.alt}
                fetchPriority={i === 0 ? 'high' : undefined}
                decoding="async"
                style={{ objectPosition: s.focus, transformOrigin: s.focus }}
              />
            )}
          </figure>
        ))}
      </div>
      <div className="hero__light" />
      <div className="hero__grain" />
    </div>
  );
}
