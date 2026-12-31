import type { ComponentProps } from 'react';
import { srcSetFor } from '@/lib/photos';

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'alt'> & { src: string; alt: string; cover?: boolean };

/**
 * A photo from public/photos in the smallest format and size that still looks sharp: AVIF, or WebP in older browsers.
 * `cover` is for full-screen photos: upright phones then get the crop in photos/phone/, since they hide the sides anyway.
 */
export default function Picture({ src, alt, sizes, cover, ...img }: Props) {
  const avif = srcSetFor(src, 'avif');
  return (
    <picture>
      {cover && avif && (
        <source media="(max-width: 700px) and (max-aspect-ratio: 3/4)" type="image/avif" srcSet={src.replace('/photos/', '/photos/phone/').replace(/\.jpg$/, '.avif')} />
      )}
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img decoding="async" {...img} sizes={sizes} srcSet={srcSetFor(src)} src={src} alt={alt} />
    </picture>
  );
}
