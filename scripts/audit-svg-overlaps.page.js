/**
 * audit-svg-overlaps.page.js — page-side detector, evaluated by agent-browser
 * inside a live lesson page (exact fonts, exact layout).
 *
 * Flags:
 *   TEXT/TEXT   — two <text> glyph bboxes intersecting > 1.5px in both axes
 *   TEXT/PATH   — sampled path geometry entering a text bbox (+1px pad)
 *   TEXT/LINE   — segment crossing a text bbox (+1px pad)
 *   TEXT/CIRCLE — circumference entering a text bbox (unless the circle
 *                 fully encloses that single text — intentional ring)
 *   TEXT/RECT   — rect border entering a text bbox (+1px pad) — catches
 *                 labels spilling out of flowchart boxes
 *   CLIP        — text or geometry escaping the viewBox by > 1.5px
 *   SMUDGE/SELF-HALO — near-white fill + near-white stroke on one <text>:
 *                 the halo only thickens white glyphs until their counters
 *                 fill — the smudged-numbering failure mode (owner
 *                 directive 2026-12-05). Never legal at any size.
 *   TINY/BADGE  — a text enclosed by a circle (a step/list number badge)
 *                 below 10.5 units: numbering digits must read at a glance.
 *   TINY/PILL   — a text inside a rect no taller than 32 units (a chip/
 *                 pill label) below 9.5 units: the house floor for pill text.
 *
 * Returns JSON string: [{svg, cap, W, H, texts, issues:[...]}]
 */
