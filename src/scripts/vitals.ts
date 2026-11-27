import { onCLS, onINP, onLCP, type Metric } from 'web-vitals';

function show({ name, value, rating }: Metric) {
  const el = document.querySelector<HTMLElement>(`[data-vital="${name}"]`);
  if (!el) return;
  el.textContent =
    name === 'CLS' ? value.toFixed(2) : name === 'LCP' ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`;
  el.dataset.rating = rating;
}

// Browsers without support for a metric simply keep the dash.
for (const watch of [onLCP, onCLS, onINP]) watch(show, { reportAllChanges: true });
