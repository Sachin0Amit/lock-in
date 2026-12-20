/* ENG RUN 27 CONTINUATION local sweep harness for strength-of-materials ch.5:
 * render every ch.5 figure svg from the three wip parts into a static page and
 * run the REAL audit-svg-overlaps.page.js detector via agent-browser —
 * reproduces the served-site sweep without a rebuild (the eng12 pattern).
 * Run: bun scripts/sm5_svg_harness.ts
 * Then: agent-browser open file:///tmp/sm5-svg-page.html
 *       agent-browser eval "$(cat scripts/audit-svg-overlaps.page.js)" > /tmp/sm5-svg-audit.json
 */
import { lessonSom501 } from '../docs/research/sm-ch05-wip/part-som501'
import { lessonSom502 } from '../docs/research/sm-ch05-wip/part-som502'
import { lessonSom503 } from '../docs/research/sm-ch05-wip/part-som503'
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
  ...collect('som501', (lessonSom501 as unknown as { blocks: AnyBlock[] }).blocks),
  ...collect('som502', (lessonSom502 as unknown as { blocks: AnyBlock[] }).blocks),
  ...collect('som503', (lessonSom503 as unknown as { blocks: AnyBlock[] }).blocks),
]

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
body { margin: 0; padding: 20px; background: #fff; }
figure { margin: 0 0 30px 0; max-width: 740px; }
figure svg { width: 100%; height: auto; display: block; }
</style></head><body>
${all.map((f) => `<figure data-lesson="${f.lesson}" data-cap="${f.cap.replace(/"/g, '&quot;')}">${f.svg}</figure>`).join('\n')}
</body></html>`
writeFileSync('/tmp/sm5-svg-page.html', page)
console.log(`wrote /tmp/sm5-svg-page.html with ${all.length} svgs: ` + all.map((f) => `${f.lesson}#${f.idx}`).join(' '))
