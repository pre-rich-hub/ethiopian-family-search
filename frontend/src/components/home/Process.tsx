import ProcessTabs, { type Phase } from './ProcessTabs';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import type { Lang } from '@/lib/i18n';

const phaseMedia: Pick<Phase, 'icon' | 'photo'>[] = [
  { icon: 'heart', photo: '/photos/adoptee-heritage-trips-7.jpg' },
  { icon: 'doc', photo: '/photos/records-review.jpg' },
  { icon: 'route', photo: '/photos/birth-family-search-7.jpg' },
  { icon: 'shield', photo: '/photos/birth-family-meeting.jpg' },
];

/** Process as tabs. */
export default function Process({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const phases: Phase[] = phaseMedia.map((m, i) => ({ ...m, ...h.phases[i] }));

  return (
    <section className="section section--paper process">
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{h.processEyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.processTitle} /></h2>
          <p data-reveal="3">{h.processText}</p>
        </div>
        <div data-reveal><ProcessTabs phases={phases} lang={lang} t={h.tabs} /></div>
      </div>
    </section>
  );
}
