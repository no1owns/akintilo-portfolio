// Hero line field (2026-12), adapted from the legacy portfolio's canvas hero
// (no1owns/web-portfolio, portfolio.js "Hero line field"). A grid of short strokes rests
// near horizontal and turns toward the pointer, brightening as it gets closer, then eases
// back. Pure maths only, so it can be tested without a browser; the React component in
// App.jsx does the drawing, sizing and event wiring.

export const FIELD = {
  spacing: 48,
  mobileSpacing: 64,
  length: 15,
  baseAlpha: 0.08,
  peakAlpha: 0.34,
  radius: 280,
  spring: 0.1,
  restSpring: 0.018,
  settle: 0.0015,
};

// Small deterministic generator, so the resting field is the same on every visit.
export function seeded(seed = 7) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildField(width, height, { spacing = FIELD.spacing, seed = 7 } = {}) {
  const random = seeded(seed);
  const cols = Math.ceil(width / spacing) + 1;
  const rows = Math.ceil(height / spacing) + 1;
  const lines = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const rest = (random() - 0.5) * Math.PI * 0.4; // within 36° of horizontal
      lines.push({ x: c * spacing, y: r * spacing, angle: rest, rest });
    }
  }
  return lines;
}

export function shortAngleDist(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// Moves one line a step toward its target and returns how bright to draw it.
// `pointer` is {x, y} in field coordinates, or null when there is no pointer.
export function stepLine(line, pointer, opts = FIELD) {
  const { radius, spring, restSpring, baseAlpha, peakAlpha, settle } = { ...FIELD, ...opts };
  let target = line.rest;
  let speed = restSpring;
  let proximity = 0;
  if (pointer) {
    const dx = pointer.x - line.x;
    const dy = pointer.y - line.y;
    const dist = Math.hypot(dx, dy);
    if (dist < radius) {
      proximity = 1 - dist / radius;
      target = Math.atan2(dy, dx);
      speed = spring * proximity;
    }
  }
  const delta = shortAngleDist(line.angle, target);
  line.angle += delta * speed;
  return {
    alpha: baseAlpha + (peakAlpha - baseAlpha) * proximity * proximity,
    emphasis: proximity * proximity,
    moving: Math.abs(delta) > settle,
  };
}
