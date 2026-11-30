#!/usr/bin/env bash
# e2e-exam-presets.sh — E2E for the 2026-11-15 exam-topic coverage pass
# (owner directive: "make sure different exams topics are also covered"),
# updated for the 2026-11-30 UNIFIED Practice surface: the Launch Deck's
# exam census lists all 44 registry exams grouped by family; sampled
# presets show their real formats in the format panel and generate real
# papers through the existing CBT shell. Desktop 1280 first, then mobile 390.
set -u
BASE=http://localhost:3000
OUT=/tmp/e2e-exam-presets
mkdir -p "$OUT"

ab () { agent-browser "$@"; }

pass=0; fail=0
ck () {
  if [ "$1" = "1" ] || [ "$1" = "true" ] || [ "$1" = "PASS" ]; then pass=$((pass+1)); echo "  PASS $2";
  else fail=$((fail+1)); echo "  FAIL $2  (got: $1)"; fi
}

jqish () {
  node -e "
const fs=require('fs');
let raw='';
try{raw=fs.readFileSync(0,'utf8').trim()}catch(e){}
let d;try{d=JSON.parse(raw)}catch(e){d=raw}
if(typeof d==='string'){try{d=JSON.parse(d)}catch(e){}}
const k=process.argv[1];
let out;
if(k==='.'){out=d}
else{const m=/^\\.\\[(\\d+)\\]$/.exec(k);if(m){out=d==null?undefined:d[Number(m[1])]}else{const key=k.slice(1);out=d==null?undefined:d[key]}}
console.log(JSON.stringify(out===undefined?null:out))
" "$1"
}

# ---------- E1. hub loads with the error watch installed ----------
ab set viewport 1280 800 >/dev/null 2>&1
ab open "$BASE/practice" >/dev/null 2>&1
ab wait --load networkidle >/dev/null 2>&1 || true
ab wait 2500 >/dev/null 2>&1 || true
ab eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1

HUB=$(ab eval "document.body.textContent.indexOf('Build your practice')>=0 && document.body.textContent.indexOf('1 · Practise what?')>=0" 2>/dev/null | jqish '.')
echo "E1 hub loads:"
ck "$HUB" "unified practice deck present"

# ---------- E2. the exam census: 44 registry exams, grouped, no Other ----------
ab eval "var s=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.getAttribute('aria-label')||'')==='An exam syllabus'});if(s){s.click()};'scope'" >/dev/null 2>&1
ab wait 2500 >/dev/null 2>&1 || true
CENSUS=$(ab eval "var census=document.querySelector('[aria-label=Examination]');var rows=census?census.querySelectorAll('li').length:0;var heads=Array.prototype.slice.call(census?census.querySelectorAll('p'):[]).map(function(h){return h.textContent});var t=census?census.textContent:'';JSON.stringify([rows===44,Array.prototype.every.call(['University entrance','Engineering entrance','School-leaving','Postgraduate','Management entrance','Government & defence','Professional','Mathematics entrance','Olympiad & contests'],function(l){return heads.indexOf(l)>=0}),heads.indexOf('General practice')<0,t.indexOf('Other')<0,t.indexOf('CLAT')>=0,t.indexOf('IBPS PO')>=0,t.indexOf('IIT JAM')>=0])" 2>/dev/null | jqish '.')
echo "E2 registry census:"
ck "$(echo "$CENSUS" | jqish '.[0]')" "44 registry exam rows render"
ck "$(echo "$CENSUS" | jqish '.[1]')" "all 9 registry-served group headings render"
ck "$(echo "$CENSUS" | jqish '.[2]')" "no empty General practice group"
ck "$(echo "$CENSUS" | jqish '.[3]')" "no orphan 'Other' fallback group"
ck "$(echo "$CENSUS" | jqish '.[4]')" "registry-only exam CLAT listed"
ck "$(echo "$CENSUS" | jqish '.[5]')" "registry-only exam IBPS PO listed"
ck "$(echo "$CENSUS" | jqish '.[6]')" "registry-only exam IIT JAM listed"
ab screenshot "$OUT/exam-census.png" >/dev/null 2>&1

