// e2e-fm-21.page.js — figures-lane run 4 E2E for FM lesson 2.1
// (fm-addition-carrying): 4 body figures + merging-flocks raster at load,
// KaTeX renders, quiz interactive (intended 0/1/2/1/2), 8 solutions expand
// to mount 5 solution SVGs, no horizontal overflow at the current viewport.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

/* figures */
var figs = document.querySelectorAll('figure svg');
r.figureCount = figs.length;
var hops = null, board = null, seatmap = null, ripple = null;
Array.prototype.forEach.call(figs, function (s) {
  var vb = s.getAttribute('viewBox') || '';
  if (vb === '0 0 760 240') hops = s;
  if (vb === '0 0 760 250') board = s;
  if (vb === '0 0 760 290') { if (!seatmap) seatmap = s; else ripple = s; }
});
r.hasHops = !!hops;
r.hasBoard = !!board;
r.hasSeatmap = !!seatmap;
r.hasRipple = !!ripple;

/* the merging-flocks raster (Pass B) — body-level, present at load */
var limgs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body img'));
r.rasterSrc = limgs.map(function (i) { return i.getAttribute('src') || ''; }).join('|');
r.rasterLoaded = limgs.some(function (i) {
  return /fm-2-1-merging-flocks\.webp/.test(i.getAttribute('src') || '') && i.complete && i.naturalWidth > 0;
});
if (hops) {
  r.hopsLines = hops.querySelectorAll('line').length; // 2 axes + 20 ticks = 22
  r.hopsCircles = hops.querySelectorAll('circle').length; // starts 2 + landings 2 = 4
  r.hopStarts = Array.prototype.slice.call(hops.querySelectorAll('circle'))
    .filter(function (c) { return c.getAttribute('r') === '5'; })
    .map(function (c) { return c.getAttribute('cx'); }).join(','); // '340,270'
  r.hopLanding = Array.prototype.slice.call(hops.querySelectorAll('circle'))
    .filter(function (c) { return c.getAttribute('r') === '7'; })
    .map(function (c) { return c.getAttribute('cx'); }).join(','); // '550,550'
  r.hopsAria = (hops.getAttribute('aria-label') || '').length > 40;
}
if (board) {
  r.boardCounters = board.querySelectorAll('circle').length; // 10 filled + dashed landing + carried = 12
  r.boardFilled = board.querySelectorAll('g[fill="#d97706"] circle').length; // 10 (fill inherited from the group)
  r.boardAria = (board.getAttribute('aria-label') || '').length > 40;
}
if (seatmap) {
  r.seatSumDigits = Array.prototype.slice.call(seatmap.querySelectorAll('text'))
    .filter(function (t) { return (t.getAttribute('fill') || '') === '#ea580c'; })
    .map(function (t) { return t.textContent; }).join(''); // 'each carry = 1' pieces + 7353 -> filter by y instead
  r.seatResult = Array.prototype.slice.call(seatmap.querySelectorAll('text'))
    .filter(function (t) { return t.getAttribute('y') === '252'; })
    .map(function (t) { return t.textContent; }).join(''); // '7353'
  r.seatAria = (seatmap.getAttribute('aria-label') || '').length > 40;
}
if (ripple) {
  r.rippleResult = Array.prototype.slice.call(ripple.querySelectorAll('text'))
    .filter(function (t) { return t.getAttribute('y') === '252'; })
    .map(function (t) { return t.textContent; }).join(''); // '1000'
  r.rippleNewSeat = Array.prototype.slice.call(ripple.querySelectorAll('rect'))
    .filter(function (x) { return (x.getAttribute('stroke') || '') === '#0d9488'; }).length; // 1 dashed new-seat cell
  r.rippleAria = (ripple.getAttribute('aria-label') || '').length > 40;
}

/* KaTeX */
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\$/g) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text'))
  .filter(function (t) { return /\$/.test(t.textContent || ''); }).length;

/* quiz — click intended answers 0/1/2/1/2 */
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section'))
  .find(function (s) { return /CHECK YOURSELF/i.test((s.querySelector('header') || {}).textContent || ''); });
var clicked = 0;
if (quizSection) {
  var allButtons = Array.prototype.slice.call(quizSection.querySelectorAll('button'))
    .filter(function (b) { return !/retake/i.test(b.textContent || ''); });
  var groups = {};
  Array.prototype.forEach.call(allButtons, function (b) {
    var wrap = b.closest('div.px-5');
    var key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div.px-5'), wrap);
    (groups[key] = groups[key] || []).push(b);
  });
  var intended = [0, 1, 2, 1, 2];
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
    var btns = groups[k];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;

/* exercises — expand all solutions, THEN count figures (solution SVGs
   mount on expansion; the body's 4 figures exist at load) */
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });

/* layout integrity at this viewport */
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
r.hOverflow = r.docScrollW > r.innerWidth;
r.crashText = /Application error|Internal Server Error/i.test(document.body.textContent);

JSON.stringify(r);
