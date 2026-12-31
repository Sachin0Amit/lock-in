// e2e-pol7-lesson.page.js — targeted interactivity for POLITICAL-SCIENCE chapter 7 lessons
// (EXAM-GAP LANE RUN 62; the e2e-hin6 pattern — __KEYS__ substituted by the shell).
var r = {};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;
var quizSection = Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) { var h = (s.querySelector('header') || {}).textContent || ''; return /check yourself|five questions|five checks|\d questions/i.test(h) && !/full solutions/i.test(h); });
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
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) { return /show solution/i.test(b.textContent || ''); });
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) { b.click(); });
r.katexNodes = body.querySelectorAll('.katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (body.textContent.match(/\$/g) || []).length;
r.figureSvgs = Array.prototype.slice.call(body.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.svgAll = Array.prototype.slice.call(body.querySelectorAll('svg')).filter(function (x) { return !x.closest('.katex'); }).length;
r.tables = body.querySelectorAll('table').length;
r.termHits = (body.textContent.match(/Union of States|Seventh Schedule|divisible pool|Finance Commission|GST Council|73rd|74th|Bommai|Telangana|electoral college|pocket veto|Zail Singh|ordinance|money bill|joint sitting|Tenth Schedule|Kihoto|744|judicial review|collegium|special leave petition|Article 226|Chandra Kumar|PIL|three drawers|Anoop Baranwal|Model Code of Conduct|NOTA|VVPAT|Lily Thomas|Section 8|CAG|NCBC|NITI Aayog|liberal|neo-liberal|Marxist|pluralist|post-colonial|feminist|night-watchman|veil of ignorance|superstructure|Wretched|Orientalism|Sexual Contract|distinguished jurist|Article 131|Article 136|Article 143|curative|amaravati|Ram Jawaya|Hussainara|S.P. Gupta|Lok Adalat|constitutional body|statutory body|executive body|repugnancy|gram sabha|panchayat|PAC|Estimates Committee|President's Rule|impeachment|suspensive veto/gi) || []).length;
r.rawDollarInSvg = Array.prototype.slice.call(body.querySelectorAll('figure svg text')).filter(function (t) { return /\$|\\tfrac|\\times|\\text/.test(t.textContent || ''); }).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
