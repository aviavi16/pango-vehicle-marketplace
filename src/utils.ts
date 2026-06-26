import type { Listing } from './types';

export const storageKey = 'pango-vehicle-marketplace.listings';

export function formatNis(value: number) {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatMileage(value: number) {
  return `${new Intl.NumberFormat('he-IL').format(value)} ק"מ`;
}

export function formatPlate(plate: string) {
  return plate.replace(/-/g, '\u2011');
}

export function getCloseValuationBadge(price: number, valuation: number) {
  const delta = Math.abs(price - valuation) / valuation;
  if (delta <= 0.03) return 'מחיר הוגן';
  if (delta <= 0.08) return 'קרוב לשוק';
  return '';
}

export function loadListings(): Listing[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Listing[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveListings(listings: Listing[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(listings));
}

export function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
