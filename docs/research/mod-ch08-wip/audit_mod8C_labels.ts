// quick svg label audit for part-mod8C figures (escapes + rough overlaps)
import { lessonMod8C } from './part-mod8C'

type Box = { x1: number; y1: number; x2: number; y2: number; label: string }
let bad = 0
const figs: { cap: string; svg: string }[] = []
for (const b of lessonMod8C.blocks) if (b.kind === 'figure') figs.push({ cap: b.caption.slice(0, 40), svg: b.svg })
for (const s of lessonMod8C.blocks) {
  if (s.kind !== 'exercises') continue
  for (const set of s.sets) for (const q of set.questions) for (const f of q.figures ?? []) figs.push({ cap: 'SOL:' + f.caption.slice(0, 36), svg: f.svg })
}
const estW = (s: string, size: number) => s.length * size * 0.62
for (const { cap, svg } of figs) {
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  if (!vb) { console.log('NO VIEWBOX', cap); bad++; continue }
  const W = +vb[1], H = +vb[2]
  const texts = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" font-size="(\d+)" fill="[^"]+" text-anchor="(\w+)"[^>]*>([^<]+)<\/text>/g)]
  const boxes: Box[] = []
  for (const t of texts) {
    const x = +t[1], y = +t[2], size = +t[3], anchor = t[4], s = t[5]
    const w = estW(s, size)
    const x1 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    const x2 = x1 + w
    const y1 = y - size, y2 = y + 2
    boxes.push({ x1, y1, x2, y2, label: s.slice(0, 28) })
    if (x1 < 4 || x2 > W - 4 || y1 < 4 || y2 > H - 2) {
      console.log(`ESCAPE [${cap}] "${s}" box(${x1.toFixed(0)},${y1.toFixed(0)},${x2.toFixed(0)},${y2.toFixed(0)}) vb ${W}x${H}`)
      bad++
    }
  }
  // pairwise text overlap (same figure)
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]
    const ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)
    const oy = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1)
    if (ox > 2 && oy > 2) { console.log(`OVERLAP [${cap}] "${a.label}" vs "${b.label}" (ox=${ox.toFixed(0)}, oy=${oy.toFixed(0)})`); bad++ }
  }
}
console.log(`AUDIT: ${figs.length} figures, ${bad} issues`)
