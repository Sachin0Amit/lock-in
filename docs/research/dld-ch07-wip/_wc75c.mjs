import { readFileSync } from 'node:fs'

const src = readFileSync('/home/z/my-project/docs/research/dld-ch07-wip/part-dld75-c.ts', 'utf8')

// 1. strip the two SVG builder bodies (they may legally contain entities)
const body = src.replace(/export function dld75\w+Svg\(\): string \{[\s\S]*?\n\}/g, '')

// 2. eval-ish extraction of the blocks via a dynamic import is heavy; instead
// approximate the RichText surface: every double-quoted string in body after the builders
const strings = [...body.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1])

let words = 0
const clean = (s) => s.replace(/\$[^$]*\$/g, ' M ')
const wc = (s) => s.trim().split(/\s+/).filter(Boolean).length
for (const s of strings) words += wc(clean(s))
console.log('approx word count (RichText strings, math blanked):', words)

// 3. $ pairing per string
for (const s of strings) {
  const n = (s.match(/\$/g) || []).length
  if (n % 2 !== 0) console.log('UNPAIRED $ in:', s.slice(0, 90))
}

// 4. entity law + ^ outside math (RichText only)
for (const s of strings) {
  if (/&#|&lt;|&amp;|&quot;|&nbsp;/.test(s)) console.log('ENTITY in RichText:', s.slice(0, 90))
  const outside = s.replace(/\$[^$]*\$/g, '')
  if (outside.includes('^')) console.log('CARET outside math:', s.slice(0, 90))
  if (/&#\d+/.test(outside)) console.log('NUMERIC ENTITY:', s.slice(0, 90))
}

// 5. quiz structure from the raw text
const answers = [...src.matchAll(/answer: (\d+)/g)].map((m) => Number(m[1]))
console.log('quiz/exercise answer fields (should be quiz keys only, 5):', answers)
const optsPer = [...src.matchAll(/options: \[([\s\S]*?)\]\s*,\s*answer/g)].map((m) =>
  [...m[1].matchAll(/^\s*'/gm)].length
)
console.log('options per quiz item:', optsPer)

// 6. SVG text x-coord sanity: no text beyond viewBox width/height
for (const m of src.matchAll(/<text x="(-?[\d.]+)"[^>]*>([^<]*)<\/text>/g)) {
  const x = Number(m[1])
  if (x < 6 || x > 874) console.log('TEXT near/past edge:', m[2].slice(0, 40), 'x=', x)
}
console.log('self-gate scan complete')
