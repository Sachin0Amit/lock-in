#!/usr/bin/env python3
"""gen-pf6-e2e.py — PHYSICS RUN 8 chapter battery (the gen-pf5-e2e.py +
e2e-pf5-direct.mjs pattern): emits the six per-lesson .page.js probes and
the direct-Playwright driver e2e-pf6-direct.mjs for FOUNDATION-PHYSICS
ch.6 'Work, Energy and Power' (6.1-6.6, shipped by PHYSICS RUN 8).
Floors live in /tmp/pf6-floors.json (write {'katex': [...], 'svgall': [...],
'tables': [...]} at 85% of measured; missing file -> floors 0, measure mode).
"""
import json
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    ("pf-61", "pf-work-and-its-angle", [1, 0, 3, 2, 0],
     r"work|angle|joule|frame|displacement|cosine"),
    ("pf-62", "pf-energy-forms-and-conservation", [2, 3, 0, 1, 2],
     r"kinetic|potential|conservation|theorem|gravity|ledger"),
    ("pf-63", "pf-power-and-the-kilowatt-hour", [0, 1, 2, 3, 1],
     r"power|watt|kilowatt|hour|horsepower|stairs"),
    ("pf-64", "pf-simple-machines-and-the-lever", [3, 0, 1, 2, 3],
     r"machine|lever|fulcrum|advantage|velocity ratio|crowbar"),
    ("pf-65", "pf-the-wheel-and-axle-and-gears", [1, 2, 0, 3, 1],
     r"wheel|axle|gear|teeth|bicycle|windlass"),
    ("pf-66", "pf-the-work-energy-register", [0, 3, 1, 2, 0],
     r"register|formula|misconception|classic|archetype"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-PHYSICS ch.6
// lesson {slug} (quiz keys {key}; pins calibrated from the shipped census,
// PHYSICS RUN 8 chapter battery, 2026-12-08).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /\\d+ question/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

var intended = {key};
var clicked = 0;
if (quizSection) {{
  var allButtons = Array.prototype.slice.call(quizSection.querySelectorAll('button'))
    .filter(function (b) {{ return !/retake/i.test(b.textContent || ''); }});
  var groups = {{}};
  Array.prototype.forEach.call(allButtons, function (b) {{
    var wrap = b.closest('div.px-5');
    var key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div.px-5'), wrap);
    (groups[key] = groups[key] || []).push(b);
  }});
  Object.keys(groups).sort(function (a, b) {{ return a - b; }}).forEach(function (kk, i) {{
    var btns = groups[kk];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) {{ btns[idx].click(); clicked++; }}
  }});
}}
r.quizClicked = clicked;

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) {{ return /show/i.test(b.textContent || '') && /solution|answer/i.test(b.textContent || ''); }});
var expanded = 0;
showBtns.slice(0, 4).forEach(function (b) {{ b.click(); expanded++; }});
r.showButtons = showBtns.length;

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = (window.katexRenderErrors || []).length;
r.dollarInText = (body ? body.textContent.split('$').length - 1 : 0);
r.svgCount = body ? body.querySelectorAll('svg').length : 0;
var lessonSvgs = Array.prototype.slice.call((body || document).querySelectorAll('svg'));
r.svgAll = lessonSvgs.length;
r.rawDollarInSvg = lessonSvgs.filter(function (s) {{ return (s.textContent || '').indexOf('$') !== -1; }}).length;
r.tables = body ? body.querySelectorAll('table').length : 0;
r.images = body ? Array.prototype.slice.call(body.querySelectorAll('img')).filter(function (i) {{ return i.naturalWidth > 0; }}).length : 0;
r.vocabHit = /{vocab_re}/.test(body ? body.textContent : '');
r.chips = (function () {{ try {{ return document.querySelectorAll('a[href*="/lesson/"]').length; }} catch (e) {{ return -1; }} }})();
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH_DIRECT = r"""// e2e-pf6-direct.mjs — the direct-Playwright battery for the ch.6 E2E
// (the e2e-pf5-direct.mjs pattern): six lessons x desktop/mobile/dark,
// quiz on the shipped keys, KaTeX floor, solution expansion, overflow,
// console errors. Floors from /tmp/pf6-floors.json (85% of measured).
import { chromium } from 'playwright'
import { readFileSync, existsSync } from 'node:fs'

const SEATS = __SEATS__

const BASE = 'http://localhost:3000/book/foundation-physics/lesson/'
const FLOORS = existsSync('/tmp/pf6-floors.json')
  ? JSON.parse(readFileSync('/tmp/pf6-floors.json', 'utf8'))
  : { katex: [0, 0, 0, 0, 0, 0], svgall: [0, 0, 0, 0, 0, 0], tables: [0, 0, 0, 0, 0, 0] }
const browser = await chromium.launch({ headless: true })
let pass = 0
let fail = 0
const measured = []

for (let si = 0; si < SEATS.length; si++) {
  const [label, slug, key, vocabRe] = SEATS[si]
  const pageJs = readFileSync(`scripts/e2e-${label}.page.js`, 'utf8')
  for (const [passLabel, viewport, dark] of [['desktop', { width: 1280, height: 900 }, false], ['mobile', { width: 390, height: 844 }, false], ['dark', { width: 1280, height: 900 }, true]]) {
    const page = await browser.newPage({ viewport })
    const consoleErrors = []
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
    let d = null
    let sc = {}
    try {
      let up = false
      try {
        const r = await fetch('http://localhost:3000/', { signal: AbortSignal.timeout(8000) })
        up = r.ok
      } catch { up = false }
      if (!up) {
        const { execSync } = await import('node:child_process')
        try { execSync('pkill -f "next dev" || true', { shell: '/bin/bash' }) } catch {}
        execSync('setsid nohup bun run dev > dev.log 2>&1 &', { cwd: '/home/z/my-project/lock-in', shell: '/bin/bash', timeout: 10000 })
        for (let i = 0; i < 30; i++) {
          await new Promise((r) => setTimeout(r, 2000))
          try { const r = await fetch('http://localhost:3000/', { signal: AbortSignal.timeout(5000) }); if (r.ok) break } catch {}
        }
      }
      await page.goto(BASE + slug, { waitUntil: 'networkidle', timeout: 45000 })
      await page.waitForTimeout(1200)
      for (let i = 0; i < 6; i++) {
        const cur = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length)
        await page.waitForTimeout(500)
        const cur2 = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length)
        if (cur === cur2 && cur > 0) break
      }
      if (dark) await page.evaluate(() => document.documentElement.classList.add('dark'))
      await page.evaluate(() => { window.__e2eErrors = []; const ce = console.error; console.error = function () { window.__e2eErrors.push([].slice.call(arguments).join(' ')); ce.apply(console, arguments) }; return 'installed' })
      d = await page.evaluate(pageJs)
      if (typeof d === 'string') d = JSON.parse(d)
      await page.waitForTimeout(500)
      sc = await page.evaluate(() => JSON.stringify({
        scoreText: (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1),
        solPills: Array.prototype.slice.call(document.querySelectorAll('span')).filter((s) => s.textContent.trim() === 'Sol.').length,
        consoleErrors: (window.__e2eErrors || []).length,
      }))
      if (typeof sc === 'string') sc = JSON.parse(sc)
    } catch (e) {
      console.log(`== ${label} (${passLabel}) ==`)
      console.log('  FAIL navigation/render: ' + String(e.message).slice(0, 160))
      fail += 1
      await page.close()
      continue
    }
    console.log(`== ${label} (${passLabel}) ==`)
    if (passLabel === 'desktop') measured.push({ label, katex: d.katexNodes, svgAll: d.svgAll, tables: d.tables, quizKey: key })
    const katexMin = FLOORS.katex[si] ?? 0
    const svgAllMin = FLOORS.svgall[si] ?? 0
    const tablesMin = FLOORS.tables[si] ?? 0
    const chk = (ok, m) => { if (ok) { pass++ } else { fail++ }; console.log((ok ? '  PASS ' : '  FAIL ') + m) }
    chk(d.hasBody === true, 'lesson body')
    chk(d.quizClicked === 5, `quiz: 5 answers clicked on intended keys (got ${d.quizClicked})`)
    chk(d.showButtons >= 6, `show-solution buttons >= 6 (got ${d.showButtons})`)
    chk(d.katexNodes >= katexMin, `KaTeX nodes >= ${katexMin} (got ${d.katexNodes})`)
    chk(d.dollarInText === 0, `raw $ in text 0 (got ${d.dollarInText})`)
    chk(d.svgCount >= 2, `body figures rendered >= 2 (got ${d.svgCount})`)
    chk(d.svgAll >= Math.max(svgAllMin, 4), `body + SOLUTION figures >= ${Math.max(svgAllMin, 4)} (v9.0) (got ${d.svgAll})`)
    chk(d.rawDollarInSvg === 0, `no raw LaTeX in SVG text (got ${d.rawDollarInSvg})`)
    chk(d.tables >= tablesMin, `teaching tables present >= ${tablesMin} (got ${d.tables})`)
    chk(vocabRe.test(d.vocabHit === true ? 'true' : String(d.vocabHit)) || d.vocabHit === true, 'lesson vocabulary present')
    chk(d.chips >= 1, `nav/prereq chips >= 1 (got ${d.chips})`)
    chk(d.docScrollW <= d.innerWidth + 1, `no horizontal overflow (${d.docScrollW} vs ${d.innerWidth})`)
    if (sc.scoreText) chk(/5\/5/.test(sc.scoreText[0] || ''), `quiz scored 5/5 live (${sc.scoreText && sc.scoreText[0]})`)
    chk((sc.solPills || 0) >= 3, `Sol. pills >= 3 after expansion (got ${sc.solPills || 0})`)
    chk(!(sc.consoleErrors || 0), `console errors 0 (got ${sc.consoleErrors || 0})`)
    await page.close()
  }
}

await browser.close()
if (!existsSync('/tmp/pf6-floors.json')) {
  console.log('MEASURED (desktop passes): ' + JSON.stringify(measured))
}
console.log('')
console.log(`e2e-pf6-direct: ${pass} PASS, ${fail} FAIL`)
process.exit(fail > 0 ? 1 : 0)
"""

seats_ts = "  " + ",\n  ".join(
    f"['{label}', '{slug}', {json.dumps(key)}, /{vocab}/]"
    for label, slug, key, vocab in SEATS
)
seats_ts = "const __SEATS__PLACEHOLDER__"
sh_out = SH_DIRECT.replace("__SEATS__", "[\n" + ",\n".join(
    f"  ['{label}', '{slug}', {json.dumps(key)}, /{vocab}/]"
    for label, slug, key, vocab in SEATS
) + ",\n]")

for label, slug, key, vocab in SEATS:
    path = os.path.join(ROOT, f"scripts/e2e-{label}.page.js")
    open(path, "w", encoding="utf-8").write(PAGE_JS.format(label=label, slug=slug, key=json.dumps(key), vocab_re=vocab))
    print("wrote", path)

out_path = os.path.join(ROOT, "scripts/e2e-pf6-direct.mjs")
open(out_path, "w", encoding="utf-8").write(sh_out)
print("wrote", out_path)
