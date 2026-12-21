import { violinCovers } from '../data/music';
import { usePlaylist } from '../lib/usePlaylist';

export default function MusicShelf() {
  const { tracks } = usePlaylist();
  return (
    <a href="/explore/music">
      <div className="covers" aria-hidden="true">
        {tracks.slice(0, 3).map(({ cover, link }, index) => (
          <img src={cover} alt="" key={link + index} />
        ))}
      </div>
      Music <small>{tracks.length + violinCovers.length}</small>
    </a>
  );
}
