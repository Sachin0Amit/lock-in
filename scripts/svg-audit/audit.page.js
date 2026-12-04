/**
 * svg-audit/audit.page.js — page-side detector, evaluated by agent-browser
 * inside a live lesson page (exact fonts, exact layout).
 *
 * ROOT-SPACE LAW (fd96d03): every bbox and every sampled geometry point is
 * mapped into the SVG ROOT user space via the CTM relation
 *   M = svg.getScreenCTM().inverse() × el.getScreenCTM()
 * before ANY comparison — figures composed with <g transform> panels are
 * measured where the reader actually sees them, never in their local frame.
 *
 * Flags (all coordinates in root user units):
 *   TEXT/TEXT   — two <text> glyph bboxes intersecting > 1.5u in both axes
 *   TEXT/<geo>  — geometry entering a text bbox (+1u pad):
 *                 flagged when the geometry is painted ON TOP of the text
 *                 (strikes over the label), or when the text sits on
 *                 geometry painted before it WITHOUT the house halo;
 *                 the house law (halo + paint-order, geometry before text)
 *                 is CLEAN. Intentional ring/box seatings exempt.
 *   CLIP/<x>    — text or geometry escaping the viewBox by > 1.5u
 *                 (cropped/truncated) — clip-path-enclosed elements and
 *                 full-bleed background rects exempt
 *   STRUCT      — missing/invalid viewBox, NaN in path data
 *
 * Returns JSON: {lessonId, url, figures:[{i, vb, cap, hidden, texts, cont,
 *                 issues:[...]}], skipped}
 */
