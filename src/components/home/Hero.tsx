import Link from 'next/link';
import HeroSlideshow, { type Slide } from './HeroSlideshow';
import CircleText from '@/components/ui/CircleText';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

// The opening film: one shot per photo. move is the camera move, focus is the point it moves towards (keeps faces in frame).
const shots: (Omit<Slide, 'alt'> & { page?: 'reunion-support' | 'who-we-are' | 'heritage-trips'; slide?: number })[] = [
  { src: '/photos/ethiopian-family-search-3.jpg', slide: 0, move: 'push', focus: '52% 38%' },
  { src: '/photos/birth-family-meeting.jpg', page: 'reunion-support', move: 'right', focus: '50% 32%' },
  { src: '/photos/adoptee-heritage-trips-12.jpg', slide: 1, move: 'pull', focus: '50% 55%' },
  { src: '/photos/ethiopian-family-search-1.jpg', page: 'who-we-are', move: 'push', focus: '55% 38%' },
  { src: '/photos/adoptee-heritage-trips-5.jpg', slide: 3, move: 'left', focus: '50% 48%' },
  { src: '/photos/birth-family-search-1.jpg', slide: 2, move: 'pull', focus: '50% 45%' },
  { src: '/photos/adoptee-heritage-trips-1.jpg', page: 'heritage-trips', move: 'up', focus: '50% 50%' },
  { src: '/photos/birth-family-search.jpg', slide: 4, move: 'right', focus: '50% 50%' },
];

/** Full-screen hero. */
export default function Hero({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);
  const slides: Slide[] = shots.map(({ page, slide, ...shot }) => ({ ...shot, alt: page ? t.photos[page].alt : h.slides[slide ?? 0].alt }));

  return (
    <section className="hero">
      <HeroSlideshow slides={slides} />
      <div className="wrap hero__inner">
        <h1 className="hero__title"><Rich text={h.title} /></h1>
        <p className="hero__sub">{h.sub}</p>
        <div className="actions hero__actions">
          <Link className="btn btn--amber" href={to('/how-it-works/start-a-search/#request')}>
            {h.cta} <Icon name="arrow" />
          </Link>
          <Link className="btn btn--glass" href={to('/how-it-works/the-search-process/')}>
            {h.how}
          </Link>
        </div>
      </div>
      <CircleText className="hero__scroll" href="#paths" text={`${h.scroll} · `} label={h.scrollLabel} />
    </section>
  );
}
