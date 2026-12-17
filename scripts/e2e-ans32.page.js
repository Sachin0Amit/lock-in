// e2e-ans32.page.js — run 48 E2E for ans lesson 3.2 (quiz keys [0,1,0,0,0]):
// quiz interactivity + solutions expanded + figures (6 SVG + 1 raster) + KaTeX +
// console errors + overflow at the calling viewport.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

// locate the quiz section (the one whose header says CHECK YOURSELF)
var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /CHECK YOURSELF/i.test((s.querySelector('header') || {}).textContent || ''); });
r.hasQuiz = !!quizSection;

// click the intended correct option of each quiz question (keys [0,1,0,0,0])
var intended = [0, 1, 0, 0, 0];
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
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
    var btns = groups[k];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;

// expand every exercise solution
var showBtns = Array.prototype.slice
  .call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });

r.scoreText = (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1);
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.svgCount = document.querySelectorAll('figure svg').length;
var rimgs = Array.prototype.slice.call(document.querySelectorAll('figure img'));
r.rasterOk = rimgs.length > 0 && rimgs.every(function (im) { return im.complete && im.naturalWidth > 0; });
r.rasterCount = rimgs.length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text'))
  .filter(function (t) { return /\$/.test(t.textContent || ''); }).length;
r.tables = document.querySelectorAll('.lesson-body table').length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
r.overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
JSON.stringify(r);
