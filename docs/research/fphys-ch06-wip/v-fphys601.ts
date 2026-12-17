import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys601.ts — CHEMISTRY RUN 20 seat harness: ENGINE + PINS for part-fphys601.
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
  // OpenStax Ex 12.4 initial rates: k = 2.20e7 L mol^-1 s^-1
  closeN('E1 k(trial1) = 2.20e7', 6.60e-5 / (1.00e-6 * 3.00e-6), 2.20e7, 1e-2)
  closeN('E2 k(trial5) = 2.20e7', 5.94e-4 / (3.00e-6 * 9.00e-6), 2.20e7, 1e-2)
  // OpenStax Ex 12.5 ratio method: m = 2, n = 1, k = 3.0
  closeN('E3 ratio = 2.25 = 1.5^2', 1.5 * 1.5, 2.25, 1e-9)
  closeN('E4 k(NOCl) = 3.0', 0.00300 / (0.10 * 0.10 * 0.10), 3.0, 1e-2)
  // NCERT Table 3.2: k = 3.56 mol^-2 L^2 s^-1
  closeN('E5 k(NCERT T3.2) = 3.56', 0.096 / (0.30 * 0.30 * 0.30), 3.56, 1e-2)
  closeN('E6 k(trial4) = 3.56', 0.768 / (0.60 * 0.60 * 0.60), 3.56, 1e-2)
  // OpenStax CYL CH3CHO: k = 6.73e-6
  closeN('E7 k(CH3CHO) = 6.73e-6', 2.06e-11 / (1.75e-3 * 1.75e-3), 6.73e-6, 1e-2)
  pcheck('E8 order of r = k[A]^0.5[B]^2 is 2.5', Math.abs(0.5 + 2 - 2.5) < 1e-9)
  // OpenStax CYL OCl-/I-: k = 5.75e4
  closeN('E9 k(OCl-I) = 5.75e4', 0.00184 / (0.0040 * 0.0040 * 0.0020), 5.75e4, 1e-2)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys601.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysA'] as Lesson | undefined
  pcheck('P02 exports lessonFphysA', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-rate-law-census', lesson.id)
  pcheck('P04 number exact', lesson.number === '6.1', lesson.number)
  pcheck('P05 title exact', lesson.title === 'The Rate-Law Census', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-le-chatelier-priced', 'pchem-constant-arithmetic']), JSON.stringify(lesson.prerequisites))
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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-6-1-race.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 1, 3]), JSON.stringify(keys))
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
  pcheck('P31 witness 2.20 present', strings.some(s => s.includes('2.20')))
  pcheck('P31 witness 6.60 present', strings.some(s => s.includes('6.60')))
  pcheck('P31 witness 3.00 present', strings.some(s => s.includes('3.00')))
  pcheck('P31 witness 2.25 present', strings.some(s => s.includes('2.25')))
  pcheck('P31 witness 1.5 present', strings.some(s => s.includes('1.5')))
  pcheck('P31 witness 3.56 present', strings.some(s => s.includes('3.56')))
  pcheck('P31 witness 0.096 present', strings.some(s => s.includes('0.096')))
  pcheck('P31 witness 6.73 present', strings.some(s => s.includes('6.73')))
  pcheck('P31 witness 2.5 present', strings.some(s => s.includes('2.5')))
  pcheck('P31 witness 3.0 present', strings.some(s => s.includes('3.0')))
  pcheck('P31 witness 5.75 present', strings.some(s => s.includes('5.75')))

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
console.log('v-fphys601 ALL GREEN')
