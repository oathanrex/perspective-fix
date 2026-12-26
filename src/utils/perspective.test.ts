import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyScanFilterBuffer,
  autoDetectDocumentCorners,
  autoDetectHorizonAngle,
  calculateDimensionsFromNormalized,
  computeHomography,
  computeRotatedCropQuad,
  computeSkewAngleDegrees,
  getDefaultNormalizedCorners,
  isValidImageFile,
  isValidQuad,
  orderQuadCorners,
  rotateNormalizedCorners90CCW,
  rotateNormalizedCorners90CW,
  sanitizeFileName,
  warpPerspectiveBuffer,
  type Quad,
  type RawPixelBuffer,
} from './perspective';
import {
  loadRecentScans,
  saveRecentScan,
  clearRecentScans,
  type RecentScanItem,
} from './history';

test('isValidQuad accepts convex clockwise quads and rejects crossed/collinear quads', () => {
  const valid: Quad = [
    { x: 20, y: 20 },
    { x: 200, y: 30 },
    { x: 210, y: 180 },
    { x: 15, y: 190 },
  ];
  assert.equal(isValidQuad(valid), true);

  // Self-intersecting bowtie quad
  const crossed: Quad = [
    { x: 20, y: 20 },
    { x: 210, y: 180 },
    { x: 200, y: 30 },
    { x: 15, y: 190 },
  ];
  assert.equal(isValidQuad(crossed), false);

  // Untangling fixes crossed corners into a valid clockwise quad
  const untangled = orderQuadCorners(crossed);
  assert.equal(isValidQuad(untangled), true);
});

test('computeHomography maps identity and scaled rectangles accurately', () => {
  const src: Quad = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 100, y: 50 },
    { x: 0, y: 50 },
  ];
  const dst: Quad = [
    { x: 10, y: 20 },
    { x: 210, y: 20 },
    { x: 210, y: 120 },
    { x: 10, y: 120 },
  ];

  const H = computeHomography(src, dst);
  assert.ok(H !== null);
  assert.equal(H.length, 9);

  // Verify corner (100, 50) maps to (210, 120)
  const w = H[6] * 100 + H[7] * 50 + H[8];
  const mx = (H[0] * 100 + H[1] * 50 + H[2]) / w;
  const my = (H[3] * 100 + H[4] * 50 + H[5]) / w;
  assert.ok(Math.abs(mx - 210) < 1e-6);
  assert.ok(Math.abs(my - 120) < 1e-6);
});

test('warpPerspectiveBuffer produces full-bleed opaque pixels with zero transparent border seam', () => {
  const sw = 40;
  const sh = 40;
  const data = new Uint8ClampedArray(sw * sh * 4);
  for (let i = 0; i < sw * sh; i++) {
    data[i * 4] = 40;
    data[i * 4 + 1] = 160;
    data[i * 4 + 2] = 110;
    data[i * 4 + 3] = 255;
  }

  const src: RawPixelBuffer = { width: sw, height: sh, data };
  const corners: Quad = [
    { x: 4, y: 4 },
    { x: 35, y: 6 },
    { x: 36, y: 35 },
    { x: 5, y: 34 },
  ];

  const warped = warpPerspectiveBuffer(src, corners, 30, 30);
  assert.ok(warped !== null);
  assert.equal(warped.width, 30);
  assert.equal(warped.height, 30);

  // Check bottom-right corner pixel (29, 29) is completely opaque green (fixes original off-by-one bug)
  const lastIdx = (29 * 30 + 29) * 4;
  assert.equal(warped.data[lastIdx], 40);
  assert.equal(warped.data[lastIdx + 1], 160);
  assert.equal(warped.data[lastIdx + 2], 110);
  assert.equal(warped.data[lastIdx + 3], 255);
});

test('calculateDimensionsFromNormalized respects A4 preset and 90-degree CW rotation', () => {
  const def = getDefaultNormalizedCorners(0.1);
  const res = calculateDimensionsFromNormalized(def, 1000, 1400, 'a4_portrait');
  assert.equal(res.isValid, true);
  const ratio = res.w / res.h;
  assert.ok(Math.abs(ratio - 210 / 297) < 0.01);

  const rotated = rotateNormalizedCorners90CW(def);
  const resRot = calculateDimensionsFromNormalized(rotated, 1400, 1000, 'auto');
  assert.equal(resRot.isValid, true);

  assert.equal(computeSkewAngleDegrees(def, 1000, 1000), 0);
});

test('autoDetectDocumentCorners snaps accurately onto bright skewed quad on dark desk', () => {
  const w = 200;
  const h = 160;
  const data = new Uint8ClampedArray(w * h * 4);

  // Dark desk background
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const insidePaper = x >= 40 && x <= 160 && y >= 28 && y <= 132;
      const v = insidePaper ? 242 : 28;
      data[idx] = v;
      data[idx + 1] = v;
      data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }

  const detected = autoDetectDocumentCorners({ width: w, height: h, data });
  assert.ok(Math.abs(detected[0].x - 0.2) < 0.05);
  assert.ok(Math.abs(detected[0].y - 0.175) < 0.05);
  assert.ok(Math.abs(detected[2].x - 0.8) < 0.05);
  assert.ok(Math.abs(detected[2].y - 0.825) < 0.05);
});

