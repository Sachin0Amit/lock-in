/**
 * dm_svg_severity.page.js — severity classifier for the DM SVG audit.
 * Same collection rules as audit-svg-overlaps.page.js, but returns MAGNITUDES:
 *   CLIP  — how far the text bbox extends past each viewBox edge (px)
 *   RECT  — spill depth of text bbox past the crossed rect border
 *   T2T   — text/text overlap area magnitude
 *   TINY  — (floor - fontSize) for pill/badge texts
 * A figure is REAL if any magnitude >= TH, else BENIGN (geometry under
 * opaque shapes drawn later, borderline 1-2px crossings).
 * Returns JSON string: [{svg, cap, W, H, real: n, benign: n, items: [...]}]
 */
(function () {
  var PAD = 1.0, T2T = 1.5, CLIP = 1.5;
  var REAL_CLIP = 3.0;   // text cut off by >3px is visibly clipped
  var REAL_T2T = 4.0;    // overlap >4px in both axes is a visible collision
  var PILL_FLOOR = 9.5, BADGE_FLOOR = 10.5, PILL_H = 32;
  var REAL_TINY = 1.6;   // more than 1.6px under floor = legibility defect
  var reports = [];
  var svgs = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); });
  svgs.forEach(function (svg, si) {
    var vb = svg.viewBox && svg.viewBox.baseVal;
    var W = vb ? vb.width : 0, H = vb ? vb.height : 0, MX = vb ? vb.x : 0, MY = vb ? vb.y : 0;
    var fig = svg.closest('figure');
    var cap = svg.getAttribute('aria-label') || ('svg#' + si);
    var items = [];
    var texts = [];
    Array.prototype.forEach.call(svg.querySelectorAll('text'), function (t, ti) {
      var b; try { b = t.getBBox(); } catch (e) { return; }
      if (!(b.width > 0) || !(b.height > 0)) return;
      var cs = null; try { cs = getComputedStyle(t); } catch (e) {}
      texts.push({ ti: ti, s: (t.textContent || '').replace(/\s+/g, ' ').trim(), x: b.x, y: b.y, w: b.width, h: b.height, el: t,
        fs: parseFloat(t.getAttribute('font-size')) || (cs ? parseFloat(cs.fontSize) : 0),
        halo: t.getAttribute('paint-order') === 'stroke' });
    });
    // CLIP magnitudes
    texts.forEach(function (T) {
      var dL = MX - T.x, dR = (T.x + T.w) - (MX + W), dT = MY - T.y, dB = (T.y + T.h) - (MY + H);
      var worst = Math.max(dL, dR, dT, dB);
      if (worst > CLIP) {
        var side = dL === worst ? 'left' : dR === worst ? 'right' : dT === worst ? 'top' : 'bottom';
        items.push({ type: 'CLIP', mag: Math.round(worst * 10) / 10, side: side, a: T.s.slice(0, 70) });
      }
    });
    // rect geometries for spill depth
    var rects = [];
    Array.prototype.forEach.call(svg.querySelectorAll('rect'), function (rc) {
      rects.push({ x: rc.x.baseVal.value, y: rc.y.baseVal.value, w: rc.width.baseVal.value, h: rc.height.baseVal.value, el: rc });
    });
    texts.forEach(function (T) {
      var l = T.x - PAD, r = T.x + T.w + PAD, t = T.y - PAD, bt = T.y + T.h + PAD;
      rects.forEach(function (G) {
        var inside = T.x >= G.x - 1 && T.x + T.w <= G.x + G.w + 1 && T.y >= G.y - 1 && T.y + T.h <= G.y + G.h + 1;
        if (inside) return;
        // does the text bbox cross the rect border?
        var crossX = !(r < G.x || l > G.x + G.w), crossY = !(bt < G.y || t > G.y + G.h);
        if (!crossX || !crossY) return;
        // text overlaps rect at all?
        var ox = Math.min(r, G.x + G.w) - Math.max(l, G.x), oy = Math.min(bt, G.y + G.h) - Math.max(t, G.y);
        if (ox <= 0 || oy <= 0) return;
        // spill: how far text extends beyond rect on each side
        var spill = Math.max(G.x - T.x, (T.x + T.w) - (G.x + G.w), G.y - T.y, (T.y + T.h) - (G.y + G.h));
        if (spill > 0) items.push({ type: 'RECT', mag: Math.round(spill * 10) / 10, a: T.s.slice(0, 70) });
      });
    });
    // text/text overlap magnitude
    for (var a = 0; a < texts.length; a++) for (var b = a + 1; b < texts.length; b++) {
      var A = texts[a], B = texts[b];
      var ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
      var oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
      if (ox > T2T && oy > T2T) items.push({ type: 'T2T', mag: Math.round(Math.min(ox, oy) * 10) / 10, a: A.s.slice(0, 50), b: B.s.slice(0, 50) });
    }
    // tiny pill/badge text
    texts.forEach(function (T) {
      if (!T.fs) return;
      var floor = null;
      if (T.fs < PILL_FLOOR) floor = PILL_FLOOR;
      if (T.fs < BADGE_FLOOR) {
        // badge = digit(s) inside a small circle
        var short = T.s.length <= 3;
        if (short && T.fs >= PILL_FLOOR) floor = BADGE_FLOOR;
      }
      if (floor !== null && T.fs < floor - REAL_TINY + 0.01 && T.fs < floor) {
        var def = floor - T.fs;
        if (def > REAL_TINY) items.push({ type: 'TINY', mag: Math.round(def * 10) / 10, fs: T.fs, a: T.s.slice(0, 40) });
      }
    });
    var real = items.filter(function (i) {
      if (i.type === 'CLIP') return i.mag >= REAL_CLIP;
      if (i.type === 'T2T') return i.mag >= REAL_T2T;
      if (i.type === 'RECT') return i.mag >= REAL_CLIP;
      if (i.type === 'TINY') return true;
      return false;
    });
    var benign = items.length - real.length;
    reports.push({ svg: si, cap: cap, W: W, H: H, real: real.length, benign: benign, items: items });
  });
  return JSON.stringify(reports);
})()
