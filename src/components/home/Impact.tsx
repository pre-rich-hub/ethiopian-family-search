import Rich from '@/components/ui/Rich';
import Stats from '@/components/ui/Stats';
import type { Dict } from '@/lib/dict';

/** Impact on a forest-green panel. */
export default function Impact({ t }: { t: Dict }) {
  const h = t.home;

  return (
    <section className="section impact">
      <div className="wrap">
        <div className="impact__panel" data-reveal>
          <div className="impact__head">
            <div>
              <p className="eyebrow eyebrow--light">{h.impactEyebrow}</p>
              <h2><Rich text={h.impactTitle} /></h2>
            </div>
            <p>{h.impactText}</p>
          </div>
          <Stats stats={t.stats} />
          <div className="impact__regions">
            <p className="impact__label">{h.regionsLabel}</p>
            <ul className="regions">
              {t.regions.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="impact__note">{h.regionsNote} <span>Sisay Tilahun</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
