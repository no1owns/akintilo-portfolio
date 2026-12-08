import assert from "node:assert/strict";
import test from "node:test";
import { justifiedTargetHeight, computeJustifiedRows } from "../src/justified.js";

const square = (n) => Array.from({ length: n }, (_, i) => ({ image: `img${i}.webp`, width: 100, height: 100 }));
const img = (w, h, tag) => ({ image: tag || `${w}x${h}`, width: w, height: h });

test("justifiedTargetHeight branches at 1000px and 640px", () => {
  assert.equal(justifiedTargetHeight(1200), 340);
  assert.equal(justifiedTargetHeight(800), 260);
  assert.equal(justifiedTargetHeight(400), 190);
});

// --- Desktop final-row rebalance -------------------------------------------------

test("degenerate one-image final row still resolves to a valid, order-preserving layout", () => {
  const images = Array.from({ length: 4 }, (_, i) => img(1500, 1000, `img${i}`)); // ratio 1.5, 4 images
  const rows = computeJustifiedRows(images, 1200, 12);
  const flat = rows.flatMap((r) => r.images.map((im) => im.image));
  assert.deepEqual(flat, images.map((im) => im.image));
  for (const row of rows) {
    assert.ok(row.height >= 340 * 0.75 && row.height <= 340 * 1.2, `row height ${row.height} out of band`);
  }
});

test("six square images ending a 1229px gallery rebalance to a balanced 3+3, not 4+2", () => {
  const images = square(6); // all ratio 1.0
  const rows = computeJustifiedRows(images, 1229, 12);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].images.length, 3);
  assert.equal(rows[1].images.length, 3);
  assert.ok(Math.abs(rows[0].height - rows[1].height) < 1e-6);
  // 1205 / 3 = 401.666...; within the 255-408 band (75%-120% of target 340).
  assert.ok(Math.abs(rows[0].height - 1205 / 3) < 1e-6);
  const flat = rows.flatMap((r) => r.images.map((im) => im.image));
  assert.deepEqual(flat, images.map((im) => im.image));
});

test("a sparse final row that's >=70% full is left as the unstretched fallback", () => {
  const images = Array.from({ length: 5 }, (_, i) => img(1500, 1000, `img${i}`)); // ratio 1.5 x5
  const rows = computeJustifiedRows(images, 1200, 12);
  const last = rows[rows.length - 1];
  assert.equal(last.images.length, 2);
  assert.equal(last.incomplete, true);
  assert.equal(last.height, 340); // left at target height, not stretched
});

test("rebalancing that would exceed the height band falls back to the original two rows", () => {
  // 4 square images close a normal row; the trailing square + one extreme-ratio
  // sliver (ratio 0.2) can't be split into two rows that both stay in band.
  const images = [...square(5), img(200, 1000, "sliver")]; // 5x ratio1 + 1x ratio0.2
  const rows = computeJustifiedRows(images, 1229, 12);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].images.length, 4);
  assert.equal(rows[1].images.length, 2);
  assert.equal(rows[1].incomplete, true);
  assert.equal(rows[1].height, 340);
});

test("manual image order is always preserved across synthetic inputs", () => {
  const sets = [
    square(6),
    [img(1800, 900, "wide"), ...square(3), img(200, 1200, "tall")],
    Array.from({ length: 9 }, (_, i) => img(1000 + i * 37, 700, `v${i}`)),
  ];
  for (const images of sets) {
    const rows = computeJustifiedRows(images, 1229, 12);
    const flat = rows.flatMap((r) => r.images.map((im) => im.image));
    assert.deepEqual(flat, images.map((im) => im.image));
  }
});

// --- Phone-width rules (<=560px) -------------------------------------------------

test("phone widths cap rows at 2 images", () => {
  const rows = computeJustifiedRows(square(5), 390, 8);
  for (const row of rows) assert.ok(row.images.length <= 2);
  assert.deepEqual(rows.map((r) => r.images.length), [2, 2, 1]);
});

