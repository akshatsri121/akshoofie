const nav = document.querySelector<HTMLElement>('.site-header nav')!;
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const mobile = matchMedia('(max-width: 700px)');

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
}

function syncMenu() {
  closeMenu();
  toggle.hidden = !mobile.matches;
}

toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
});
nav.addEventListener('click', closeMenu);
function dismissOutside(event: Event) {
  if (toggle.getAttribute('aria-expanded') !== 'true') return;
  if (
    event.target instanceof Node &&
    !toggle.contains(event.target) &&
    !nav.contains(event.target)
  ) {
    closeMenu();
  }
}
document.addEventListener('click', dismissOutside);
document.addEventListener('focusin', dismissOutside);
document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape' &&
    toggle.getAttribute('aria-expanded') === 'true'
  ) {
    closeMenu();
    toggle.focus();
  }
});
mobile.addEventListener('change', syncMenu);
window.addEventListener('pagehide', closeMenu);
syncMenu();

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
