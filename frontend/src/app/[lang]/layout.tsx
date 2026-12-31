import type { Metadata, Viewport } from 'next';
import '../styles/fonts.css';
import '../styles/base.css';
import '../styles/chrome.css';
import '../styles/home.css';
import '../styles/pages.css';
import '../styles/forms.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/ui/JsonLd';
import Reveal from '@/components/ui/Reveal';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import { bootScript } from '@/lib/boot';
import { getNav } from '@/lib/content';
import { fromParams, getDict } from '@/lib/dict';
import { isLang, languages } from '@/lib/i18n';
import { siteGraph } from '@/lib/seo';
import { site } from '@/lib/site';

type Params = { lang: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => languages.map((l) => ({ lang: l.code }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(isLang(lang) ? lang : 'en');
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name}: ${t.meta.titleDefault}`, template: `%s | ${site.name}` },
    description: t.meta.description,
    icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
    // Lets search engines and AI answers show large photos and full excerpts.
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  };
}

export const viewport: Viewport = { themeColor: '#f6efe6' };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<Params> }) {
  const { lang, t } = await fromParams(params);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" href="/fonts/newsreader-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/hanken-grotesk-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <JsonLd graph={siteGraph(lang, t)} />
        <a className="skip" href="#main">{t.common.skip}</a>
        <Header nav={getNav(lang)} lang={lang} t={t.header} common={t.common} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
        <WhatsAppFloat label={t.common.whatsappMessage} />
        <Reveal />
      </body>
    </html>
  );
}
