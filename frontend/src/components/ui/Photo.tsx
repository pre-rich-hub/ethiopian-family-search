import Picture from './Picture';
import type { PagePhoto } from '@/lib/photos';

type Props = PagePhoto & { ratio?: string; className?: string; eager?: boolean; sizes?: string };

export default function Photo({ src, alt = '', position, ratio, className = '', eager, sizes = '(min-width: 1000px) 40vw, (max-width: 700px) 55vw, 100vw' }: Props) {
  if (!src) return null;
  return (
    <figure className={`photo ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Picture
        src={src}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        style={position ? { objectPosition: position } : undefined}
      />
    </figure>
  );
}
