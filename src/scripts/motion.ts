import { animate, inView, stagger } from 'motion';

declare global {
  interface Window { motionReady?: boolean }
}

const ease = [0.22, 1, 0.36, 1] as const;
const motionAllowed = document.documentElement.classList.contains('anim');
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
const number = new Intl.NumberFormat('en-US');
const fileSize = (kb: number) => (kb >= 1000 ? `${(kb / 1000).toFixed(1)} MB` : `${Math.round(kb)} KB`);
const duration = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${Math.round(ms)} ms`);

function count(el: HTMLElement, from: number, to: number, duration = 1.2, format = (n: number) => number.format(Math.round(n))) {
  animate(from, to, { duration, ease, onUpdate: (n) => (el.textContent = format(n)) });
}

// Animates a bar fill between two percentages.
function fill(el: HTMLElement, from: number, to: number, options: { duration: number; delay?: number }) {
  el.style.setProperty('--v', String(from));
  animate(from, to, { ...options, ease, onUpdate: (n) => el.style.setProperty('--v', String(n)) });
}

/* Hero: heavy files (or slow requests) drop in as a messy pile, then fly into a tidy grid one by one. */

// Where each tile sits in the pile, in tile order: x and y as a share of the stage, rotation, scale.
const pile: [number, number, number, number][] = [
  [0.34, 0.4, -7, 1.3],
  [0.78, 0.32, -4, 1.1],
  [0.18, 0.66, -11, 0.96],
  [0.62, 0.6, 6, 1.22],
  [0.48, 0.74, 9, 1.04],
];

async function hero() {
  const report = document.querySelector<HTMLElement>('.report');
  const score = document.getElementById('score');
  const replay = document.querySelector<HTMLButtonElement>('.replay');
  if (!report || !score || !replay) return;
  const stage = report.querySelector<HTMLElement>('.stage')!;
  const tiles = $$('.tile', report);
  const format = report.dataset.unit === 'ms' ? duration : fileSize;
  const from = Number(score.dataset.from);
  const to = Number(score.dataset.to);
  const digits = Number(score.dataset.digits);
  const scoreText = (n: number) => n.toFixed(digits);

  async function play() {
    report!.dataset.state = 'before';
    score!.textContent = scoreText(from);
    const box = stage.getBoundingClientRect();
    const spots = tiles.map((tile, i) => {
      tile.style.transform = '';
      const r = tile.getBoundingClientRect();
      const [fx, fy, rotate, wanted] = pile[i % pile.length]!;
      const scale = Math.min(wanted, (box.width - 24) / r.width);
      const clamp = (v: number, half: number, size: number) => Math.min(size - half - 8, Math.max(half + 8, v));
      return {
        x: clamp(fx * box.width, (r.width * scale) / 2, box.width) - (r.left - box.left + r.width / 2),
        y: clamp(fy * box.height, (r.height * scale) / 2, box.height) - (r.top - box.top + r.height / 2),
        rotate,
        scale,
      };
    });
    tiles.forEach((tile, i) => {
      tile.dataset.state = 'heavy';
      const bar = tile.querySelector<HTMLElement>('.bar i')!;
      bar.style.setProperty('--v', bar.dataset.v!);
      tile.style.zIndex = String(Math.round(spots[i]!.scale * 10));
      animate(tile, { ...spots[i]!, y: [spots[i]!.y - 80, spots[i]!.y], opacity: [0, 1] }, { duration: 0.5, delay: i * 0.12, ease });
    });
    report!.classList.add('ready');
    await wait(2.2);
    report!.dataset.state = 'working';

    for (const [i, tile] of tiles.entries()) {
      animate(tile, { x: 0, y: 0, rotate: 0, scale: 1 }, { type: 'spring', duration: 0.9, bounce: 0.18 });
      await wait(0.35);
      tile.dataset.state = 'light';
      tile.style.zIndex = '';
      const bar = tile.querySelector<HTMLElement>('.bar i')!;
      fill(bar, Number(bar.dataset.old), Number(bar.dataset.v), { duration: 0.8 });
      count(tile.querySelector<HTMLElement>('.light strong')!, Number(tile.dataset.from), Number(tile.dataset.to), 0.8, format);
      count(score!, from + ((to - from) * i) / tiles.length, from + ((to - from) * (i + 1)) / tiles.length, 0.4, scoreText);
      await wait(0.25);
    }
    await wait(0.8);
    report!.dataset.state = 'after';
  }

  replay.hidden = false;
  replay.addEventListener('click', play);
  await play();
}

/* Cases: three slides (before, work, after). Autoplay once, then the buttons take over. */

function enter(slide: HTMLElement) {
  const steps = $$('[data-step]', slide);
  const rows = $$('[data-row]', slide);
  if (steps.length) animate(steps, { opacity: [0, 1], y: [12, 0] }, { delay: stagger(0.12), duration: 0.35, ease });
  if (rows.length) animate(rows, { opacity: [0, 1], x: [-12, 0] }, { delay: stagger(0.3), duration: 0.35, ease });
  $$('.bar i[data-from]', slide).forEach((el) => fill(el, Number(el.dataset.from), Number(el.dataset.v), { delay: 0.2, duration: 1.1 }));
  $$('[data-count]', slide).forEach((el) => count(el, Number(el.dataset.from), Number(el.dataset.count)));
  $$<SVGCircleElement>('[data-ring]', slide).forEach((ring) =>
    animate(Number(ring.dataset.from), Number(ring.dataset.ring), { duration: 1.2, ease, onUpdate: (n) => (ring.style.strokeDasharray = `${n} 100`) }),
  );
}

type Player = { visual: HTMLElement; card: HTMLElement | null; play: () => void; park: () => void; playing: () => boolean };

function cases() {
  const players: Player[] = [];
  for (const visual of $$('.visual')) {
    const slides = $$('.slide', visual);
    const buttons = $$<HTMLButtonElement>('[data-go]', visual);
    const again = visual.querySelector<HTMLButtonElement>('.again')!;
    let run = 0; // a click cancels the running autoplay
    let playing = false;
    let progress: { stop: () => void } | undefined;

    // hold: seconds the slide stays on during autoplay; without it the progress is full at once.
    const show = (phase: number, hold?: number) => {
      progress?.stop();
      visual.dataset.phase = String(phase);
      buttons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.go === String(phase)));
        b.querySelector('b')!.style.transform = '';
      });
      if (!motionAllowed) return;
      enter(slides[phase - 1]!);
      if (hold) {
        const bar = buttons[phase - 1]!.querySelector('b')!;
        progress = animate(0, 1, { duration: hold, ease: 'linear', onUpdate: (n) => (bar.style.transform = `translateX(${(n - 1) * 101}%)`) });
      }
    };

    const play = async () => {
      const mine = ++run;
      playing = true;
      visual.classList.remove('done');
      for (const [phase, hold] of [[1, 2.4], [2, 2.8], [3, 2]] as const) {
        show(phase, hold);
        await wait(hold);
        if (run !== mine) return;
      }
      playing = false;
      visual.classList.add('done');
    };

    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        run++;
        playing = false;
        show(Number(b.dataset.go));
        visual.classList.add('done');
      }),
    );
    again.addEventListener('click', play);

    // Without motion there is nothing to replay: the buttons just switch slides.
    if (!motionAllowed) continue;
    // Park on the first slide until the card is in front.
    const park = () => {
      run++;
      playing = false;
      progress?.stop();
      visual.dataset.phase = '1';
      buttons.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === 0));
        b.querySelector('b')!.style.transform = '';
      });
      buttons[0]!.querySelector('b')!.style.transform = 'translateX(-101%)';
    };
    park();
    players.push({ visual, card: visual.closest('.case'), play, park, playing: () => playing });
  }
  if (players.length) front(players);
}

/* Autoplay runs only on the card in front: 60% of its visual on screen and not under the next sticky card.
   Covered mid-play, it parks on slide 1 and starts over once it is in front again. */
function front(players: Player[]) {
  let frame = 0;
  const update = () => {
    frame = 0;
    // Only one card plays: the first one in view, even if it already finished, so the next one waits for it.
    const current = players.find((p) => {
      const r = p.visual.getBoundingClientRect();
      const next = p.card?.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
      return Math.min(r.bottom, innerHeight, next) - Math.max(r.top, 0) >= r.height * 0.6;
    });
    for (const p of players) {
      if (p.visual.classList.contains('done')) continue;
      if (p === current && !p.playing()) p.play();
      else if (p !== current && p.playing()) p.park();
    }
  };
  const schedule = () => (frame ||= requestAnimationFrame(update));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
}

// Own projects: text lines rise one by one, then the screenshots slide in.
function reveal() {
  for (const block of $$('.project')) {
    const lines = $$('.project-text > *', block);
    const shots = $$('.shots > figure', block);
    [...lines, ...shots].forEach((el) => (el.style.opacity = '0'));
    const stop = inView(block, () => {
      stop();
      animate(lines, { opacity: [0, 1], y: [24, 0] }, { delay: stagger(0.12), duration: 0.5, ease });
      animate(shots[0]!, { opacity: [0, 1], y: [48, 0], scale: [0.96, 1] }, { delay: 0.3, duration: 0.8, ease });
      animate(shots[1]!, { opacity: [0, 1], x: [64, 0], rotate: [6, 0] }, { delay: 0.7, duration: 0.8, ease });
    }, { amount: 0.3 });
  }
}

function counters() {
  for (const list of $$('.results')) {
    const items = $$('[data-count]', list);
    items.forEach((el) => (el.textContent = el.dataset.from!));
    const stop = inView(list, () => {
      stop();
      items.forEach((el) => count(el, Number(el.dataset.from), Number(el.dataset.count)));
    }, { amount: 0.5 });
  }
}

// Desktop: a card shrinks a little while the next one slides over it.
function stack() {
  const items = $$('.case');
  const wide = matchMedia('(min-width: 1100px) and (min-height: 680px)');
  let frame = 0;
  const update = () => {
    frame = 0;
    const tops = items.map((el) => el.getBoundingClientRect().top);
    items.forEach((el, i) => {
      const next = tops[i + 1];
      const covered = wide.matches && next !== undefined ? Math.min(1, Math.max(0, 1 - (next - tops[i]!) / el.offsetHeight)) : 0;
      el.style.scale = String(1 - covered * 0.05);
    });
  };
  const schedule = () => (frame ||= requestAnimationFrame(update));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
  snapMarks(items);
}

// Scroll stops for sticky cards: where each card starts before it sticks, offset by its sticky top.
function snapMarks(items: HTMLElement[]) {
  const list = items[0]?.parentElement;
  const section = list?.parentElement;
  if (!list || !section) return;
  const marks = items.map(() => {
    const mark = document.createElement('i');
    mark.className = 'snap-mark';
    mark.ariaHidden = 'true';
    section.append(mark);
    return mark;
  });
  const place = () => {
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    let y = list.offsetTop;
    items.forEach((el, i) => {
      marks[i]!.style.top = `${y}px`;
      marks[i]!.style.scrollMarginTop = getComputedStyle(el).top;
      y += el.offsetHeight + gap;
    });
  };
  new ResizeObserver(place).observe(list);
  place();
}

cases();
if (motionAllowed) {
  window.motionReady = true;
  counters();
  reveal();
  stack();
  hero();
}
