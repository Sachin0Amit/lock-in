/* v-fchem102 — seat harness for lesson 1.2 'The Particulate Nature of Matter'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 expansion 22400/18 = 1244.4', Math.abs(22400 / 18 - 1244.4) < 0.5)
check('E02 v_rms N2 25C ~515 m/s', Math.abs(Math.sqrt(3 * 8.314 * 298.15 / 0.028) - 515.3) < 2)
check('E03 molecules in 1 mL water ~3.34e22', Math.abs(1 / 18.015 * 6.022e23 - 3.34e22) < 0.01e22)
check('E04 Graham ratio sqrt(36.46/17.03) = 1.463', Math.abs(Math.sqrt(36.46 / 17.03) - 1.463) < 0.002)
check('E05 ring 59.4 cm NH3 / 40.6 cm HCl on 1.00 m', Math.abs((1 / (1 + Math.sqrt(36.46 / 17.03))) * Math.sqrt(36.46 / 17.03) - 0.594) < 0.002)
check('E06 latent ratio 2257/334 = 6.76', Math.abs(2257 / 334 - 6.76) < 0.01)
check('E07 1.50 m tube 89.1/60.9 cm', Math.abs(1.5 * (Math.sqrt(36.46 / 17.03) / (1 + Math.sqrt(36.46 / 17.03))) - 0.891) < 0.003)
check('E08 2.50 mol steam STP 56.0 L vs liquid 45.0 mL', Math.abs(2.5 * 22.4 - 56) < 0.01 && Math.abs(2.5 * 18 - 45) < 0.01)
check('E09 melt 2.0 kg ice = 668 kJ', Math.abs(2.0 * 334 - 668) < 0.01)
check('E10 boil 2.0 kg water = 4514 kJ', Math.abs(2.0 * 2257 - 4514) < 0.5)
check('E11 v(O2)/v(N2) = sqrt(28.02/32.00) = 0.936', Math.abs(Math.sqrt(28.02 / 32.0) - 0.936) < 0.002)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFchem102?: Lesson } | null = null
  try { mod = await import('./part-fchem102'); pcheck('P01 part file loads and exports lessonFchem102', !!mod?.lessonFchem102, '') } catch (e) { pcheck('P01 part file loads and exports lessonFchem102', false, String(e)) }
  const lesson = mod?.lessonFchem102; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'fchem-particulate-nature', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Particulate Nature of Matter', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class9-matter-pure', 'ncert-class11-chem-u1']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  // raw-dollar scan: no bare $ before a digit; SVGs carry no $ at all
  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) pushS(f.caption)
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Record<string, unknown>) { pushS(s.label); pushS(s.explanation); pushS(s.formula) }
    if (Array.isArray(b.lines)) for (const l of b.lines as Record<string, unknown>) { pushS(l.code); pushS(l.note) }
  }
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${svgDollar.length} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [3, 0, 2, 1, 3]', JSON.stringify(keys) === JSON.stringify([3, 0, 2, 1, 3]), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // exercises audit: three sets L1/L3/L5, 2 questions each, all with solutions
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }

  // figures audit: captions never start with 'Figure N.', svg strings carry viewBox + role
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body figures >= 4', figs.length >= 4, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  // leak-line law (the Drive-TOC leaks trimmed from this chapter)
  const leakWords = ['TO THE STUDENT', 'A1.2 Logarithms', "Comparison Between", 'Isolation Of Metals', 'Principles Of Stereochemistry', 'Interdisciplinary topics']
  const joined = JSON.stringify(lesson)
  pcheck('P12 no Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fchem102 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem102 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
})()
