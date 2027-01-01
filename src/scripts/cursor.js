// A square sits on the pointer; a ring closes part of the gap to it on every frame.
// Over anything clickable the ring opens and both take the ink of that passage,
// so each project page colours its own cursor. Styles: src/styles/cursor.css.
const EASE = 0.1; // share of the gap closed per 60Hz frame: lower floats, higher snaps
const CLICKABLE = 'a[href], button, summary, label, [role="button"], #viewer img';
const NATIVE = 'input, textarea, select, option';

const root = document.documentElement;
const allowed = matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
);
const cursor = document.createElement('div');
cursor.className = 'cursor';
cursor.setAttribute('aria-hidden', 'true');
const square = document.createElement('span');
square.className = 'cursor__square';
const ring = document.createElement('span');
ring.className = 'cursor__ring';
cursor.append(ring, square);

let x = 0, y = 0; // pointer
let ringX = 0, ringY = 0;
let last = 0; // time of the previous frame; 0 while the ring is at rest

const move = (el, left, top) => {
  el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
};

function follow(now) {
  // Time-based, so the trail feels the same on 60Hz and 120Hz screens.
  const frames = Math.max(0, now - last) / (1000 / 60);
  const share = 1 - (1 - EASE) ** frames;
  last = now;
  ringX += (x - ringX) * share;
  ringY += (y - ringY) * share;
  const settled =
    root.classList.contains('paused') || Math.hypot(x - ringX, y - ringY) < 0.1;
  if (settled) {
    ringX = x;
    ringY = y;
    last = 0;
  } else requestAnimationFrame(follow);
  move(ring, ringX, ringY);
}

function hide() {
  root.classList.remove('has-cursor');
}

function over(target) {
  if (!(target instanceof Element)) return;
  // An open modal dialog covers everything outside it, so the cursor moves inside.
  const host = target.closest('dialog[open]') ?? document.body;
  if (cursor.parentNode !== host) host.append(cursor);
  cursor.hidden = Boolean(target.closest(NATIVE));
  const link = target.closest(CLICKABLE);
  cursor.classList.toggle('is-over', Boolean(link));
  cursor.style.color = link
    ? getComputedStyle(link).getPropertyValue('--ink').trim()
    : '';
}

function track(event) {
  if (event.pointerType === 'touch' || !allowed.matches) return hide();
  x = event.clientX;
  y = event.clientY;
  if (!root.classList.contains('has-cursor')) {
    // First sight of the pointer: start under it rather than sliding in from a corner.
    ringX = x;
    ringY = y;
    root.classList.add('has-cursor');
  }
  move(square, x, y);
  if (!last) {
    last = performance.now();
    requestAnimationFrame(follow);
  }
}

addEventListener('pointermove', track, { passive: true });
// Also fires when the page scrolls under a still pointer.
addEventListener('pointerover', (event) => {
  track(event);
  over(event.target);
});
root.addEventListener('pointerleave', hide);
// Dialogs open and close under a still pointer.
const recheck = () =>
  requestAnimationFrame(() => over(document.elementFromPoint(x, y)));
addEventListener('click', recheck);
document.addEventListener('close', recheck, true);
