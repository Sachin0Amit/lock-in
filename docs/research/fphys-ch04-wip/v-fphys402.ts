import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'
import { execFileSync } from 'node:child_process'

export {}

/**
 * v-fphys402.ts — CHEMISTRY RUN 17 seat harness: ENGINE + PINS for part-fphys402.
 * ENGINE recomputes the seat's pinned numbers from the registers; PINS audits
 * the part file against the SPEC_CORE contract (identity, word floor, KaTeX/
 * caret/TeX laws, quiz key, exercise census, figures, raster slot, leaks,
 * tones, solution figures, 'Figure N —' prefixes, witnesses).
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
  const kw = 1.0e-14
  closeN('E1 pH(0.01 M HCl) = 2', -Math.log10(1e-2), 2.0, 1e-9)
  pcheck('E2 pH(0.01 M NaOH) = 12', Math.abs((14 - (-Math.log10(1e-2))) - 12) < 1e-9)
  closeN('E3 pKw = 14', -Math.log10(kw), 14.0, 1e-9)
  const h8 = (1e-8 + Math.sqrt(1e-16 + 4 * kw)) / 2
  closeN('E4 [H+] 1e-8 HCl = 1.05e-7', h8, 1.05e-7, 1e-2)
  closeN('E5 pH = 6.979 NOT 8.0', -Math.log10(h8), 6.979, 1e-3)
  closeN('E6 pH acetic 0.10 M = 2.880', -Math.log10(Math.sqrt(1.74e-5 * 0.10)), 2.880, 1e-3)
  closeN('E7 Kb(F-) = 1.47e-11', kw / 6.8e-4, 1.47e-11, 1e-3)
  closeN('E8 Kb(HCOO-) = 5.56e-11', kw / 1.8e-4, 5.56e-11, 1e-3)
  closeN('E9 Kb(CN-) = 2.08e-6', kw / 4.8e-9, 2.08e-6, 1e-2)
  closeN('E10 Ka(NH4+)xKb(NH3) = 1.008e-14', 5.6e-10 * 1.8e-5, 1.008e-14, 1e-2)
  closeN('E11 pKa(NH4+) = 9.252', -Math.log10(5.6e-10), 9.252, 1e-3)
  closeN('E12 [H+] NH4Cl 0.10 M = 7.48e-6', Math.sqrt(5.6e-10 * 0.10), 7.48e-6, 1e-3)
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys402.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphysP'] as Lesson | undefined
  pcheck('P02 exports lessonFphysP', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === 'pchem-ph-families', lesson.id)
  pcheck('P04 number exact', lesson.number === '4.2', lesson.number)
  pcheck('P05 title exact', lesson.title === 'The pH Families', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-ostwald-dilution', 'pchem-phase-rule']), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']), JSON.stringify(lesson.sources))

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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/fphys-4-2-indicator.webp', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify([1, 3, 3, 0, 0]), JSON.stringify(keys))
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
  pcheck('P30 leak 0 absent', !strings.some(s => s.includes('Calculation of pH of Extremely Dilute')))
  pcheck('P30 leak 1 absent', !strings.some(s => s.includes('DI- and Polybasic Acids and DI- and Polyacidic Bases')))
  pcheck('P30 leak 2 absent', !strings.some(s => s.includes('Change in pH of an Acidic Buffer')))
  pcheck('P30 leak 3 absent', !strings.some(s => s.includes('Calculation of Degree of Hydrolysis')))
  pcheck('P30 leak 4 absent', !strings.some(s => s.includes('Titration Curves Reveal the pKa of Weak Acids')))
  // witnesses
  pcheck('P31 witness 2.000 present', strings.some(s => s.includes('2.000')))
  pcheck('P31 witness 12.000 present', strings.some(s => s.includes('12.000')))
  pcheck('P31 witness 6.979 present', strings.some(s => s.includes('6.979')))
  pcheck('P31 witness 1.05 present', strings.some(s => s.includes('1.05')))
  pcheck('P31 witness 2.880 present', strings.some(s => s.includes('2.880')))
  pcheck('P31 witness 1.47 present', strings.some(s => s.includes('1.47')))
  pcheck('P31 witness 5.56 present', strings.some(s => s.includes('5.56')))
  pcheck('P31 witness 2.08 present', strings.some(s => s.includes('2.08')))
  pcheck('P31 witness 9.252 present', strings.some(s => s.includes('9.252')))
  pcheck('P31 witness 4.745 present', strings.some(s => s.includes('4.745')))
  pcheck('P31 witness 1.008 present', strings.some(s => s.includes('1.008')))
  pcheck('P31 witness 7.48 present', strings.some(s => s.includes('7.48')))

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
console.log('v-fphys402 ALL GREEN')
