import { heritageRows } from '@/lib/heritage-gallery';
import type { Dict } from '@/lib/dict';
import Rich from '@/components/ui/Rich';

/** Rows of whole, uncropped photos. Each photo takes a share of its row equal to its shape, so a row has one height. */
export default function HeritageGallery({ t }: { t: Dict['heritageGallery'] }) {
  return (
    <section className="section section--sand">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2><Rich text={t.title} /></h2>
        </div>
        <div className="gallery">
          {heritageRows.map((row) => {
            const total = row.reduce((sum, p) => sum + p.w / p.h, 0);
            return (
              <div className="gallery__row" key={row[0].id}>
                {row.map(({ id, w, h }) => {
                  const src = (size: number) => `/photos/heritage/${id}-${size}.webp`;
                  const small = Math.round((w * 720) / Math.max(w, h));
                  const share = w / h / total;
                  return (
                    <figure className={`photo gallery__photo${h > w ? ' gallery__photo--tall' : ''}`} key={id} style={{ flexGrow: w / h, aspectRatio: `${w} / ${h}` }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src(1200)}
                        srcSet={`${src(720)} ${small}w, ${src(1200)} ${w}w`}
                        sizes={`(min-width: 1320px) ${Math.round(share * 1230)}px, (min-width: 700px) ${Math.round(share * 95)}vw, ${h > w ? 48 : 92}vw`}
                        width={w}
                        height={h}
                        alt={t.alts[id]}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
