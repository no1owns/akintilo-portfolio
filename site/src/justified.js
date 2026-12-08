// Pure justified-grid packing math, dependency-free (no React/DOM) so it's directly
// unit-testable -- see tests/justified.test.mjs. Mirrors the src/bento.js split that
// already separates the bento grid's shape logic from App.jsx for the same reason.

// Responsive target row heights for the justified grid. Adjust these three
// numbers to change the grid's density; the algorithm below does the rest.
export function justifiedTargetHeight(containerWidth) {
  if (containerWidth >= 1000) return 340;
  if (containerWidth >= 640) return 260;
  return 190;
}

const FINAL_ROW_WIDTH_FRACTION = 0.70; // incomplete final row below this fraction of the container is "sparse"
const ROW_HEIGHT_MIN_FACTOR = 0.75;
const ROW_HEIGHT_MAX_FACTOR = 1.20;
const PHONE_MAX_WIDTH = 560;
const PHONE_MIN_IMAGE_WIDTH = 112;
// Kept in sync with EXTREME_RATIO in scripts/audit-gallery-ratios.mjs (2026-10). That
// script reads actual file dimensions via Sharp; this one only has the content JSON's
// declared width/height to work with (no filesystem access at runtime), so it can't
// catch stale metadata -- but the extreme-ratio threshold itself should match, or a
// gallery could warn at build time and stay silent in the browser (or vice versa).
const EXTREME_RATIO = 4.5;
const RATIO_WARN_MIN = 1 / EXTREME_RATIO;
const RATIO_WARN_MAX = EXTREME_RATIO;

function stretchedHeight(items, containerWidth, gap) {
  const totalRatio = items.reduce((sum, item) => sum + item.ratio, 0);
  const availableWidth = containerWidth - (items.length - 1) * gap;
  return availableWidth / totalRatio;
}
function withinHeightBand(height, targetHeight) {
  return height >= targetHeight * ROW_HEIGHT_MIN_FACTOR && height <= targetHeight * ROW_HEIGHT_MAX_FACTOR;
}

// Try every way to split `combined` (order preserved, both sides non-empty) into two
// rows; return whichever split balances the two resulting heights best while keeping
// BOTH within the acceptable band (|heightA-heightB| is the primary score -- a direct
// read of "do these rows belong together" -- deviation-from-target is a deterministic
// tiebreaker). Returns null if nothing qualifies.
function bestTwoRowSplit(combined, containerWidth, gap, targetHeight) {
  let best = null;
  for (let k = 1; k < combined.length; k++) {
    const a = combined.slice(0, k), b = combined.slice(k);
    const heightA = stretchedHeight(a, containerWidth, gap);
    const heightB = stretchedHeight(b, containerWidth, gap);
    if (!withinHeightBand(heightA, targetHeight) || !withinHeightBand(heightB, targetHeight)) continue;
    const balance = Math.abs(heightA - heightB);
    const deviation = Math.abs(heightA - targetHeight) + Math.abs(heightB - targetHeight);
    const better = !best || balance < best.balance - 1e-9 ||
      (Math.abs(balance - best.balance) < 1e-9 && deviation < best.deviation - 1e-9);
    if (better) best = { a, b, heightA, heightB, balance, deviation };
  }
  if (!best) return null;
  return [{ images: best.a, height: best.heightA }, { images: best.b, height: best.heightB }];
}

// Reflow a sparse/incomplete final row together with the row before it. Returns
// replacement row(s), or null meaning "leave the original two rows exactly as they
// were" (the existing left-aligned, unstretched fallback).
function rebalanceFinalRows(prevRow, lastRow, containerWidth, gap, targetHeight) {
  const combined = [...prevRow.images, ...lastRow.images];
  const twoRow = bestTwoRowSplit(combined, containerWidth, gap, targetHeight);
  if (twoRow) return twoRow;
  if (lastRow.images.length === 1) {
    const height = stretchedHeight(combined, containerWidth, gap);
    if (withinHeightBand(height, targetHeight)) return [{ images: combined, height }];
  }
  return null;
}

