import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Paths from '@/components/home/Paths';
import Welcome from '@/components/home/Welcome';
import Questions from '@/components/home/Questions';
import Services from '@/components/home/Services';
import Process from '@/components/home/Process';
import Different from '@/components/home/Different';
import Impact from '@/components/home/Impact';
import Words from '@/components/home/Words';
import Promises from '@/components/home/Promises';
import Quote from '@/components/home/Quote';
import JsonLd from '@/components/ui/JsonLd';
import CtaBand from '@/components/layout/CtaBand';
import { fromParams } from '@/lib/dict';
import { pageGraph, pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await fromParams(params);
  return pageMeta({ lang, href: '/', ...t.seo.home });
}

/** Homepage. Each section is a file in components/home; its text is in messages/<language>.json under "home". */
export default async function Home({ params }: Props) {
  const { lang, t } = await fromParams(params);
  return (
    <>
      <JsonLd graph={pageGraph({ lang, t, href: '/', ...t.seo.home })} />
      <Hero lang={lang} t={t} />
      <Paths lang={lang} t={t} />
      <Welcome lang={lang} t={t} />
      <Questions lang={lang} t={t} />
      <Services lang={lang} t={t} />
      <Process lang={lang} t={t} />
      <Different lang={lang} t={t} />
      <Impact t={t} />
      <Words lang={lang} t={t} />
      <Promises lang={lang} t={t} />
      <Quote t={t} />
      <CtaBand lang={lang} t={t} closing={t.home.closing} />
    </>
  );
}
