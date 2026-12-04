/**
 * render_numbering_figures.playwright.ts — rasterize the dumped
 * numbering-visibility figure SVGs with the REAL browser engine (chromium
 * via playwright-core, paint-order supported), on the site's light and dark
 * page backdrops, for the strict VLM audit. Replaces the cairosvg fallback
 * whose engine ignores paint-order="stroke" (it paints the white halo OVER
 * the fill, making every haloed label vanish — an artifact, not a defect).
 *
 * Run: bun run scripts/render_numbering_figures.playwright.ts
 */
import { readdirSync, readFileSync, writeFileSync } from 'fs'
import { chromium } from 'playwright-core'

const OUT = '/tmp/fig'
const EXE = `${process.env.HOME}/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome`
const PAD = 28

const page = (name: string, svg: string, bg: string, bd: string): string => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  html,body{margin:0;padding:0;background:${bg}}
  #wrap{padding:${PAD}px;border:1px solid ${bd};border-radius:8px}
  svg{display:block;width:760px;height:auto}
</style></head>
<body><div id="wrap">${svg}</div></body></html>`

async function main() {
  const names = readdirSync(OUT).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort()
  const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-gpu'] })
  const ctx = await browser.newContext({ viewport: { width: 760 + 2 * PAD, height: 600 }, deviceScaleFactor: 1 })
  for (const name of names) {
    const svg = readFileSync(`${OUT}/${name}.svg`, 'utf-8')
    // the app's figure wrapper (blocks.tsx case 'figure') keeps the cream
    // paper bg-[#fffdf5] in BOTH modes — dark mode only darkens the border
    // (dark:border-stone-500). True backdrops, not raw page backgrounds:
    for (const [mode, bg, bd] of [
      ['light', '#fffdf5', '#d6d3d1'],
      ['dark', '#fffdf5', '#78716c'],
    ] as const) {
      const f = `${OUT}/${name}.render.html`
      writeFileSync(f, page(name, svg, bg, bd))
      const p = await ctx.newPage()
      await p.goto(`file://${f}`)
      await p.waitForTimeout(250)
      const el = p.locator('#wrap')
      await el.screenshot({ path: `${OUT}/${name}.${mode}.png` })
      await p.close()
      console.log(`${name}.${mode}.png written`)
    }
  }
  await browser.close()
}

main()