# search narrows the census honestly
ab eval "var i=document.querySelector('input[aria-label=\"Search examinations\"]');if(i){var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'gaokao');i.dispatchEvent(new Event('input',{bubbles:true}))};'searched'" >/dev/null 2>&1
ab wait 800 >/dev/null 2>&1 || true
SEARCH=$(ab eval "var census=document.querySelector('[aria-label=Examination]');var rows=census?census.querySelectorAll('li').length:0;JSON.stringify([rows===1])" 2>/dev/null | jqish '.')
echo "E2b census search:"
ck "$(echo "$SEARCH" | jqish '.[0]')" "searching 'gaokao' narrows to 1 exam"
ab eval "var i=document.querySelector('input[aria-label=\"Search examinations\"]');if(i){var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'');i.dispatchEvent(new Event('input',{bubbles:true}))};'cleared'" >/dev/null 2>&1
ab wait 800 >/dev/null 2>&1 || true

# switch to Timed paper once — the format panel follows every exam pick
ab eval "var m=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.textContent||'').indexOf('Timed paper')>=0});if(m){m.click()};'mode'" >/dev/null 2>&1
ab wait 1200 >/dev/null 2>&1 || true

# ---------- E3. sampled real formats in the panel ----------
# helper: pick an exam row in the census, wait for the format panel
pick_exam () {
  ab eval "var ex=Array.from(document.querySelectorAll('[aria-label=Examination] li button')).find(function(b){return b.textContent.indexOf('$1')>=0});if(ex){ex.click()};'picked'" >/dev/null 2>&1
  ab wait 1000 >/dev/null 2>&1 || true
}
pick_exam "SAT (digital)"
SATP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/SAT · Mathematics/.test(t),/Grid-in|Student-produced/.test(t),/15 questions/.test(t),/Trigonometry & radian/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 SAT panel:"
ck "$(echo "$SATP" | jqish '.[0]')" "SAT format panel title"
ck "$(echo "$SATP" | jqish '.[1]')" "grid-in section chip"
ck "$(echo "$SATP" | jqish '.[2]')" "15-question module"
ck "$(echo "$SATP" | jqish '.[3]')" "trigonometry caveat listed"
pick_exam "GATE"
GATEP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/GATE · Engineering Mathematics/.test(t),/NAT/.test(t),/6 questions/.test(t),/5 questions/.test(t),/\+2/.test(t),/Linear algebra/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 GATE panel:"
ck "$(echo "$GATEP" | jqish '.[0]')" "GATE format panel title"
ck "$(echo "$GATEP" | jqish '.[1]')" "NAT section chip"
ck "$(echo "$GATEP" | jqish '.[2]')" "1-mark MCQ section"
ck "$(echo "$GATEP" | jqish '.[3]')" "2-mark MCQ section"
ck "$(echo "$GATEP" | jqish '.[4]')" "+2 marking shown"
ck "$(echo "$GATEP" | jqish '.[5]')" "linear-algebra caveat listed"
pick_exam "Gaokao"
GAOKAOP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/Gaokao · Mathematics/.test(t),/Fill-in/.test(t),/MCQ|Multiple choice/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 Gaokao panel:"
ck "$(echo "$GAOKAOP" | jqish '.[0]')" "Gaokao format panel title"
ck "$(echo "$GAOKAOP" | jqish '.[1]')" "fill-in section"
ck "$(echo "$GAOKAOP" | jqish '.[2]')" "multiple-choice section"
pick_exam "JEE Advanced"
JADVP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/JEE Advanced · Mathematics/.test(t),/Matrices & determinants/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 JEE Advanced panel:"
ck "$(echo "$JADVP" | jqish '.[0]')" "JEE Advanced format panel title"
ck "$(echo "$JADVP" | jqish '.[1]')" "matrices caveat"
pick_exam "IMO (International"
IMOP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/IMO · Topic set/.test(t),/proof/.test(t)||/Proof/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 IMO panel:"
ck "$(echo "$IMOP" | jqish '.[0]')" "IMO format panel title"
ck "$(echo "$IMOP" | jqish '.[1]')" "proof honesty caveat"
pick_exam "UPSC Civil Services"
UPSCP=$(ab eval "var fs=document.querySelector('[aria-label=\"Paper format summary\"]');var t=fs?fs.textContent:'';JSON.stringify([/UPSC CSAT/.test(t),/alligation/.test(t)])" 2>/dev/null | jqish '.')
echo "E3 UPSC panel:"
ck "$(echo "$UPSCP" | jqish '.[0]')" "UPSC CSAT format panel title"
ck "$(echo "$UPSCP" | jqish '.[1]')" "alligation caveat"
PRESENCE=$(ab eval "var t=document.querySelector('[aria-label=Examination]').textContent;JSON.stringify([t.indexOf('Korean CSAT')>=0,t.indexOf('EJU')>=0,t.indexOf('A-Level')>=0,t.indexOf('International Baccalaureate')>=0,t.indexOf('GRE')>=0,t.indexOf('GMAT')>=0,t.indexOf('TMUA')>=0,t.indexOf('Oxford MAT')>=0,t.indexOf('STEP')>=0,t.indexOf('Euclid')>=0,t.indexOf('CA Foundation')>=0,t.indexOf('ISI')>=0,t.indexOf('UGC NET')>=0,t.indexOf('AMC 10/12')>=0,t.indexOf('ACT')>=0])" 2>/dev/null | jqish '.')
echo "E3b census presence:"
ck "$(echo "$PRESENCE" | jqish '.[0]')" "Korean CSAT exam present"
ck "$(echo "$PRESENCE" | jqish '.[1]')" "EJU exam present"
ck "$(echo "$PRESENCE" | jqish '.[2]')" "A-Level exam present"
ck "$(echo "$PRESENCE" | jqish '.[3]')" "IB exam present"
ck "$(echo "$PRESENCE" | jqish '.[4]')" "GRE exam present"
ck "$(echo "$PRESENCE" | jqish '.[5]')" "GMAT exam present"
ck "$(echo "$PRESENCE" | jqish '.[6]')" "TMUA exam present"
ck "$(echo "$PRESENCE" | jqish '.[7]')" "Oxford MAT exam present"
ck "$(echo "$PRESENCE" | jqish '.[8]')" "STEP exam present"
ck "$(echo "$PRESENCE" | jqish '.[9]')" "Euclid exam present"
ck "$(echo "$PRESENCE" | jqish '.[10]')" "CA Foundation exam present"
ck "$(echo "$PRESENCE" | jqish '.[11]')" "ISI exam present"
ck "$(echo "$PRESENCE" | jqish '.[12]')" "UGC NET exam present"
ck "$(echo "$PRESENCE" | jqish '.[13]')" "AMC ladder exam present"
ck "$(echo "$PRESENCE" | jqish '.[14]')" "ACT exam present"
ab screenshot "$OUT/exams-tab.png" >/dev/null 2>&1

