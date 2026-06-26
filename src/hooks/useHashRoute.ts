import { useEffect, useState } from 'react';
import type { ScreenKey } from '../types';

function parseHash(): { screen: ScreenKey; id?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [screen = 'vehicles', id] = hash.split('/');
  if (screen === 'listing' && id) return { screen: 'listing', id };
  if (screen === 'valuation' || screen === 'create' || screen === 'market' || screen === 'demo') {
    return { screen };
  }
  return { screen: 'vehicles' };
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onChange);
    if (!window.location.hash) {
      window.location.hash = '#/vehicles';
    }
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(path: string) {
  window.location.hash = `#/${path.replace(/^#\/?/, '')}`;
}
