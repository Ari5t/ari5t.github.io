// Desktop: one wheel or trackpad swipe moves exactly one block (hero, results, each case, each section).
// Keyboard, scrollbar and touch keep native scrolling; CSS scroll-snap covers those.

const desktop = matchMedia('(min-width: 900px) and (min-height: 600px) and (pointer: fine)');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

// Scroll positions where a block starts, as the CSS snap points define them.
function stops() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const marks = document.querySelectorAll<HTMLElement>('.snap-mark');
  const targets = [
    '.nav',
    'main > .section:not(#work)',
    '#work',
    // The Work stop already shows the first case, so case stops start from the second.
    ...(marks.length ? ['.snap-mark:not(:first-of-type)'] : ['.case:not(:first-child)']),
    '#projects',
    '#skills',
    '#experience',
    '#education',
  ].flatMap((sel) => [...document.querySelectorAll<HTMLElement>(sel)]);
  const ys = targets.map((el) => el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0));
  ys.push(max);
  return [...new Set(ys.map((y) => Math.round(Math.min(max, Math.max(0, y)))))].sort((a, b) => a - b);
}

let lastTime = 0;
let lastDelta = 0;
let lockedUntil = 0;

addEventListener(
  'wheel',
  (e) => {
    if (!desktop.matches || !motion.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const now = performance.now();
    const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    // A new swipe starts after a pause or when the deltas grow again; the shrinking tail is inertia.
    const fresh = now - lastTime > 160 || Math.abs(delta) > Math.abs(lastDelta) * 1.4 + 4;
    lastTime = now;
    lastDelta = delta;
    if (delta === 0) return;

    const dir = Math.sign(delta);
    const y = scrollY;
    const list = stops();
    const next = dir > 0 ? list.find((s) => s > y + 2) : list.findLast((s) => s < y - 2);
    if (next === undefined) return;
    // A block taller than the screen: scroll it natively until its end is in view.
    if (dir > 0 ? next - y > innerHeight + 2 : y - next > innerHeight + 2) return;

    e.preventDefault();
    if (!fresh || now < lockedUntil) return;
    lockedUntil = now + 650;
    scrollTo({ top: next, behavior: 'smooth' });
  },
  { passive: false },
);
