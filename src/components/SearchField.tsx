import './SearchField.css';

type Props = {
  searchLabel: string;
  query: string;
  setQuery: (value: string) => void;
};

export default function SearchField({ searchLabel, query, setQuery }: Props) {
  return (
    <label className="search-field">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        aria-label={searchLabel}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={searchLabel}
      />
    </label>
  );
}

export function NoResults() {
  return (
    <p className="search-empty" role="status">
      Oops, maybe Akshat hasn’t discovered this yet.
    </p>
  );
}
