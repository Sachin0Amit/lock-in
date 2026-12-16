// e2e-db-41.page.js — targeted interactivity for DATABASE MANAGEMENT SYSTEMS lesson
// db-er-model-cardinality (quiz key [0,0,4,1,3]; EXAM-GAP LANE RUN 26).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) { return /\d+ question/i.test((s.querySelector('header') || {}).textContent || ''); });

var intended = [0,0,4,1,3];
var LETTERS = ['A', 'B', 'C', 'D', 'E'];
var clicked = 0;
if (quizSection) {
  for (var attempt = 0; attempt < 10 && clicked < intended.length; attempt++) {
    var wraps = Array.prototype.slice.call(quizSection.querySelectorAll('div.px-5'))
      .filter(function (w) { return w.querySelectorAll('button').length >= 4; });
    clicked = 0;
    for (var i = 0; i < wraps.length && i < intended.length; i++) {
      var letter = LETTERS[intended[i]];
      var btns = Array.prototype.slice.call(wraps[i].querySelectorAll('button'))
        .filter(function (b) { var t = (b.textContent || '').trim(); return !/retake/i.test(t) && t.slice(0, 1) === letter; });
      if (btns.length) { btns[0].click(); clicked++; }
    }
  }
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
r.tables = document.querySelectorAll('.lesson-body table').length;
r.termHits = (document.body.textContent.match(/E-R|entity|attribute|cardinality|participation|weak|discriminator|MEMBER|FILM|HALL|diamond|relationship/gi) || []).length;
r.dbChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) { return /\/database-management-systems\/lesson\/db-/.test(a.href || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
