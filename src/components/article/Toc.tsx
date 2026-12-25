'use client';

import { useEffect, useState } from 'react';

/** "On this page" list that highlights the section being read, plus a thin reading-progress bar. */
export default function Toc({ items, title }: { items: { id: string; text: string }[]; title: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 160) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      {items.length > 2 && (
        <nav className="toc" aria-label={title}>
          <p className="toc__title">{title}</p>
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                <a href={`#${it.id}`} aria-current={active === it.id ? 'location' : undefined}>{it.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
