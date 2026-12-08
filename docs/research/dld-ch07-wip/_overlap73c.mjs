import { readFileSync } from 'node:fs'

const check = (path) => {
  const src = readFileSync(path, 'utf8')
  const vb = src.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const re = /<text x="([\d.]+)" y="([\d.]+)" [^>]*font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>([^<]*)<\/text>/g
  const boxes = []
  let m
  while ((m = re.exec(src))) {
    const [x, y, size, anchor, t] = [+m[1], +m[2], +m[3], m[4], m[5]]
    const w = t.length * size * 0.58
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    boxes.push({ t, x0, x1: x0 + w, y0: y - size * 0.78, y1: y + size * 0.28 })
  }
  const bad = []
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) bad.push(`"${a.t}" ~ "${b.t}"`)
  }
  for (const b of boxes)
    if (b.x0 < 0 || b.x1 > W || b.y0 < 0 || b.y1 > H) bad.push(`"${b.t}" out of viewBox`)
  console.log(path, '->', boxes.length, 'texts,', bad.length === 0 ? 'NO text-overlap, all inside' : 'ISSUES:')
  for (const x of bad) console.log('   ', x)
}
check('/tmp/dld73-coreplane.svg')
check('/tmp/dld73-hierarchy.svg')
