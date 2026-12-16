// e2e-mech10 read phase — metrics after the quiz re-render.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
r.scoreText = (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1).join('');
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (body.textContent.match(/\$/g) || []).length;
r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) { return !t.closest('.katex'); })
  .filter(function (t) { return /\$|\\tfrac|\\times|\\div|\\text/.test(t.textContent || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
r.mechChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/engineering-mechanics\/lesson\/mech-/.test(a.href || ''); }).length;
JSON.stringify(r)
