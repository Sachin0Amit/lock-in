#!/usr/bin/env bash
# probe_cs14_census.sh — live DOM census of the four CF ch.7 lessons
# (desktop 1280, solutions expanded) to calibrate the E2E pins.
set -u
BASE=http://localhost:3000/book/computer-fundamentals/lesson
for SLUG in \
  cf-file-management-files-folders-and-the-desktop-metaphor \
  cf-file-formats-the-extension-contracts \
  cf-managing-and-protecting-your-digital-space \
  cf-unit-7-completion-review; do
  echo "=== $SLUG"
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2500 >/dev/null 2>&1
  agent-browser eval "location.pathname" 2>/dev/null | tr -d '"'
  agent-browser eval "
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
showBtns.forEach(function (b) { b.click(); });
var done = (function(){ return new Promise(function(res){ setTimeout(function(){res(1);}, 1200); }); })();
'clicked ' + showBtns.length
" 2>/dev/null
  sleep 2
  agent-browser eval "JSON.stringify({
  quizSection: (Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF|CHECKPOINT|SELF-CHECK|QUIZ/i.test((s.querySelector('header')||{}).textContent||'');})||{textContent:''}).textContent.slice(0,60),
  quizItems: document.querySelectorAll('.lesson-body .px-5').length,
  katex: document.querySelectorAll('.lesson-body .katex').length,
  katexErrors: document.querySelectorAll('.katex-error').length,
  figSvg: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');}).length,
  svgAll: Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex');}).length,
  rawDollarInSvg: Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function(t){return /\$|\\\\tfrac|\\\\times|\\\\div|\\\\text/.test(t.textContent||'');}).length,
  tables: document.querySelectorAll('.lesson-body table').length,
  imgs: document.querySelectorAll('.lesson-body img').length,
  prereqChips: Array.prototype.slice.call(document.querySelectorAll('a')).filter(function(a){return /computer-fundamentals\/lesson\/cf-/.test(a.href||'');}).length,
  solBtns: Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).length,
  scrollW: document.documentElement.scrollWidth, inner: window.innerWidth
})" 2>/dev/null
  echo
done
