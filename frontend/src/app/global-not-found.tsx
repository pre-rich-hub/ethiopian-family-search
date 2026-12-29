import type { Metadata } from 'next';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/hanken-grotesk/index.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/home.css';
import './styles/pages.css';
import NotFoundText, { type NotFoundMessages } from '@/components/layout/NotFoundText';
import Logo from '@/components/ui/Logo';
import { getDict } from '@/lib/dict';
import { languages } from '@/lib/i18n';
import { srcSetFor } from '@/lib/photos';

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/img-5251.jpg" srcSet={srcSetFor('/photos/img-5251.jpg')} sizes="100vw" alt="" />
            </div>
            <NotFoundText messages={messages} />
          </section>
        </main>
      </body>
    </html>
  );
}
