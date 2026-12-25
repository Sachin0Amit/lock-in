// e2e-therm6.page.js — targeted interactivity for THERMODYNAMICS ch.6 'Entropy'
// lessons (the EXAM-GAP LANE RUN 50 chapter close: quiz keys [2,0,1,4,3] 6.1 /
// [4,1,0,2,3] 6.2 / [0,3,1,4,2] 6.3 / [3,0,2,1,4] 6.4 / [2,3,0,1,4] 6.5 —
// probed FREE vs the live 19-key book census, pairwise-distinct book-wide).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var KEYS = {
  'therm-entropy-earned-from-inequality': [2, 0, 1, 4, 3],
  'therm-tds-relations': [4, 1, 0, 2, 3],
  'therm-isentropic-processes-efficiency': [0, 3, 1, 4, 2],
  'therm-entropy-generation-priced': [3, 0, 2, 1, 4],
  'therm-spontaneous-processes-entropy': [2, 3, 0, 1, 4],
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
r.termHits = (document.body.textContent.match(/entropy|Clausius|reservoir|reversible|irreversib|TdS|isentropic|efficien|generation|Boltzmann|microstate|third law|free expansion|relative pressure|incompressible|lost work|kJ\/K|spontaneous|thermodynamic/gi) || []).length;
r.thermChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/thermodynamics\/lesson\/therm-/.test(a.href || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
