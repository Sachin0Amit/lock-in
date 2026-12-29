// e2e-cell5-lesson.page.js — shared interactivity probe for ANATOMY ch.7
// lessons (EXAM-GAP LANE RUN 57; the e2e-stat6-lesson.page.js pattern).
// Tokens: __KEYS__ = the pinned quiz key, comma-separated.
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) { var h = ((s.querySelector('header') || {}).textContent || ''); return /questions/i.test(h) && !/solutions/i.test(h); });
var intended = [__KEYS__];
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
r.showButtons = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) { return /show solution/i.test(b.textContent || ''); }).length;
r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = (window.katexLog || []).filter(function (e) { return e && String(e).indexOf('KaTeX') === 0; }).length;
r.dollarInText = Array.prototype.slice.call(body.querySelectorAll('p, li, td, th, h1, h2, h3, h4')).filter(function (e) { return /^\s*\$[^$]/.test(e.textContent || '') && e.children.length === 0; }).length;
r.svgCount = body.querySelectorAll('figure svg').length;
var allSvgs = Array.prototype.slice.call(body.querySelectorAll('svg'));
r.svgAll = allSvgs.length;
r.rawDollarInSvg = allSvgs.filter(function (s) { return /\\tfrac|\\times|\\text|\\equiv/.test(s.textContent || ''); }).length;
r.tables = body.querySelectorAll('table').length;
r.termHits = (body.textContent.match(/neural tube|neuropore|folate|blastocyst|morula|implantation|bilaminar|primitive streak|gastrulation|ectoderm|mesoderm|endoderm|somite|anencephal\w*|spina bifida|myelomeningocele|septum primum|septum secundum|foramen ovale|endocardial cushion|bulbus cordis|truncus arteriosus|sinus venosus|looping|ductus arteriosus|ligamentum|tetralogy|Fallot|transposition|pharyngeal arch|pouch|Meckel|Reichert|stylopharyngeus|ultimobranchial|DiGeorge|parathyroid|thymus|chorion|amnion|dichorionic|monochorionic|diamniotic|monoamniotic|conjoined|dizygotic|monozygotic|critical period|teratogen|thalidomide|phocomelia|isotretinoin|warfarin|valproate|rubella|organogenesis|all-or-none/gi) || []).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
