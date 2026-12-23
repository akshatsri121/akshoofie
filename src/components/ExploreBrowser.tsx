import SearchField, { NoResults } from './SearchField';
import { useResultMotion } from '../lib/useResultMotion';
import { startTransition, useDeferredValue, useEffect, useState } from 'react';
import { categories, categoryLabel } from '../data/site';
import { filterInterests, type InterestItem } from '../lib/interests';
import './ExploreBrowser.css';

type Props = {
  items: InterestItem[];
  fixedCategory?: string;
};

export default function ExploreBrowser({ items, fixedCategory = '' }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(fixedCategory);
  const [ready, setReady] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const grid = useResultMotion<HTMLDivElement>(category + ':' + deferredQuery);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    startTransition(() => {
      setQuery(params.get('q') ?? '');
      setCategory(fixedCategory || (params.get('category') ?? ''));
      setReady(true);
    });
  }, [fixedCategory]);

  useEffect(() => {
    if (!ready) return;

    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category && !fixedCategory) params.set('category', category);

    const search = params.toString();
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${search ? `?${search}` : ''}`,
    );
  }, [category, fixedCategory, query, ready]);

  const results = filterInterests(items, {
    query: deferredQuery,
    category,
  });
  const hasFilters = Boolean(query || (!fixedCategory && category));
  const searchLabel = fixedCategory
    ? `Search ${categoryLabel(fixedCategory).toLowerCase()}`
    : 'Search the collection';

  const clearFilters = () => {
    startTransition(() => {
      setQuery('');
      setCategory(fixedCategory);
    });
  };

  return (
    <div className="explorer">
      <div className="explorer-toolbar">
        <SearchField
          searchLabel={searchLabel}
          query={query}
          setQuery={setQuery}
        />

        {!fixedCategory && (
          <div className="filter-grid">
            <label>
              <span>Category</span>
              <select
                value={category}
                onChange={(event) =>
                  startTransition(() => setCategory(event.target.value))
                }
              >
                <option value="">All sectors</option>
                {categories.map((item) => (
                  <option value={item.slug} key={item.slug}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      {hasFilters && (
        <div className="result-line">
          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}

      {results.length ? (
        <div className="interest-grid" ref={grid}>
          {results.map((item, index) => (
            <article className="interest-card" key={item.slug}>
              <div className="interest-cover">
                {item.cover ? (
                  <img src={item.cover} alt="" loading="lazy" />
                ) : (
                  <div className="cover-fallback" aria-hidden="true">
                    <span>{categoryLabel(item.category).slice(0, 2)}</span>
                    <i>{String(index + 1).padStart(2, '0')}</i>
                  </div>
                )}
              </div>
              <div className="interest-card-body">
                <h2>{item.title}</h2>
                {item.slug === 'games-split-fiction' && (
                  <small className="interest-card-note">
                    with my roomie :)
                  </small>
                )}
                {(item.slug === 'games-portal' ||
                  item.slug === 'games-portal-2') && (
                  <small className="interest-card-note">Ty Toejeee</small>
                )}
                {item.slug === 'games-undertale' && (
                  <small className="interest-card-note">Ty Lox</small>
                )}
                {item.slug === 'anime-vinland-saga' && (
                  <small className="interest-card-note">With Manga</small>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <NoResults />
      )}
    </div>
  );
}
