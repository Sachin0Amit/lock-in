#!/usr/bin/env bash
# e2e-compose.sh — the Exam Composer flow on the UNIFIED Practice surface
# (owner chat directive 2026-11-30: "remove those 4 [tabs] and make a
# single"): exam scope census, honest unit map with status chips, unit
# expand shows lessons, "My format" inputs bound, and a REAL composed
# paper launched through the deck (composed: key — deterministic
# sections, unit-graded submit). Desktop 1280.
set -u
BASE=http://localhost:3000/practice
OUT=/tmp/e2e-compose
mkdir -p "$OUT"

agent-browser open "$BASE" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1

# 1. the unified deck exists; open the exam scope
DECK=$(agent-browser eval "JSON.stringify([document.body.textContent.indexOf('Build your practice')>=0,document.querySelectorAll('[role=tab]').length===0])" 2>/dev/null)
echo "DECK: $DECK"
agent-browser eval "var s=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.getAttribute('aria-label')||'')==='An exam syllabus'});if(s){s.click()};'scope'" >/dev/null 2>&1
agent-browser wait 2500 >/dev/null 2>&1 || true

# 2. census + unit map state after load (JEE Main default, covered pre-selected)
STATE=$(agent-browser eval "JSON.stringify({examination:(document.querySelector('[aria-label=Examination] h2')||{}).textContent||null,jeePressed:(Array.from(document.querySelectorAll('[aria-label=Examination] button')).find(function(b){return b.textContent.indexOf('JEE Main')>=0})||{getAttribute:function(){return ''}}).getAttribute('aria-pressed'),unitHeaders:Array.from(document.querySelectorAll('[aria-label*=Syllabus] h3')).map(function(h){return h.textContent}),unitRows:document.querySelectorAll('[aria-label*=Syllabus] li').length,checkedUnits:document.querySelectorAll('[aria-label*=Syllabus] input[type=checkbox]:checked').length,statusChips:Array.from(document.querySelectorAll('[aria-label*=Syllabus] span')).filter(function(s){return /covered|not written yet/.test(s.textContent)}).length})" 2>/dev/null)
echo "STATE: $STATE"

# 3. expand the first covered unit and read its lessons
agent-browser eval "var rows=Array.from(document.querySelectorAll('[aria-label*=Syllabus] li button')); var first=rows.find(function(r){return r.textContent.length>5}); if(first){first.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){first.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'expanded'}else 'none'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
UNIT=$(agent-browser eval "JSON.stringify({lessonList:Array.from(document.querySelectorAll('[aria-label*=Syllabus] li')).filter(function(li){return li.textContent.indexOf('lesson')>=0||li.textContent.indexOf('Ch ')>=0}).length})" 2>/dev/null)
echo "UNIT-EXPAND: $UNIT"

# 4. switch to Timed paper + My format; bind the inputs
agent-browser eval "var m=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.textContent||'').indexOf('Timed paper')>=0});if(m){m.click()};'mode'" >/dev/null 2>&1
agent-browser wait 1000 >/dev/null 2>&1 || true
agent-browser eval "var f=Array.from(document.querySelectorAll('button[role=radio]')).find(function(x){return (x.textContent||'').indexOf('My format')>=0});if(f){f.click()};'custom'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
FMT=$(agent-browser eval "var set=function(id,v){var i=document.getElementById(id);if(i){var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,v);i.dispatchEvent(new Event('input',{bubbles:true}))}};set('d-mcq','5');set('d-num','0');set('d-mins','10');set('d-marks','4');set('d-neg','1');'bound'" >/dev/null 2>&1; agent-browser eval "var s=document.querySelector('[aria-label=\\\"Build your practice\\\"]');var t=s?s.textContent:'';JSON.stringify({mcq:(document.getElementById('d-mcq')||{}).value||null,summary:t.indexOf('5 questions')>=0&&t.indexOf('10 min')>=0,composeBtn:!!Array.from(document.querySelectorAll('button')).find(function(b){return (b.textContent||'').trim()==='Compose paper'})})" 2>/dev/null)
echo "FORMAT: $FMT"

# 5. compose the paper THROUGH THE UI — the deck builds the composed key
agent-browser eval "var b=Array.from(document.querySelectorAll('button')).find(function(x){return (x.textContent||'').trim()==='Compose paper'});if(b){b.click()};'composed'" >/dev/null 2>&1
agent-browser wait 3500 >/dev/null 2>&1 || true
PAPER_UI=$(agent-browser eval "var ov=document.querySelector('div.fixed.inset-0');var t=ov?ov.textContent:'';JSON.stringify({overlay:!!ov,customName:t.indexOf('Custom · JEE Main')>=0,beginCta:t.indexOf('I am ready to begin')>=0,marking:t.indexOf('+4')>=0&&t.indexOf('−1')>=0})" 2>/dev/null)
echo "PAPER-UI: $PAPER_UI"

# 6. the same composed key regenerates deterministically through the app's own API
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

# 7. submit it back (unit breakdown path) — answers blank (skipped) is legal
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

# 8. attempts list shows the composed name
ATTEMPTS=$(curl -s http://localhost:3000/api/practice/attempts | python3 -c "
import json,sys
d=json.load(sys.stdin)
a=d.get('attempts',[])
print(json.dumps({'top':a[0]['presetName'] if a else None,'kind':a[0]['kind'] if a else None}))
")
echo "ATTEMPTS: $ATTEMPTS"
CONSOLE=$(agent-browser eval "JSON.stringify((window.__e2eErrors||[]).length)" 2>/dev/null)
echo "CONSOLE-ERRORS: $CONSOLE"

# verdict
python3 - "$PAPER_UI" "$PAPER" "$SUBMIT" "$ATTEMPTS" "$CONSOLE" <<'PY'
import json, sys
ok = True
def j(s):
    """tolerate agent-browser's inconsistent quoting (raw JSON or a quoted JSON string)"""
    for _ in range(2):
        try:
            v = json.loads(s)
        except Exception:
            return {}
        if isinstance(v, str):
            s = v
            continue
        return v
    return {}
ui, paper, submit, attempts, console = (j(x) for x in sys.argv[1:6])
if isinstance(console, str) and console.isdigit():
    console = int(console)
checks = [
  ('composed paper overlay opens', ui.get('overlay') is True),
  ('composed paper overlay opens with Custom · JEE Main', ui.get('customName') is True),
  ('instructions screen renders (begin CTA + marking)', ui.get('beginCta') is True and ui.get('marking') is True),
  ('API regenerates 5 questions', paper.get('count') == 5),
  ('API preset name is Custom · JEE Main', paper.get('presetName') == 'Custom · JEE Main'),
  ('single MCQ section +4/-1', paper.get('sections') == [{'label': 'Section 1 · MCQ', 'count': 5, 'marks': 4, 'neg': 1}]),
  ('submit graded 3 answered (12 max, −3 scored)', submit.get('maxScore') == 12 and submit.get('score') == -3),
  ('unit breakdown present', isinstance(submit.get('unitBreakdown'), list) and len(submit['unitBreakdown']) >= 1),
  ('attempt history carries the composed name', 'Custom · JEE Main' in (attempts.get('top') or '')),
  ('zero console errors', (console if isinstance(console, int) else 1) == 0),
]
for name, passed in checks:
    print(('  PASS ' if passed else '  FAIL ') + name)
    ok = ok and passed
sys.exit(0 if ok else 1)
PY
