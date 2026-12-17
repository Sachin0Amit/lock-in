import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys605.ts — CHEMISTRY RUN 20 seat harness: ENGINE + PINS for part-fphys605.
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
  const R = 8.314
  // NCERT Ex 3.9: Ea = 18230.8 J, A = 1.61
  closeN('E1 Ea = 18230.8 J', Math.log(0.07 / 0.02) * R / (1.0 / 500.0 - 1.0 / 700.0), 18230.8, 1e-3)
  closeN('E2 A = 1.608', 0.02 / Math.exp(-18230.8 / (R * 500.0)), 1.608, 1e-2)
  // NCERT Ex 3.10: log k2 = -2.197, k2 = 6.36e-3
  const logk2 = Math.log10(1.60e-5) + (209000.0 / (2.303 * R)) * (100.0 / (600.0 * 700.0))
  closeN('E3 log k2 = -2.197', logk2, -2.197, 2e-3)
  closeN('E4 k2 = 6.36e-3', Math.pow(10, logk2), 6.36e-3, 2e-2)
  // NCERT intext 3.8: Ea = 52.897 kJ for the doubling register
  closeN('E5 Ea = 52.897 kJ', Math.log10(2.0) * 2.303 * R * (298.0 * 308.0 / 10.0) / 1000.0, 52.897, 1e-3)
  // NCERT intext 3.9: fraction = 1.471e-19
  closeN('E6 fraction = 1.471e-19', Math.exp(-209500.0 / (R * 581.0)), 1.471e-19, 3e-2)
  // OpenStax Ex 12.13: slope -2.2e4 K -> Ea ~ 180 kJ
  closeN('E7 Ea(HI) = 182.9 kJ', 2.2e4 * R / 1000.0, 182.9, 1e-2)
  // NCERT Ex 3.26: Ea/R = 28000 -> Ea = 232.8 kJ
  closeN('E8 Ea = 232.792 kJ', 28000.0 * R / 1000.0, 232.792, 1e-3)
  // NCERT Ex 3.30: rate x4 over 293->313: Ea = 52.79 kJ
  closeN('E9 Ea = 52.79 kJ', Math.log(4.0) * R / (1.0 / 293.0 - 1.0 / 313.0) / 1000.0, 52.79, 1e-2)
  // NCERT Ex 3.23: A = 3.93e12 s^-1 (engine truth)
  closeN('E10 A = 3.932e12', 2.418e-5 / Math.exp(-179900.0 / (R * 546.0)), 3.932e12, 1e-2)
  // Boltzmann at the doubling register
  closeN('E11 e^(-Ea/RT) 300K 52.9kJ = 6.2e-10', Math.exp(-52897.0 / (R * 300.0)), 6.2e-10, 8e-2)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys605.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysE'] as Lesson | undefined
  pcheck('P02 exports lessonFphysE', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-arrhenius-activation', lesson.id)
  pcheck('P04 number exact', lesson.number === '6.5', lesson.number)
  pcheck('P05 title exact', lesson.title === 'Arrhenius\'s Activation', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-inversion-cane-sugar', 'pchem-vant-hoff-named']), JSON.stringify(lesson.prerequisites))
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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-6-5-matches.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([3, 1, 0, 0, 2]), JSON.stringify(keys))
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
  pcheck('P31 witness 18230.8 present', strings.some(s => s.includes('18230.8')))
  pcheck('P31 witness 1.61 present', strings.some(s => s.includes('1.61')))
  pcheck('P31 witness 2.197 present', strings.some(s => s.includes('2.197')))
  pcheck('P31 witness 6.36 present', strings.some(s => s.includes('6.36')))
  pcheck('P31 witness 52.897 present', strings.some(s => s.includes('52.897')))
  pcheck('P31 witness 1.471 present', strings.some(s => s.includes('1.471')))
  pcheck('P31 witness 180 present', strings.some(s => s.includes('180')))
  pcheck('P31 witness 232.792 present', strings.some(s => s.includes('232.792')))
  pcheck('P31 witness 52.79 present', strings.some(s => s.includes('52.79')))
  pcheck('P31 witness 3.93 present', strings.some(s => s.includes('3.93')))
  pcheck('P31 witness 0.116 present', strings.some(s => s.includes('0.116')))
  pcheck('P31 witness 8.314 present', strings.some(s => s.includes('8.314')))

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
console.log('v-fphys605 ALL GREEN')
