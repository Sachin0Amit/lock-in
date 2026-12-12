#!/usr/bin/env bash
# census-eng-ch3.sh — live DOM census for ENGLISH ch.3's four lessons (LANG RUN 8
# rider calibration): expand solutions, scroll-prime lazy rasters, report the
# observed counts so gen-eng-ch3-e2e.py bakes honest floors.
set -u
OUT=/tmp/census-eng-ch3
mkdir -p "$OUT"
declare -A SLUGS
SLUGS[31]="eng-modals-register"
SLUGS[32]="eng-conditional-ladder"
SLUGS[33]="eng-reported-speech-tags"
SLUGS[34]="eng-article-preposition-craft"
PROBE='var r={};
r.katex=document.querySelectorAll(".lesson-body .katex").length;
r.katexErrors=document.querySelectorAll(".katex-error").length;
r.dollar=(document.querySelector(".lesson-body").textContent.match(/\$/g)||[]).length;
r.svg=Array.prototype.slice.call(document.querySelectorAll(".lesson-body svg")).filter(function(x){return !x.closest(".katex")}).length;
r.imgs=Array.prototype.slice.call(document.querySelectorAll(".lesson-body img")).map(function(i){return i.naturalWidth});
r.tables=document.querySelectorAll(".lesson-body table").length;
r.terms=(document.body.textContent.match(/noun|verb|adjective|adverb|pronoun|preposition|conjunction|determiner|article|modal|clause|tense|conditional|phrase|collocation|register/gi)||[]).length;
r.docW=document.documentElement.scrollWidth; r.iw=window.innerWidth;
JSON.stringify(r);'
for N in 31 32 33 34; do
  BASE="http://localhost:3000/book/english/lesson/${SLUGS[$N]}"
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  # expand every Show solution
  for round in 1 2 3; do
    NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$NB" ] || [ "$NB" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1
  done
  # scroll-prime: walk the page twice so lazy images decode
  agent-browser eval "var h=document.body.scrollHeight;for(var y=0;y<h;y+=500){window.scrollTo(0,y)}'pass1 '+h" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "var h=document.body.scrollHeight;for(var y=0;y<h;y+=500){window.scrollTo(0,y)}window.scrollTo(0,0);'pass2 '+h" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).forEach(function(i){i.scrollIntoView({block:'center'})});'focused'" >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1
  agent-browser eval "$PROBE" > "$OUT/l$N.json" 2>/dev/null
  echo "== lesson $N ${SLUGS[$N]} =="
  cat "$OUT/l$N.json"
  echo
done
agent-browser close >/dev/null 2>&1 || true
echo "census-eng-ch3 done"
