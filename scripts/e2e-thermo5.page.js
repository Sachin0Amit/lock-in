// e2e-thermo5.page.js — targeted interactivity for THERMODYNAMICS ch.5 lessons
// (EXAM-GAP LANE RUN 37 chapter close: quiz keys [1,3,4,3,0] 5.1 / [1,0,2,4,2] 5.2 /
//  [1,4,3,0,4] 5.3 — probed FREE vs the live 691-key census, pairwise spread 4).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var KEYS = {
  'therm-kelvin-planck-clausius-equivalent': [1, 3, 4, 3, 0],
  'therm-reversibility-honest-census': [1, 0, 2, 4, 2],
  'therm-carnot-ceiling': [1, 4, 3, 0, 4],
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
r.termHits = (document.body.textContent.match(/heat engine|reservoir|efficien|refrigerator|heat pump|reversible|irreversib|Carnot|Kelvin|Clausius|coefficient of performance|isentropic|PMM|quasi-static|entropy|quality of energy|perpetual/gi) || []).length;
r.thermChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/thermodynamics\/lesson\/therm-/.test(a.href || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
