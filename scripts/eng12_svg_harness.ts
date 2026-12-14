/* ENG RUN 12 local sweep harness: render every ch.6 figure svg from the wip
 * parts into a static page and run the REAL audit-svg-overlaps.page.js
 * detector via agent-browser — reproduces the served-site sweep without a
 * rebuild, so the fix loop iterates in seconds. */
import { lessonMech601 } from '../docs/research/mech-ch06-wip/part-mech601'
import { lessonMech602 } from '../docs/research/mech-ch06-wip/part-mech602'
import { lessonMech603 } from '../docs/research/mech-ch06-wip/part-mech603'
import { writeFileSync } from 'fs'

type ExQ = { q?: string; solution?: unknown; figures?: { svg?: string; caption?: string }[] }
type AnyBlock = { kind?: string; svg?: string; figures?: { svg?: string; caption?: string }[]; blocks?: AnyBlock[]; sets?: { questions?: ExQ[] }[] }

const collect = (lessonId: string, blocks: AnyBlock[]): { lesson: string; idx: number; cap: string; svg: string }[] => {
  const out: { lesson: string; idx: number; cap: string; svg: string }[] = []
  for (const b of blocks) {
    if (b.kind === 'figure' && b.svg) out.push({ lesson: lessonId, idx: out.length, cap: '', svg: b.svg })
    if (b.figures) for (const f of b.figures) if (f.svg) out.push({ lesson: lessonId, idx: out.length, cap: f.caption || '', svg: f.svg })
    if (b.sets) for (const s of b.sets) for (const q of s.questions ?? []) if (q.figures) for (const f of q.figures) if (f.svg) out.push({ lesson: lessonId, idx: out.length, cap: f.caption || '', svg: f.svg })
  }
  return out
}

const all = [
  ...collect('601', (lessonMech601 as unknown as { blocks: AnyBlock[] }).blocks),
  ...collect('602', (lessonMech602 as unknown as { blocks: AnyBlock[] }).blocks),
  ...collect('603', (lessonMech603 as unknown as { blocks: AnyBlock[] }).blocks),
]

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
body { margin: 0; padding: 20px; background: #fff; }
figure { margin: 0 0 30px 0; max-width: 740px; }
figure svg { width: 100%; height: auto; display: block; }
</style></head><body>
${all.map((f) => `<figure data-lesson="${f.lesson}">${f.svg}</figure>`).join('\n')}
</body></html>`
writeFileSync('/tmp/eng12-svg-page.html', page)
console.log(`wrote /tmp/eng12-svg-page.html with ${all.length} svgs: ` + all.map((f) => `${f.lesson}#${f.idx}`).join(' '))
