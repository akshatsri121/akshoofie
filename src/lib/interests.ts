export type InterestItem = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  status: string;
  cover?: string;
  date: string;
};

export type InterestFilters = {
  query: string;
  category: string;
};

const gameTitles = new Intl.Collator('en', {
  sensitivity: 'base',
  numeric: true,
});

export function filterInterests(
  items: InterestItem[],
  filters: InterestFilters,
) {
  const query = filters.query.trim().toLocaleLowerCase();

  const results = items.filter((item) => {
    const haystack = [item.title, item.summary].join(' ').toLocaleLowerCase();

    return (
      (!query || haystack.includes(query)) &&
      (!filters.category || item.category === filters.category)
    );
  });

  if (filters.category === 'games') {
    results.sort((a, b) => gameTitles.compare(a.title, b.title));
  }
  return results;
}