# ---------- E4. start the SAT paper through the deck -> instructions -> sections ----------
pick_exam "SAT (digital)"
ab eval "var b=Array.from(document.querySelectorAll('button')).find(function(x){return (x.textContent||'').trim()==='Start paper'});if(b){b.click()};'start'" >/dev/null 2>&1
ab wait 3000 >/dev/null 2>&1 || true
INSTR=$(ab eval "var ov=document.querySelector('div.fixed.inset-0');var t=ov?ov.textContent:'';JSON.stringify([/SAT · Mathematics/.test(t),/Module · Multiple choice/.test(t),/Module · Student-produced response/.test(t),/Type-in questions/.test(t),/15/.test(t),/20 questions|20/.test(t)])" 2>/dev/null | jqish '.')
echo "E4 SAT instructions:"
ck "$(echo "$INSTR" | jqish '.[0]')" "SAT paper title"
ck "$(echo "$INSTR" | jqish '.[1]')" "MCQ module row in sections table"
ck "$(echo "$INSTR" | jqish '.[2]')" "grid-in module row in sections table"
ck "$(echo "$INSTR" | jqish '.[3]')" "type-in explainer present"
ck "$(echo "$INSTR" | jqish '.[4]')" "section counts shown"

ab eval "var cb=document.querySelector('[role=checkbox]');if(cb){cb.click()};'declared'" >/dev/null 2>&1
ab wait 500 >/dev/null 2>&1 || true
ab eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).find(function(x){return /I am ready to begin/.test(x.textContent||'')});b.click();'begun'" >/dev/null 2>&1
ab wait 1500 >/dev/null 2>&1 || true
RUN=$(ab eval "var ov=document.querySelector('div.fixed.inset-0');var tabs=Array.prototype.slice.call(ov.querySelectorAll('header [role=tablist] button'));var pal=Array.prototype.slice.call(ov.querySelectorAll('aside button[aria-label^=\\\"Go to question\\\"]'));JSON.stringify([!!ov.querySelector('[role=timer]'),tabs.length===2,/Multiple choice/.test(tabs[0]?tabs[0].textContent:''),/Student-produced/.test(tabs[1]?tabs[1].textContent:''),pal.length===15,/no negative/.test(ov.textContent),ov.querySelectorAll('[role=radiogroup] button').length>=2])" 2>/dev/null | jqish '.')
echo "E4 SAT running (module 1):"
ck "$(echo "$RUN" | jqish '.[0]')" "countdown timer present"
ck "$(echo "$RUN" | jqish '.[1]')" "two module tabs"
ck "$(echo "$RUN" | jqish '.[2]')" "tab 1 = multiple choice"
ck "$(echo "$RUN" | jqish '.[3]')" "tab 2 = student-produced response"
ck "$(echo "$RUN" | jqish '.[4]')" "palette scoped to 15 MCQ questions"
ck "$(echo "$RUN" | jqish '.[5]')" "no-negative marking shown"
ck "$(echo "$RUN" | jqish '.[6]')" "radio options render"

