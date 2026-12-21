import { getPlaylist } from '../scripts/apple-music.mjs';

export default async function playlist(_request, response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  try {
    const data = await getPlaylist();
    response.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
    response.end(JSON.stringify(data));
  } catch (error) {
    console.warn('Playlist refresh failed:', error.message);
    response.statusCode = 502;
    response.end(JSON.stringify({ error: 'Playlist unavailable' }));
  }
}
