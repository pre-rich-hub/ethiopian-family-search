import Link from 'next/link';
import CircleText from '@/components/ui/CircleText';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

const welcomeIcons = ['gift', 'route', 'globe', 'shield'] as const;

/** Welcome: photo collage beside the story and four key facts. */
export default function Welcome({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section section--paper welcome">
      <div className="wrap welcome__grid">
        <div className="collage" data-reveal>
          <Photo src="/photos/about-founder.jpg" alt={h.collageAlts[0]} label="" className="collage__a" />
          <Photo src="/photos/adoptee-heritage-trips-12.jpg" alt={h.collageAlts[1]} label="" className="collage__b" />
          <Photo src="/photos/birth-family-search-2.jpg" alt={h.collageAlts[2]} label="" className="collage__c" />
          <div className="collage__badge">
            <strong>17+</strong>
            <span>{h.badge}</span>
          </div>
          <CircleText className="collage__seal" text={`${h.seal} · `} label={h.sealLabel} />
        </div>
        <div className="welcome__text">
          <p className="eyebrow" data-reveal>{h.welcomeEyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.welcomeTitle} /></h2>
          <p className="lead" data-reveal="2">{h.welcomeText}</p>
          <p data-reveal="2">{h.welcomeMore}</p>
          <p data-reveal="2">{h.welcomeStory}</p>
          <ul className="welcome__facts">
            {h.welcome.map((w, i) => (
              <li key={w.title} data-reveal={String(i + 1)}>
                <span className="badge-icon"><Icon name={welcomeIcons[i]} /></span>
                <strong>{w.title}</strong>
                <span>{w.text}</span>
              </li>
            ))}
          </ul>
          <div className="actions" data-reveal>
            <Link className="btn btn--dark" href={to('/about/about-the-founder/')}>{h.story} <Icon name="up-right" /></Link>
            <Link className="text-link" href={to('/about/our-journey/')}>{h.journey} <Icon name="arrow" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
