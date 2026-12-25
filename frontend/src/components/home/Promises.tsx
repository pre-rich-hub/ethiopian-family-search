import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

const promiseIcons = ['gift', 'compass', 'heart', 'users'] as const;

/** Commitments. */
export default function Promises({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section section--sand promises">
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{h.promisesEyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.promisesTitle} /></h2>
          {h.promisesText.map((p) => <p key={p} data-reveal="3">{p}</p>)}
        </div>
        <ul className="promises__list">
          {t.promises.map((p, i) => (
            <li key={p.title} className="card" data-reveal={String(i + 1)}>
              <span className="badge-icon"><Icon name={promiseIcons[i % promiseIcons.length]} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="promises__more" data-reveal>
          <Rich text={h.promisesMore} links={{ ethics: to('/our-standards/ethics-and-safeguarding/') }} linkClass="text-link" />
        </p>
      </div>
    </section>
  );
}
