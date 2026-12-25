import { useId } from 'react';

/** Words set around a slowly turning circle, with an arrow in the middle. Used as a scroll cue and as a seal. */
export default function CircleText({ text, href, label, className = '' }: { text: string; href?: string; label?: string; className?: string }) {
  const id = `ct${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const inner = (
    <>
      <svg viewBox="0 0 200 200" className="ctext__ring" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength={486} lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="ctext__core" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M6 14l6 6 6-6" /></svg>
      </span>
    </>
  );
  return href ? (
    <a className={`ctext ${className}`} href={href} aria-label={label ?? text}>{inner}</a>
  ) : (
    <div className={`ctext ${className}`} role="img" aria-label={label ?? text}>{inner}</div>
  );
}