test("a wide banner occupies its own row alone at phone widths", () => {
  const images = [img(390, 390, "a"), img(1400, 400, "banner"), img(390, 390, "b")]; // banner ratio 3.5
  const rows = computeJustifiedRows(images, 390, 8);
  assert.deepEqual(rows.map((r) => r.images.length), [1, 1, 1]);
  assert.equal(rows[1].images[0].image, "banner");
});

test("a pairing that would drop below 112px rendered width backs out to single-image rows", () => {
  const images = [img(400, 1000, "narrow"), img(1800, 1000, "wide")]; // ratios 0.4 and 1.8
  const rows = computeJustifiedRows(images, 390, 8);
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map((r) => r.images.length), [1, 1]);
  for (const row of rows) {
    const width = row.images[0].ratio * row.height;
    assert.ok(width >= 112, `rendered width ${width} under the 112px floor`);
  }
});

test("manual order is preserved at phone widths too", () => {
  const images = [...square(4), img(1600, 300, "banner"), ...square(3)];
  const rows = computeJustifiedRows(images, 390, 8);
  const flat = rows.flatMap((r) => r.images.map((im) => im.image));
  assert.deepEqual(flat, images.map((im) => im.image));
});

// --- Lone extreme-ratio image never gets stretched to fill its row (2026-10) ------
//
// Regression: an image whose own ratio is extreme enough to need pairing with a
// same-row partner can get backed out into its own single-image row on phone widths
// (see the 112px-floor test above). Before this fix, that single-image row called
// stretchedHeight(row, containerWidth, gap), which for one very narrow item is
// containerWidth/ratio -- thousands of pixels for a ~7:1 ratio image, i.e. the exact
// "page stretched to the image's natural height" bug this presentation exists to
// avoid, just reached through the phone pairing-backout path instead of a standalone
// unbounded image block.

test("a lone extreme-ratio image backed out of a phone pairing renders at targetHeight, not stretched", () => {
  const images = [img(358, 2516, "tall"), img(1253, 1980, "normal")]; // ratios ~0.142 and ~0.633, the real Lyft case
  const rows = computeJustifiedRows(images, 390, 8);
  const tallRow = rows.find((r) => r.images[0].image === "tall");
  assert.ok(tallRow, "expected the extreme-ratio image to close its own row");
  assert.equal(tallRow.images.length, 1);
  assert.equal(tallRow.height, justifiedTargetHeight(390));
});

test("a lone ordinary (non-extreme) narrow image is still allowed to stretch taller than target", () => {
  // Ratio 0.4 doesn't cross RATIO_WARN_MIN (1/4.5 ~= 0.222) -- an isolated portrait
  // photo stretching taller than the row target when it has no pairing partner is
  // normal, readable justified-grid behavior, not the bug this fix targets. Mirrors
  // the existing 112px-floor test's own fixture, which depends on this staying true.
  const images = [img(400, 1000, "narrow"), img(1800, 1000, "wide")];
  const rows = computeJustifiedRows(images, 390, 8);
  const narrowRow = rows.find((r) => r.images[0].image === "narrow");
  assert.ok(narrowRow.height > justifiedTargetHeight(390), "a non-extreme lone image should still be allowed to stretch");
});

// --- reviewedRatio silences the extreme-ratio console warning (2026-10) -----------

test("reviewedRatio silences the extreme-aspect-ratio console warning", () => {
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (msg) => warnings.push(msg);
  try {
    computeJustifiedRows([img(358, 2516, "unreviewed")], 1200, 12);
    computeJustifiedRows([{ ...img(358, 2516, "reviewed"), reviewedRatio: true }], 1200, 12);
  } finally {
    console.warn = originalWarn;
  }
  assert.equal(warnings.length, 1, "expected exactly one warning, from the unreviewed image");
  assert.match(warnings[0], /unreviewed/);
});

