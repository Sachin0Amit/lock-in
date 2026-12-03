// e2e-fm-14.page.js — figures-lane run 14 E2E for FM lesson 4.1
// (fm-idea-of-a-fraction): both body figures + the scribe raster present with
// exact structure, KaTeX renders, quiz interactive (intended 1/2/0/3/1), all
// 10 solutions expand, no horizontal overflow at the current viewport.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

/* figures */
var figs = document.querySelectorAll('figure svg');
r.figureCount = figs.length; // 2 at load (number lines + egyptian bar)
var nl = null, bar = null;
Array.prototype.forEach.call(figs, function (s) {
  var vb = s.getAttribute('viewBox') || '';
  if (vb === '0 0 760 300') nl = s;
  if (vb === '0 0 760 190') bar = s;
});
r.hasNL = !!nl;
r.hasBar = !!bar;

/* the scribe watercolor raster (Pass B) — body-level, present at load */
var limgs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body img'));
r.rasterSrc = limgs.map(function (i) { return i.getAttribute('src') || ''; }).join('|');
r.rasterLoaded = limgs.some(function (i) {
  return /fm-4-1-egyptian-scribe\.webp/.test(i.getAttribute('src') || '') && i.complete && i.naturalWidth > 0;
});

if (nl) {
  // 21 lines: top axis 1 + 3 whole ticks + 6 quarter ticks; bottom axis 1 + 2 end + 7 eighth ticks; 1 magnifier
  r.nlLines = nl.querySelectorAll('line').length;
  r.nlTexts = nl.querySelectorAll('text').length; // 22
  r.nlCircles = nl.querySelectorAll('circle').length; // 3 dots
  r.nlDots = Array.prototype.slice.call(nl.querySelectorAll('circle'))
    .map(function (c) { return c.getAttribute('cx'); }).join(','); // '250,490,535'
  r.nlEighthLabels = Array.prototype.slice.call(nl.querySelectorAll('text'))
    .filter(function (t) { return t.getAttribute('y') === '234'; })
    .map(function (t) { return t.textContent; }).join(','); // '9/8,5/4,11/8,3/2,13/8,7/4,15/8'
  r.nlQuarterLabels = Array.prototype.slice.call(nl.querySelectorAll('text'))
    .filter(function (t) { return t.getAttribute('y') === '94'; })
    .map(function (t) { return t.textContent; }).join(','); // '1/4,1/2,3/4,5/4,3/2'
  r.nlAria = (nl.getAttribute('aria-label') || '').length > 40;
}
if (bar) {
  r.barLines = bar.querySelectorAll('line').length; // 5 bracket strokes + 5 dividers = 10
  r.barRects = bar.querySelectorAll('rect').length; // 1 outline + 5 shaded = 6
  r.barTexts = bar.querySelectorAll('text').length; // 10
  r.barCellLabels = Array.prototype.slice.call(bar.querySelectorAll('text'))
    .filter(function (t) { return t.getAttribute('y') === '95'; })
    .map(function (t) { return t.textContent; }).join(','); // '1/6' x6
  r.barAria = (bar.getAttribute('aria-label') || '').length > 40;
}

/* KaTeX */
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\$/g) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text'))
  .filter(function (t) { return /\$/.test(t.textContent || ''); }).length;

/* quiz — click intended answers 1/2/0/3/1 */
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
  var intended = [1, 2, 0, 3, 1];
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
    var btns = groups[k];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;
r.scoreText = (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1);

/* solutions — expand every exercise solution */
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
showBtns.forEach(function (b) { b.click(); });
r.showButtons = showBtns.length; // 10

/* overflow + crash */
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
r.hOverflow = r.docScrollW > r.innerWidth + 1;
r.crashText = /application error|something went wrong|unhandled/i.test(document.body.textContent || '');

JSON.stringify(r);
