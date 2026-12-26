export function pickCovers(covers: string[], previous: string[] = []) {
  const pool = [...new Set(covers)];
  const picked: string[] = [];
  // A new front cover also guarantees a different trio when there are 4+ covers.
  const fresh = pool.filter((cover) => !previous.includes(cover));
  while (pool.length && picked.length < 3) {
    const choices = picked.length === 0 && fresh.length ? fresh : pool;
    const next = choices[Math.floor(Math.random() * choices.length)];
    picked.push(next);
    pool.splice(pool.indexOf(next), 1);
  }
  return picked;
}

export function nextCoverStack(category: string, covers: string[]) {
  const key = 'akshoofie:covers:' + category;
  try {
    const previous = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    const picked = pickCovers(covers, previous);
    sessionStorage.setItem(key, JSON.stringify(picked));
    return picked;
  } catch {
    // Private browsers may block storage. Still shuffle on every page load.
    return pickCovers(covers);
  }
}
