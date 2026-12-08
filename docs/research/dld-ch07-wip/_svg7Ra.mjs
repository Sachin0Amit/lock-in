import { createJiti } from 'jiti'
import * as url from 'node:url'
const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld7R-a.ts').href)
for (const name of ['dld7RCensusSvg', 'dld7RMapSvg']) {
  const svg = mod[name]()
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/)
  const W = +vb[1], H = +vb[2]
  const re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)<\/text>/g
  const boxes = []
  let m
  while ((m = re.exec(svg))) {
    const x = +m[1], y = +m[2], fs = +m[3], t = m[4]
    const w = t.length * fs * 0.58
    const anchor = /text-anchor="end"/.test(m[0]) ? 'end' : (/text-anchor="start"/.test(m[0]) ? 'start' : 'middle')
    let x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
    boxes.push({ t, x0, x1: x0 + w, y0: y - fs, y1: y + 2, fs })
    // viewBox margin check (>= 8px, allowing halo 3px)
    if (x0 < 6 || x0 + w > W - 6) console.log(`${name} MARGIN? "${t}" x0=${x0.toFixed(0)} x1=${(x0 + w).toFixed(0)} W=${W}`)
    if (y - fs < 6 || y + 2 > H - 6) console.log(`${name} VMARGIN? "${t}" y=${y} fs=${fs} H=${H}`)
  }
  let overlaps = 0
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j]
      if (a.x0 < b.x1 - 2 && b.x0 < a.x1 - 2 && a.y0 < b.y1 - 2 && b.y0 < a.y1 - 2) {
        overlaps++
        console.log(`${name} OVERLAP: "${a.t}" ~ "${b.t}"`)
      }
    }
  console.log(`${name}: ${boxes.length} texts, ${overlaps} overlaps (est.)`)
}
