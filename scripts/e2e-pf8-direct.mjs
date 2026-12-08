// e2e-pf8-direct.mjs — the direct-Playwright battery for the ch.8 E2E
// (the e2e-pf7-direct.mjs pattern): six lessons x desktop/mobile/dark,
// quiz on the shipped keys, KaTeX floor, solution expansion, overflow,
// console errors. Floors from /tmp/pf8-floors.json (85% of measured).
import { chromium } from 'playwright'
import { readFileSync, existsSync } from 'node:fs'

const SEATS = [
  ['pf-81', 'pf-the-wave-picture', [3, 2, 0, 1, 3], /wave|transverse|longitudinal|wavelength|amplitude|frequency/],
  ['pf-82', 'pf-how-sound-travels', [0, 1, 3, 2, 0], /sound|medium|compression|rarefaction|bell|speed/],
  ['pf-83', 'pf-echo-and-reverberation', [2, 1, 0, 3, 1], /echo|reverberat|reflect|persistence|surface|thunder/],
  ['pf-84', 'pf-ultrasound-and-sonar', [1, 3, 2, 0, 2], /ultrasound|sonar|infrasound|echolocation|bat|naval/],
  ['pf-85', 'pf-loudness-pitch-and-timbre', [3, 0, 1, 2, 1], /loudness|pitch|timbre|decibel|amplitude|ear/],
  ['pf-86', 'pf-the-wave-and-sound-register', [0, 2, 3, 1, 0], /register|formula|misconception|classic|archetype|self-test/],
]

const BASE = 'http://localhost:3000/book/foundation-physics/lesson/'
const FLOORS = existsSync('/tmp/pf8-floors.json')
  ? JSON.parse(readFileSync('/tmp/pf8-floors.json', 'utf8'))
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
if (!existsSync('/tmp/pf8-floors.json')) {
  console.log('MEASURED (desktop passes): ' + JSON.stringify(measured))
}
console.log('')
console.log(`e2e-pf8-direct: ${pass} PASS, ${fail} FAIL`)
process.exit(fail > 0 ? 1 : 0)