(function () {
  var PAD = 1.0; // near-touch pad for text vs geometry
  var T2T = 1.5; // min intersection for text vs text
  var CLIP = 1.5; // overflow tolerance
  var WHITE = 0.82; // near-white luminance threshold (fill AND stroke)
  var BADGE_FLOOR = 10.5; // min font-size for a circled number badge
  var PILL_FLOOR = 9.5; // min font-size for a chip/pill label
  var PILL_H = 32; // rect height that makes a rect a pill
  var lum = function (c) {
    if (!c || c === 'none') return null;
    var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c);
    return m ? (0.2126 * +m[1] + 0.7152 * +m[2] + 0.0722 * +m[3]) / 255 : null;
  };
  var reports = [];
  var svgs = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); });
  svgs.forEach(function (svg, si) {
    var vb = svg.viewBox && svg.viewBox.baseVal;
    var W = vb && vb.width ? vb.width : 0;
    var H = vb && vb.height ? vb.height : 0;
    var fig = svg.closest('figure');
    var cap = svg.getAttribute('aria-label') || 'svg#' + si;
    var file = fig ? (fig.getAttribute('data-file') || '') : '';
    var lesson = fig ? (fig.getAttribute('data-lesson') || '') : '';

    var texts = [];
    Array.prototype.forEach.call(svg.querySelectorAll('text'), function (t, ti) {
      var b;
      try { b = t.getBBox(); } catch (e) { return; }
      if (!(b.width > 0) || !(b.height > 0)) return;
      var cs;
      try { cs = getComputedStyle(t); } catch (e) { cs = null; }
      var fsAttr = parseFloat(t.getAttribute('font-size'));
      var swAttr = parseFloat(t.getAttribute('stroke-width'));
      texts.push({
        ti: ti,
        s: (t.textContent || '').replace(/\s+/g, ' ').trim(),
        x: b.x, y: b.y, w: b.width, h: b.height,
        halo: t.getAttribute('paint-order') === 'stroke',
        fs: fsAttr > 0 ? fsAttr : (cs ? parseFloat(cs.fontSize) : 0),
        sw: (swAttr >= 0 && t.getAttribute('stroke-width') != null) ? swAttr : (cs ? parseFloat(cs.strokeWidth) || 0 : 0),
        fillLum: cs ? lum(cs.fill) : null,
        strokeLum: cs ? lum(cs.stroke) : null,
        el: t,
      });
    });

    var geoms = [];
    Array.prototype.forEach.call(svg.querySelectorAll('path'), function (p, gi) {
      var L;
      try { L = p.getTotalLength(); } catch (e) { return; }
      if (!(L > 0)) return;
      var n = Math.max(12, Math.ceil(L / 2.5));
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var q = p.getPointAtLength((L * i) / n);
        pts.push([q.x, q.y]);
      }
      geoms.push({ gi: gi, kind: 'path', pts: pts, el: p });
    });
    Array.prototype.forEach.call(svg.querySelectorAll('line'), function (l, gi) {
      var x1 = l.x1.baseVal.value, y1 = l.y1.baseVal.value,
          x2 = l.x2.baseVal.value, y2 = l.y2.baseVal.value;
      var pts = [];
      for (var i = 0; i <= 24; i++) {
        pts.push([x1 + ((x2 - x1) * i) / 24, y1 + ((y2 - y1) * i) / 24]);
      }
      geoms.push({ gi: gi, kind: 'line', pts: pts, el: l });
    });
    Array.prototype.forEach.call(svg.querySelectorAll('circle'), function (c, gi) {
      var cx = c.cx.baseVal.value, cy = c.cy.baseVal.value, r = c.r.baseVal.value;
      var pts = [];
      for (var i = 0; i < 64; i++) {
        var a = (i / 64) * 2 * Math.PI;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      geoms.push({ gi: gi, kind: 'circle', cx: cx, cy: cy, r: r, pts: pts, el: c });
    });
    Array.prototype.forEach.call(svg.querySelectorAll('rect'), function (rc, gi) {
      var x = rc.x.baseVal.value, y = rc.y.baseVal.value,
          w = rc.width.baseVal.value, h = rc.height.baseVal.value;
      var pts = [];
      var i;
      for (i = 0; i <= 24; i++) { pts.push([x + (w * i) / 24, y]); pts.push([x + (w * i) / 24, y + h]); }
      for (i = 0; i <= 12; i++) { pts.push([x, y + (h * i) / 12]); pts.push([x + w, y + (h * i) / 12]); }
      geoms.push({ gi: gi, kind: 'rect', x: x, y: y, w: w, h: h, pts: pts, el: rc });
    });
    Array.prototype.forEach.call(svg.querySelectorAll('ellipse'), function (el, gi) {
      var cx = el.cx.baseVal.value, cy = el.cy.baseVal.value,
          rx = el.rx.baseVal.value, ry = el.ry.baseVal.value;
      var pts = [];
      for (var i = 0; i < 72; i++) {
        var a = (i / 72) * 2 * Math.PI;
        pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
      }
      geoms.push({ gi: gi, kind: 'ellipse', pts: pts, el: el });
    });
    var samplePoly = function (el, kind) {
      var raw = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
      var vs = [];
      for (var i = 0; i + 1 < raw.length; i += 2) vs.push([raw[i], raw[i + 1]]);
      var pts = [];
      for (var s = 0; s < vs.length - 1; s++) {
        var ax = vs[s][0], ay = vs[s][1], bx = vs[s + 1][0], by = vs[s + 1][1];
        var n = Math.max(6, Math.ceil(Math.hypot(bx - ax, by - ay) / 2.5));
        for (var k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
      }
      if (vs.length) pts.push(vs[vs.length - 1]);
      geoms.push({ gi: geoms.length, kind: kind, pts: pts, el: el });
    };
    Array.prototype.forEach.call(svg.querySelectorAll('polygon'), function (el) { samplePoly(el, 'polygon'); });
    Array.prototype.forEach.call(svg.querySelectorAll('polyline'), function (el) { samplePoly(el, 'polyline'); });

    var issues = [];

    // 1. text vs text
    for (var a = 0; a < texts.length; a++) {
      for (var b = a + 1; b < texts.length; b++) {
        var A = texts[a], B = texts[b];
        var ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
        var oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
        if (ox > T2T && oy > T2T) {
          issues.push({
            type: 'TEXT/TEXT',
            a: A.s, b: B.s,
            aAt: [Math.round(A.x), Math.round(A.y), Math.round(A.w), Math.round(A.h)],
            bAt: [Math.round(B.x), Math.round(B.y), Math.round(B.w), Math.round(B.h)],
            ov: [Math.round(ox * 10) / 10, Math.round(oy * 10) / 10],
          });
        }
      }
    }

    // 2. text vs geometry
    texts.forEach(function (T) {
      geoms.forEach(function (G) {
        // A white paint-order halo interrupts any geometry drawn BEFORE the
        // text, so the label is visually clean even where a grid line or
        // edge passes behind it. Only geometry painted on top of a haloed
        // label is a real collision.
        if (T.halo && G.el && (T.el.compareDocumentPosition(G.el) & Node.DOCUMENT_POSITION_PRECEDING)) return;
        if (G.kind === 'circle') {
          // intentional ring: circle fully encloses this text
          var enc =
            T.x >= G.cx - G.r + 1 && T.x + T.w <= G.cx + G.r - 1 &&
            T.y >= G.cy - G.r + 1 && T.y + T.h <= G.cy + G.r - 1;
          if (enc) return;
        }
        if (G.kind === 'rect') {
          // intentional box: text fully inside rect
          var inside = T.x >= G.x - 1 && T.x + T.w <= G.x + G.w + 1 &&
                       T.y >= G.y - 1 && T.y + T.h <= G.y + G.h + 1;
          if (inside) return;
        }
        var l = T.x - PAD, r = T.x + T.w + PAD, t = T.y - PAD, bt = T.y + T.h + PAD;
        var hit = null;
        for (var k = 0; k < G.pts.length; k++) {
          var px = G.pts[k][0], py = G.pts[k][1];
          if (px >= l && px <= r && py >= t && py <= bt) { hit = [px, py]; break; }
        }
        if (hit) {
          // A short line whose ENDPOINTS both lie outside the text box but
          // which passes through it is a strikethrough (borrow notation),
          // not a collision — the factor-tree bug had endpoints INSIDE.
          if (G.kind === 'line') {
            var e1 = G.pts[0], e2 = G.pts[G.pts.length - 1];
            var outside = function (p) {
              return p[0] < T.x - 2 || p[0] > T.x + T.w + 2 || p[1] < T.y - 2 || p[1] > T.y + T.h + 2;
            };
            if (outside(e1) && outside(e2)) return; // intentional strike
          }
          issues.push({
            type: 'TEXT/' + G.kind.toUpperCase(),
            a: T.s, g: G.kind + '#' + G.gi,
            aAt: [Math.round(T.x), Math.round(T.y), Math.round(T.w), Math.round(T.h)],
            at: [Math.round(hit[0]), Math.round(hit[1])],
          });
        }
      });
    });

    // 3. viewBox overflow (respects a non-zero viewBox minX/minY — 13
    // authored figures legitimately open at negative x)
    if (W && H) {
      var L = vb.x || 0, T0 = vb.y || 0, R = L + W, B = T0 + H;
      texts.forEach(function (T) {
        if (T.el && T.el.closest('g[clip-path]')) return;
        if (T.x < L - CLIP || T.y < T0 - CLIP || T.x + T.w > R + CLIP || T.y + T.h > B + CLIP) {
          issues.push({
            type: 'CLIP/text',
            a: T.s,
            aAt: [Math.round(T.x), Math.round(T.y), Math.round(T.w), Math.round(T.h)],
            vb: [L, T0, W, H],
          });
        }
      });
      geoms.forEach(function (G) {
        if (G.el && G.el.closest('g[clip-path]')) return;
        var out = null;
        for (var k = 0; k < G.pts.length; k++) {
          var px = G.pts[k][0], py = G.pts[k][1];
          if (px < L - CLIP || py < T0 - CLIP || px > R + CLIP || py > B + CLIP) { out = [px, py]; break; }
        }
        if (out) {
          issues.push({ type: 'CLIP/' + G.kind, g: G.kind + '#' + G.gi, at: [Math.round(out[0]), Math.round(out[1])], vb: [L, T0, W, H] });
        }
      });
    }

    // 4. numbering/label legibility — the 2026-12-05 owner directive:
    // "the visibility of listing numbering in svg is not good — fix such
    // issues ... and update the audit cron job checks so future runs catch
    // or fix such things". Three machine-checkable failure modes:
    texts.forEach(function (T) {
      var at = [Math.round(T.x), Math.round(T.y), Math.round(T.w), Math.round(T.h)];
      // 4a. white-on-white self-halo — the smudged-number failure
      if (T.fillLum !== null && T.fillLum >= WHITE && T.strokeLum !== null && T.strokeLum >= WHITE && T.sw >= 1.2) {
        issues.push({ type: 'SMUDGE/SELF-HALO', a: T.s, aAt: at, fs: Math.round(T.fs * 10) / 10, sw: T.sw, note: 'white fill + white halo thickens glyphs until counters fill — drop the halo or plate the label in dark ink' });
      }
      // 4b. circled number badges below the badge floor
      if (T.fs > 0 && T.fs < BADGE_FLOOR) {
        geoms.forEach(function (G) {
          if (G.kind !== 'circle') return;
          if (T.x >= G.cx - G.r + 1 && T.x + T.w <= G.cx + G.r - 1 &&
              T.y >= G.cy - G.r + 1 && T.y + T.h <= G.cy + G.r - 1) {
            issues.push({ type: 'TINY/BADGE', a: T.s, aAt: at, fs: Math.round(T.fs * 10) / 10, note: 'number badge text below ' + BADGE_FLOOR + ' — the digit must read at a glance' });
          }
        });
      }
      // 4c. chip/pill labels below the pill floor
      if (T.fs > 0 && T.fs < PILL_FLOOR) {
        geoms.forEach(function (G) {
          if (G.kind !== 'rect' || G.h > PILL_H) return;
          if (T.x >= G.x - 1 && T.x + T.w <= G.x + G.w + 1 &&
              T.y >= G.y - 1 && T.y + T.h <= G.y + G.h + 1) {
            issues.push({ type: 'TINY/PILL', a: T.s, aAt: at, fs: Math.round(T.fs * 10) / 10, note: 'chip/pill label below ' + PILL_FLOOR + ' — enlarge the label (and compute the pill width from it)' });
          }
        });
      }
    });

    reports.push({ svg: si, cap: cap, file: file, lesson: lesson, W: W, H: H, texts: texts.length, issues: issues });
  });
  return JSON.stringify(reports);
})()
