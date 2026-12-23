import { useLayoutEffect, useRef } from 'react';

// Keep nearby matches moving with the grid. Fade distant ones into place
// instead of flying them across multiple rows during a search.
export function useResultMotion<T extends HTMLElement>(filter: string) {
  const grid = useRef<T>(null);
  const previous = useRef(new Map<Element, { x: number; y: number }>());
  const lastFilter = useRef(filter);

  useLayoutEffect(() => {
    const changed = lastFilter.current !== filter;
    lastFilter.current = filter;
    const items = Array.from(grid.current?.children ?? []);
    const next = new Map(
      items.map((item) => {
        const rect = item.getBoundingClientRect();
        return [
          item,
          { x: rect.x + window.scrollX, y: rect.y + window.scrollY, rect },
        ];
      }),
    );
    const animations: Animation[] = [];
    if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const [item, { x, y, rect }] of next) {
        if (rect.top > window.innerHeight || rect.bottom < 0) continue;
        const old = previous.current.get(item);
        const dx = old ? old.x - x : 0;
        const dy = old ? old.y - y : 0;
        if (old && !dx && !dy) continue;
        const nearby = old && Math.hypot(dx, dy) <= rect.width * 1.5;
        animations.push(
          item.animate(
            [
              {
                translate: nearby ? `${dx}px ${dy}px` : '0 6px',
                opacity: nearby ? 0.86 : 0,
              },
              { translate: '0 0', opacity: 1 },
            ],
            { duration: 190, easing: 'ease-out' },
          ),
        );
      }
    }
    previous.current = next;
    return () => animations.forEach((animation) => animation.cancel());
  }, [filter]);
  return grid;
}
