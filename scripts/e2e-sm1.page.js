// e2e-sm1.page.js — targeted interactivity probe for strength-of-materials
// ch.1 lessons (ENG RUN 21 deferral, cleared as the RUN 22 DEBT-FIRST RIDER;
// the e2e-eng-11.page.js pattern, vocabulary census swapped to the mechanics
// register). Quiz keys pinned per seat by e2e-sm1.sh.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /\d+ questions/i.test((s.querySelector('header') || {}).textContent || ''); });

var intended = window.__SM_KEYS__ || [0, 4, 0, 1, 4];
var clicked = 0;
if (quizSection) {
  var allButtons = Array.prototype.slice.call(quizSection.querySelectorAll('button'))
    .filter(function (b) { return !/retake/i.test(b.textContent || ''); });
  var groups = {};
  Array.prototype.forEach.call(allButtons, function (b) {
    var wrap = b.closest('div');
    var key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div'), wrap);
    (groups[key] = groups[key] || []).push(b);
  });
  Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (k, i) {
    var btns = groups[k];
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
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) { return !t.closest('.katex'); })
  .filter(function (t) { return /\$|\\tfrac|\\times|\\div|\\text/.test(t.textContent || ''); }).length;
r.termHits = (document.body.textContent.match(/stress|strain|MPa|GPa|shear|tension|compression|bearing|internal force|section|equilibrium|free body|cross-section|Newton|kN|mm²|FOS|allowance/gi) || []).length;
r.caretInText = (document.querySelector('.lesson-body').textContent.match(/\^/g) || []).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
