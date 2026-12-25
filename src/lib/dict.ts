import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import de from '@/messages/de.json';
import it from '@/messages/it.json';
import es from '@/messages/es.json';
import { isLang, type Lang } from './i18n';
import { notFound } from 'next/navigation';

export type Dict = typeof en;
const dicts: Record<Lang, Dict> = { en, fr, de, it, es };

/** Interface text (messages/<language>.json). Page text lives in content/. */
export const getDict = (lang: Lang) => dicts[lang];

/** Checks the language in the address and returns it with its text. */
export async function fromParams<P extends { lang: string }>(params: Promise<P>) {
  const p = await params;
  if (!isLang(p.lang)) notFound();
  return { ...p, lang: p.lang as Lang, t: getDict(p.lang) };
}
