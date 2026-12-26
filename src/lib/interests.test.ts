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
  it.each(['anime', 'games', 'shows', 'movies', 'hobbies'])(
    'sorts %s by title without reordering the full collection',
    (category) => {
      const titles = [
        'Portal 2',
        '100 Capitalist Cats',
        'Portal',
        'PREY',
        '100 Asian Cats',
      ];
      const entries = titles.map((title) => ({ ...items[1], title, category }));
      const results = filterInterests(entries, { category, query: '' });
      expect(results.map((item) => item.title)).toEqual([
        '100 Asian Cats',
        '100 Capitalist Cats',
        'Portal',
        'Portal 2',
        'PREY',
      ]);
      expect(
        filterInterests(entries, defaults).map((item) => item.title),
      ).toEqual(titles);
    },
  );

  it('keeps music in playlist order', () => {
    const music = [items[0], { ...items[0], title: 'After Hours' }];
    expect(filterInterests(music, { ...defaults, category: 'music' })).toEqual(
      music,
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
