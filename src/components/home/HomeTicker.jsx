import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { tickerItems } from '@/lib/homeShowcase';

export function HomeTicker({ home }) {
  const items = tickerItems(home);
  if (!items.length) return null;
  // Each half must be wider than the screen for the loop to be seamless.
  const repeats = Math.max(1, Math.ceil(12 / items.length));
  const half = (copy) => (
    <div className="home-ticker-half" key={copy}>
      {Array.from({ length: repeats }, (_, round) => items.map((item) => {
        const duplicate = copy > 0 || round > 0;
        return (
          <Link key={`${round}-${item.key}`} to={item.to} tabIndex={duplicate ? -1 : undefined} aria-hidden={duplicate || undefined}>
            <Sprout size={18} strokeWidth={1.6} aria-hidden="true" /><span>{item.label}</span>{item.tag && <b>{item.tag}</b>}
          </Link>
        );
      }))}
    </div>
  );
  return (
    <nav className="home-ticker" aria-label="Ưu đãi và danh mục nổi bật">
      <div className="home-ticker-track" style={{ '--ticker-duration': `${items.length * repeats * 4}s` }}>{[0, 1].map(half)}</div>
    </nav>
  );
}
