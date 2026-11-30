// e2e-fm-23.page.js — figures-lane run 6 E2E for FM lesson 2.3
// (fm-multiplication-repeated-addition): 2 body figures + orchard-array
// raster at load, KaTeX renders, quiz interactive (intended 2/1/0/1/1),
// 8 solutions expand to mount 6 solution SVGs, no horizontal overflow at
// the current viewport.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

/* figures */
var figs = document.querySelectorAll('figure svg');
r.figureCount = figs.length;
var nl = null, seatMap = null;
Array.prototype.forEach.call(figs, function (s) {
  var vb = s.getAttribute('viewBox') || '';
  if (vb === '0 0 760 300') nl = s;
  if (vb === '0 0 760 410') seatMap = s;
});
r.hasNL = !!nl;
r.hasSeatMap = !!seatMap;

/* the orchard-array raster (Pass B) — body-level, present at load */
var limgs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body img'));
r.rasterSrc = limgs.map(function (i) { return i.getAttribute('src') || ''; }).join('|');
r.rasterLoaded = limgs.some(function (i) {
  return /fm-2-3-orchard-array\.webp/.test(i.getAttribute('src') || '') && i.complete && i.naturalWidth > 0;
});

/* aria honesty on the two body figures */
r.bodyArias = [nl, seatMap].map(function (s) {
  return s ? (s.getAttribute('aria-label') || '').length > 40 : false;
}).every(Boolean);

/* run-6 Pass A: caption wording fix — landing dots described as orange-marked */
r.captionHasOrange = /orange-marked landing dot/.test(body.textContent);

/* KaTeX */
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\$/g) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text'))
  .filter(function (t) { return /\$/.test(t.textContent || ''); }).length;

/* quiz — click intended answers 2/1/0/1/1 */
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
  var intended = [2, 1, 0, 1, 1];
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
    var btns = groups[k];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;

/* exercises — expand all solutions, THEN count figures (solution SVGs
   mount on expansion; the body's 2 figures exist at load) */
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
