// svg_dump.ts — dump every rendered svg string from a lesson part file
// usage: bun scripts/svg_dump.ts <part-file> <lessonExportName> <out.json>
import * as fs from 'fs'

const [, , file, name, out] = process.argv
const mod: any = await import(file.startsWith('/') ? file : `${process.cwd()}/${file}`)
const lesson = mod[name]
const svgs: { where: string; svg: string }[] = []
let fig = 0
for (const b of lesson.blocks) {
  if (b.kind === 'figure') svgs.push({ where: `figure-block-${++fig}`, svg: b.svg })
  if (b.kind === 'example' && b.figures) b.figures.forEach((f: any, i: number) => svgs.push({ where: `example-figure-${i}`, svg: f.svg }))
  if (b.kind === 'exercises') {
    for (const s of b.sets) for (const q of s.questions) if (q.figures) q.figures.forEach((f: any, i: number) => svgs.push({ where: `exercise-${s.level}-solfig-${i}`, svg: f.svg }))
  }
}
fs.writeFileSync(out, JSON.stringify(svgs))
console.log(`dumped ${svgs.length} rendered svgs -> ${out}`)
