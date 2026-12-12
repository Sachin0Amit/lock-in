// e2e-pf9-overlaps-expanded.mjs — expand every solution on each ch.8 lesson,
// then run the layer-1 overlap detector (audit-svg-overlaps.page.js) over the
// mounted body + solution SVGs. (The audit-svg-overlaps-expanded.sh pattern,
// adapted for the foundation-physics lesson base.)
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'

const PAGE_JS = readFileSync('scripts/audit-svg-overlaps.page.js', 'utf8')
const LESSONS = [
  'pf-reflection-and-plane-mirrors', 'pf-images-in-spherical-mirrors', 'pf-refraction-and-the-refractive-index',
  'pf-lenses-and-the-lens-formula', 'pf-prisms-dispersion-and-the-human-eye', 'pf-the-light-register',
]
const BASE = 'http://localhost:3000/book/foundation-physics/lesson/'
const browser = await chromium.launch({ headless: true })
const { execSync } = await import('node:child_process')
const serverUp = async () => { try { const r = await fetch('http://localhost:3000/', { signal: AbortSignal.timeout(6000) }); return r.ok } catch { return false } }
const ensureServer = async () => {
  if (await serverUp()) return true
  try { execSync('pkill -f "next dev" || true', { shell: '/bin/bash' }) } catch {}
  try { execSync('setsid nohup bun run dev > dev.log 2>&1 < /dev/null &', { cwd: '/home/z/my-project/lock-in', shell: '/bin/bash', timeout: 8000 }) } catch {}
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 4000))
    if (await serverUp()) return true
  }
  return false
}
let totalSvgs = 0
let totalIssues = 0
for (const slug of LESSONS) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  let parsed = null
  for (let attempt = 0; attempt < 3 && !parsed; attempt++) {
    await ensureServer()
    try {
      await page.goto(BASE + slug, { waitUntil: 'networkidle', timeout: 60000 })
      await page.waitForTimeout(800)
      await page.evaluate(() => {
        for (const b of document.querySelectorAll('button')) {
          if (/show/i.test(b.textContent || '') && /solution|answer/i.test(b.textContent || '')) b.click()
        }
      })
      await page.waitForTimeout(1200)
      const d = await page.evaluate(PAGE_JS)
      parsed = typeof d === 'string' ? JSON.parse(d) : d
    } catch (e) {
      console.log(`  (${slug} attempt ${attempt + 1} failed: ${String(e.message).slice(0, 80)} — restarting server)`)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
  if (!parsed) { console.log(`${slug}: FAILED after retries`); totalIssues += 1; await page.close(); continue }
  let lessonIssues = 0
  let svgs = 0
  for (const s of parsed) {
    svgs += 1
    lessonIssues += (s.issues || []).length
  }
  totalSvgs += svgs
  totalIssues += lessonIssues
  console.log(`${slug}: ${svgs} svgs (solutions expanded), ${lessonIssues} issues`)
  await page.close()
}
await browser.close()
console.log(`TOTAL: ${totalSvgs} svgs, ${totalIssues} issues`)
process.exit(totalIssues > 0 ? 1 : 0)
