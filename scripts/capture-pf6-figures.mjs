// capture-pf6-figures.mjs — the ch.6 VLM-sweep capture: every new figure
// (body + solution, solutions expanded) shot in light AND dark at native
// size, one PNG per figure per theme, to /tmp/pf6-figs/.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const LESSONS = [
  ['pf-61', 'pf-work-and-its-angle'],
  ['pf-62', 'pf-energy-forms-and-conservation'],
  ['pf-63', 'pf-power-and-the-kilowatt-hour'],
  ['pf-64', 'pf-simple-machines-and-the-lever'],
  ['pf-65', 'pf-the-wheel-and-axle-and-gears'],
  ['pf-66', 'pf-the-work-energy-register'],
]
const BASE = 'http://localhost:3000/book/foundation-physics/lesson/'
mkdirSync('/tmp/pf6-figs', { recursive: true })

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } })

for (const [label, slug] of LESSONS) {
  let ok = false
  for (let attempt = 0; attempt < 3 && !ok; attempt++) {
    try {
      await page.goto(BASE + slug, { waitUntil: 'networkidle', timeout: 45000 })
      ok = true
    } catch {
      await page.waitForTimeout(4000)
    }
  }
  try {
    await page.waitForTimeout(1500)
    for (let i = 0; i < 8; i++) {
      const a = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length)
      await page.waitForTimeout(500)
      const b = await page.evaluate(() => document.querySelectorAll('.lesson-body .katex').length)
      if (a === b && a > 0) break
    }
    // expand every solution so solution figures render
    await page.evaluate(() => {
      Array.prototype.slice.call(document.querySelectorAll('button'))
        .filter((b) => /show/i.test(b.textContent || '') && /solution|answer/i.test(b.textContent || ''))
        .forEach((b) => b.click())
    })
    await page.waitForTimeout(1200)
  } catch (e) {
    console.log(`${label}: setup skipped (${String(e.message).slice(0, 60)})`)
    continue
  }
  for (const theme of ['light', 'dark']) {
    try {
      await page.evaluate((t) => {
        if (t === 'dark') document.documentElement.classList.add('dark')
        else document.documentElement.classList.remove('dark')
      }, theme)
      await page.waitForTimeout(900)
      const n = await page.evaluate(() => Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).length)
      for (let idx = 0; idx < n; idx++) {
        try {
          const el = await page.$(`.lesson-body svg >> nth=${idx}`)
          if (!el) break
          await el.scrollIntoViewIfNeeded()
          await page.waitForTimeout(150)
          await el.screenshot({ path: `/tmp/pf6-figs/${label}-${theme}-f${idx}.png`, timeout: 8000 })
        } catch (e) {
          console.log(`  capture-skip ${label} ${theme} f${idx}: ${String(e.message).slice(0, 60)}`)
        }
      }
      console.log(`${label} ${theme}: ${n} figures`)
    } catch (e) {
      console.log(`${label} ${theme}: theme pass failed (${String(e.message).slice(0, 60)})`)
    }
  }
}
await browser.close()
console.log('capture done')
