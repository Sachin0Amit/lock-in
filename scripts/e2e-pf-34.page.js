// e2e-pf-34.page.js — targeted interactivity for FOUNDATION-PHYSICS ch.3
// lesson pf-three-equations-uniform-acceleration (quiz keys [3, 1, 2, 0, 2]; pins calibrated from the shipped census,
// PHYSICS RUN 6 debt-first rider, 2026-12-07).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /\d+ question/i.test((s.querySelector('header') || {}).textContent || ''); });

var intended = [3, 1, 2, 0, 2];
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
  .filter(function (b) { return /show/i.test(b.textContent || '') && /solution|answer/i.test(b.textContent || ''); });
var expanded = 0;
showBtns.slice(0, 4).forEach(function (b) { b.click(); expanded++; });
r.showButtons = showBtns.length;

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = (window.katexRenderErrors || []).length;
r.dollarInText = (body ? body.textContent.split('$').length - 1 : 0);
r.svgCount = body ? body.querySelectorAll('svg').length : 0;
var lessonSvgs = Array.prototype.slice.call((body || document).querySelectorAll('svg'));
r.svgAll = lessonSvgs.length;
r.rawDollarInSvg = lessonSvgs.filter(function (s) { return (s.textContent || '').indexOf('$') !== -1; }).length;
r.tables = body ? body.querySelectorAll('table').length : 0;
r.images = body ? Array.prototype.slice.call(body.querySelectorAll('img')).filter(function (i) { return i.naturalWidth > 0; }).length : 0;
r.vocabHit = /equation|uniform|acceleration|derivation|displacement|initial/.test(body ? body.textContent : '');
r.chips = (function () { try { return document.querySelectorAll('a[href*="/lesson/"]').length; } catch (e) { return -1; } })();
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
