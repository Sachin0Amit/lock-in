// audit-dm-shipped-svg.ts — dump every rendered svg string from the SHIPPED
// discrete-mathematics chapter files (ch-01..ch-10) for the standing XML audit.
// usage: bun scripts/audit-dm-shipped-svg.ts <out.json>
import * as fs from 'fs'

const chapters = [
  ['ch-01', 'chapter1'],
  ['ch-02', 'chapter2'],
  ['ch-03', 'chapter3'],
  ['ch-04', 'chapter4'],
  ['ch-05', 'chapter5'],
  ['ch-06', 'chapter6'],
  ['ch-07', 'chapter7'],
  ['ch-08', 'chapter8'],
  ['ch-09', 'chapter9'],
  ['ch-10', 'chapter10'],
] as const

const base = `${process.cwd()}/src/data/library/books/mathematics/discrete-mathematics`
const svgs: { where: string; svg: string }[] = []

for (const [file, exportName] of chapters) {
  const mod: any = await import(`${base}/${file}.ts`)
  const chapter = mod[exportName]
  for (const lesson of chapter.lessons) {
    let fig = 0
    for (const b of lesson.blocks) {
      if (b.kind === 'figure') svgs.push({ where: `${file}/${lesson.id}/figure-${++fig}`, svg: b.svg })
      if (b.kind === 'example' && b.figures)
        b.figures.forEach((f: any, i: number) => svgs.push({ where: `${file}/${lesson.id}/example-fig-${i}`, svg: f.svg }))
      if (b.kind === 'exercises') {
        for (const s of b.sets)
          for (const q of s.questions)
            if (q.figures) q.figures.forEach((f: any, i: number) => svgs.push({ where: `${file}/${lesson.id}/ex-${s.level}-solfig-${i}`, svg: f.svg }))
      }
    }
  }
}

const out = process.argv[2] || '/tmp/dm-shipped-svgs.json'
fs.writeFileSync(out, JSON.stringify(svgs))
console.log(`dumped ${svgs.length} rendered svgs across ${chapters.length} shipped DM chapters -> ${out}`)
