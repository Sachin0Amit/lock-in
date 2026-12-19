// RUN 24 debt re-audit, stage 1: extract the five patched SVGs from the live
// ch-06 module and emit standalone wrapper HTML (light + dark) for the DOM
// geometry probe. Read-only on the book sources.
import { lessonFphys604, lessonFphys605, lessonFphys607 } from '../src/data/library/books/chemistry/physical-chemistry/ch-06.ts'

const targets: Array<[string, any, number, string]> = [
  ['l64f1', lessonFphys604, 0, 'polarimetry register'],
  ['l64f3', lessonFphys604, 2, 'half-life decay walk'],
  ['l65f1', lessonFphys605, 0, 'ln k against'],
  ['l65f3', lessonFphys605, 2, 'Boltzmann fraction walk'],
  ['l67f1', lessonFphys607, 0, 'Ea-lowering ledger'],
  ['l67f3', lessonFphys607, 2, 'heterogeneous four-step'],
]

import { writeFileSync, mkdirSync } from 'fs'
mkdirSync('/tmp/fphys6-reaudit', { recursive: true })
const page = (mode: 'light' | 'dark'): string => {
  const bg = mode === 'dark' ? '#101010' : '#fffdf5'
  // collect svg strings by caption fragment
  const out: string[] = []
  for (const [tag, lesson, , frag] of targets) {
    const blocks = lesson.blocks.filter((b: any) => b.kind === 'figure' && typeof b.caption === 'string' && b.caption.includes(frag))
    if (blocks.length !== 1) throw new Error(`${tag}: caption fragment '${frag}' matched ${blocks.length} blocks`)
    out.push(`<div class="cell" id="${tag}">${blocks[0].svg}</div>`)
  }
  return `<!doctype html><html><head><meta charset="utf-8"><style>body{background:${bg};margin:0;padding:12px;display:flex;flex-direction:column;gap:10px}.cell{width:680px}</style></head><body>${out.join('\n')}</body></html>`
}
writeFileSync('/tmp/fphys6-reaudit/light.html', page('light'))
writeFileSync('/tmp/fphys6-reaudit/dark.html', page('dark'))
console.log('wrappers written: 6 figures x light/dark -> /tmp/fphys6-reaudit/')
