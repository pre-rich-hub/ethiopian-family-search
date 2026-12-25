/* eslint-disable @next/next/no-img-element */

type Props = { tone?: 'light' | 'dark'; stacked?: boolean; className?: string };

/**
 * The Ethiopian Family Search logo (client artwork, public/brand/). "dark" is for light backgrounds;
 * "light" swaps the navy for cream so it reads on photos and dark panels.
 */
export default function Logo({ tone = 'dark', stacked = false, className = '' }: Props) {
  const s = tone === 'light' ? '-light' : '';
  if (stacked) {
    return <img className={`logo logo--stacked ${className}`} src={`/brand/efs-full${s}.png`} alt="Ethiopian Family Search" width={356} height={364} />;
  }
  return (
    <span className={`logo ${className}`}>
      <img className="logo__mark" src={`/brand/efs-mark${s}.png`} alt="" width={174} height={229} />
      <img className="logo__word" src={`/brand/efs-word${s}.png`} alt="Ethiopian Family Search" width={356} height={106} />
    </span>
  );
}