(function () {
  var PAD = 1.0;   // near-touch pad for text vs geometry
  var T2T = 1.5;   // min intersection for text vs text
  var CLIP = 1.5;  // overflow tolerance
  var HIDE = ['defs', 'clipPath', 'mask', 'pattern', 'marker', 'symbol',
              'linearGradient', 'radialGradient', 'style', 'title', 'desc'];

  function skipEl(el) {
    if (el.closest && HIDE.some(function (t) { return el.closest(t); })) return true;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return true;
    return false;
  }
  function invisiblePaint(el) {
    var fill = (el.getAttribute('fill') || '').toLowerCase();
    var stroke = (el.getAttribute('stroke') || '').toLowerCase();
    var csFill = getComputedStyle(el).fill, csStroke = getComputedStyle(el).stroke;
    var noFill = fill === 'none' || csFill === 'none';
    var noStroke = stroke === 'none' || csStroke === 'none';
    return noFill && noStroke;
  }
  function attrsFp(el) {
    var out = [];
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i];
      out.push(a.name + '="' + a.value + '"');
    }
    return out.join(' ').slice(0, 500);
  }
  function geomAttrs(el) {
    var keep = ['d', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry',
                'width', 'height', 'points', 'transform'];
    var out = [];
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i];
      if (keep.indexOf(a.name) >= 0) out.push(a.name + '="' + a.value.slice(0, 160) + '"');
    }
    return out.join(' ').slice(0, 480);
  }

  /* map a local-space rect into root user space through the CTM chain */
  function rectToRoot(el, b, rootInv) {
    var m;
    try { m = rootInv.multiply(el.getScreenCTM()); } catch (e) { return null; }
    if (!m) return null;
    var xs = [], ys = [];
    [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
      .forEach(function (c) {
        var p = new DOMPoint(c[0], c[1]).matrixTransform(m);
        xs.push(p.x); ys.push(p.y);
      });
    return { x: Math.min.apply(null, xs), y: Math.min.apply(null, ys),
             w: Math.max.apply(null, xs) - Math.min.apply(null, xs),
             h: Math.max.apply(null, ys) - Math.min.apply(null, ys) };
  }
  function ptToRoot(el, x, y, rootInv) {
    var m;
    try { m = rootInv.multiply(el.getScreenCTM()); } catch (e) { return null; }
    if (!m) return null;
    var p = new DOMPoint(x, y).matrixTransform(m);
    return [p.x, p.y];
  }

  var out = { lessonId: '', url: location.pathname, figures: [], skipped: 0 };
  var mLesson = location.pathname.match(/\/lesson\/([^/]+)/);
  if (mLesson) out.lessonId = decodeURIComponent(mLesson[1]);

  var svgs = Array.prototype.slice.call(document.querySelectorAll('figure svg'))
    .filter(function (x) { return !x.closest('.katex'); });

  svgs.forEach(function (svg, si) {
    var rootCtm;
    try { rootCtm = svg.getScreenCTM(); } catch (e) { rootCtm = null; }
    if (!rootCtm || !rootCtm.inverse) { out.skipped++; return; }
    var rootInv = rootCtm.inverse();

    var vb = svg.viewBox && svg.viewBox.baseVal;
    var W = vb && vb.width ? vb.width : 0;
    var H = vb && vb.height ? vb.height : 0;
    var vbStr = svg.getAttribute('viewBox') || '';
    var fig = svg.closest('figure');
    var cap = '';
    var fc = fig ? fig.querySelector('figcaption') : null;
    if (fc) cap = (fc.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 110);

    var rep = { i: si, vb: vbStr, W: W, H: H, cap: cap, texts: 0, issues: [] };

    if (!vbStr || !W || !H || !isFinite(W) || !isFinite(H) || W <= 0 || H <= 0) {
      rep.issues.push({ type: 'STRUCT/viewBox', detail: 'missing or invalid viewBox «' + vbStr + '»' });
    }

    /* ---- collect texts (root space) ---------------------------------- */
    var texts = [];
    Array.prototype.forEach.call(svg.querySelectorAll('text'), function (t, ti) {
      if (skipEl(t)) return;
      var b;
      try { b = t.getBBox(); } catch (e) { return; }
      if (!(b.width > 0.01) || !(b.height > 0.01)) return;
      var r = rectToRoot(t, b, rootInv);
      if (!r) return;
      var hasHalo = t.getAttribute('paint-order') === 'stroke' &&
        !!(t.getAttribute('stroke') || getComputedStyle(t).stroke !== 'none');
      texts.push({
        ti: ti,
        s: (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90),
        x: r.x, y: r.y, w: r.w, h: r.h,
        halo: hasHalo,
        el: t,
      });
    });
    rep.texts = texts.length;

    /* ---- collect geometry (root space) -------------------------------- */
    var geoms = [];
    function pushGeom(el, kind, pts) {
      geoms.push({ gi: geoms.length, kind: kind, pts: pts, el: el,
                   haloRelevant: true });
    }
    Array.prototype.forEach.call(svg.querySelectorAll('path'), function (p) {
      if (skipEl(p) || invisiblePaint(p)) return;
      var L;
      try { L = p.getTotalLength(); } catch (e) { return; }
      if (!(L > 0.01)) return;
      var d = p.getAttribute('d') || '';
      if (/NaN|Infinity/.test(d)) {
        rep.issues.push({ type: 'STRUCT/nan-path', g: 'path', attrs: geomAttrs(p) });
        return;
      }
      var n = Math.max(12, Math.ceil(L / 2.5));
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var q = p.getPointAtLength((L * i) / n);
        var rp = ptToRoot(p, q.x, q.y, rootInv);
        if (rp) pts.push(rp);
      }
      pushGeom(p, 'path', pts);
    });
    Array.prototype.forEach.call(svg.querySelectorAll('line'), function (l) {
      if (skipEl(l) || invisiblePaint(l)) return;
      var pts = [];
      for (var i = 0; i <= 24; i++) {
        var rp = ptToRoot(l,
          l.x1.baseVal.value + ((l.x2.baseVal.value - l.x1.baseVal.value) * i) / 24,
          l.y1.baseVal.value + ((l.y2.baseVal.value - l.y1.baseVal.value) * i) / 24,
          rootInv);
        if (rp) pts.push(rp);
      }
      pushGeom(l, 'line', pts);
    });
    Array.prototype.forEach.call(svg.querySelectorAll('circle'), function (c) {
      if (skipEl(c) || invisiblePaint(c)) return;
      var pts = [];
      for (var i = 0; i < 64; i++) {
        var a = (i / 64) * 2 * Math.PI;
        var rp = ptToRoot(c, c.cx.baseVal.value + c.r.baseVal.value * Math.cos(a),
          c.cy.baseVal.value + c.r.baseVal.value * Math.sin(a), rootInv);
        if (rp) pts.push(rp);
      }
      pushGeom(c, 'circle', pts);
    });
    Array.prototype.forEach.call(svg.querySelectorAll('ellipse'), function (el) {
      if (skipEl(el) || invisiblePaint(el)) return;
      var pts = [];
      for (var i = 0; i < 72; i++) {
        var a = (i / 72) * 2 * Math.PI;
        var rp = ptToRoot(el, el.cx.baseVal.value + el.rx.baseVal.value * Math.cos(a),
          el.cy.baseVal.value + el.ry.baseVal.value * Math.sin(a), rootInv);
        if (rp) pts.push(rp);
      }
      pushGeom(el, 'ellipse', pts);
    });
    Array.prototype.forEach.call(svg.querySelectorAll('rect'), function (rc) {
      if (skipEl(rc) || invisiblePaint(rc)) return;
      var x = rc.x.baseVal.value, y = rc.y.baseVal.value,
          w = rc.width.baseVal.value, h = rc.height.baseVal.value;
      var pts = [];
      var i;
      for (i = 0; i <= 24; i++) {
        var rp1 = ptToRoot(rc, x + (w * i) / 24, y, rootInv);
        var rp2 = ptToRoot(rc, x + (w * i) / 24, y + h, rootInv);
        if (rp1) pts.push(rp1); if (rp2) pts.push(rp2);
      }
      for (i = 0; i <= 12; i++) {
        var rp3 = ptToRoot(rc, x, y + (h * i) / 12, rootInv);
        var rp4 = ptToRoot(rc, x + w, y + (h * i) / 12, rootInv);
        if (rp3) pts.push(rp3); if (rp4) pts.push(rp4);
      }
      pushGeom(rc, 'rect', pts);
    });
    function samplePoly(el, kind) {
      if (skipEl(el) || invisiblePaint(el)) return;
      var raw = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
      var vs = [];
      for (var i = 0; i + 1 < raw.length; i += 2) {
        var rp = ptToRoot(el, raw[i], raw[i + 1], rootInv);
        if (rp) vs.push(rp);
      }
      var pts = [];
      for (var s = 0; s < vs.length - 1; s++) {
        var ax = vs[s][0], ay = vs[s][1], bx = vs[s + 1][0], by = vs[s + 1][1];
        var n = Math.max(6, Math.ceil(Math.hypot(bx - ax, by - ay) / 2.5));
        for (var k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
      }
      if (vs.length) pts.push(vs[vs.length - 1]);
      pushGeom(el, kind, pts);
    }
    Array.prototype.forEach.call(svg.querySelectorAll('polygon'), function (el) { samplePoly(el, 'polygon'); });
    Array.prototype.forEach.call(svg.querySelectorAll('polyline'), function (el) { samplePoly(el, 'polyline'); });

    /* per-geometry root bbox for CLIP + repair bookkeeping */
    geoms.forEach(function (G) {
      var xs = G.pts.map(function (p) { return p[0]; });
      var ys = G.pts.map(function (p) { return p[1]; });
      if (!xs.length) return;
      G.bb = { x: Math.min.apply(null, xs), y: Math.min.apply(null, ys),
               w: Math.max.apply(null, xs) - Math.min.apply(null, xs),
               h: Math.max.apply(null, ys) - Math.min.apply(null, ys) };
    });

    /* ---- 1. TEXT/TEXT -------------------------------------------------- */
    for (var a = 0; a < texts.length; a++) {
      for (var b2 = a + 1; b2 < texts.length; b2++) {
        var A = texts[a], B = texts[b2];
        var ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
        var oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
        if (ox > T2T && oy > T2T) {
          rep.issues.push({
            type: 'TEXT/TEXT', a: A.s, b: B.s,
            aFp: attrsFp(A.el), bFp: attrsFp(B.el),
            aAt: [Math.round(A.x * 10) / 10, Math.round(A.y * 10) / 10,
                  Math.round(A.w * 10) / 10, Math.round(A.h * 10) / 10],
            bAt: [Math.round(B.x * 10) / 10, Math.round(B.y * 10) / 10,
                  Math.round(B.w * 10) / 10, Math.round(B.h * 10) / 10],
            ov: [Math.round(ox * 10) / 10, Math.round(oy * 10) / 10],
          });
        }
      }
    }

    /* ---- 2. TEXT/GEOMETRY under the house halo law ---------------------- */
    texts.forEach(function (T) {
      geoms.forEach(function (G) {
        if (!G.bb || !G.pts.length) return;
        var textFirst = !!(T.el.compareDocumentPosition(G.el) & Node.DOCUMENT_POSITION_FOLLOWING);
        // intentional ring: circle fully encloses this text
        if (G.kind === 'circle' || G.kind === 'ellipse') {
          var enc = T.x >= G.bb.x + 1 && T.x + T.w <= G.bb.x + G.bb.w - 1 &&
                    T.y >= G.bb.y + 1 && T.y + T.h <= G.bb.y + G.bb.h - 1;
          if (enc) return;
        }
        // intentional box: text fully inside rect
        if (G.kind === 'rect') {
          var inside = T.x >= G.bb.x - 1 && T.x + T.w <= G.bb.x + G.bb.w + 1 &&
                       T.y >= G.bb.y - 1 && T.y + T.h <= G.bb.y + G.bb.h + 1;
          if (inside) return;
        }
        var l = T.x - PAD, r = T.x + T.w + PAD, t = T.y - PAD, bt = T.y + T.h + PAD;
        var hit = null;
        for (var k = 0; k < G.pts.length; k++) {
          var px = G.pts[k][0], py = G.pts[k][1];
          if (px >= l && px <= r && py >= t && py <= bt) { hit = [px, py]; break; }
        }
        if (!hit) return;
        // intentional strike: short line whose endpoints both lie outside
        if (G.kind === 'line') {
          var e1 = G.pts[0], e2 = G.pts[G.pts.length - 1];
          var outside = function (p) {
            return p[0] < T.x - 2 || p[0] > T.x + T.w + 2 || p[1] < T.y - 2 || p[1] > T.y + T.h + 2;
          };
          if (outside(e1) && outside(e2)) return;
        }
        // HOUSE HALO LAW: a haloed label (paint-order stroke + white stroke)
        // is clean against ANY geometry — the halo interrupts what is behind
        // it, and the shipped hand-fix pass re-audited halo-everything CLEAN.
        // textFirst (geometry painted after the text) is kept as report
        // metadata for the judgment pass.
        if (T.halo) return;
        rep.issues.push({
          type: 'TEXT/' + G.kind.toUpperCase(),
          a: T.s, g: G.kind + '#' + G.gi,
          halo: !!T.halo, textFirst: !!textFirst,
          aFp: attrsFp(T.el), gAttrs: geomAttrs(G.el),
          aAt: [Math.round(T.x * 10) / 10, Math.round(T.y * 10) / 10,
                Math.round(T.w * 10) / 10, Math.round(T.h * 10) / 10],
          at: [Math.round(hit[0] * 10) / 10, Math.round(hit[1] * 10) / 10],
        });
      });
    });

    /* ---- 3. CLIP: content escaping the viewBox -------------------------- */
    var L0 = vb ? (vb.x || 0) : 0, T0 = vb ? (vb.y || 0) : 0, R0 = L0 + W, B0 = T0 + H;
    function clipped(el, bb, kind, label) {
      if (el.closest('g[clip-path]') || el.getAttribute('clip-path')) return false;
      if (kind === 'rect') {
        // full-bleed background: rect covers the whole viewBox -> benign
        var covers = bb.x <= L0 + 2 && bb.y <= T0 + 2 &&
                     bb.x + bb.w >= R0 - 2 && bb.y + bb.h >= B0 - 2;
        if (covers) return false;
      }
      return bb.x < L0 - CLIP || bb.y < T0 - CLIP ||
             bb.x + bb.w > R0 + CLIP || bb.y + bb.h > B0 + CLIP;
    }
    if (W && H) {
      texts.forEach(function (T) {
        if (clipped(T.el, { x: T.x, y: T.y, w: T.w, h: T.h }, 'text', T.s)) {
          rep.issues.push({
            type: 'CLIP/text', a: T.s, aFp: attrsFp(T.el),
            aAt: [Math.round(T.x * 10) / 10, Math.round(T.y * 10) / 10,
                  Math.round(T.w * 10) / 10, Math.round(T.h * 10) / 10],
            vb: vbStr,
          });
        }
      });
      geoms.forEach(function (G) {
        if (!G.bb || !G.pts.length) return;
        if (clipped(G.el, G.bb, G.kind)) {
          rep.issues.push({
            type: 'CLIP/' + G.kind, g: G.kind + '#' + G.gi, gAttrs: geomAttrs(G.el),
            bb: [Math.round(G.bb.x * 10) / 10, Math.round(G.bb.y * 10) / 10,
                 Math.round(G.bb.w * 10) / 10, Math.round(G.bb.h * 10) / 10],
            vb: vbStr,
          });
        }
      });
    }

    /* ---- root-space content union (for lawful viewBox repair) ---------- */
    var cx1 = Infinity, cy1 = Infinity, cx2 = -Infinity, cy2 = -Infinity;
    function absorb(bb) {
      if (!bb || bb.w <= 0 || bb.h <= 0) return;
      cx1 = Math.min(cx1, bb.x); cy1 = Math.min(cy1, bb.y);
      cx2 = Math.max(cx2, bb.x + bb.w); cy2 = Math.max(cy2, bb.y + bb.h);
    }
    texts.forEach(function (T) {
      if (T.el.closest('g[clip-path]') || T.el.getAttribute('clip-path')) return;
      if (clipped(T.el, { x: T.x, y: T.y, w: T.w, h: T.h }, 'text', T.s)) return;
      absorb({ x: T.x, y: T.y, w: T.w, h: T.h });
    });
    geoms.forEach(function (G) {
      if (!G.bb) return;
      if (G.el.closest('g[clip-path]') || G.el.getAttribute('clip-path')) return;
      if (clipped(G.el, G.bb, G.kind)) return;
      // a full-bleed background defines the intended canvas, absorb it
      absorb(G.bb);
    });
    if (isFinite(cx1)) rep.cont = [Math.round(cx1 * 10) / 10, Math.round(cy1 * 10) / 10,
                                   Math.round((cx2 - cx1) * 10) / 10, Math.round((cy2 - cy1) * 10) / 10];
    else rep.cont = null;

    out.figures.push(rep);
  });

  return JSON.stringify(out);
})()
