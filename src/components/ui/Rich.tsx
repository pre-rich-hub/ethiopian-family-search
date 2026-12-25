import Link from 'next/link';
import { Fragment } from 'react';

/** Renders a message: *emphasis*, line breaks, and [link text](key) with addresses given in `links`. */
export default function Rich({ text, links = {}, linkClass }: { text: string; links?: Record<string, string>; linkClass?: string }) {
  return text.split(/(\*[^*]+\*|\[[^\]]+\]\(\w+\)|\n)/).map((part, i) => {
    if (part === '\n') return <Fragment key={i}> <br className="hide-sm" /></Fragment>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    const m = part.match(/^\[([^\]]+)\]\((\w+)\)$/);
    if (!m) return part;
    const href = links[m[2]] ?? '#';
    return href.startsWith('/')
      ? <Link key={i} href={href} className={linkClass}>{m[1]}</Link>
      : <a key={i} href={href} className={linkClass}>{m[1]}</a>;
  });
}
