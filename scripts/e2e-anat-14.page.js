// e2e-anat-14.page.js — targeted interactivity for ANATOMY lesson (EXAM-GAP LANE RUN 4).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) { return /\d+ question/i.test((s.querySelector('header') || {}).textContent || ''); });
var intended = [1,4,0,2,3];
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
r.katexNodes = body.querySelectorAll('.katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.figureSvgs = Array.prototype.slice.call(body.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.tables = body.querySelectorAll('table').length;
r.vocabHits = (body.textContent.match(/checklist|time out|Universal Protocol|sign in|Haynes|marking/gi) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(body.querySelectorAll('figure svg text')).filter(function (t) { return /$|\\tfrac|\\times|\\text/.test(t.textContent || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
