/* v-mech702 — seat harness for lesson 7.2 'The Axis Theorems'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = ''): void => { void detail; engine.push({ name, ok, detail }) }
const pcheck = (name: string, ok: boolean, detail: string = ''): void => { void detail; pins.push({ name, ok, detail }) }

/* ---------- ENGINE (recompute the pinned numbers) ---------- */

check('E01 7B-1 square Iz = Ma2/6 = 0.0533333', Math.abs(2*0.16/6-0.0533333333333333)<1e-9, '')
check('E02 7B-1 square I_side = Ma2/12 = 0.0266667', Math.abs(2*0.16/12-0.0266666666666667)<1e-9, '')
check('E03 7B-1 square I_diag = Ma2/12 (symmetry)', Math.abs(2*0.16/12-0.0266666666666667)<1e-9, '')
check('E04 7B-1 perp-axis: Iz = Ix + Iy', Math.abs(2*0.16/12+2*0.16/12-2*0.16/6)<1e-12, '')
check('E05 7B-1 square I_edge = Ma2/3 = 0.1066667', Math.abs(2*0.16/3-0.1066666666666667)<1e-9, '')
check('E06 7B-1 parallel axis: I_edge = I_cm + M(a/2)^2', Math.abs(2*0.16/12+2*0.04-2*0.16/3)<1e-12, '')
check('E07 7B-2 triangle I_base = Mh2/6 = 0.018', Math.abs(1.2*0.09/6-0.018)<1e-12, '')
check('E08 7B-3 k(square z) = a/sqrt6 = 0.1632993 m', Math.abs(Math.sqrt((2*0.16/6)/2)-0.1632993161855452)<1e-6, '')
check('E09 7B-4 rod I_end = ML2/3 = 0.24', Math.abs(0.5*1.44/3-0.24)<1e-12, '')
check('E10 7B-4 rod I_centre = ML2/12 = 0.06', Math.abs(0.5*1.44/12-0.06)<1e-12, '')
check('E11 7B-4 parallel walk: I_end - I_cm = M(L/2)^2 = 0.18', Math.abs(0.24-0.06-0.5*0.36)<1e-12, '')
check('E12 7B-4 k_end = L/sqrt3 = 0.6928203 m', Math.abs(Math.sqrt((0.5*1.44/3)/0.5)-0.6928203230275509)<1e-6, '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech702?: Lesson } | null = null
  try { mod = await import('./part-mech702') ; pcheck('P01 part file loads and exports lessonMech702', !!mod?.lessonMech702, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech702', false, String(e)) }
  const lesson = mod?.lessonMech702; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pmech-axis-theorems', lesson.id)
  pcheck('P03 number exact', lesson.number === '7.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Axis Theorems', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class-11-keph106', 'openstax-up1-ch10-11']), JSON.stringify(lesson.sources))
  pcheck('P06b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pmech-torque-inertia']), JSON.stringify(lesson.prerequisites))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const svgStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  const pushSvg = (s: unknown): void => { if (typeof s === 'string') svgStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption)
    if (b.kind === 'figure' && typeof b.svg === 'string') pushSvg(b.svg)
    if (b.kind === 'example' && Array.isArray(b.steps)) for (const s of b.steps as string[]) pushS(s)
    if (b.kind === 'derivation' && Array.isArray(b.steps)) for (const st of b.steps as Array<Record<string, unknown>>) { pushS(st.label); pushS(st.why) }
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {
      if (typeof it === 'string') { pushS(it); continue }
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.solution)) for (const s of it.solution as string[]) pushS(s)
      pushS(it.answer); pushS(it.hint)
      if (Array.isArray(it.figures)) for (const f of it.figures as Array<Record<string, unknown>>) { pushS(f.caption); if (typeof f.svg === 'string') pushSvg(f.svg) }
    }
  }
  const joined = allStrings.join(' || ')
  const svgJoined = svgStrings.join(' || ')

  // dollar law: paired $...$ in prose, zero $ in svg
  const dollars = (joined.match(/\$/g) || []).length
  pcheck('P08 dollar law: prose $ count even', dollars % 2 === 0, String(dollars))
  pcheck('P09 dollar law: zero $ in svg strings', !(svgJoined.includes('$')), String((svgJoined.match(/\$/g) || []).length))

  // caret law (amendment 15): no visible caret powers
  pcheck('P10 caret law: no ^ in prose', !joined.includes('^'), '')
  pcheck('P11 caret law: no ^ in svg', !svgJoined.includes('^'), '')

  // palette law: only the sanctioned slate hexes
  const palette = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'])
  const hexes = (joined + ' ' + svgJoined).match(/#[0-9a-fA-F]{6}\b/g) || []
  pcheck('P12 palette law: only slate hexes', hexes.every((h) => palette.has(h.toLowerCase())), String(hexes.filter((h) => !palette.has(h.toLowerCase())).join(',')))

  // placeholder law
  pcheck('P13 no placeholders', !/TODO|FIXME|XXX|undefined|NaN|【/.test(joined), '')

  // figure floor
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure')
  pcheck('P14 figure floor >= 4', figs.length >= 4, String(figs.length))
  pcheck('P15 every figure has role=img + aria-label', figs.every((b) => typeof b.svg === 'string' && (b.svg as string).includes('role="img"') && (b.svg as string).includes('aria-label=')), '')

  // quiz anatomy + key
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items?: Array<{ answer: number; options?: string[]; explain?: string; q?: string }> } | undefined
  pcheck('P16 quiz 5 items', !!quiz && quiz.items?.length === 5, String(quiz?.items?.length))
  pcheck('P17 quiz key exact [0,1,0,0,3]', JSON.stringify(quiz?.items?.map((i) => i.answer)) === '[0,1,0,0,3]', JSON.stringify(quiz?.items?.map((i) => i.answer)))
  pcheck('P18 quiz 4 options each + explain >= 60 chars', !!quiz && quiz.items!.every((i) => i.options?.length === 4 && (i.explain || '').length >= 60), '')

  // exercises anatomy
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets?: Array<{ level?: string; questions?: Array<{ q?: string; solution?: string[]; answer?: string; figures?: unknown[] }> }> } | undefined
  const qcount = ex?.sets?.reduce((m, s) => m + (s.questions?.length || 0), 0) || 0
  pcheck('P19 exercises 12 questions across L1..L6', qcount === 12 && ex?.sets?.length === 6, String(qcount))
  pcheck('P20 every question has q + answer + solution >= 3 steps', !!ex?.sets?.every((s) => s.questions?.every((q) => !!q.q && !!q.answer && (q.solution || []).length >= 3)), '')
  const solFigs = ex?.sets?.reduce((m, s) => m + (s.questions?.reduce((mm, q) => mm + ((q.figures as unknown[] | undefined)?.length || 0), 0) || 0), 0) || 0
  pcheck('P21 solution figures >= 2 across the sets', solFigs >= 2, String(solFigs))
  pcheck('P22 ELI5 gloss anchor: definition callout carries the five-year-old line', (lesson.blocks as Array<Record<string, unknown>>).some((b) => b.kind === 'callout' && typeof b.text === 'string' && (b.text as string).includes('In five-year-old words:')), '')
  pcheck('P23 solution staircase: exercises use the Sol./Now,/So,/Hence connectives', !!ex?.sets?.every((s) => s.questions?.every((q) => { const sol = (q.solution || []).join(' '); return sol.includes('Sol.') || sol.includes('Now,') || sol.includes('So,') || sol.includes('Hence') })), '')

  }
runPins().then(() => {
  const bad = engine.filter((c) => !c.ok)
  const badP = pins.filter((c) => !c.ok)
  console.log(`ENGINE ${engine.length} checks: ${engine.length - bad.length} green / ${bad.length} red`)
  for (const c of bad) console.log(`  RED E: ${c.name} ${c.detail}`)
  console.log(`PINS ${pins.length} checks: ${pins.length - badP.length} green / ${badP.length} red`)
  for (const c of badP) console.log(`  RED P: ${c.name} ${c.detail}`)
  if (bad.length + badP.length > 0) process.exit(1)
  console.log('ALL GREEN')
})
