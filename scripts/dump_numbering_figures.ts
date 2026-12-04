/**
 * dump_numbering_figures.ts — offline VLM-audit fallback for the 2026-12-05
 * numbering-visibility pass. The CDP screenshot layer of agent-browser is
 * broken in this sandbox window (Page.captureScreenshot internal errors),
 * so this dumps the changed figure SVGs straight from the shipped lesson
 * objects and rasterizes them for the strict VLM audit.
 *
 * Run: bun run scripts/dump_numbering_figures.ts
 */
import { writeFileSync, mkdirSync } from 'fs'
import { lesson61, lesson62 } from '../src/data/library/books/computer-science/computer-fundamentals/ch-06'
import { lesson33 } from '../src/data/library/books/computer-science/computer-fundamentals/ch-03'
import type { Lesson } from '../src/data/library/types'

interface AnyFig { aria: string; svg: string }

function collect(L: Lesson): AnyFig[] {
  const out: AnyFig[] = []
  const ariaOf = (svg: string): string => {
    const m = /aria-label="([^"]{0,120})/.exec(svg)
    return m ? m[1] : ''
  }
  for (const b of L.blocks as Array<Record<string, unknown>>) {
    if (b.kind === 'figure' && typeof b.svg === 'string') out.push({ aria: ariaOf(b.svg), svg: b.svg })
  }
  const ex = L.blocks.find((b) => b.kind === 'exercises') as unknown as
    | { sets: { questions: { figures?: { caption: string; svg: string }[] }[] }[] }
    | undefined
  if (ex) for (const s of ex.sets) for (const q of s.questions) for (const f of q.figures ?? []) out.push({ aria: ariaOf(f.svg), svg: f.svg })
  return out
}

const TARGETS: Array<{ lesson: Lesson; frag: string; name: string }> = [
  { lesson: lesson62, frag: 'DNS lookup ladder', name: 'dns-ladder' },
  { lesson: lesson62, frag: 'Three address formats', name: 'three-formats' },
  { lesson: lesson62, frag: 'address-space comparison', name: 'address-space' },
  { lesson: lesson61, frag: 'five-component path', name: 'five-component' },
  { lesson: lesson33, frag: 'code-space ladder', name: 'code-ladder' },
]

const OUT = '/tmp/fig'
mkdirSync(OUT, { recursive: true })
let n = 0
for (const t of TARGETS) {
  const figs = collect(t.lesson)
  const hit = figs.find((f) => f.aria.toLowerCase().includes(t.frag.toLowerCase()))
  if (!hit) {
    console.log(`!! ${t.name}: NO figure with aria ~ "${t.frag}" (have ${figs.length} figs)`)
    continue
  }
  writeFileSync(`${OUT}/${t.name}.svg`, hit.svg)
  console.log(`ok ${t.name}: ${hit.aria.slice(0, 60)}...`)
  n++
}
console.log(`${n}/${TARGETS.length} figures dumped to ${OUT}`)
