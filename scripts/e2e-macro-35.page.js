// e2e-macro-21.page.js — targeted interactivity for MACROECONOMICS lesson
// macro-kc-income-employment (quiz keys [0,0,2,1,1]; EXAM-GAP LANE RUN 34).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var bodyTxt = body ? body.textContent : '';

var qCands = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .filter(function (s) { return /\d+ question/i.test((s.querySelector('header') || {}).textContent || ''); });
var quizSection = qCands.find(function (s) { return s.querySelectorAll('div.px-5').length === 5; }) || qCands[qCands.length - 1];

var intended = [2,3,2,0,2];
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
if (!body) { JSON.stringify({ hasBody:false, quizClicked:0, showButtons:0, katexNodes:0, dollarInText:0, katexErrors:0, svgCount:0, svgAll:0, rawDollarInSvg:0, tables:0, termHits:0, statChips:0, docScrollW:0, innerWidth:0 }); }
r.dollarInText = (bodyTxt.match(/\$/g) || []).length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) { return !t.closest('.katex'); })
  .filter(function (t) { return /\$|\\tfrac|\\times|\\div|\\text/.test(t.textContent || ''); }).length;
r.tables = document.querySelectorAll('.lesson-body table').length;
r.termHits = (bodyTxt.match(/full employment|deflationary|inflationary|gap|involuntary unemployment|fixed price|excess capacity|aggregate demand|multiplier|Yf/gi) || []).length;
r.statChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/macroeconomics\/lesson\/macro-/.test(a.href || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
