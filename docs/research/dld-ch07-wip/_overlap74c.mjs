import { createJiti } from 'jiti'
import * as url from 'node:url'

const jiti = createJiti(import.meta.url)
const mod = await jiti.import(url.pathToFileURL('/home/z/my-project/docs/research/dld-ch07-wip/part-dld74-c.ts').href)
for (const [name, svg] of [['doubling', mod.dld74DoublingSvg()], ['rtlToHdl', mod.dld74RtlToHdlSvg()]]) {
  const re = /<text x="([\d.]+)" y="([\d.]+)" [^>]*font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>([^<]*)<\/text>/g
  const items = []
  let m
  while ((m = re.exec(svg))) items.push({ x: +m[1], y: +m[2], fs: +m[3], a: m[4], t: m[5] })
  // rough width estimate: 0.58 * fontsize per char
  const boxes = items.map((i) => ({
    ...i,
    x0: i.a === 'middle' ? i.x - i.t.length * i.fs * 0.29 : i.a === 'end' ? i.x - i.t.length * i.fs * 0.58 : i.x,
    x1: i.a === 'middle' ? i.x + i.t.length * i.fs * 0.29 : i.a === 'end' ? i.x : i.x + i.t.length * i.fs * 0.58,
    y0: i.y - i.fs * 0.8, y1: i.y + i.fs * 0.25,
  }))
  const overlaps = []
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j]
      if (a.x0 < b.x1 - 1 && b.x0 < a.x1 - 1 && a.y0 < b.y1 - 1 && b.y0 < a.y1 - 1)
        overlaps.push('"' + a.t + '" @(' + a.x + ',' + a.y + ') <-> "' + b.t + '" @(' + b.x + ',' + b.y + ')')
    }
  console.log('====', name, 'texts:', items.length, 'approx overlaps:', overlaps.length)
  for (const o of overlaps) console.log('   ', o)
}
