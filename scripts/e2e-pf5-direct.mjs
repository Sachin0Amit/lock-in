// e2e-pf5-direct.mjs — the direct-Playwright fallback for the ch.5 E2E
// battery (the RUN-26 sanctioned pattern when the agent-browser daemon
// degrades: sessions resetting between invocations). Same page script,
// same validators, same pass labels as e2e-pf5.sh; one browser process,
// fresh page per pass.
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'

const SEATS = [
  ['pf-51', 'pf-the-universal-law', [1, 0, 2, 3, 1], 2, 2, 4, 2, /universal|inverse|superposition|gravitational|Cavendish/],
  ['pf-52', 'pf-mass-weight-and-g', [2, 3, 0, 1, 2], 35, 2, 4, 2, /mass|weight|free fall|kilogram|spring balance/],
  ['pf-53', 'pf-thrust-pressure-and-hydrostatics', [0, 1, 3, 2, 0], 24, 2, 4, 3, /pressure|thrust|pascal|hydrostatic|dam|hydraulic/],
  ['pf-54', 'pf-archimedes-and-apparent-weight', [3, 0, 1, 2, 3], 45, 2, 5, 2, /buoyan|Archimedes|apparent|relative density|displaced/],
  ['pf-55', 'pf-g-variation-and-satellites', [1, 2, 3, 0, 1], 60, 2, 4, 2, /height|depth|satellite|escape|geostationary|weightlessness/],
  ['pf-56', 'pf-the-gravitation-register', [2, 1, 0, 3, 2], 46, 2, 4, 3, /register|formula|misconception|classic|escape/],
]

const BASE = 'http://localhost:3000/book/foundation-physics/lesson/'
const browser = await chromium.launch({ headless: true })
let pass = 0
let fail = 0

const pageJsFor = (slug, key, vocabSrc) => {
  const tpl = readFileSync(`scripts/e2e-${slug}.page.js`, 'utf8')
  return tpl
}

for (const [label, slug, key, katexMin, figMin, svgAllMin, tablesMin, vocabRe] of SEATS) {
  const pageJs = readFileSync(`scripts/e2e-${label}.page.js`, 'utf8')
  for (const [passLabel, viewport, dark] of [['desktop', { width: 1280, height: 900 }, false], ['mobile', { width: 390, height: 844 }, false], ['dark', { width: 1280, height: 900 }, true]]) {
    const page = await browser.newPage({ viewport })
    const consoleErrors = []
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
    let d = null
    let sc = {}
    try {
      // dev-server respawn guard (the setsid restart law): the server has
      // died mid-run twice — on any connection refusal, restart + wait.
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
    const chk = (ok, m) => { if (ok) { pass++ } else { fail++ } ; console.log((ok ? '  PASS ' : '  FAIL ') + m) }
    chk(d.hasBody === true, 'lesson body')
    chk(d.quizClicked === 5, `quiz: 5 answers clicked on intended keys (got ${d.quizClicked})`)
    chk(d.showButtons >= 6, `show-solution buttons >= 6 (got ${d.showButtons})`)
    chk(d.katexNodes >= katexMin, `KaTeX nodes >= ${katexMin} (got ${d.katexNodes})`)
    chk(d.dollarInText === 0, `raw $ in text 0 (got ${d.dollarInText})`)
    chk(d.svgCount >= figMin, `body figures rendered >= ${figMin} (got ${d.svgCount})`)
    chk(d.svgAll >= svgAllMin, `body + SOLUTION figures >= ${svgAllMin} (v9.0) (got ${d.svgAll})`)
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
console.log('')
console.log(`e2e-pf5-direct: ${pass} PASS, ${fail} FAIL`)
process.exit(fail > 0 ? 1 : 0)
