#!/usr/bin/env bash
# e2e-compose.sh — the Exam Composer tab (owner chat directive 2026-11-30):
# tab present + first (Compose), exam census grouped, unit map with honest
# status chips, unit expand shows lessons, format inputs bound, and a REAL
# composed paper generated through /api/practice/paper with a composed:
# key (deterministic sections, unit-graded submit). Desktop 1280.
set -u
BASE=http://localhost:3000/practice
OUT=/tmp/e2e-compose
mkdir -p "$OUT"

agent-browser open "$BASE" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1

# 1. the Compose tab exists and is first
TABS=$(agent-browser eval "JSON.stringify(Array.from(document.querySelectorAll('[role=tab]')).map(function(t){return t.textContent.trim()}))" 2>/dev/null)
echo "TABS: $TABS"

# 2. click Compose
agent-browser eval "var t=Array.from(document.querySelectorAll('[role=tab]')).find(function(x){return x.textContent.trim().indexOf('Compose')>=0}); if(t){t.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){t.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'clicked'}else 'NOT FOUND'" >/dev/null 2>&1
agent-browser wait 4000 >/dev/null 2>&1 || true

# 3. census + unit map state after load (default exam pre-selected)
STATE=$(agent-browser eval "JSON.stringify({examination:(document.querySelector('[aria-label=Examination] h2')||{}).textContent||null,unitHeaders:Array.from(document.querySelectorAll('[aria-label*=Syllabus] h2')).map(function(h){return h.textContent}),unitRows:document.querySelectorAll('[aria-label*=Syllabus] li label, [aria-label*=Syllabus] input[type=checkbox]').length,checkedUnits:document.querySelectorAll('[aria-label*=Syllabus] input[type=checkbox]:checked').length,statusChips:Array.from(document.querySelectorAll('[aria-label*=Syllabus] span')).filter(function(s){return /covered|not written yet/.test(s.textContent)}).length,fmtBtn:(Array.from(document.querySelectorAll('button')).find(function(b){return b.textContent.trim()==='Compose paper'})||{}).textContent||null})" 2>/dev/null)
echo "STATE: $STATE"

# 4. expand the first covered unit and read its lessons
agent-browser eval "var rows=Array.from(document.querySelectorAll('[aria-label*=Syllabus] li button')); var first=rows.find(function(r){return r.textContent.length>5}); if(first){first.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){first.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'expanded'}else 'none'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
UNIT=$(agent-browser eval "JSON.stringify({lessonList:Array.from(document.querySelectorAll('[aria-label*=Syllabus] li')).filter(function(li){return li.textContent.indexOf('lesson')>=0||li.textContent.indexOf('Ch ')>=0}).length})" 2>/dev/null)
echo "UNIT-EXPAND: $UNIT"

# 5. compose a REAL paper through the running app's own API (composed key)
PAPER=$(curl -s -X POST http://localhost:3000/api/practice/paper -H 'content-type: application/json' \
  -d '{"presetKey":"composed:jee-main:o:5-0:10:4-1","band":"standard"}' \
  | python3 -c "
import json,sys
try:
    d=json.load(sys.stdin)
    paper=d.get('paper',[])
    meta=d.get('meta',{})
    preset=d.get('preset') or {}
    units = {}
    print(json.dumps({'count':len(paper),'presetName':preset.get('name'),'sections':[{'label':s['label'],'count':s['count'],'marks':s['marks'],'neg':s['negative']} for s in meta.get('sections',[])],'books':sorted(set(q['bookTitle'] for q in paper)),'chapters':len(set(q['chapterKey'] for q in paper))}))
except Exception as e:
    print(json.dumps({'error':str(e)}))
")
echo "PAPER: $PAPER"

# 6. submit it back (unit breakdown path) — answers blank (skipped) is legal
SUBMIT=$(curl -s -X POST http://localhost:3000/api/practice/submit -H 'content-type: application/json' \
  -d "{\"kind\":\"exam\",\"presetKey\":\"composed:jee-main:o:5-0:10:4-1\",\"seed\":123,\"secs\":120,\"band\":\"standard\",\"answers\":$(curl -s -X POST http://localhost:3000/api/practice/paper -H 'content-type: application/json' -d '{"presetKey":"composed:jee-main:o:5-0:10:4-1","band":"standard"}' | python3 -c "
import json,sys
d=json.load(sys.stdin)
# answer 3 of 5 with option 0 to exercise grading + unit breakdown
ans=[{'questionId':q['id'],'chosen':0,'section':0} for q in d['paper'][:3]]
print(json.dumps(ans))
")}" | python3 -c "
import json,sys
d=json.load(sys.stdin)
print(json.dumps({'percent':d.get('percent'),'score':d.get('score'),'maxScore':d.get('maxScore'),'unitBreakdown':d.get('unitBreakdown'),'breakdownChapters':len(d.get('breakdown',[]))}))
")
echo "SUBMIT: $SUBMIT"

# 7. console errors + attempts list shows the composed name
ATTEMPTS=$(curl -s http://localhost:3000/api/practice/attempts | python3 -c "
import json,sys
d=json.load(sys.stdin)
a=d.get('attempts',[])
print(json.dumps({'top':a[0]['presetName'] if a else None,'kind':a[0]['kind'] if a else None}))
")
echo "ATTEMPTS: $ATTEMPTS"
CONSOLE=$(agent-browser eval "JSON.stringify((window.__e2eErrors||[]).length)" 2>/dev/null)
echo "CONSOLE-ERRORS: $CONSOLE"
