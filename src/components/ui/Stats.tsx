import type { Dict } from '@/lib/dict';

export default function Stats({ stats }: { stats: Dict['stats'] }) {
  return (
    <dl className="stats">
      {stats.map((s, i) => (
        <div key={s.label} className="stats__item" data-reveal={String((i % 3) + 1)}>
          <dt className="visually-hidden">{s.label}</dt>
          <dd className="stats__value">{s.value}</dd>
          <dd className="stats__label">{s.label}</dd>
          <dd className="stats__detail">{s.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
