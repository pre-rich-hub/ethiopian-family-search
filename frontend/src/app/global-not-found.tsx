import type { Metadata } from 'next';
import './styles/fonts.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/home.css';
import './styles/pages.css';
import NotFoundText, { type NotFoundMessages } from '@/components/layout/NotFoundText';
import Logo from '@/components/ui/Logo';
import Picture from '@/components/ui/Picture';
import { getDict } from '@/lib/dict';
import { languages } from '@/lib/i18n';

export const metadata: Metadata = { title: '404 | Ethiopian Family Search', icons: { icon: '/favicon.png' }, robots: { index: false } };

/** Shown for any address that doesn't exist. It has no shared layout, so it brings its own styles and logo. */
export default function GlobalNotFound() {
  const messages = Object.fromEntries(
    languages.map(({ code }) => {
      const t = getDict(code);
      return [code, { ...t.notFound, home: t.common.home, start: t.common.startSearch, contact: t.common.contact }];
    }),
  ) as NotFoundMessages;
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="header">
          <div className="header__bar"><a className="header__logo" href="/"><Logo tone="light" /></a></div>
        </header>
        <main>
          <section className="nf">
            <div className="nf__bg" aria-hidden="true">
              <Picture cover src="/photos/img-5251.jpg" sizes="(max-width: 700px) 55vw, 100vw" alt="" />
            </div>
            <NotFoundText messages={messages} />
          </section>
        </main>
      </body>
    </html>
  );
}