// Classic justified packing, left to right, closing a row once it reaches the
// container width at target height, then stretching it to fill exactly. Real aspect
// ratios, no cropping, manual order always preserved.
//
// At phone widths (<=560px): rows capped at 2 images; a single image whose own
// target-height width already fills the container becomes a full-width banner row by
// itself; a pairing that would push either image below ~112px rendered width backs
// out into two single-image rows instead.
//
// At desktop/tablet widths: a sparse (<70% of container) incomplete final row is
// rebalanced together with the row before it instead of left alone; if nothing
// improves on it, it renders at target height, left-aligned, unstretched (unchanged
// Adobe Portfolio-style fallback).
//
// options.singleRow (opt-in per gallery block, 2026-12): above phone widths, every image
// stays in one row stretched to the container width. For a deliberate pair or triptych
// (or one image meant to span the column) whose combined width at target height would
// otherwise fall short and render as a left-aligned, unstretched row. Phone widths keep
// the pairing rules above, so a pair that would be too small still splits into rows.
export function computeJustifiedRows(images, containerWidth, gap, options = {}) {
  if (!containerWidth) return [];
  const targetHeight = justifiedTargetHeight(containerWidth);
  const phone = containerWidth <= PHONE_MAX_WIDTH;
  // Optional perRow (2026-12): a fixed number of images per row, each group laid out as its
  // own single row. JustifiedGallery sets it from a block's perRow and pairBelow, e.g. four
  // portraits that go two by two on a tablet, or six tiles in rows of three that pair up on
  // a phone. stack and stackOnPhone (on a phone) still win.
  const perRow = options.pairs ? 2 : Number(options.perRow) || 0;
  if (perRow > 0 && !options.stack && !(phone && options.stackOnPhone) && images.length) {
    const rows = [];
    for (let start = 0; start < images.length; start += perRow) {
      const group = images.slice(start, start + perRow).map((image, i) => ({ ...image, index: start + i, ratio: image.width && image.height ? image.width / image.height : 1.5 }));
      const height = (containerWidth - (group.length - 1) * gap) / group.reduce((sum, im) => sum + im.ratio, 0);
      rows.push({ height, images: group, incomplete: false });
    }
    return rows;
  }
  if (options.singleRow && !phone && !options.stack && images.length) {
    const items = images.map((image, index) => ({ ...image, index, ratio: image.width && image.height ? image.width / image.height : 1.5 }));
    // Optional per-image maxWidth (CSS px, 2026-12): a capped image keeps its cap and sits
    // smaller beside the others, which share the remaining width at one height. If that
    // would leave a capped image taller than the shared row, it joins the row instead.
    let capped = items.filter((im) => im.maxWidth > 0);
    let height;
    for (;;) {
      const free = items.filter((im) => !capped.includes(im));
      if (!free.length) {
        const avail = containerWidth - (items.length - 1) * gap;
        if (capped.reduce((sum, im) => sum + im.maxWidth, 0) <= avail) { height = Math.max(...capped.map((im) => im.maxWidth / im.ratio)); break; }
        // Every image is capped but the caps don't fit side by side (e.g. a tablet): find the
        // one height at which the row fills the column, with any image still past its cap
        // held at the cap, instead of letting the row overflow.
        let lo = 0, hi = Math.max(...items.map((im) => im.maxWidth / im.ratio));
        for (let k = 0; k < 60; k++) {
          const mid = (lo + hi) / 2;
          if (items.reduce((sum, im) => sum + Math.min(im.ratio * mid, im.maxWidth), 0) > avail) hi = mid; else lo = mid;
        }
        height = lo;
        capped = capped.filter((im) => im.ratio * height > im.maxWidth);
        break;
      }
      const reserved = capped.reduce((sum, im) => sum + im.maxWidth, 0);
      height = (containerWidth - (items.length - 1) * gap - reserved) / free.reduce((sum, im) => sum + im.ratio, 0);
      const tooTall = capped.filter((im) => im.maxWidth / im.ratio > height);
      if (!tooTall.length) break;
      capped = capped.filter((im) => !tooTall.includes(im));
    }
    capped.forEach((im) => { im.displayHeight = im.maxWidth / im.ratio; });
    return [{ images: items, height, incomplete: false }];
  }
  const rows = [];
  let row = [], widthAtTarget = 0;

  // A lone image with a genuinely EXTREME ratio (outside RATIO_WARN_MIN/MAX, same
  // threshold the audit script and the warning above use) never gets stretched taller
  // than targetHeight to fill the row -- stretchedHeight for a single item is
  // availableWidth/ratio, which for a very narrow image is enormous (the exact "page
  // stretched to the image's full natural height" bug this presentation exists to
  // avoid). It renders at the plain targetHeight instead, same as an incomplete row:
  // narrow and proportion-correct, not full-bleed. Deliberately narrow in scope:
  // - only a single-image row -- a multi-image row's natural stretch is already
  //   constrained by its other members.
  // - only an EXTREME ratio -- an ordinary single portrait image closing its own row
  //   (e.g. after the phone pairing backout below) is expected to stretch taller than
  //   target; that's normal, readable justified-grid behavior, not a bug.
  // - only when natural height would exceed target -- a lone very WIDE image, where
  //   stretchedHeight is naturally smaller than target, already shrinks to fit
  //   correctly on its own and must not be forced back up to target (that would
  //   overflow the container instead of fixing anything).
  const closeRow = (incomplete) => {
    if (!row.length) return;
    let height;
    if (incomplete) {
      height = targetHeight;
    } else {
      const natural = stretchedHeight(row, containerWidth, gap);
      const singleExtreme = row.length === 1 && (row[0].ratio < RATIO_WARN_MIN || row[0].ratio > RATIO_WARN_MAX);
      height = singleExtreme && natural > targetHeight ? targetHeight : natural;
    }
    // A lone image with a maxWidth (see singleRow above) never renders wider than its cap.
    if (row.length === 1 && row[0].maxWidth > 0) height = Math.min(height, row[0].maxWidth / row[0].ratio);
    rows.push({ images: row, height, incomplete: !!incomplete });
    row = []; widthAtTarget = 0;
  };

  images.forEach((image, index) => {
    const ratio = image.width && image.height ? image.width / image.height : 1.5;
    if (!image.reviewedRatio && (ratio < RATIO_WARN_MIN || ratio > RATIO_WARN_MAX)) {
      console.warn(`Justified gallery image ${image.image || index} has an extreme aspect ratio (${ratio.toFixed(2)}); it will likely row-pack as a sliver -- consider cropping or segmenting it, or set reviewedRatio if this is intentional.`);
    }
    const item = { ...image, index, ratio };
    const isLast = index === images.length - 1;

    // options.stack (2026-12): every image takes its own full-width row at this width.
    // JustifiedGallery sets it below a block's stackBelow viewport width. stackOnPhone
    // (opt-in per gallery block) does the same at phone widths only, so a side-by-side
    // comparison reads top to bottom.
    if (options.stack || (phone && options.stackOnPhone)) { row = [item]; closeRow(false); return; }

    if (phone) {
      const isBanner = ratio * targetHeight >= containerWidth;
      if (isBanner) { closeRow(false); row = [item]; closeRow(false); return; }
      row.push(item);
      if (row.length === 2) {
        const height = stretchedHeight(row, containerWidth, gap);
        // Width floor: neither image ends up too narrow to read. Height floor: the
        // pair as a whole doesn't end up a cramped thumbnail strip well short of
        // target -- two similar-ratio landscape images (a common case: a set of
        // same-ish photos) can clear the width floor easily while still rendering
        // small, since pairing two wide images side by side in a narrow phone
        // viewport only works well when they're not also forced short. Reuses
        // ROW_HEIGHT_MIN_FACTOR, the same floor the desktop/tablet rebalance band
        // uses, so "clearly too small" means the same thing at every width.
        const tooNarrow = row.some((r) => r.ratio * height < PHONE_MIN_IMAGE_WIDTH);
        const tooShort = height < targetHeight * ROW_HEIGHT_MIN_FACTOR;
        if (tooNarrow || tooShort) {
          const current = row.pop();
          closeRow(false);
          row = [current];
          if (isLast) closeRow(false);
          return;
        }
        closeRow(false);
        return;
      }
      if (isLast) closeRow(false);
      return;
    }

    row.push(item);
    widthAtTarget += ratio * targetHeight;
    const gapsWidth = (row.length - 1) * gap;
    if (widthAtTarget + gapsWidth >= containerWidth) closeRow(false);
    else if (isLast && row.length) closeRow(true);
  });

  if (!phone && rows.length > 1) {
    const lastRow = rows[rows.length - 1];
    if (lastRow.incomplete) {
      const prevRow = rows[rows.length - 2];
      const occupiedWidth = lastRow.images.reduce((sum, item) => sum + item.ratio * targetHeight, 0) + (lastRow.images.length - 1) * gap;
      const sparse = occupiedWidth / containerWidth < FINAL_ROW_WIDTH_FRACTION;
      if (lastRow.images.length === 1 || sparse) {
        const rebalanced = rebalanceFinalRows(prevRow, lastRow, containerWidth, gap, targetHeight);
        if (rebalanced) rows.splice(rows.length - 2, 2, ...rebalanced);
      }
    }
  }
  return rows;
}

// Feature beside a stacked column (2026-12, opt-in featureStack on a justified gallery): the
// first image fills the wider column and the rest stack in a narrower column beside it, sized
// so both columns end at the same height. Real aspect ratios, nothing cropped. captionSpace is
// the vertical room each stacked image's caption takes before the next image starts.
export function computeFeatureStack(images, containerWidth, gap, captionSpace = 0) {
  if (!containerWidth || images.length < 2) return null;
  const ratio = (im) => (im.width && im.height ? im.width / im.height : 1.5);
  const [feature, ...rest] = images;
  const featureRatio = ratio(feature);
  const inverseSum = rest.reduce((sum, im) => sum + 1 / ratio(im), 0);
  const between = (rest.length - 1) * (gap + captionSpace);
  const stackWidth = (containerWidth - gap - featureRatio * between) / (1 + featureRatio * inverseSum);
  const featureWidth = containerWidth - gap - stackWidth;
  if (!(stackWidth > 0) || !(featureWidth > 0)) return null;
  const height = featureWidth / featureRatio;
  return { height, featureWidth, stackWidth, stack: rest.map((im) => stackWidth / ratio(im)) };
}
