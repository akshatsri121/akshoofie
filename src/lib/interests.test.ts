import { describe, expect, it } from 'vitest';
import { filterInterests, type InterestItem } from './interests';

const items: InterestItem[] = [
  {
    slug: 'night-drive',
    title: 'Night Drive',
    summary: 'A synth playlist',
    category: 'music',
    status: 'active',
    date: '2026-08-01',
  },
  {
    slug: 'pixel-quest',
    title: 'Pixel Quest',
    summary: 'A tiny game',
    category: 'games',
    status: 'completed',
    date: '2026-07-01',
  },
];

const defaults = {
  query: '',
  category: '',
};

describe('filterInterests', () => {
  it('sorts games by title without reordering the full collection', () => {
    const titles = [
      'Portal 2',
      '100 Capitalist Cats',
      'Portal',
      'PREY',
      '100 Asian Cats',
    ];
    const games = titles.map((title) => ({ ...items[1], title }));
    const results = filterInterests(games, { category: 'games', query: '' });
    expect(results.map((item) => item.title)).toEqual([
      '100 Asian Cats',
      '100 Capitalist Cats',
      'Portal',
      'Portal 2',
      'PREY',
    ]);
    expect(filterInterests(games, defaults).map((item) => item.title)).toEqual(
      titles,
    );
  });

  it('searches titles and summaries', () => {
    expect(filterInterests(items, { ...defaults, query: 'synth' })).toEqual([
      items[0],
    ]);
  });

  it('filters by category', () => {
    expect(
      filterInterests(items, {
        ...defaults,
        category: 'games',
      }),
    ).toEqual([items[1]]);
  });
});
