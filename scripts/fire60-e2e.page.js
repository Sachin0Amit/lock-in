// fire60-e2e.page.js — eval-style E2E for Elementary Algebra 3.3
// (special products; runs inside agent-browser eval; returns r object)
var r = {};
r.pathname = location.pathname;
r.title = document.title;

// quiz section (structural finder: the CHECK YOURSELF section)
var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /CHECK YOURSELF|QUIZ/i.test((s.querySelector('header') || {}).textContent || ''); });
r.hasQuiz = !!quizSection;
if (quizSection) {
  r.quizButtons = quizSection.querySelectorAll('button').length;
  r.quizOptions = quizSection.querySelectorAll('button').length >= 20; // 5 q x 5 options + controls
}

// KaTeX errors
r.katexErrors = document.querySelectorAll('.katex-error').length;

// figures render non-zero (before expansion: 2 body figures)
var svgs = Array.prototype.slice.call(document.querySelectorAll('figure svg'));
r.bodySvgCount = svgs.length;
r.zeroSvg = svgs.filter(function (s) { return s.getBoundingClientRect().width < 10; }).length;

// KaTeX nodes present (math rendered)
r.katexNodes = document.querySelectorAll('.katex').length;

// overflow at current viewport
r.overflowDelta = document.documentElement.scrollWidth - document.documentElement.clientWidth;

// console-error + katex-error page flag
r.ready = document.readyState;
JSON.stringify(r);
