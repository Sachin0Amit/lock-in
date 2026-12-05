import type { Lesson } from '../src/data/library/types'

export {}

const main = async (): Promise<void> => {
  for (const n of [121, 122, 123]) {
    const mod = (await import(`../docs/research/geo-ch12-wip/part-geo${n}.ts`)) as Record<string, Lesson>
    const lesson = mod[`lessonGeo${n}`]
    const svgs: Array<{ where: string; svg: string }> = []
    for (const b of lesson.blocks) {
      if (b.kind === 'figure') svgs.push({ where: 'figure', svg: b.svg })
      if (b.kind === 'example') { let i = 0; for (const f of b.figures ?? []) svgs.push({ where: `example-${++i}`, svg: f.svg }) }
      if (b.kind === 'exercises') { for (const set of b.sets) for (const q of set.questions) { let i = 0; for (const f of q.figures ?? []) svgs.push({ where: `ex-${++i}`, svg: f.svg }) } }
    }
    console.log(`=== ${n}: ${svgs.length} svgs`)
    svgs.forEach((s, idx) => {
      const widths = [...s.svg.matchAll(/stroke-width="(\d+(?:\.\d+)?)"/g)].map((m) => parseFloat(m[1]))
      const thin = widths.filter((w) => w < 1.2)
      if (thin.length > 0) {
        const title = s.svg.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'no-title'
        console.log(`  svg#${idx} (${s.where}) "${title}" THIN: ${thin.join(', ')}`)
      }
    })
  }
}

void main()
