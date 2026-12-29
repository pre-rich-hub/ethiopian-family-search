import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { Dict } from '@/lib/dict';
import { getFaq } from '@/lib/content';
import { loc, type Lang } from '@/lib/i18n';

// Questions to repeat on a page, by their position on the FAQ page (the order is the same in every language).
const picks: Record<string, number[]> = {
  'who-we-are': [1, 32, 33],
  'birth-family-search': [29, 10, 11, 7],
  'reconnection-and-communication': [16, 18, 26, 28],
  'reunion-support': [22, 23, 24],
  'translation-and-interpretation': [17, 16, 26],
  'heritage-trips': [25, 22],
  'start-a-search': [6, 7, 8, 29],
  'the-search-process': [10, 13, 14, 12],
  'what-to-expect': [11, 10, 12, 20],
  adoptees: [7, 21, 20, 29],
  'adoptive-families': [9, 29, 19],
  'biological-families': [4, 28],
  'privacy-and-confidentiality': [19, 15],
};

/** A few answers from the FAQ page that fit the page being read. */
export default function CommonQuestions({ slug, lang, t }: { slug: string; lang: Lang; t: Dict }) {
  const faq = getFaq(lang);
  const items = (picks[slug] ?? []).map((n) => faq[n - 1]).filter(Boolean);
  if (!items.length) return null;
  return (
    <section className="prose common" aria-labelledby="common-questions">
      <h2 id="common-questions">{t.seo.common}</h2>
      {items.map(({ q, html }) => (
        <details key={q}>
          <summary>{q}</summary>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </details>
      ))}
      <p><Link href={loc(lang, '/our-standards/faq/')} className="more">{t.seo.allQuestions} <Icon name="arrow" /></Link></p>
    </section>
  );
}
