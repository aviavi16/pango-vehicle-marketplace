import type { ScreenKey } from '../types';
import { navigate } from '../hooks/useHashRoute';

interface BottomNavProps {
  active: ScreenKey;
}

const items: Array<{ key: ScreenKey; label: string }> = [
  { key: 'vehicles', label: 'הרכבים שלי' },
  { key: 'valuation', label: 'שווי רכב' },
  { key: 'market', label: 'מרקט' }
];

export function BottomNav({ active }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="ניווט תחתון">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={`bottom-nav__item ${active === item.key ? 'is-active' : ''}`}
          onClick={() => navigate(item.key)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
