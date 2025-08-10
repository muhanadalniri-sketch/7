import { describe, it, expect } from 'vitest';
import { WOValidator, WNSCValidator } from '@/lib/validators';

describe('validators', () => {
  it('WO ok', () => {
    const v = WOValidator.parse({ woNumber: 'WO-1', date: '2025-08-01', status: 'Open' });
    expect(v.woNumber).toBe('WO-1');
  });
  it('WNSC ok', () => {
    const v = WNSCValidator.parse({ wnscNumber: 'W1', startDate: '2025-08-01' });
    expect(v.wnscNumber).toBe('W1');
  });
});
