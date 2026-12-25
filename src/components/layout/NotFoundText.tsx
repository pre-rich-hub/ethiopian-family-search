'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

export type NotFoundMessages = Record<Lang, Dict['notFound'] & { home: string; start: string; contact: string }>;

/** Text of the 404 page, in the language of the address that was not found. */
export default function NotFoundText({ messages }: { messages: NotFoundMessages }) {
  const path = usePathname();
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => {
    const code = (window.location.pathname.match(/^\/(fr|de|it|es)(\/|$)/)?.[1] ?? 'en') as Lang;
    setLang(code);
    document.documentElement.lang = code;
  }, [path]);
  const t = messages[lang];
  const links = [
    { href: '/', label: t.home },
    { href: '/how-it-works/start-a-search/', label: t.start },
    { href: '/our-standards/faq/', label: t.faq },
    { href: '/contact/', label: t.contact },
  ];
  return (
    <div className="wrap nf__inner">
      <p className="eyebrow eyebrow--center">{t.error}</p>
      <h1><Rich text={t.title} /></h1>
      <p>{t.text}</p>
      <ul>
        {links.map((l) => (
          <li key={l.href}><Link className="text-link" href={loc(lang, l.href)}>{l.label} <Icon name="arrow" /></Link></li>
        ))}
      </ul>
    </div>
  );
}
