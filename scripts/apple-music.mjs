const url = 'https://music.apple.com/in/playlist/wrath/pl.u-8aAVZ5jHmXZEM6X';

function coverUrl(artwork) {
  const src = artwork?.dictionary?.url?.replace(
    '{w}x{h}bb.{f}',
    '400x400bb.jpg',
  );
  if (!/^https:\/\/[\w-]+\.mzstatic\.com\//.test(src) || src.includes('{'))
    throw new Error('Missing Apple Music artwork');
  return src;
}

export async function getPlaylist() {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`Apple Music returned ${response.status}`);

  // The public playlist page includes its track list in the rendered page data.
  const html = await response.text();
  const json = html.match(
    /<script[^>]*id="serialized-server-data"[^>]*>([\s\S]*?)<\/script>/,
  )?.[1];
  if (!json) throw new Error('Missing Apple Music page data');
  const sections = JSON.parse(json).data[0].data.sections;
  const header = sections.find((s) =>
    s.items?.[0]?.id?.startsWith('playlist-detail-header'),
  )?.items[0];
  const songs = sections.find(
    (s) => s.items?.[0]?.contentDescriptor?.kind === 'song',
  )?.items;
  if (!header?.title || !songs?.length)
    throw new Error('No playlist or songs found');
  if (header.trackCount && Number(header.trackCount) > songs.length)
    throw new Error('Incomplete playlist from Apple Music');

  // New songs are appended at the end of this playlist.
  songs.reverse();
  const tracks = songs.map(
    ({ title, artistName, artwork, contentDescriptor }) => {
      const link = contentDescriptor.url;
      const cover = coverUrl(artwork);
      if (
        !title ||
        !artistName ||
        !link?.startsWith('https://music.apple.com/')
      ) {
        throw new Error(`Incomplete Apple Music metadata for ${title}`);
      }
      return { title, artist: artistName, cover, link };
    },
  );
  const canonical = header.contentDescriptor?.url;
  return {
    title: header.title,
    url: canonical?.startsWith('https://music.apple.com/') ? canonical : url,
    cover: coverUrl(header.artwork),
    tracks,
  };
}
