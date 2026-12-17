import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys602.ts — CHEMISTRY RUN 20 seat harness: ENGINE + PINS for part-fphys602.
 * ENGINE recomputes the seat's pinned numbers from the registers; PINS audits
 * the part file against the SPEC_CORE contract (identity, word floor, KaTeX/
 * caret/TeX laws, quiz key, exercise census, figures, raster slot, tones,
 * solution figures, 'Figure N —' prefixes, witnesses).
 */
let PASS = 0
let FAIL = 0
const fails: string[] = []
const pcheck = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` -- ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}
const closeN = (id: string, got: number, want: number, tol = 2e-3): void =>
  pcheck(id, Math.abs(got - want) <= tol * Math.max(1.0, Math.abs(want)), `got ${got}, want ${want}`)

/* ---------- ENGINE ---------- */
async function runEngine(): Promise<void> {
  // NCERT Ex 3.5: k = 0.0304 min^-1
  closeN('E1 k = 0.0304 min^-1', (2.303 / 60.0) * Math.log10(1.24 / 0.20), 0.0304, 1e-2)
  // OpenStax Ex 12.7: k(H2O2) = ln2/6h
  closeN('E2 k(H2O2) = 0.1155 h^-1', Math.log(2.0) / 6.0, 0.1155, 5e-3)
  // OpenStax Ex 12.6: t(80%) = ln5/k = 175 s
  closeN('E3 t(80%) = 175 s', Math.log(5.0) / 9.2e-3, 175.0, 2e-2)
  // OpenStax Ex 12.8: butadiene second order, [A]t = 0.179 M
  closeN('E4 1/[A]t = 5.576', 5.76e-2 * 10.0 + 5.0, 5.576, 1e-3)
  closeN('E5 [A]t = 0.1793 M', 1.0 / (5.76e-2 * 10.0 + 5.0), 0.1793, 1e-2)
  // NCERT Ex 3.7: t1/2 = 1.26e13 s
  closeN('E6 t1/2 = 1.26e13 s', 0.693 / 5.5e-14, 1.26e13, 1e-2)
  // NCERT Ex 3.8: t(99.9%) = 9.97 t1/2
  closeN('E7 ratio = 9.97', Math.log(1000.0) / Math.log(2.0), 9.966, 1e-2)
  // NCERT intext 3.5: t = 444 s
  closeN('E8 t = 443.7 s', (2.303 / 1.15e-3) * Math.log10(5.0 / 3.0), 443.7, 1e-2)
  // NCERT intext 3.6: k = 1.925e-4 s^-1
  closeN('E9 k = 1.925e-4 s^-1', 0.693 / 3600.0, 1.925e-4, 1e-2)
  // OpenStax Ex 12.11: k = 3.21e-5 s^-1 from t1/2
  closeN('E10 k = 3.208e-5', 0.693 / 2.16e4, 3.208e-5, 1e-2)
  // OpenStax Ex 12.12: second-order t1/2 = 86.8 min
  closeN('E11 t1/2 = 86.8 min', 1.0 / (5.76e-2 * 0.200), 86.8, 1e-2)
  // NCERT Ex 3.19: 30% in 40 min -> t1/2 = 77.7 min
  const k319 = (2.303 / 40.0) * Math.log10(1.0 / 0.70)
  closeN('E12 k(3.19) = 0.008922 min^-1', k319, 0.008922, 1e-2)
  closeN('E13 t1/2 = 77.7 min', 0.693 / k319, 77.7, 1e-2)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys602.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysB'] as Lesson | undefined
  pcheck('P02 exports lessonFphysB', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-integrated-equations', lesson.id)
  pcheck('P04 number exact', lesson.number === '6.2', lesson.number)
  pcheck('P05 title exact', lesson.title === 'Integrated Equations', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-rate-law-census', 'pchem-the-gibbs-engine']), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class12-chem-kinetics', 'openstax-chemistry-2e']), JSON.stringify(lesson.sources))

  // word floor
  const words = countLessonWords(lesson)
  pcheck('P10 word floor >= 6000', words >= 6000, String(words))

  // block census
  const blocks = lesson.blocks
  const kind = (k: string) => blocks.filter(b => (b as any).kind === k) as any[]
  const figures = kind('figure')
  const images = kind('image') as Array<any>
  const quizzes = kind('quiz') as Array<any>
  const exercises = kind('exercises') as Array<any>
  const callouts = kind('callout') as Array<any>
  pcheck('P11 >= 4 body figures', figures.length >= 4, String(figures.length))
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-6-2-clock.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([0, 3, 2, 1, 2]), JSON.stringify(keys))
  pcheck('P18 every explain >= 1 sentence', items.every((it: any) => (it.explain ?? '').length >= 40), '')
  pcheck('P19 exercises 3 sets x 2', exercises.length === 1 && exercises[0].sets.length === 3 && exercises[0].sets.every((s: any) => s.questions.length === 2), '')
  const allQs = (exercises[0]?.sets ?? []).flatMap((s: any) => s.questions)
  pcheck('P20 solutions >= 3 steps each', allQs.every((q: any) => Array.isArray(q.solution) ? q.solution.length >= 3 : false), '')
  pcheck('P21 every question has a one-line answer', allQs.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0), '')
  const solFigs = allQs.reduce((n: number, q: any) => n + ((q.figures ?? []).length), 0)
  pcheck('P22 >= 2 solution figures', solFigs >= 2, String(solFigs))
  const tones = new Set(callouts.map((c: any) => c.tone))
  pcheck('P23 >= 3 distinct callout tones', tones.size >= 3, [...tones].join(','))

  // laws over ALL prose strings
  const strings: string[] = []
  const gather = (s: any): void => {
    if (typeof s === 'string') strings.push(s)
    else if (Array.isArray(s)) s.forEach(gather)
    else if (s && typeof s === 'object') Object.values(s).forEach(gather)
  }
  const formulaStrings: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'derivation') for (const st of b.steps ?? []) if (st.formula) formulaStrings.push(st.formula)
  }
  gather(lesson.blocks)
  const noInterp = (s: string) => s.replace(/\$\{{[^}]*\}}/g, '')
  const proseDollar = strings.map(noInterp).join('\n').split('$').length - 1
  pcheck('P24 $ pairs even (prose incl. KaTeX spans)', proseDollar % 2 === 0, String(proseDollar))
  const proseOnly = strings.filter(s => !formulaStrings.includes(s))
  const caretBad = proseOnly.filter(s => !s.includes("formula: '")).filter(s => /(?<!\w)\^(?!\s*\})/.test(noInterp(s).replace(/\$[^$]*\$/g, '')))
  pcheck('P25 no carets outside math (prose/captions/svg text)', caretBad.length === 0, caretBad[0]?.slice(0, 60))
  const texBad = proseOnly.map(s => noInterp(s).replace(/\$[^$]*\$/g, ' § ')).filter(s => /(?<!\\)\\(?!u[0-9a-fA-F]{4})(frac|sqrt|times|log|ln|alpha|beta|Delta|mathrm|approx|pm|text|left|right)/.test(s))
  pcheck('P26 no single-backslash TeX in strings', texBad.length === 0, texBad[0]?.match(/(?<!\\)\\[a-zA-Z]+/)?.[0])
  const captions: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'figure' || b.kind === 'image') captions.push(b.caption ?? '')
    if (b.kind === 'table' && b.caption) captions.push(b.caption)
  }
  for (const q of allQs) for (const f of q.figures ?? []) captions.push(f.caption ?? '')
  const figPref = captions.filter(s => /^Figure \d/.test(s))
  pcheck("P27 no 'Figure N —' caption prefixes", figPref.length === 0, figPref[0]?.slice(0, 40))

  // witnesses
  pcheck('P31 witness 0.0304 present', strings.some(s => s.includes('0.0304')))
  pcheck('P31 witness 1.24 present', strings.some(s => s.includes('1.24')))
  pcheck('P31 witness 0.20 present', strings.some(s => s.includes('0.20')))
  pcheck('P31 witness 60 present', strings.some(s => s.includes('60')))
  pcheck('P31 witness 0.116 present', strings.some(s => s.includes('0.116')))
  pcheck('P31 witness 175 present', strings.some(s => s.includes('175')))
  pcheck('P31 witness 0.179 present', strings.some(s => s.includes('0.179')))
  pcheck('P31 witness 5.58 present', strings.some(s => s.includes('5.58')))
  pcheck('P31 witness 1.26 present', strings.some(s => s.includes('1.26')))
  pcheck('P31 witness 9.97 present', strings.some(s => s.includes('9.97')))
  pcheck('P31 witness 444 present', strings.some(s => s.includes('444')))
  pcheck('P31 witness 1.925 present', strings.some(s => s.includes('1.925')))
  pcheck('P31 witness 86.8 present', strings.some(s => s.includes('86.8')))
  pcheck('P31 witness 77.7 present', strings.some(s => s.includes('77.7')))

  // SVG label census per figure: viewBox present + aria-label
  const svgs = figures.map(f => (f as any).svg as string).concat(allQs.flatMap((q: any) => (q.figures ?? []).map((f: any) => f.svg as string)))
  pcheck('P28 every SVG carries viewBox', svgs.every(s => s.includes('viewBox=')), '')
  pcheck('P29 every SVG carries role=img + aria-label', svgs.every(s => s.includes('role="img"') && s.includes('aria-label=')), '')
}

/* ---------- main ---------- */
await runEngine()
await runPins()
console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
console.log('v-fphys602 ALL GREEN')
