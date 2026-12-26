import { describe, expect, it } from 'vitest';
import { pickCovers } from './coverStack';

describe('pickCovers', () => {
  it('changes the front cover and the combination on consecutive visits', () => {
    const covers = ['a', 'b', 'c', 'd', 'd'];
    const picked = pickCovers(covers, ['a', 'b', 'c']);
    expect(picked[0]).toBe('d');
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
    expect(covers).toEqual(['a', 'b', 'c', 'd', 'd']);
  });

  it('uses each available cover once for small or empty collections', () => {
    expect(pickCovers([])).toEqual([]);
    expect(pickCovers(['a', 'a', 'b']).sort()).toEqual(['a', 'b']);
  });
});