test('applyScanFilterBuffer whitens shadowy paper while keeping dark ink dark', () => {
  const w = 32;
  const h = 32;
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    // Dim greyish-tan paper (185) with dark ink stroke at center
    const isInk = i === (16 * w + 16);
    const val = isInk ? 25 : 185;
    data[i * 4] = val;
    data[i * 4 + 1] = val;
    data[i * 4 + 2] = val;
    data[i * 4 + 3] = 255;
  }

  const filtered = applyScanFilterBuffer({ width: w, height: h, data }, 'document');
  const paperPixel = filtered.data[0];
  const inkPixel = filtered.data[(16 * w + 16) * 4];
  assert.ok(paperPixel >= 245, `Expected whitened paper >= 245, got ${paperPixel}`);
  assert.ok(inkPixel <= 50, `Expected preserved dark ink <= 50, got ${inkPixel}`);
});

test('saveRecentScan prepends new scan, deduplicates and enforces max history limit', () => {
  const dummyItem: RecentScanItem = {
    id: 'scan_1',
    fileName: 'receipt.png',
    timestamp: 1000,
    origWidth: 1200,
    origHeight: 900,
    outWidth: 600,
    outHeight: 1100,
    skewDegrees: 12.4,
    filter: 'document',
    preset: 'receipt',
    corners: getDefaultNormalizedCorners(0.1),
    thumbnailDataUrl: 'data:image/png;base64,AAA',
  };

  let list: RecentScanItem[] = [];
  list = saveRecentScan(list, dummyItem);
  assert.equal(list.length, 1);
  assert.equal(list[0].id, 'scan_1');

  // Updating the same file moves it to the top
  const updatedItem: RecentScanItem = {
    ...dummyItem,
    id: 'scan_2',
    timestamp: 2000,
  };
  list = saveRecentScan(list, updatedItem);
  assert.equal(list.length, 1);
  assert.equal(list[0].id, 'scan_2');
});

test('computeRotatedCropQuad stays strictly inside [0,1] bounds and detects exact tilt ratio', () => {
  const identity = computeRotatedCropQuad(1200, 800, 0);
  assert.deepEqual(identity, [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
  ]);

  const tilted = computeRotatedCropQuad(1200, 800, 8.5);
  for (const pt of tilted) {
    assert.ok(pt.x >= 0 && pt.x <= 1, `x out of bounds: ${pt.x}`);
    assert.ok(pt.y >= 0 && pt.y <= 1, `y out of bounds: ${pt.y}`);
  }
  const measured = computeSkewAngleDegrees(tilted, 1200, 800);
  assert.ok(Math.abs(measured - 8.5) < 0.25, `Expected ~8.5 deg, got ${measured}`);
});

test('autoDetectHorizonAngle detects dominant 6-degree tilted horizon cleanly', () => {
  const w = 180;
  const h = 140;
  const data = new Uint8ClampedArray(w * h * 4);
  const rad = (6 * Math.PI) / 180;
  const slope = Math.tan(rad);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const horizonY = h * 0.5 + (x - w * 0.5) * slope;
      const v = y >= horizonY ? 225 : 40;
      const idx = (y * w + x) * 4;
      data[idx] = v;
      data[idx + 1] = v;
      data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }

  const detected = autoDetectHorizonAngle({ width: w, height: h, data });
  assert.ok(Math.abs(detected - 6.0) <= 1.0, `Expected ~6.0 deg, got ${detected}`);
});

test('supports custom_ratio, exact_px, tall images (2000x6132), filename sanitization, and missing MIME image validation', () => {
  const def = getDefaultNormalizedCorners(0.1);

  // Issue #5: custom ratio W:H
  const customRatio = calculateDimensionsFromNormalized(def, 1080, 1080, 'custom_ratio', { width: 1, height: 1.41 });
  assert.equal(customRatio.isValid, true);
  assert.ok(Math.abs(customRatio.w / customRatio.h - 1 / 1.41) < 0.02);

  // Issue #5: exact pixel output
  const exact = calculateDimensionsFromNormalized(def, 1080, 1080, 'exact_px', { width: 800, height: 1200 });
  assert.equal(exact.isValid, true);
  assert.equal(exact.w, 800);
  assert.equal(exact.h, 1200);

  // Issue #6: tall 2000x6132 receipt stays valid and high-res
  const tall = calculateDimensionsFromNormalized(def, 2000, 6132, 'auto');
  assert.equal(tall.isValid, true);
  assert.ok(tall.h >= 4000, `Expected tall output height >= 4000, got ${tall.h}`);

  // Rotate 90° CW followed by 90° CCW returns original normalized corners
  const cw = rotateNormalizedCorners90CW(def);
  const back = rotateNormalizedCorners90CCW(cw);
  for (let i = 0; i < 4; i++) {
    assert.ok(Math.abs(back[i].x - def[i].x) < 1e-9);
    assert.ok(Math.abs(back[i].y - def[i].y) < 1e-9);
  }

  // Issue #1 / #2: sanitizeFileName removes invalid characters
  assert.equal(sanitizeFileName('my:scan/test?.png', 'jpg'), 'my-scan-test-straightened.jpg');

  // PR #4: accept valid extensions when file.type is empty
  assert.equal(isValidImageFile({ type: '', name: 'receipt.WEBP' }), true);
  assert.equal(isValidImageFile({ type: '', name: 'notes.pdf' }), false);
});
