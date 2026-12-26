import { useLayoutEffect, useState } from 'react';
import { nextCoverStack } from '../lib/coverStack';

type Props = { category: string; covers: string[] };

export default function CoverStack({ category, covers }: Props) {
  const [picked, setPicked] = useState<string[] | null>(null);

  useLayoutEffect(() => {
    // Playlist sync should not reshuffle the stack while the page is open.
    if (
      picked &&
      picked.length === Math.min(3, new Set(covers).size) &&
      picked.every((cover) => covers.includes(cover))
    )
      return;
    setPicked(nextCoverStack(category, covers));
  }, [category, covers, picked]);

  const images = (sources: string[]) =>
    sources.map((cover, i) => (
      <img key={i} src={cover} alt="" loading="lazy" />
    ));

  return (
    <div className="covers" aria-hidden="true">
      {picked ? (
        images(picked)
      ) : (
        <noscript>{images(covers.slice(0, 3))}</noscript>
      )}
    </div>
  );
}
