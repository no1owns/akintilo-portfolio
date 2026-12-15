// AppOmni homepage hero recreation (2026-12) -- the live "SOC investigation builds
// itself" hero at the top of appomni.com, recreated for the AppOmni Web Design case
// study (content/projects/appomni-web.json) instead of a static screenshot. The stage
// timing below mirrors the production hero's own timeline (reverse-engineered from the
// site's shipped view script), so the recreation plays at the same pace as the real
// thing. Pure and framework-free so it's directly testable -- see
// tests/appomniHeroDemo.test.mjs. The React side (timers, DOM, the ambient grid) lives
// in App.jsx.

export const HERO_STAGE_COUNT = 13;
export const HERO_FINDING_TITLE = 'Investigation of anomalous sign-in activity';
export const HERO_TYPE_INTERVAL_MS = 48;

// [delayMs, stage] pairs, in the order the real hero applies its is-stage-N classes.
export const HERO_STAGE_TIMELINE = [
  [450, 1], [2900, 2], [5500, 3], [6300, 4], [7100, 5], [8300, 6], [9800, 7],
  [11300, 8], [12300, 9], [13300, 10], [16300, 11], [18100, 12], [19500, 13],
];

// How many characters of HERO_FINDING_TITLE should be visible `elapsedMs` after stage 1
// (when the typing starts), capped to the full title.
export function typedLength(elapsedMs) {
  if (elapsedMs <= 0) return 0;
  return Math.min(HERO_FINDING_TITLE.length, Math.floor(elapsedMs / HERO_TYPE_INTERVAL_MS));
}
