// e2e-tm3-lesson.page.js — shared interactivity probe for theory-of-machines
// ch.3 lessons (ENG RUN 42; the e2e-tm2-lesson.page.js pattern — the
// div.px-5 grouping the live quiz UI actually renders, with the score-line
// read proving the pinned keys landed). Tokens: __TM_KEYS__ = the pinned
// quiz key array.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) { var h = ((s.querySelector('header') || {}).textContent || ''); return /questions/i.test(h) && !/solutions/i.test(h); });
var intended = window.__TM_KEYS__ || [2, 4, 1, 1, 0];
var clicked = 0;
var allButtons = quizSection
  ? Array.prototype.slice.call(quizSection.querySelectorAll('button')).filter(function (b) { return !/retake/i.test(b.textContent || ''); })
  : [];
r.quizButtons = allButtons.length;
if (quizSection) {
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
r.termHits = (body.textContent.match(/acceleration polygon|Coriolis|Klein|tangential|radial|centripetal|acceleration image|relative acceleration|D'Alembert|inertia force|four-bar|slider-crank|crank|rocker|coupler|piston|quick-return|slotted|slot|lever|shaper|Whitworth|link|pair|angular acceleration|rad\/s2|rad\/s²|m\/s2|m\/s²|peripheral|direction rule|coincident/gi) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(body.querySelectorAll('figure svg text')).filter(function (t) { return /\\tfrac|\\times|\\text|\\equiv/.test(t.textContent || ''); }).length;
var scoreLine = (function () {
  var cands = Array.prototype.slice.call(document.querySelectorAll('*')).filter(function (e) { return e.children.length === 0 && /\d\s*\/\s*5/.test(e.textContent || ''); });
  return cands.length ? cands[cands.length - 1].textContent.trim() : '';
})();
r.scoreLine = scoreLine;
r.caretInText = (body.textContent.match(/\^/g) || []).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
