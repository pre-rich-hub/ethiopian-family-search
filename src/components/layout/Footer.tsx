import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import Icon from '@/components/ui/Icon';
import type { Dict } from '@/lib/dict';
import { fill, loc, type Lang } from '@/lib/i18n';
import { site } from '@/lib/site';

// Link names are in messages/<language>.json, in the same order.
const cols = {
  services: ['/services/birth-family-search/', '/services/reunion-support/', '/services/heritage-trips/', '/services/reconnection-and-communication/', '/services/translation-and-interpretation/'],
  discover: ['/about/who-we-are/', '/about/about-the-founder/', '/about/our-journey/', '/how-it-works/the-search-process/', '/testimonials/', '/blog/'],
  families: ['/for-families/adoptees/', '/for-families/adoptive-families/', '/for-families/biological-families/', '/our-standards/faq/', '/partnerships/work-with-us/', '/partnerships/support-our-work/'],
};

export default function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap footer__top">
        <div className="footer__social">
          <a href={site.facebook} aria-label="Facebook"><Icon name="facebook" /></a>
          <a href={site.instagram} aria-label="Instagram"><Icon name="instagram" /></a>
          <a href={site.whatsapp} aria-label="WhatsApp"><Icon name="whatsapp" /></a>
          <a href={`mailto:${site.email}`} aria-label={t.common.email}><Icon name="mail" /></a>
        </div>
        <div className="footer__ask">
          <p className="footer__ask-title">{f.askTitle}</p>
          <p>{f.askText}</p>
        </div>
        <div className="actions">
          <a className="btn btn--amber" href={site.whatsapp}><Icon name="whatsapp" /> WhatsApp</a>
          <Link className="btn btn--glass" href={loc(lang, '/contact/')}>{f.contactUs}</Link>
        </div>
      </div>

      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Link href={loc(lang, '/')} aria-label={t.common.homeLabel}><Logo tone="light" stacked className="footer__logo" /></Link>
          <p>{t.meta.description}</p>
          <ul className="footer__contact">
            <li><Icon name="pin" /> {t.common.city}</li>
            <li><Icon name="phone" /> <a href={site.phoneHref}>{site.phone}</a></li>
            <li><Icon name="mail" /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="mail" /> <a href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a></li>
          </ul>
        </div>
        {(['services', 'discover', 'families'] as const).map((c) => (
          <nav key={c} aria-label={f[c].title} className="footer__col">
            <p className="footer__title">{f[c].title}</p>
            <ul>
              {cols[c].map((href, i) => (
                <li key={href}><Link href={loc(lang, href)}>{f[c].links[i]}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="wrap footer__base">
        <p>{t.common.city}</p>
        <p>© {new Date().getFullYear()} {site.name}. {fill(t.common.established, { date: t.common.founded })}.</p>
        <ul>
          <li><Link href={loc(lang, '/our-standards/privacy-and-confidentiality/')}>{f.privacy}</Link></li>
          <li><Link href={loc(lang, '/our-standards/ethics-and-safeguarding/')}>{f.ethics}</Link></li>
        </ul>
      </div>
      <p className="wrap footer__credit">
        {f.built} <a href="https://melba.et" target="_blank" rel="noopener">Melba Technology</a>
      </p>
    </footer>
  );
}
