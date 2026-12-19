#!/usr/bin/env bash
# e2e-pmech-ch5.sh — per-lesson E2E for MECHANICS ch.5 "Work and Energy in Full" (PHYSICS LANE RUN 23 close chain, 2026-12-20) — the raster seats (5.1 + 5.6) (PHYSICS LANE RUN 23 close chain, 2026-12-20) — the two
# new lessons (5.1 + 5.6), desktop 1280 + mobile 390 + dark-mode; quiz
# interactivity on the shipped keys + KaTeX + console-error capture +
# solution-figure expansion + overflow checks (the e2e-mech3.sh pattern).
set -u

run_lesson () {  # $1 label, $2 slug, $3 keycsv
  local LABEL="$1" SLUG="$2" KEYCSV="$3"
  local BASE="http://localhost:3000/book/mechanics/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "scripts/e2e-pmech-ch5.page.js")
  PAGE_JS="window.__PMECH_KEY__=[$KEYCSV]; $PAGE_JS"

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    bash scripts/e2e-pf10-server.sh || exit 1
  fi

  run_pass () {  # $1 = pass label
    agent-browser close >/dev/null 2>&1 || true
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    if [ "$1" = "mobile" ]; then
      agent-browser set viewport 390 844 >/dev/null 2>&1 || true
    else
      agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
    fi
    if [ "$1" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark'); 'dark'" >/dev/null 2>&1 || true
    fi
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2500 >/dev/null 2>&1 || true
    local PAGE2_JS
    PAGE2_JS=$(cat "scripts/e2e-pmech-ch5.page2.js")
    agent-browser eval "$PAGE_JS" > "$OUT/$1.click.json" 2>"$OUT/$1.click.err" || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser eval "$PAGE2_JS" > "$OUT/$1.json" 2>"$OUT/$1.err" || true
  }

  echo "== $LABEL ($SLUG): route $(curl -s -o /dev/null -w '%{http_code}' "$BASE") =="
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser eval "window.__errs=[]; window.addEventListener('error',function(e){window.__errs.push(String(e.message||e.type))}); 'hooked'" >/dev/null 2>&1 || true

  run_pass desktop
  run_pass mobile
  run_pass dark

  node -e "
    const fs = require('fs');
    const read = (f) => { try { let s = fs.readFileSync('$OUT/' + f, 'utf8').trim(); for (let i = 0; i < 3; i++) { try { s = JSON.parse(s); } catch (e) { break; } } return s; } catch (e) { return null; } };
    const dc = read('desktop.click.json') || {}, d = read('desktop.json'), m = read('mobile.json'), k = read('dark.json');
    const kc = read('dark.click.json') || {};
    let bad = 0;
    const chk = (name, ok, note) => { console.log((ok ? '  PASS ' : '  FAIL ') + name + (note ? ' — ' + note : '')); if (!ok) bad++; };
    if (!d || !m || !k) { console.log('  PARSE FAIL — see $OUT/*.err'); process.exit(1); }
    chk('quiz interactivity 5/5 (desktop)', dc.quizClicked === 5 && d.quizScore5 === 1, 'clicked ' + dc.quizClicked);
    chk('quiz interactivity 5/5 (dark)', kc.quizClicked === 5 && k.quizScore5 === 1, 'clicked ' + kc.quizClicked);
    chk('KaTeX 0 errors', d.katexErrors === 0, d.katexNodes + ' nodes');
    chk('no raw \$ in lesson text', d.dollarInText === 0, String(d.dollarInText));
    chk('no raw \$ in any svg', d.rawDollarInSvg === 0 && m.rawDollarInSvg === 0, '');
    chk('no caret in any svg text (amendment 15)', d.caretInSvgText === 0, '');
    chk('body figures present (desktop)', d.figures >= 3, String(d.figures));
    chk('tables or figures present', d.tables + d.figures >= 3, d.tables + ' tables, ' + d.figures + ' figures');
    chk('show-solution buttons >= 12', d.showButtons >= 12, String(d.showButtons));
    chk('no overflow desktop', d.docScrollW <= 1280 + 2, d.docScrollW + 'px');
    chk('no overflow mobile', m.docScrollW <= 390 + 2 && m.innerWidth === 390, m.docScrollW + 'px @ iw ' + m.innerWidth);
    chk('no overflow dark', k.docScrollW <= 1280 + 2, k.docScrollW + 'px');
    chk('raster census (1 per raster seat)', d.imagesCensusDeferred === 1, String(d.imagesCensusDeferred));
    process.exit(bad === 0 ? 0 : 1);
  "
  local RC=$?
  echo "== $LABEL battery exit $RC =="
  return $RC
}

FAILED=0
run_lesson pmech51 "pmech-work-energy-theorem" "0, 0, 0, 3, 2" || FAILED=1
run_lesson pmech56 "pmech-helmholtz-theorem" "0, 3, 0, 2, 0" || FAILED=1
if [ "$FAILED" = "0" ]; then echo "E2E ALL GREEN"; else echo "E2E FAILURES PRESENT"; exit 1; fi
