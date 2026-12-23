import { useState } from 'react';
import { usePlaylist } from '../lib/usePlaylist';
import { useResultMotion } from '../lib/useResultMotion';
import SearchField, { NoResults } from './SearchField';
import './MusicPlaylist.css';

export default function MusicPlaylist() {
  const playlist = usePlaylist();
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const grid = useResultMotion<HTMLUListElement>(search);
  const tracks = playlist.tracks
    .map((track, index) => ({ ...track, index }))
    .filter(({ title, artist }) =>
      `${title} ${artist}`.toLowerCase().includes(search),
    );

  return (
    <section className="playlist" aria-labelledby="playlist-title">
      <header>
        <h2 id="playlist-title">
          <img src={playlist.cover} width="86" height="86" alt="" />
          {playlist.title}
        </h2>
        <a href={playlist.url} target="_blank" rel="noreferrer">
          Open in Apple Music ↗
        </a>
      </header>
      <SearchField
        searchLabel="Search songs or artists"
        query={query}
        setQuery={setQuery}
      />
      {search && !tracks.length ? (
        <NoResults />
      ) : (
        <p role="status">
          {search ? `${tracks.length} of ` : ''}
          {playlist.tracks.length} songs
        </p>
      )}
      <ul ref={grid}>
        {tracks.map(({ title, artist, cover, link, index }) => (
          <li key={link + index}>
            <a href={link} target="_blank" rel="noreferrer">
              <img
                src={cover}
                loading="lazy"
                alt=""
                width="400"
                height="400"
                onError={(event) => {
                  const image = event.currentTarget;
                  if (image.getAttribute('src') === cover)
                    image.src = '/images/categories/record.svg';
                }}
              />
              <strong>{title}</strong>
              <span>{artist}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
