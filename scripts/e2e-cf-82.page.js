// e2e-cf-82.page.js — targeted interactivity for Computer Fundamentals
// lesson 8.2 'The Computer in Society: an Honest Look' (quiz keys [0, 4, 3, 2, 1]; 9 figure svgs incl. SOLUTION
// figures; the shipped census calibrated in scripts/gen-cs15-e2e.py).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /CHECK YOURSELF|CHECKPOINT|SELF-CHECK|QUIZ/i.test((s.querySelector('header') || {}).textContent || ''); });

var intended = [0, 4, 3, 2, 1];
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

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });

/* expansion is asynchronous (React re-render + KaTeX typeset) - count
   AFTER the DOM settles, inside a Promise the eval awaits (the RUN 14
   fix for the count-race the gen-cs9 comment documented) */
new Promise(function (resolve) {
  setTimeout(function () {
    r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
    r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\$/g) || []).length;
    r.katexErrors = document.querySelectorAll('.katex-error').length;
    r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
    r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
    r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) { return !t.closest('.katex'); })
      .filter(function (t) { return /\$|\\tfrac|\\times|\\div|\\text/.test(t.textContent || ''); }).length;
    r.tables = document.querySelectorAll('.lesson-body table').length;
    r.imgBlocks = document.querySelectorAll('.lesson-body img').length;
    r.termHits = (document.body.textContent.match(/divide|internet|jobs|automation|e-waste|waste|artificial|Turing|Transformer|ChatGPT|hallucination|token|netiquette|footprint|society|skills/gi) || []).length;
    r.prereqChips = Array.prototype.slice.call(document.querySelectorAll('a'))
      .filter(function (a) { return /computer-fundamentals\/lesson\/cf-/.test(a.href || ''); }).length;
    r.docScrollW = document.documentElement.scrollWidth;
    r.innerWidth = window.innerWidth;
    resolve(JSON.stringify(r));
  }, 1800);
})
