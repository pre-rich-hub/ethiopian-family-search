import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';
import { coverSizes, srcSetFor, type PagePhoto } from '@/lib/photos';

type Crumb = { href: string; label: string };
type Props = {
  lang: Lang;
  t: Dict;
  title: string;
  eyebrow?: string;
  kicker?: string;
  lede?: string;
  crumbs?: Crumb[];
  photo?: PagePhoto;
  size?: 'tall' | 'short';
  children?: React.ReactNode;
};

/** Full-width page opening: photo under a dark wash, breadcrumbs, label, title and intro. */
export default function PageHero({ lang, t, title, eyebrow, kicker, lede, crumbs = [], photo, size = 'tall', children }: Props) {
  return (
    <section className={`phero phero--${size}${photo?.src ? '' : ' phero--plain'}${title.length > 45 ? ' phero--long' : ''}`}>
      {photo?.src && (
        <div className="phero__bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} srcSet={srcSetFor(photo.src)} sizes={coverSizes(photo.src)} alt="" fetchPriority="high" decoding="async" style={photo.position ? { objectPosition: photo.position } : undefined} />
        </div>
      )}
      <div className="wrap phero__inner">
        <nav aria-label={t.common.breadcrumb} className="crumbs">
          <ol>
            <li><Link href={loc(lang, '/')}>{t.common.home}</Link></li>
            {crumbs.map((c) => (
              <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
            ))}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="phero__title">{title}</h1>
        {kicker && <p className="phero__kicker">{kicker}</p>}
        {lede && <p className="phero__lede">{lede}</p>}
        {children && <div className="actions phero__actions">{children}</div>}
      </div>
      {photo?.label && <p className="phero__caption chip chip--dark"><Icon name="pin" /> {photo.label}</p>}
    </section>
  );
}