# switch to module 2 -> numeric entry
ab eval "var ov=document.querySelector('div.fixed.inset-0');var tabs=Array.prototype.slice.call(ov.querySelectorAll('header [role=tablist] button'));tabs[1].click();'switched'" >/dev/null 2>&1
ab wait 800 >/dev/null 2>&1 || true
MOD2=$(ab eval "var ov=document.querySelector('div.fixed.inset-0');var pal=Array.prototype.slice.call(ov.querySelectorAll('aside button[aria-label^=\\\"Go to question\\\"]'));JSON.stringify([pal.length===5,!!ov.querySelector('input[inputmode=decimal]'),ov.querySelectorAll('[role=radiogroup] button').length===0])" 2>/dev/null | jqish '.')
echo "E4 SAT module 2 (grid-in):"
ck "$(echo "$MOD2" | jqish '.[0]')" "palette scoped to 5 grid-in questions"
ck "$(echo "$MOD2" | jqish '.[1]')" "numeric entry input present"
ck "$(echo "$MOD2" | jqish '.[2]')" "no radio options in the grid-in module"

# abandon the sitting honestly (clears the localStorage snapshot)
ab eval "var b=document.querySelector('button[aria-label=\"Abandon paper\"]');if(b){b.click()};'abandoned'" >/dev/null 2>&1
ab wait 1000 >/dev/null 2>&1 || true

