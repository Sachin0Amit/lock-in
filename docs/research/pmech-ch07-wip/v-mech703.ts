/* v-mech703 — seat harness for lesson 7.3 'Rolling Craft'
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

check('E01 7C-1 omega = v/R = 10 rad/s', Math.abs(2.0/0.20-10)<1e-12, '')
check('E02 7C-1 KE_trans = 6 J', Math.abs(0.5*3*4-6)<1e-12, '')
check('E03 7C-1 KE_rot = 3 J', Math.abs(0.5*(0.5*3*0.04)*100-3)<1e-9, '')
check('E04 7C-1 KE = 9 J (rot/trans = 0.5)', Math.abs(6+3-9)<1e-12, '')
check('E05 7C-2 ring v = sqrt(gh) = 3.1305', Math.abs(Math.sqrt(9.8)-3.1304951684997055)<1e-9, '')
check('E06 7C-2 solid cylinder v = sqrt(4gh/3) = 3.6148', Math.abs(Math.sqrt(19.6/1.5)-3.6147844564950195)<1e-9, '')
check('E07 7C-2 solid sphere v = sqrt(10gh/7) = 3.7417', Math.abs(Math.sqrt(19.6/1.4)-3.7416573867739413)<1e-9, '')
check('E08 7C-2 hollow sphere v = sqrt(6gh/5) = 3.4293', Math.abs(Math.sqrt(19.6/(5/3))-3.4292856398525995)<1e-9, '')
check('E09 7C-2 order: sphere > cylinder > hollow sphere > ring', Math.sqrt(19.6/1.4)>Math.sqrt(19.6/1.5)&&Math.sqrt(19.6/1.5)>Math.sqrt(19.6/(5/3))&&Math.sqrt(19.6/(5/3))>Math.sqrt(19.6/2), '')
check('E10 7C-3 a = g sin30/1.5 = 3.2667', Math.abs(9.8*0.5/1.5-3.2666666666666667)<1e-9, '')
check('E11 7C-3 t = 1.10657 s', Math.abs(Math.sqrt(4/(9.8*0.5/1.5))-1.1065666703449764)<1e-6, '')
check('E12 7C-3 a*t = 3.6148 (consistency)', Math.abs((9.8*0.5/1.5)*Math.sqrt(4/(9.8*0.5/1.5))-Math.sqrt(19.6/1.5))<1e-6, '')
check('E13 7C-4 a = F/(M+I/R2) = 2 m/s2', Math.abs(6/(2+0.5)-2)<1e-12, '')
check('E14 7C-4 f = I alpha/R = 2 N forward; F - f = Ma', Math.abs((0.5*2*0.01)*20/0.1-2)<1e-12 && Math.abs(6-2-2*2)<1e-12, '')
check('E15 7C-5 top point speed 2v = 4 m/s', Math.abs(2*2-4)<1e-12, '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonMech703?: Lesson } | null = null
  try { mod = await import('./part-mech703') ; pcheck('P01 part file loads and exports lessonMech703', !!mod?.lessonMech703, '') } catch (e) { pcheck('P01 part file loads and exports lessonMech703', false, String(e)) }
  const lesson = mod?.lessonMech703; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pmech-rolling-craft', lesson.id)
  pcheck('P03 number exact', lesson.number === '7.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Rolling Craft', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class-11-keph106', 'openstax-up1-ch10-11']), JSON.stringify(lesson.sources))
  pcheck('P06b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pmech-axis-theorems']), JSON.stringify(lesson.prerequisites))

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
  pcheck('P17 quiz key exact [0,2,1,0,0]', JSON.stringify(quiz?.items?.map((i) => i.answer)) === '[0,2,1,0,0]', JSON.stringify(quiz?.items?.map((i) => i.answer)))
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
