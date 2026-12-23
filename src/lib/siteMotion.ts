const nav = document.querySelector<HTMLElement>('.site-header nav')!;
const collectionLink = nav.querySelector<HTMLAnchorElement>(
  '[href="/#collection"]',
)!;
let hovered: HTMLElement | null = null;

function positionLine() {
  const link =
    hovered ??
    nav.querySelector<HTMLElement>('a:focus-visible') ??
    nav.querySelector<HTMLElement>('a[aria-current]');
  nav.style.setProperty('--line-width', (link?.offsetWidth ?? 0) + 'px');
  if (link) nav.style.setProperty('--line-x', link.offsetLeft + 'px');
}

function syncLocation() {
  if (location.pathname === '/') {
    if (location.hash === '#collection')
      collectionLink.setAttribute('aria-current', 'location');
    else collectionLink.removeAttribute('aria-current');
  }
  positionLine();
}
for (const link of nav.querySelectorAll('a')) {
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') {
      hovered = link;
      positionLine();
    }
  });
}
nav.addEventListener('pointerleave', () => {
  hovered = null;
  positionLine();
});
nav.addEventListener('focusin', () => {
  hovered = null;
  positionLine();
});
nav.addEventListener('focusout', () => requestAnimationFrame(positionLine));
new ResizeObserver(positionLine).observe(nav);
window.addEventListener('hashchange', syncLocation);
syncLocation();
