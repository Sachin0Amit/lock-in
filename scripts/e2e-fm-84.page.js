// e2e-fm-84.page.js — figures lane run 35 E2E for fm-triangles-and-the-angle-sum
// (quiz intended [1,2,1,1,2]; 9 SVG figures = 3 body + 6 solution; solutions expanded)
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

// quiz section + intended picks
var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /CHECK YOURSELF/i.test((s.querySelector('header') || {}).textContent || ''); });
var intended = [1, 2, 1, 1, 2];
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

// figures: 9 SVGs (3 body + 6 solution) each with a real box
var figSvgs = Array.prototype.slice.call(document.querySelectorAll('figure svg'));
r.svgCount = figSvgs.length;
r.svgZeroBox = figSvgs.filter(function (s) {
  var b = s.getBoundingClientRect();
  return b.width < 10 || b.height < 10;
}).length;
r.ariaFigures = figSvgs.filter(function (s) { return s.getAttribute('aria-label'); }).length;

// scroll-prime so any lazy content mounts
window.scrollTo(0, document.body.scrollHeight / 2);
r.solPills = Array.prototype.slice.call(document.querySelectorAll('span'))
  .filter(function (s) { return s.textContent.trim() === 'Sol.'; }).length;
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
try {
  window.__katexErr = (window.__katexErr || 0);
} catch (e) {}
r.katexErrors = window.__katexErr || 0;
r.figureBlocks = document.querySelectorAll('.lesson-body figure').length;
r.imgs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).map(function (im) {
  return { src: im.getAttribute('src'), nw: im.naturalWidth, w: Math.round(im.getBoundingClientRect().width) };
});
r.overflowX = document.documentElement.scrollWidth - window.innerWidth;
r.darkOn = document.documentElement.classList.contains('dark');
r.scoreText = (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1);
JSON.stringify(r);
