import { describe, it, expect } from 'vitest';

function durationDays(start: string, end?: string) {
  if (!start || !end) return undefined;
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(1, Math.ceil(ms / (1000*60*60*24)));
}

describe('durationDays', () => {
  it('returns undefined when end missing', () => {
    expect(durationDays('2025-08-01')).toBeUndefined();
  });
  it('ceil diff in days', () => {
    expect(durationDays('2025-08-01','2025-08-01')).toBe(1);
    expect(durationDays('2025-08-01','2025-08-03')).toBe(3);
  });
});
