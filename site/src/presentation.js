// Pure helpers for the presentation and comparison blocks (2026-12), kept free of React so
// they can be tested directly.

// Which slides show large by default, and which wait behind "Show all".
// `featured` holds zero-based slide indices; invalid and repeated ones are ignored and the
// result keeps deck order. Without a valid list, the first three slides lead. Decks of
// four or fewer show every slide.
export function featuredSlides(count, featured) {
  const all = Array.from({length: Math.max(0, count)}, (_, i) => i);
  if (count <= 4) return {featured: all, rest: []};
  const picked = [...new Set((featured || []).map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < count))].sort((a, b) => a - b);
  const lead = picked.length ? picked : all.slice(0, 3);
  return {featured: lead, rest: all.filter((i) => !lead.includes(i))};
}

// Slider position as a whole percentage between 0 and 100.
export function comparisonPosition(value) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return 50;
  return Math.min(100, Math.max(0, n));
}

export function resolvePresentMode(view, saved = false) {
  return view === 'present' ? true : view === 'normal' ? false : Boolean(saved);
}

export function presentationURL(location, view) {
  const params = new URLSearchParams(location.search);
  params.set('view', view === 'present' ? 'present' : 'normal');
  return location.pathname + '?' + params.toString() + (location.hash || '');
}
