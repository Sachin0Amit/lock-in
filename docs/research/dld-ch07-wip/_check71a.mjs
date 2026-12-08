import { createJiti } from 'jiti'
import * as url from 'node:url'
import { readFileSync } from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld71-a.ts').href)
const blocks = mod.blocks71a
const raw = readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld71-a.ts', 'utf8')

let fails = 0
const fail = (m) => { fails++; console.log('FAIL: ' + m) }

// ---- 1. collect all RichText strings ----
const rich = []
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': rich.push(b.text); break
    case 'callout': rich.push(b.title, b.text); break
    case 'terms': for (const t of b.items) rich.push(t.def); break
    case 'equation': if (b.note) rich.push(b.note); break
    case 'derivation':
      rich.push(b.title, b.statement)
      for (const s of b.steps) { rich.push(s.label, s.explanation) }
      rich.push(b.result); break
    case 'example':
      rich.push(b.title); for (const s of b.steps) rich.push(s)
      if (b.answer) rich.push(b.answer); break
    case 'figure': rich.push(b.caption); break
  }
}

// ---- 2. entity law: no HTML entities in RichText ----
for (const t of rich) if (/&#|&[a-z]+;/.test(t)) fail('HTML entity in RichText: ' + t.slice(0, 60))
if (/&#/.test(raw)) fail('literal &# found anywhere in file')

// ---- 3. $ pairing + no ^ outside math + prime audit ----
for (const t of rich) {
  const dollars = (t.match(/\$/g) || []).length
  if (dollars % 2 !== 0) fail('unpaired $ in: ' + t.slice(0, 70))
  const outside = t.replace(/\$[^$]*\$/g, '')
  if (/\^/.test(outside)) fail('^ outside math in: ' + t.slice(0, 70))
  if (/[0-9A-Za-z]'/.test(t) && !/'[^']*'/.test(t)) { /* apostrophes in words like "register's" are fine — skip */ }
}
// primes: ' must only occur inside $...$ (as KaTeX prime) or as English possessive in prose
// KaTeX prime pattern inside math: L' Q_i' etc. Possessive outside math is legal English.
for (const t of rich) {
  const segs = t.split(/\$[^$]*\$/g) // outside-math segments
  for (const seg of segs) {
    const barePrimes = seg.match(/(?<=[A-Za-z0-9_])'(?![a-z])/g) // e.g. Q' outside math (not possessive)
    if (barePrimes) fail("prime ' used outside math: " + seg.slice(0, 70))
  }
}
// real Unicode prime ′ allowed in prose (e.g., Q′): report count only
const primeCount = rich.join(' ').match(/′/g)?.length ?? 0
console.log('info: real-Unicode ′ in RichText prose:', primeCount)

// ---- 4. formula-name / terms-term plain-field law ----
for (const b of blocks) {
  if (b.kind === 'terms') for (const t of b.items) {
    if (/\$/.test(t.term)) fail('$ in terms term field: ' + t.term)
  }
}

// ---- 5. SVG audit: every <text> inside viewBox with >= 8px margin; no raw < or & in text ----
const svgs = [mod.dld71ParallelLoadSvg(), mod.dld71ShiftChainSvg()]
svgs.forEach((svg, idx) => {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const textRe = /<text x="([-\d.]+)" y="([-\d.]+)"/g
  let m, count = 0, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9
  while ((m = textRe.exec(svg))) {
    count++
    const x = +m[1], y = +m[2]
    // crude glyph extents: text-anchor unknown → allow ±60px around x, ±10 around y
    minx = Math.min(minx, x - 60); maxx = Math.max(maxx, x + 60)
    miny = Math.min(miny, y - 10); maxy = Math.max(maxy, y + 4)
    if (x < 8 || x > W - 8 || y < 8 || y > H - 8) {
      fail(`fig${idx + 1}: text at (${x},${y}) outside safe viewBox area ${W}x${H}`)
    }
  }
  console.log(`info: fig${idx + 1} viewBox ${W}x${H}, <text> count ${count}, crude ink box x[${minx}..${maxx}] y[${miny}..${maxy}]`)
  // strokes width law
  const fat = svg.match(/stroke-width="([2-9](\.\d+)?|1\d)"/g)
  if (fat) { const uniq = [...new Set(fat)]; if (uniq.some(u => parseFloat(u.match(/[\d.]+/)) > 2.5)) fail(`fig${idx + 1}: stroke-width above 2.5: ` + uniq.join(',')) }
  // XML safety: no bare < or & inside text content
  const innerTexts = [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(t => t[1])
  for (const it of innerTexts) if (/[<&](?![a-z]+;)/.test(it.replace(/<tspan[^>]*>|<\/tspan>/g, ''))) fail(`fig${idx + 1}: raw < or & in text: ` + it.slice(0, 50))
  // aria-label present
  if (!/aria-label="/.test(svg)) fail(`fig${idx + 1}: missing aria-label`)
})

// ---- 6. structure census ----
const kinds = {}
for (const b of blocks) kinds[b.kind] = (kinds[b.kind] || 0) + 1
console.log('info: block census', JSON.stringify(kinds))
const figs = blocks.filter(b => b.kind === 'figure')
console.log('info: figures:', figs.length, '| svg builders distinct:', new Set(figs.map(f => f.svg.slice(0, 120))).size)

console.log(fails === 0 ? 'ALL SELF-GATE CHECKS PASSED' : `${fails} FAILURES`)
