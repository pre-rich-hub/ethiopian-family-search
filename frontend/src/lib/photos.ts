import photoSizes from './photo-sizes.json';

export type PagePhoto = { label: string; src?: string; alt?: string; position?: string };

// Hero photo for each page (files in public/photos/). position keeps faces in frame when the photo is cropped.
// Captions and descriptions are in messages/<language>.json under "photos". Pages left out show no photo.
const heroFiles: Record<string, { src: string; position?: string }> = {
  'who-we-are': { src: '/photos/ethiopian-family-search-1.jpg' },
  'about-the-founder': { src: '/photos/about-founder.jpg' },
  'mission-and-values': { src: '/photos/mission-and-values.jpg' },
  'our-journey': { src: '/photos/img-2150.jpg' },
  'our-impact': { src: '/photos/birth-family-search-1.jpg' },
  'adoptees': { src: '/photos/adoptee-heritage-trips-8.jpg' },
  'adoptive-families': { src: '/photos/adoptee-heritage-trips-6.jpg' },
  'biological-families': { src: '/photos/birth-family-search-3.jpg' },
  'start-a-search': { src: '/photos/adoptee-heritage-trips-7.jpg' },
  'the-search-process': { src: '/photos/birth-family-search-7.jpg' },
  'what-to-expect': { src: '/photos/birth-family-search-6.jpg' },
  'birth-family-search': { src: '/photos/birth-family-search.jpg' },
  'heritage-trips': { src: '/photos/adoptee-heritage-trips-1.jpg' },
  'reunion-support': { src: '/photos/birth-family-meeting.jpg' },
  'reconnection-and-communication': { src: '/photos/ethiopian-family-search.jpg' },
  'translation-and-interpretation': { src: '/photos/ethiopian-family-search-3.jpg' },
  'ethics-and-safeguarding': { src: '/photos/img-5251.jpg' },
  'privacy-and-confidentiality': { src: '/photos/img-8449.jpg' },
  'faq': { src: '/photos/adoptee-heritage-trips-5.jpg' },
  'international-partnerships': { src: '/photos/adoptee-heritage-trips-13.jpg' },
  'support-our-work': { src: '/photos/birth-family-search-2.jpg' },
  'adoption-documents': { src: '/photos/records-review.jpg' },
  'work-with-us': { src: '/photos/adoptee-heritage-trips-3.jpg' },
};

/** Hero photo of a page, with its caption and description in the right language. */
export function heroPhoto(t: { photos: object }, slug: string): PagePhoto | undefined {
  const text = (t.photos as Record<string, { label: string; alt: string }>)[slug];
  return heroFiles[slug] && { ...heroFiles[slug], ...text };
}

/** Real pixel size of each file in public/photos (update photo-sizes.json when photos change). */
function sizeOf(src?: string) {
  if (!src || !src.startsWith('/photos/') || src.split('/').length !== 3) return undefined;
  return (photoSizes as unknown as Record<string, [number, number]>)[src.slice('/photos/'.length)];
}

/**
 * Responsive AVIF or WebP sources for a photo in public/photos: sm (fits 1000 px), md (fits 1600 px) and lg (full size,
 * up to 2560 px wide). Widths are the files' true widths, so browsers never pick one that is too small. The JPEG itself
 * is the fallback. `npm run photos` makes the files.
 */
export function srcSetFor(src?: string, format: 'webp' | 'avif' = 'webp') {
  const size = sizeOf(src);
  if (!src || !size) return undefined;
  const [w, h] = size;
  const file = src.slice('/photos/'.length).replace(/\.jpg$/, `.${format}`);
  const fit = (box: number) => Math.round(w * Math.min(1, box / Math.max(w, h)));
  const entries: [string, number][] = [[`/photos/sm/${file}`, fit(1000)], [`/photos/md/${file}`, fit(1600)], [`/photos/lg/${file}`, w]];
  return entries.filter(([, width], i) => i === 0 || width > entries[i - 1][1]).map(([url, width]) => `${url} ${width}w`).join(', ');
}

/**
 * `sizes` for a photo that covers the whole screen. On tall screens the photo is drawn wider than the screen and
 * cropped, so its width follows the screen height. Phones and upright tablets ask for less, to save data: their screens
 * pack far more pixels than the eye can tell apart.
 */
export function coverSizes(src?: string) {
  const size = sizeOf(src);
  if (!size) return '100vw';
  const r = size[0] / size[1];
  return `(max-width: 700px) 55vw, (max-height: 500px) 55vw, (max-width: 1100px) and (orientation: portrait) max(60vw, ${(50 * r).toFixed(1)}vh), max(100vw, ${(100 * r).toFixed(1)}vh)`;
}
