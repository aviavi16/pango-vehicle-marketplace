import { describe, expect, it } from 'vitest';
import { getCloseValuationBadge } from '../utils';

describe('getCloseValuationBadge', () => {
  it('flags a close valuation as fair', () => {
    expect(getCloseValuationBadge(58200, 58000)).toBe('מחיר הוגן');
  });

  it('returns an empty label for distant prices', () => {
    expect(getCloseValuationBadge(100000, 58000)).toBe('');
  });
});
