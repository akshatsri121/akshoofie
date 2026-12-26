import { violinCovers } from '../data/music';
import { usePlaylist } from '../lib/usePlaylist';
import CoverStack from './CoverStack';

export default function MusicShelf() {
  const { tracks } = usePlaylist();
  return (
    <a href="/explore/music">
      <CoverStack
        category="music"
        covers={tracks.map((track) => track.cover)}
      />
      Music <small>{tracks.length + violinCovers.length}</small>
    </a>
  );
}