# ---------- E5. AIME paper: answers-only, numeric entry from question 1 ----------
ab eval "var s=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.getAttribute('aria-label')||'')==='An exam syllabus'});if(s){s.click()};'scope'" >/dev/null 2>&1
ab wait 1500 >/dev/null 2>&1 || true
pick_exam "AMC 10/12"
ab eval "var m=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.textContent||'').indexOf('Timed paper')>=0});if(m){m.click()};'mode'" >/dev/null 2>&1
ab wait 1200 >/dev/null 2>&1 || true
# the AMC ladder registry entry carries TWO presets — the picker shows both
LADDER=$(ab eval "var picks=Array.from(document.querySelectorAll('button')).filter(function(b){return /AMC 12 · Competition set/.test(b.textContent||'')||/AIME · Integer-answer set/.test(b.textContent||'')});JSON.stringify([picks.length===2])" 2>/dev/null | jqish '.')
echo "E5 AMC ladder preset picker:"
ck "$(echo "$LADDER" | jqish '.[0]')" "both AMC 12 + AIME presets offered"
ab eval "var b=Array.from(document.querySelectorAll('button')).find(function(x){return /AIME · Integer-answer set/.test(x.textContent||'')});if(b){b.click()};'aime'" >/dev/null 2>&1
ab wait 1000 >/dev/null 2>&1 || true
ab eval "var b=Array.from(document.querySelectorAll('button')).find(function(x){return (x.textContent||'').trim()==='Start paper'});if(b){b.click()};'start'" >/dev/null 2>&1
ab wait 3000 >/dev/null 2>&1 || true
ab eval "var cb=document.querySelector('[role=checkbox]');if(cb){cb.click()};'declared'" >/dev/null 2>&1
ab wait 500 >/dev/null 2>&1 || true
ab eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).find(function(x){return /I am ready to begin/.test(x.textContent||'')});b.click();'begun'" >/dev/null 2>&1
ab wait 1500 >/dev/null 2>&1 || true
AIME=$(ab eval "var ov=document.querySelector('div.fixed.inset-0');var pal=Array.prototype.slice.call(ov.querySelectorAll('aside button[aria-label^=\\\"Go to question\\\"]'));JSON.stringify([pal.length===15,!!ov.querySelector('input[inputmode=decimal]'),ov.querySelectorAll('[role=radiogroup] button').length===0,!!ov.querySelector('[aria-label=\"Numeric keypad\"]'),/no negative/.test(ov.textContent)])" 2>/dev/null | jqish '.')
echo "E5 AIME running:"
ck "$(echo "$AIME" | jqish '.[0]')" "15 palette entries"
ck "$(echo "$AIME" | jqish '.[1]')" "numeric input from question 1"
ck "$(echo "$AIME" | jqish '.[2]')" "no MCQ radios anywhere"
ck "$(echo "$AIME" | jqish '.[3]')" "on-screen numeric keypad present"
ck "$(echo "$AIME" | jqish '.[4]')" "no-negative marking shown"
ab screenshot "$OUT/aime-runner.png" >/dev/null 2>&1
ab eval "var b=document.querySelector('button[aria-label=\\"Abandon paper\\"]');if(b){b.click()};'abandoned'" >/dev/null 2>&1
ab wait 1000 >/dev/null 2>&1 || true

# ---------- E6. desktop: zero console errors across the pass ----------
ERRS=$(ab eval "window.__e2eErrors.length===0" 2>/dev/null | jqish '.')
echo "E6 console:"
ck "$ERRS" "zero console errors at 1280px"

# ---------- E7. mobile 390px: grouped tab + no horizontal overflow ----------
ab set viewport 390 844 >/dev/null 2>&1
ab open "$BASE/practice" >/dev/null 2>&1
ab wait --load networkidle >/dev/null 2>&1 || true
ab wait 2500 >/dev/null 2>&1 || true
ab eval "var s=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.getAttribute('aria-label')||'')==='An exam syllabus'});if(s){s.click()};'scope'" >/dev/null 2>&1
ab wait 2500 >/dev/null 2>&1 || true
MOB=$(ab eval "var census=document.querySelector('[aria-label=Examination]');JSON.stringify([census?census.querySelectorAll('li').length===44:false,document.documentElement.scrollWidth<=390,census?census.textContent.indexOf('Olympiad & contests')>=0:false])" 2>/dev/null | jqish '.')
echo "E7 mobile 390px:"
ck "$(echo "$MOB" | jqish '.[0]')" "44-exam census on mobile"
ck "$(echo "$MOB" | jqish '.[1]')" "no horizontal overflow"
ck "$(echo "$MOB" | jqish '.[2]')" "group headings render on mobile"
ab screenshot "$OUT/exams-mobile.png" >/dev/null 2>&1

echo
echo "e2e-exam-presets: $pass pass / $fail fail"
[ "$fail" = "0" ]
