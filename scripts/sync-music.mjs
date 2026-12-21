import { readFile, writeFile } from 'node:fs/promises';
import { getPlaylist } from './apple-music.mjs';

const snapshot = new URL('../src/data/playlist.json', import.meta.url);
const previous = await readFile(snapshot, 'utf8').catch(() => null);
const playlist = await getPlaylist().catch((error) => {
  if (!previous || !JSON.parse(previous).tracks?.length) throw error;
  console.warn(`Keeping saved playlist. ${error.message}`);
});
if (playlist) {
  const next = JSON.stringify(playlist, null, 2) + '\n';
  if (previous !== next) await writeFile(snapshot, next);
  console.log(`${playlist.title} · ${playlist.tracks.length} tracks`);
}
