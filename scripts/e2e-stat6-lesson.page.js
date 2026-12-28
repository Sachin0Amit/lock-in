// e2e-stat6-lesson.page.js — shared interactivity probe for STATISTICS ch.6
// lessons (EXAM-GAP LANE RUN 56; the e2e-stat5-lesson.page.js pattern).
// Tokens: __KEYS__ = the pinned quiz key, comma-separated.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) { var h = ((s.querySelector('header') || {}).textContent || ''); return /questions/i.test(h) && !/solutions/i.test(h); });
var intended = [__KEYS__];
var clicked = 0;
if (quizSection) {
  var allButtons = Array.prototype.slice.call(quizSection.querySelectorAll('button')).filter(function (b) { return !/retake/i.test(b.textContent || ''); });
  var groups = {};
  Array.prototype.forEach.call(allButtons, function (b) {
    var wrap = b.closest('div.px-5');
    var key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div.px-5'), wrap);
    (groups[key] = groups[key] || []).push(b);
  });
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (kk, i) {
    var btns = groups[kk];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (body.textContent.match(/\$/g) || []).length;
var svgsBody = Array.prototype.slice.call(body.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); });
r.svgCount = svgsBody.filter(function (x) { var b = x.getBoundingClientRect(); return b.width > 50 && b.height > 20; }).length;
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.tables = body.querySelectorAll('table').length;
r.termHits = (body.textContent.match(/confidence interval|margin of error|standard error|unbiased|biased|efficiency|consistency|degrees of freedom|Student's t|Wilson|plus-four|Wald|sample size|worst case|round-up|capture|p-hat|proportion|interval|estimator|estimation|sample mean|variance|Chebyshev|critical|n−1|population/gi) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(body.querySelectorAll('figure svg text')).filter(function (t) { return /\\tfrac|\\times|\\text|\\equiv/.test(t.textContent || ''); }).length;
var scoreLine = (function () {
  var cands = Array.prototype.slice.call(document.querySelectorAll('*')).filter(function (e) { return e.children.length === 0 && /\d\s*\/\s*5/.test(e.textContent || ''); });
  return cands.length ? cands[cands.length - 1].textContent.trim() : '';
})();
r.scoreLine = scoreLine;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
r.minusU2212 = body.textContent.indexOf('\u2212') >= 0;
r.infoOnly = true;
JSON.stringify(r);
