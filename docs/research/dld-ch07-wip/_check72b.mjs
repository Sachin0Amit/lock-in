import { createJiti } from 'jiti'
import * as url from 'node:url'
import { readFileSync } from 'node:fs'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld72-b.ts').href)
const blocks = mod.blocks72b
const raw = readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld72-b.ts', 'utf8')

let fails = 0
const fail = (m) => { fails++; console.log('FAIL: ' + m) }

// exports census
const need = ['blocks72b', 'dld72BcdRippleSvg', 'dld72UpdownSvg']
for (const n of need) if (typeof mod[n] === 'undefined') fail('missing export: ' + n)

// ---- 1. collect all RichText strings ----
const rich = []
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': rich.push(b.text); break
    case 'callout': rich.push(b.title, b.text); break
    case 'terms': for (const t of b.items) rich.push(t.term, t.def); break
    case 'equation': if (b.note) rich.push(b.note); break
    case 'derivation':
      rich.push(b.title, b.statement)
      for (const s of b.steps) { rich.push(s.label, s.explanation) }
      rich.push(b.result); break
    case 'example':
      rich.push(b.title); for (const s of b.steps) rich.push(s)
      if (b.answer) rich.push(b.answer); break
    case 'figure': rich.push(b.caption); break
    case 'table':
      if (b.caption) rich.push(b.caption)
      for (const h of b.head) rich.push(h)
      for (const r of b.rows) for (const c of r) rich.push(c)
      break
    case 'list': for (const i of b.items) rich.push(i); break
    case 'formula': rich.push(b.name); if (b.note) rich.push(b.note); break
  }
}

// ---- 2. entity law ----
for (const t of rich) if (/&#|&[a-z]+;/.test(t)) fail('HTML entity in RichText: ' + t.slice(0, 60))
if (/&#/.test(raw)) fail('literal &# found anywhere in file')

// ---- 3. $ pairing + no ^ outside math + bare prime outside math ----
for (const t of rich) {
  const dollars = (t.match(/\$/g) || []).length
  if (dollars % 2 !== 0) fail('unpaired $ in: ' + t.slice(0, 80))
  const outside = t.replace(/\$[^$]*\$/g, '')
  if (/\^/.test(outside)) fail('^ outside math in: ' + t.slice(0, 80))
  const segs = t.split(/\$[^$]*\$/g)
  for (const seg of segs) {
    const barePrimes = seg.match(/(?<=[A-Za-z0-9_])'(?![a-z])/g)
    if (barePrimes) fail("prime ' outside math: " + seg.slice(0, 80))
  }
}

// ---- 4. plain-field law (formula names, terms terms) ----
for (const b of blocks) {
  if (b.kind === 'terms') for (const t of b.items) if (/\$/.test(t.term)) fail('$ in term field: ' + t.term)
  if (b.kind === 'formula') if (/\$/.test(b.name) || /\^/.test(b.name)) fail('math in formula name: ' + b.name)
}

// ---- 5. SVG audit ----
const svgs = [mod.dld72BcdRippleSvg(), mod.dld72UpdownSvg()]
svgs.forEach((svg, idx) => {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const textRe = /<text x="([-\d.]+)" y="([-\d.]+)"/g
  let m, count = 0, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9
  while ((m = textRe.exec(svg))) {
    count++
    const x = +m[1], y = +m[2]
    minx = Math.min(minx, x - 60); maxx = Math.max(maxx, x + 60)
    miny = Math.min(miny, y - 10); maxy = Math.max(maxy, y + 4)
    if (x < 8 || x > W - 8 || y < 8 || y > H - 8) fail(`fig${idx + 1}: text at (${x},${y}) outside safe area ${W}x${H}`)
  }
  console.log(`info: fig${idx + 1} viewBox ${W}x${H}, texts ${count}, crude ink box x[${minx}..${maxx}] y[${miny}..${maxy}]`)
  const fat = svg
    .replace(/paint-order="stroke" stroke="#ffffff" stroke-width="3"[^>]*>/g, '>') // the mandated text halo, exempt
    .match(/stroke-width="([2-9](\.\d+)?|1\d)"/g)
  if (fat) { const uniq = [...new Set(fat)]; if (uniq.some(u => parseFloat(u.match(/[\d.]+/)) > 2.5)) fail(`fig${idx + 1}: stroke-width > 2.5: ` + uniq.join(',')) }
  // text-vs-text overlap heuristic: estimate each text bbox from anchor, font-size and length
  const boxes = []
  const tRe = /<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]+)<\/text>/g
  let t
  while ((t = tRe.exec(svg))) {
    const [, xs, ys, anchor, fs, txt] = t
    const w = txt.length * (+fs) * 0.56, h = +fs
    const x = +xs
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    // realistic glyph box: ascender 0.75·fs above baseline, descender 0.25·fs below
    boxes.push({ x0, y0: +ys - h * 0.75, x1: x0 + w, y1: +ys + h * 0.25, txt: txt.slice(0, 30) })
  }
  for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
    const p = boxes[a], q = boxes[b]
    if (p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1)
      fail(`fig${idx + 1}: text overlap: "${p.txt}" vs "${q.txt}"`)
  }
  console.log(`info: fig${idx + 1}: pairwise text-overlap check on ${boxes.length} estimated boxes`)
  const innerTexts = [...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(t => t[1])
  for (const it of innerTexts) if (/[<&](?![a-z]+;)/.test(it.replace(/<tspan[^>]*>|<\/tspan>/g, ''))) fail(`fig${idx + 1}: raw < or & in text: ` + it.slice(0, 50))
  if (!/aria-label="/.test(svg)) fail(`fig${idx + 1}: missing aria-label`)
  if (!/<\/svg>/.test(svg)) fail(`fig${idx + 1}: unclosed svg`)
})

// ---- 6. structure census + word count ----
const kinds = {}
for (const b of blocks) kinds[b.kind] = (kinds[b.kind] || 0) + 0 + 1
console.log('info: block census', JSON.stringify(kinds))
console.log('info: paras:', kinds.para, '| headings:', kinds.heading, '| figures:', kinds.figure, '| tables:', kinds.table, '| callouts:', kinds.callout, '| examples:', kinds.example)

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
let n = 0
for (const b of blocks) {
  switch (b.kind) {
    case 'para': case 'heading': n += words(clean(b.text)); break
    case 'callout': n += words(clean(b.title)) + words(clean(b.text)); break
    case 'terms': for (const t of b.items) n += words(clean(t.term)) + words(clean(t.def)); break
    case 'equation': n += b.note ? words(clean(b.note)) : 0; break
    case 'derivation':
      n += words(clean(b.title)) + words(clean(b.statement))
      for (const s of b.steps) n += words(clean(s.label)) + words(clean(s.explanation))
      n += words(clean(b.result)); break
    case 'example':
      n += words(clean(b.title))
      for (const s of b.steps) n += words(clean(s))
      if (b.answer) n += words(clean(b.answer)); break
    case 'figure': n += words(clean(b.caption)); break
    case 'table':
      n += b.caption ? words(clean(b.caption)) : 0
      for (const h of b.head) n += words(clean(h))
      for (const r of b.rows) for (const c of r) n += words(clean(c))
      break
    case 'list': for (const i of b.items) n += words(clean(i)); break
    case 'formula': n += words(clean(b.name)) + (b.note ? words(clean(b.note)) : 0); break
  }
}
console.log('---- TOTAL COUNTED WORDS:', n, '(floor for this part: 2400)')

console.log(fails === 0 ? 'ALL SELF-GATE CHECKS PASSED' : `${fails} FAILURES`)
