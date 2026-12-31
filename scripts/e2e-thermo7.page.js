// e2e-thermo7.page.js — targeted interactivity for THERMODYNAMICS ch.7 lessons
// (EXAM-GAP LANE RUN 63 chapter close: quiz keys [0,4,4,2,1] 7.1 / [0,3,4,0,2] 7.2 /
//  [4,2,2,1,0] 7.3 — seated FREE vs the live 860-key census, pairwise spreads 3/5/5).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var KEYS = {
  'therm-exergy-work-potential': [0, 4, 4, 2, 1],
  'therm-exergy-destroyed-entropy-generated': [0, 3, 4, 0, 2],
  'therm-second-law-efficiency': [4, 2, 2, 1, 0],
};
var slug = (location.pathname.match(/lesson\/([a-z0-9-]+)/) || [])[1] || '';
var intended = KEYS[slug] || [0, 0, 0, 0, 0];
r.slug = slug;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /\d+ question/i.test((s.querySelector('header') || {}).textContent || ''); });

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
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (kk, i) {
    var btns = groups[kk];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) { btns[idx].click(); clicked++; }
  });
}
r.quizClicked = clicked;

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\$/g) || []).length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) { return !t.closest('.katex'); })
  .filter(function (t) { return /\$|\\tfrac|\\times|\\div|\\text/.test(t.textContent || ''); }).length;
r.caretInSvg = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (t) { return /\^/.test(t.textContent || ''); }).length;
r.tables = document.querySelectorAll('.lesson-body table').length;
r.termHits = (document.body.textContent.match(/exergy|dead state|anergy|availab|work potential|useful work|surroundings|entropy generation|Gouy|Stodola|reversible|irreversib|lost work|second-law|COP|isentropic|efficien/gi) || []).length;
r.thermChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/thermodynamics\/lesson\/therm-/.test(a.href || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
