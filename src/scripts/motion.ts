import { animate, stagger } from 'motion';

declare global {
  interface Window { motionReady?: boolean }
}

const ease = [0.22, 1, 0.36, 1] as const;
const motionAllowed = document.documentElement.classList.contains('anim');
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const number = new Intl.NumberFormat('en-US');

function count(el: HTMLElement, from: number, to: number, duration = 1.2, format = (n: number) => number.format(Math.round(n))) {
  animate(from, to, { duration, ease, onUpdate: (n) => (el.textContent = format(n)) });
}

// Animates a bar fill between two percentages.
function fill(el: HTMLElement, from: number, to: number, options: { duration: number; delay?: number }) {
  el.style.setProperty('--v', String(from));
  animate(from, to, { ...options, ease, onUpdate: (n) => el.style.setProperty('--v', String(n)) });
}

/* Cases: three slides (before, work, after). The card opens on "after"; a slide animates only when the visitor picks it. */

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

function cases() {
  for (const visual of $$('.visual')) {
    const slides = $$('.slide', visual);
    const buttons = $$<HTMLButtonElement>('[data-go]', visual);
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        const phase = Number(b.dataset.go);
        visual.dataset.phase = String(phase);
        buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        if (motionAllowed) enter(slides[phase - 1]!);
      }),
    );
  }
}

cases();
window.motionReady = true;
