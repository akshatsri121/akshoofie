import { useEffect, useState } from 'react';
import snapshot from '../data/playlist.json';

export function usePlaylist() {
  const [playlist, setPlaylist] = useState(snapshot);

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch('/api/playlist', {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data: typeof snapshot = await response.json();
        if (data.tracks?.length && !controller.signal.aborted)
          setPlaylist(data);
      } catch {
        // Retain the last successful response or the build-time snapshot.
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return playlist;
}
