'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import Icon from '@/components/ui/Icon';
import LangSwitch from './LangSwitch';
import type { NavGroup } from '@/lib/content';
import type { Dict } from '@/lib/dict';
import { loc, stripLang, type Lang } from '@/lib/i18n';
import { site } from '@/lib/site';

/** Fixed header: transparent over the opening photo, solid once the page scrolls. */
export default function Header({ nav, lang, t, common }: { nav: NavGroup[]; lang: Lang; t: Dict['header']; common: Dict['common'] }) {
  const path = stripLang(usePathname());
  const extras: Record<string, { href: string; label: string }[]> = {
    about: [
      { href: loc(lang, '/testimonials/'), label: t.testimonials },
      { href: loc(lang, '/blog/'), label: t.blog },
    ],
  };
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Dropdown the visitor just clicked in: kept shut until the pointer leaves or focus returns.
  const [dismissed, setDismissed] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Slide away while reading down, come back when scrolling up.
      setHidden(y > 600 && y > last + 4);
      if (Math.abs(y - last) > 4) last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const current = (href: string) => (path === stripLang(href) ? 'page' : undefined);
  const activeKey = nav.find(
    (s) => path.startsWith(`/${s.key}/`) || (extras[s.key] ?? []).some((l) => path.startsWith(stripLang(l.href))),
  )?.key;

  return (
    <header className={`header${scrolled ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <div className="header__bar">
        <Link className="header__logo" href={loc(lang, '/')} aria-label={common.homeLabel}>
          <Logo tone={scrolled || open ? 'dark' : 'light'} />
        </Link>

        <nav className="nav" aria-label={t.main}>
          <ul>
            {nav.map((s) => (
              <li
                key={s.key}
                className={`nav__item${dismissed === s.key ? ' is-dismissed' : ''}`}
                onClick={(e) => (e.target as HTMLElement).closest('a') && setDismissed(s.key)}
                onMouseLeave={() => setDismissed(null)}
                onFocus={() => setDismissed(null)}
              >
                <Link className={`nav__top${activeKey === s.key ? ' is-active' : ''}`} href={s.href} aria-current={current(s.href)}>
                  {s.label}
                  <Icon name="chevron" />
                </Link>
                <div className="nav__drop">
                  <p className="nav__intro">{s.intro}</p>
                  <ul>
                    {[...s.links, ...(extras[s.key] ?? [])].map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li className="nav__item">
              <Link className={`nav__top${path.startsWith('/contact') ? ' is-active' : ''}`} href={loc(lang, '/contact/')} aria-current={current('/contact/')}>
                {common.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <LangSwitch lang={lang} label={common.language} />
          <Link className="btn btn--amber btn--sm header__cta" href={loc(lang, '/how-it-works/start-a-search/#request')} aria-label={common.startSearch}>
            {common.startShort}
          </Link>
          <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
            <span className="visually-hidden">{open ? t.close : t.menu}</span>
          </button>
        </div>
      </div>

      <div id="menu" className="menu" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        <div className="menu__inner wrap">
          <nav aria-label={t.menu} className="menu__groups">
            {nav.map((s, i) => (
              <details key={s.key} className="menu__group" open={activeKey === s.key}>
                <summary>
                  <span className="menu__n">0{i + 1}</span>
                  {s.label}
                  <Icon name="plus" />
                </summary>
                <ul>
                  {[...s.links, ...(extras[s.key] ?? [])].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link className="menu__single" href={loc(lang, '/contact/')}>
              <span className="menu__n">0{nav.length + 1}</span>{common.contact}
            </Link>
          </nav>
          <div className="menu__aside">
            <Link className="btn btn--amber" href={loc(lang, '/how-it-works/start-a-search/#request')}>
              {common.requestReview} <Icon name="arrow" />
            </Link>
            <a href={site.whatsapp}><Icon name="whatsapp" /> {site.phone}</a>
            <a href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a>
            <p>{common.city}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