// --- Phone pairing also backs out when a pair would render too SHORT (2026-10) ----
//
// Regression: the 112px-floor test above only guards against a pairing rendering
// either image too NARROW. A set of several similar-ratio landscape photos (the
// mongodb-ipo-nasdaq-debut case: four ~1.5-ratio Times Square photos) can clear that
// width floor easily while the pair still renders as a cramped ~113px-tall thumbnail
// strip -- technically "wide enough," but a visibly worse presentation than a single
// full-width image per row.

test("a pairing that would render too SHORT (even though neither image is too narrow) backs out to single-image rows", () => {
  const images = [img(1500, 1000, "a"), img(1500, 1000, "b")]; // ratio 1.5 each, the real mongodb-ipo case
  const rows = computeJustifiedRows(images, 390, 8);
  assert.deepEqual(rows.map((r) => r.images.length), [1, 1], "expected both images backed out to their own rows, not paired");
  for (const row of rows) {
    assert.ok(row.height >= justifiedTargetHeight(390) * 0.75, `row height ${row.height} is still below the floor`);
  }
});

test("four same-ratio landscape photos (the mongodb-ipo case) render one per row on phone, not two cramped pairs", () => {
  const images = [img(2000, 1333, "a"), img(2000, 1333, "b"), img(2000, 1333, "c"), img(2000, 1333, "d")];
  const rows = computeJustifiedRows(images, 390, 8);
  assert.deepEqual(rows.map((r) => r.images.length), [1, 1, 1, 1]);
  const flat = rows.flatMap((r) => r.images.map((im) => im.image));
  assert.deepEqual(flat, ["a", "b", "c", "d"], "order must still be preserved");
});

test("a pairing that clears both the width and height floors is still accepted (no regression on the normal case)", () => {
  const rows = computeJustifiedRows(square(5), 390, 8); // from the existing "phone widths cap rows at 2 images" fixture
  assert.deepEqual(rows.map((r) => r.images.length), [2, 2, 1]);
});

// --- singleRow opt-in (2026-12) ---------------------------------------------------
//
// A deliberate pair of 16:9 images at a 1313px container (1440 viewport) packs as an
// incomplete row (1221px wide at target height, left-aligned). singleRow keeps the
// block in one row stretched to the full width instead; phone widths are unchanged.

test("without singleRow, a 16:9 pair at 1313px stays an unstretched incomplete row (existing behavior)", () => {
  const rows = computeJustifiedRows([img(1920, 1080, "a"), img(1920, 1080, "b")], 1313, 12);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].incomplete, true);
  assert.equal(rows[0].height, 340);
});

test("singleRow stretches a pair with different ratios to fill the container exactly, in order", () => {
  const images = [img(1382, 734, "wide"), img(1000, 1285, "tall")];
  const rows = computeJustifiedRows(images, 1313, 12, { singleRow: true });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].incomplete, false);
  const used = rows[0].images.reduce((sum, im) => sum + im.ratio * rows[0].height, 0) + 12;
  assert.ok(Math.abs(used - 1313) < 1e-6, `row fills ${used}px, expected 1313`);
  assert.deepEqual(rows[0].images.map((im) => im.image), ["wide", "tall"]);
});

test("singleRow keeps a single image spanning the container instead of rendering at target height", () => {
  const rows = computeJustifiedRows([img(2048, 1414, "solo")], 1313, 12, { singleRow: true });
  assert.equal(rows.length, 1);
  assert.ok(Math.abs(rows[0].height * (2048 / 1414) - 1313) < 1e-6);
});

test("singleRow does not change phone layouts: a pair too narrow to read still splits", () => {
  const images = [img(1382, 734, "wide"), img(1000, 1285, "tall")];
  const plain = computeJustifiedRows(images, 346, 8);
  const single = computeJustifiedRows(images, 346, 8, { singleRow: true });
  assert.deepEqual(single, plain);
  assert.deepEqual(single.map((r) => r.images.length), [1, 1]);
});

