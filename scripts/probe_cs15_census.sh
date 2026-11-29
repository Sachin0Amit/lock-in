#!/usr/bin/env bash
# probe_cs15_census.sh — live DOM census of the four CF ch.8 lessons
# (desktop 1280, solutions expanded) to calibrate the E2E pins.
# Self-hosts the dev server (the sandbox reaps it between calls).
set -u
cd /home/z/my-project
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup bunx next dev -p 3000 > dev.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi
BASE=http://localhost:3000/book/computer-fundamentals/lesson
probe () {
  local SLUG="$1" TERMRE="$2"
  echo "=== $SLUG"
  curl -s -o /dev/null --max-time 420 "$BASE/$SLUG" || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2500 >/dev/null 2>&1
  agent-browser eval "location.pathname" 2>/dev/null | tr -d '"'
  agent-browser eval "
var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
showBtns.forEach(function (b) { b.click(); });
'clicked ' + showBtns.length
" 2>/dev/null
  sleep 2
  agent-browser eval "JSON.stringify({
  katex: document.querySelectorAll('.lesson-body .katex').length,
  katexErrors: document.querySelectorAll('.katex-error').length,
  figSvg: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');}).length,
  svgAll: Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex');}).length,
  rawDollarInSvg: Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function(t){return /\$|\\\\tfrac|\\\\times|\\\\div|\\\\text/.test(t.textContent||'');}).length,
  tables: document.querySelectorAll('.lesson-body table').length,
  termHits: (document.body.textContent.match(/$TERMRE/gi) || []).length,
  prereqChips: Array.prototype.slice.call(document.querySelectorAll('a')).filter(function(a){return /computer-fundamentals\/lesson\/cf-/.test(a.href||'');}).length,
  solBtns: Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).length,
  scrollW: document.documentElement.scrollWidth, inner: window.innerWidth
})" 2>/dev/null
  echo
}
probe cf-security-basics-for-every-user 'phishing|password|factor|entropy|malware|patch|backup|ransomware|two-factor|homoglyph|attack|quiz|hash'
probe cf-the-computer-in-society-an-honest-look 'divide|internet|jobs|automation|e-waste|waste|AI|artificial|Turing|Transformer|ChatGPT|hallucination|token|netiquette|footprint|society|skills'
probe cf-the-whole-machine-map-and-the-shelf-doorstep 'cycle|input|process|output|storage|bit|byte|chapter|stop|door|map|shelf|registry|witness|lesson'
probe cf-unit-8-completion-review 'review|census|security|phishing|society|divide|e-waste|map|door|book|chapter|lesson|witness|ladder'
