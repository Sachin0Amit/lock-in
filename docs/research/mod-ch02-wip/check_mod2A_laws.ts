import { lessonMod2A } from './part-mod2A'

// refine: strip $...$ KaTeX spans, then check carets / lone TeX in the REMAINDER
const plain: string[] = []
const walk = (o: any) => {
  if (typeof o === 'string') plain.push(o)
  else if (Array.isArray(o)) o.forEach(walk)
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'latex') continue; walk(v) }
}
walk(lessonMod2A.blocks)
const outside = plain.map(s => s.replace(/\$[^$]*\$/g, ' '))
const caret = outside.filter(s => s.includes('^'))
console.log('carets OUTSIDE $...$:', caret.length); caret.forEach(s => console.log('  ', s.slice(0, 100)))

// any string (incl. SVG + quiz fields) must not contain a caret outside $...$ at all
const svgBlocks = (lessonMod2A.blocks.filter(b => b.kind === 'figure') as any[]).map(b => b.svg)
const solFigs: string[] = []
for (const b of lessonMod2A.blocks) if (b.kind === 'exercises') for (const set of (b as any).sets) for (const q of set.questions) for (const f of q.figures ?? []) solFigs.push(f.svg)
const allSvg = [...svgBlocks, ...solFigs]
console.log('svg strings:', allSvg.length, '| svg carets:', allSvg.filter(s => s.includes('^')).length, '| svg lone-TeX (\\letter):', allSvg.filter(s => /\\[a-zA-Z]/.test(s)).length, '| svg dollar spans:', allSvg.filter(s => s.includes('$')).length)

// SOURCE law: TeX commands must be double-backslashed — find single-backslash TeX in the raw file
import { readFileSync } from 'fs'
const src = readFileSync(new URL('./part-mod2A.ts', import.meta.url), 'utf8')
const lone = src.match(/(^|[^\\])\\(nu|varphi|lambda|times|frac|max|text|tag|qquad|mathrm|ge|le|approx|pi)\b/g)
console.log('single-backslash TeX in SOURCE:', lone ? lone.length : 0)
if (lone) lone.slice(0, 8).forEach(s => console.log('  ', JSON.stringify(s)))

// retired hexes must not appear anywhere in source
const retired = ['#3f6212','#365314','#6b7a72','#b45309','#9a6b2f','#4d7c0f','#1f5c4d','#123f35','#7c2d12','#9a3412','#fdf8ef','#f5eddd','#d8d2c2','#b9c6bd','#b9c4bd','#7c5a2e','#2563eb','#7c3aed','#e2e8f0','#94a3b8']
const hexHits = retired.filter(h => src.toLowerCase().includes(h))
console.log('retired/blue hexes in source:', hexHits.length ? hexHits : 'NONE')

// vivid palette hexes used
const used = new Set(src.match(/#[0-9a-fA-F]{6}/g))
console.log('hexes used:', [...used].sort().join(' '))

// minus sign hygiene in plain strings (informational): count U+2212 vs hyphen in svg
console.log('U+2212 count in source:', (src.match(/\u2212/g) || []).length)
