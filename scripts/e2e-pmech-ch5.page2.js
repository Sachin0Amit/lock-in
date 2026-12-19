// e2e-pmech-ch4.page2.js — the READ pass, run after the click pass + settle:
// score verdict, show-solution expansion, KaTeX/svg/table/overflow census.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
r.quizScore5 = document.body.textContent.match(/You scored 5\/5/i) ? 1 : 0;

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
showBtns.forEach(function (b) { b.click(); });
r.showButtons = showBtns.length;

var imgs = Array.prototype.slice.call((body || document).querySelectorAll('img'));
imgs.forEach(function (im) { if (im.scrollIntoView) im.scrollIntoView({ block: 'center' }); });
r.imagesCensusDeferred = imgs.length;

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (body ? body.textContent.split('$').length - 1 : 0);

r.svgCount = body ? body.querySelectorAll('svg').length : 0;
var lessonSvgs = Array.prototype.slice.call((body || document).querySelectorAll('svg'));
r.rawDollarInSvg = lessonSvgs.filter(function (s) { return (s.textContent || '').indexOf('$') !== -1; }).length;
r.caretInSvgText = lessonSvgs.filter(function (s) { var t = s.textContent || ''; return t.indexOf('^') !== -1; }).length;
r.tables = body ? body.querySelectorAll('table').length : 0;
r.figures = body ? body.querySelectorAll('figure').length : 0;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