// --- maxWidth cap (2026-12) ---------------------------------------------------------
//
// A small source image (a 400px square) beside two large squares in a singleRow keeps
// its cap and sits smaller; the uncapped images share the remaining width.

test("singleRow: a capped image keeps its maxWidth and the others fill the remaining width", () => {
  const images = [img(1920, 1920, "art"), img(1600, 1600, "post"), { ...img(400, 400, "small"), maxWidth: 320 }];
  const [row] = computeJustifiedRows(images, 1313, 12, { singleRow: true });
  const small = row.images.find((im) => im.image === "small");
  assert.equal(small.displayHeight, 320);
  assert.ok(Math.abs(row.height - (1313 - 24 - 320) / 2) < 1e-6);
  assert.equal(row.images.filter((im) => im.displayHeight).length, 1);
});

test("singleRow: a capped image that would end up taller than the row joins it at the shared height", () => {
  const images = [img(1920, 1920, "art"), img(1600, 1600, "post"), { ...img(400, 400, "small"), maxWidth: 320 }];
  const [row] = computeJustifiedRows(images, 720, 12, { singleRow: true });
  assert.ok(row.images.every((im) => !im.displayHeight));
  assert.ok(Math.abs(row.height - (720 - 24) / 3) < 1e-6);
  assert.ok(row.height <= 320);
});

test("singleRow: when every image is capped, the caps hold if they fit and the row shrinks to fit if not", () => {
  const images = [{ ...img(1760, 780, "desktop"), maxWidth: 635 }, { ...img(640, 820, "phone"), maxWidth: 220 }];
  const [wide] = computeJustifiedRows(images, 1313, 12, { singleRow: true });
  assert.deepEqual(wide.images.map((im) => Math.round(im.ratio * (im.displayHeight || wide.height))), [635, 220]);
  const [tablet] = computeJustifiedRows(images, 720, 12, { singleRow: true });
  const widths = tablet.images.map((im) => im.ratio * (im.displayHeight || tablet.height));
  assert.ok(Math.abs(widths[0] + widths[1] + 12 - 720) < 1e-3, "fills the column without overflowing");
  assert.ok(tablet.images.every((im) => !im.displayHeight), "neither image is past its cap, so they share one height");
});

test("phone: a capped image alone in its row renders at its cap, not the full width", () => {
  const images = [img(1920, 1920, "art"), img(1600, 1600, "post"), { ...img(400, 400, "small"), maxWidth: 320 }];
  const rows = computeJustifiedRows(images, 346, 8, { singleRow: true });
  assert.deepEqual(rows.map((r) => r.images.map((im) => im.image)), [["art", "post"], ["small"]]);
  assert.equal(rows[1].height, 320);
});

test("stackOnPhone gives each image its own row on phones and changes nothing above phone widths", () => {
  const images = [img(1000, 1000, "square"), img(840, 1120, "detail")];
  assert.deepEqual(computeJustifiedRows(images, 346, 8).map((r) => r.images.length), [2], "baseline pairs them");
  const stacked = computeJustifiedRows(images, 346, 8, { stackOnPhone: true });
  assert.deepEqual(stacked.map((r) => r.images.map((im) => im.image)), [["square"], ["detail"]]);
  assert.ok(stacked.every((r) => Math.abs(r.images[0].ratio * r.height - 346) < 1e-6));
  assert.deepEqual(computeJustifiedRows(images, 1313, 12, { singleRow: true, stackOnPhone: true }),
    computeJustifiedRows(images, 1313, 12, { singleRow: true }));
});

test("stack puts every image in its own full-width row at any width, overriding singleRow", () => {
  const images = [img(2880, 1200, "a"), img(1200, 500, "b")];
  const rows = computeJustifiedRows(images, 820, 12, { singleRow: true, stack: true });
  assert.deepEqual(rows.map((r) => r.images.map((im) => im.image)), [["a"], ["b"]]);
  assert.ok(rows.every((r) => Math.abs(r.images[0].ratio * r.height - 820) < 1e-6));
});

