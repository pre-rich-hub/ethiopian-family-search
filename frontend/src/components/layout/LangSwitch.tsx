'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { languages, loc, stripLang, type Lang } from '@/lib/i18n';

// Safari can report a finger tap as a "mouse" click, so the device itself must also be able to hover.
const byMouse = (e: { nativeEvent: Event }) =>
  (e.nativeEvent as PointerEvent).pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Language menu in the header: opens on hover with a mouse, on tap or Enter otherwise. Each choice opens the same page in that language. */
export default function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = stripLang(usePathname());

  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  const current = languages.find((l) => l.code === lang)!;
  return (
    <details
      className="lang"
      ref={ref}
      onPointerEnter={(e) => { if (byMouse(e)) e.currentTarget.open = true; }}
      onPointerLeave={(e) => { if (byMouse(e)) e.currentTarget.open = false; }}
    >
      {/* With a mouse the menu is already open from hovering, so a click must not close it again. */}
      <summary onClick={(e) => { if (byMouse(e) && e.detail > 0) e.preventDefault(); }} aria-label={`${label}: ${lang.toUpperCase()}, ${current.name}`}>
        <Icon name="globe" /> <span>{lang.toUpperCase()}</span>
      </summary>
      <ul>
        {languages.map((l) => (
          <li key={l.code}>
            {/* A full page load, so the document language and all text change together. */}
            <a href={loc(l.code, path)} hrefLang={l.code} lang={l.code} aria-current={l.code === lang ? 'true' : undefined}>
              {l.name} <small>{l.code.toUpperCase()}</small>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
