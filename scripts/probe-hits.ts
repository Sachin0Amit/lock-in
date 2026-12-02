/**
 * probe-hits.ts — for the current strict-audit JSON of a book, for every
 * flagged figure print WHICH element passes the hit point (tag + first 88
 * chars), so fixes can target the right stroke.
 * Run: bun run scripts/probe-hits.ts <bookId> [chPrefix]
 */
import { readFileSync } from 'node:fs'

const book = process.argv[2]
const prefix = process.argv[3] ?? ''
const raw = readFileSync(`/tmp/strict-${book}.json`, 'utf8').trim()
let data: any[] = JSON.parse(raw)
if (typeof data === 'string') data = JSON.parse(data)

const html = readFileSync(`/tmp/book-harness/${book}/index.html`, 'utf8')
const figs = [...html.matchAll(/<figure data-file="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)]

for (const f of data) {
  if (!f.issues?.length) continue
  if (prefix && !f.file.startsWith(prefix)) continue
  const match = figs.find((m) => m[1] === f.file)
  if (!match) continue
  const svg = match[2]
  console.log(`\n=== ${f.file} ===`)
  for (const i of f.issues) {
    if (i.type === 'TEXT/TEXT') {
      console.log(`  [${i.type}] '${i.a}' x '${i.b}'`)
      continue
    }
    const at = i.at as [number, number] | undefined
    if (!at) {
      console.log(`  [${i.type}] '${i.a ?? i.g}' box=${JSON.stringify(i.aAt)} vb=${JSON.stringify(i.vb)}`)
      continue
    }
    const cands: string[] = []
    for (const el of svg.matchAll(/<(line|path|circle|ellipse|rect|polygon|polyline)([^>]*)>/g)) {
      const attrs = el[2]
      const xy = attrs.match(/(?:x1|cx|x)="(-?[\d.]+)"[^>]*?(?:y1|cy|y)="(-?[\d.]+)"/)
      if (xy) {
        const ex = parseFloat(xy[1]), ey = parseFloat(xy[2])
        if (Math.hypot(ex - at[0], ey - at[1]) < 46) cands.push(`<${el[1]}${attrs.slice(0, 88)}>`)
      } else if (attrs.includes('points')) {
        const p = attrs.match(/points="([^"]+)"/)
        if (p) {
          const nums = p[1].split(/[\s,]+/).map(Number)
          for (let k = 0; k + 1 < nums.length; k += 2)
            if (Math.hypot(nums[k] - at[0], nums[k + 1] - at[1]) < 46) {
              cands.push(`<${el[1]}${attrs.slice(0, 88)}>`)
              break
            }
        }
      }
    }
    console.log(`  [${i.type}] '${String(i.a).slice(0, 34)}' at=${at} box=${JSON.stringify(i.aAt)}`)
    for (const c of [...new Set(cands)].slice(0, 3)) console.log(`      near: ${c}`)
  }
}
