/* eslint-disable @next/next/no-img-element */

type Props = { tone?: 'light' | 'dark'; stacked?: boolean; className?: string };

/**
 * The Ethiopian Family Search logo (client artwork in public/brand/; the small copies shown here are in public/brand/web/). "dark" is for light backgrounds;
 * "light" swaps the navy for cream so it reads on photos and dark panels.
 */
export default function Logo({ tone = 'dark', stacked = false, className = '' }: Props) {
  const s = tone === 'light' ? '-light' : '';
  if (stacked) {
    return <img className={`logo logo--stacked ${className}`} src={`/brand/web/efs-full${s}.webp`} alt="Ethiopian Family Search" width={364} height={356} loading="lazy" />;
  }
  return (
    <span className={`logo ${className}`}>
      <img className="logo__mark" src={`/brand/web/efs-mark${s}.webp`} alt="" width={174} height={229} />
      <img className="logo__word" src={`/brand/web/efs-word${s}.webp`} alt="Ethiopian Family Search" width={356} height={106} />
    </span>
  );
}