test("four 12:5 images pack two per row from a 820px to a 1459px column", () => {
  const images = Array.from({ length: 8 }, (_, i) => img(1200, 500, `p${i}`));
  for (const width of [820, 912, 1003, 1167, 1313, 1459]) {
    const rows = computeJustifiedRows(images, width, 12);
    assert.deepEqual(rows.map((r) => r.images.length), [2, 2, 2, 2], `at ${width}px`);
    assert.ok(rows.every((r) => !r.incomplete));
  }
});

// --- featureStack (2026-12) -------------------------------------------------------------
import { computeFeatureStack } from "../src/justified.js";

test("computeFeatureStack: both columns end at the same height and fill the container", () => {
  const images = [img(2480, 2620, "home"), img(2560, 1736, "news"), img(2520, 1080, "charts")];
  const fs = computeFeatureStack(images, 1313, 12, 26);
  assert.ok(Math.abs(fs.featureWidth + 12 + fs.stackWidth - 1313) < 1e-6, "fills the row");
  const stackHeight = fs.stack.reduce((sum, h) => sum + h, 0) + (fs.stack.length - 1) * (12 + 26);
  assert.ok(Math.abs(stackHeight - fs.height) < 1e-6, "columns end level");
  assert.ok(Math.abs(fs.featureWidth / fs.height - 2480 / 2620) < 1e-9, "feature keeps its ratio");
  assert.ok(fs.featureWidth > fs.stackWidth, "feature column is the wider one here");
});

test("computeFeatureStack: needs a feature and at least one stacked image", () => {
  assert.equal(computeFeatureStack([img(100, 100)], 1000, 12), null);
  assert.equal(computeFeatureStack([], 1000, 12), null);
});

// --- pairs (2026-12) ---------------------------------------------------------------------
test("computeJustifiedRows pairs: four portraits become two rows of two that fill the width", () => {
  const portraits = Array.from({ length: 4 }, (_, i) => ({ image: `p${i}.webp`, width: 2160, height: 2700 }));
  const rows = computeJustifiedRows(portraits, 720, 12, { singleRow: true, pairs: true });
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map((row) => row.images.map((im) => im.index)), [[0, 1], [2, 3]]);
  rows.forEach((row) => {
    const width = row.images.reduce((sum, im) => sum + im.ratio * row.height, 0) + 12;
    assert.ok(Math.abs(width - 720) < 1e-6, "each pair fills the column");
  });
});

test("computeJustifiedRows pairs: ignored on phones and when stacking", () => {
  const portraits = Array.from({ length: 4 }, (_, i) => ({ image: `p${i}.webp`, width: 2160, height: 2700 }));
  assert.equal(computeJustifiedRows(portraits, 900, 12, { pairs: true, stack: true }).length, 4);
  assert.equal(computeJustifiedRows(portraits, 360, 8, { pairs: true, stackOnPhone: true }).length, 4);
});

test("computeJustifiedRows perRow: six squares in rows of three, and in pairs on a phone", () => {
  const tiles = Array.from({ length: 6 }, (_, i) => ({ image: `t${i}.webp`, width: 1080, height: 1080 }));
  const desktop = computeJustifiedRows(tiles, 1313, 12, { perRow: 3 });
  assert.deepEqual(desktop.map((row) => row.images.length), [3, 3]);
  const phone = computeJustifiedRows(tiles, 346, 8, { pairs: true });
  assert.deepEqual(phone.map((row) => row.images.length), [2, 2, 2]);
  phone.forEach((row) => {
    const width = row.images.reduce((sum, im) => sum + im.ratio * row.height, 0) + 8;
    assert.ok(Math.abs(width - 346) < 1e-6, "each phone pair fills the column");
  });
});
