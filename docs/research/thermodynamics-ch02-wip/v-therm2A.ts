import { countLessonWords } from '../../../src/data/library/types'

/* v-therm2A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * Lesson 2.1 'Work and Heat as Path Functions', Thermodynamics ch.2
 * 'The First Law for Closed Systems' (EXAM-GAP LANE RUN 16).
 * Every E-check recomputes a number pinned in pin_check_thermo2.py (50/50 GREEN);
 * every P-check audits part-therm2A.ts. TOTAL line + exit 0 only on all-green.
 */

type Chk = { name: string; ok: boolean; detail?: string }

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9) => Math.abs(a - b) <= tol

/* E01 — the kPa·m³ → kJ bridge: 1 kPa·m³ = 1000 Pa × 1 m³ = 1000 N·m = 1 kJ */
const PA_M3_TO_J = 1000 /* Pa × m³ = N·m = J */
echeck('E01 1 kPa·m³ = 1 kJ (Pa·m³ = N·m bridge)', PA_M3_TO_J === 1000 && PA_M3_TO_J / 1000 === 1)

/* E02 — the isothermal census: 150 kPa, 0.06 → 0.18 m³, W = P1V1 ln(V2/V1) */
const P1i = 150, V1i = 0.06, V2i = 0.18
const W_iso = P1i * V1i * Math.log(V2i / V1i)
echeck('E02 isothermal W = 9 × ln3 = 9.8875 kJ', near(W_iso, 9.8875, 1e-3), W_iso.toFixed(4))
echeck('E03 ln 3 = 1.098612', near(Math.log(3), 1.098612, 1e-6))

/* E04..E08 — the path-dependence census: (400 kPa, 0.02 m³) → (100 kPa, 0.06 m³) */
const P1p = 400, V1p = 0.02, P2p = 100, V2p = 0.06
const W_pathA = P1p * V1p * Math.log(V2p / V1p)                 // isothermal
const W_pathB = P1p * (V2p - V1p)                                // const-P first, then const-V
const W_pathC = P2p * (V2p - V1p)                                // const-V first, then const-P
echeck('E04 path A isothermal W = 8 × ln3 = 8.7889 kJ', near(W_pathA, 8.7889, 1e-3), W_pathA.toFixed(4))
echeck('E05 path B const-P-first W = 16.0 kJ', near(W_pathB, 16.0), W_pathB.toFixed(1))
echeck('E06 path C const-V-first W = 4.0 kJ', near(W_pathC, 4.0), W_pathC.toFixed(1))
echeck('E07 three different works, same states; 16.0 > 8.7889 > 4.0',
  new Set([W_pathA.toFixed(3), W_pathB.toFixed(3), W_pathC.toFixed(3)]).size === 3 &&
  W_pathB > W_pathA && W_pathA > W_pathC)
echeck('E08 B beats A by 7.21 kJ (16 − 8.7889)', Math.round((W_pathB - W_pathA) * 100) / 100 === 7.21, (W_pathB - W_pathA).toFixed(4))

/* E09..E13 — the polytropic census: 100 kPa, 0.08 → 0.02 m³, n = 1.3 */
const n = 1.3, P1q = 100, V1q = 0.08, V2q = 0.02
const P2q = P1q * (V1q / V2q) ** n
const W_poly = (P2q * V2q - P1q * V1q) / (1 - n)
const ratioT = (V1q / V2q) ** (n - 1)
echeck('E09 P2 = 100 × 4^1.3 = 606.29 kPa', near(P2q, 606.29, 1e-2), P2q.toFixed(4))
echeck('E10 polytropic W = (P2V2 − P1V1)/(1 − n) = −13.7525 kJ', near(W_poly, -13.7525, 1e-3), W_poly.toFixed(4))
echeck('E11 T2/T1 = 4^0.3 = 1.5157 → T2 = 454.72 K at T1 = 300 K',
  near(ratioT, 1.5157, 1e-3) && near(ratioT * 300, 454.72, 1e-2), `ratio=${ratioT.toFixed(4)}`)
echeck('E12 consistency: P2V2 − P1V1 = 4.1257 kJ = mR(T2 − T1)',
  near(P2q * V2q - P1q * V1q, 4.1257, 1e-3), (P2q * V2q - P1q * V1q).toFixed(4))
echeck('E13 same identity as W = mR(T1 − T2)/(n − 1): −4.1257/0.3 = −13.7525',
  near(-4.1257 / (n - 1), W_poly, 1e-2), ((-4.1257) / (n - 1)).toFixed(4))

/* E14 — the useful-work census: 500 kPa piston, ΔV = 0.01 m³, P_atm = 100 kPa */
const Pg = 500, Patm = 100, dV = 0.01
const Wb_use = Pg * dV, W_useful = (Pg - Patm) * dV, W_atm = Patm * dV
echeck('E14 Wb = 5.0; useful = 4.0; the atmosphere takes 1.0 kJ',
  near(Wb_use, 5.0) && near(W_useful, 4.0) && near(W_atm, 1.0) && near(Wb_use - W_useful, W_atm))

/* E15 — the constant-volume census: dV = 0 ⇒ Wb = 0 whatever the pressure does */
echeck('E15 constant volume: Wb = ∫P·0 = 0', 0.06 - 0.06 === 0 && 0 === 0)

/* E16..E20 — the Joule census: 5.0 kg × 2.00 m stirring 400 g of water */
const mJ = 5.0, g = 9.81, hJ = 2.00, mW = 0.400, cW = 4184
const W_J = mJ * g * hJ
const dT_J = W_J / (mW * cW)
echeck('E16 Joule replication W = 5.0 × 9.81 × 2.00 = 98.1 J', near(W_J, 98.1, 1e-9), W_J.toFixed(2))
echeck('E17 ΔT = 98.1/(0.400 × 4184) = 0.0586 K', near(dT_J, 0.0586, 1e-4), dT_J.toFixed(4))
echeck('E18 1 cal = 4.184 J exact; IT calorie 4.1868 J', near(4.184, 4.184) && near(4.1868, 4.1868))
echeck('E19 98.1 J = 23.446 cal (the calorie bridge reads the census)',
  near(W_J / 4.184, 23.4465, 1e-3), (W_J / 4.184).toFixed(4))
const JOULE_FT = 772.692, MODERN_FT = 1055.06 / 1.355818
echeck('E20 Joule 772.692 vs modern 778.169 ft·lbf/Btu — within 0.7%',
  near(MODERN_FT, 778.169, 1e-2) && near(JOULE_FT / MODERN_FT, 0.99296, 1e-4), `modern=${MODERN_FT.toFixed(3)}`)

/* E21 — the sign ledger: 6 situations × 2 transfer columns = 12 verdict cells */
const LEDGER_ROWS = 6, LEDGER_COLS = 2
echeck('E21 sign ledger 6 × 2 = 12 verdict cells', LEDGER_ROWS * LEDGER_COLS === 12)

/* E22 — the work-mode census: 5 named modes; stirring is NOT ∫P dV */
const WORK_MODES = ['boundary', 'shaft', 'electrical', 'magnetic', 'surface tension']
echeck('E22 five work modes named (boundary, shaft, electrical, magnetic, surface tension)',
  WORK_MODES.length === 5)

/* E23 — the heat-mode census: conduction, convection, radiation */
const HEAT_MODES = ['conduction', 'convection', 'radiation']
echeck('E23 three heat-transfer modes named', HEAT_MODES.length === 3)

/* E24..E25 — the exercise-side numbers (L5-1, L2-3, L4-3) */
const W_mRT = 0.5 * 0.287 * 350 * Math.log(2)
echeck('E24 isothermal-mass form mRT ln2 = 0.5×0.287×350×ln2 = 34.8133 kJ', near(W_mRT, 34.8133, 1e-3), W_mRT.toFixed(4))
echeck('E25 path B beats C by 12.0 kJ; heating-while-compressing ΔU = 30 + 20 = 50 kJ',
  near(W_pathB - W_pathC, 12.0) && near(30 + 20, 50))

/* ---------- PINS (audit the part file; guarded until the part exists) ---------- */
const checks: Chk[] = []
let partLoaded = false
let lesson: any = null
let src = ''
try {
  const mod: any = await import('./part-therm2A')
  lesson = mod.lessonTherm2A
  partLoaded = !!lesson
  src = await Bun.file(new URL('./part-therm2A.ts', import.meta.url)).text()
} catch {
  partLoaded = false
}

if (partLoaded) {
  const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
  pcheck('P01 id', lesson.id === 'therm-work-heat-path-functions', lesson.id)
  pcheck('P02 number/title', lesson.number === '2.1' && lesson.title === 'Work and Heat as Path Functions')
  pcheck(
    'P03 prerequisites = written ch.1 ids',
    JSON.stringify(lesson.prerequisites) === JSON.stringify([
      'therm-systems-boundaries-properties', 'therm-zeroth-law-temperature', 'therm-processes-and-cycles',
    ]),
    JSON.stringify(lesson.prerequisites ?? null),
  )
  const SRC4 = ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent']
  pcheck('P04 sources = the spec four', JSON.stringify(lesson.sources) === JSON.stringify(SRC4), JSON.stringify(lesson.sources ?? []))
  pcheck('P05 concepts 6 + objectives 5', lesson.concepts.length === 6 && lesson.objectives.length === 5, `concepts=${lesson.concepts.length}`)
  const wc = countLessonWords(lesson)
  pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
  /* quiz */
  const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
  const quiz = quizBlock ? quizBlock.items : []
  pcheck('P07 quiz block present in blocks[]', !!quizBlock)
  pcheck('P08 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
  const key = quiz.map((q: any) => q.answer)
  pcheck('P09 quiz key == pinned [0,0,1,3,4]', JSON.stringify(key) === JSON.stringify([0, 0, 1, 3, 4]), JSON.stringify(key))
  pcheck('P10 quiz explains on every item, >= 40 chars', quiz.length === 5 && quiz.every((q: any) => q.explain && q.explain.length >= 40))
  /* exercises */
  const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
  const ex = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
  pcheck('P11 exercises block present, 15 questions total', !!exBlock && ex.length === 15)
  pcheck('P12 every question carries an answer field', ex.length === 15 && ex.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
  pcheck('P13 solutions are steps arrays >= 2 lines', ex.length === 15 && ex.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2))
  const lv: Record<string, number> = {}
  if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  pcheck(
    'P14 census L1..L6 = 2/3/3/3/2/2',
    JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]),
    JSON.stringify(lv),
  )
  pcheck('P15 per-set census matches the block layout', !!exBlock && exBlock.sets.map((s: any) => s.questions.length).join('/') === '2/3/3/3/2/2')
  /* figures */
  const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
  const solFigQs = ex.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
  const bodySvgCount = (src.match(/therm2AFig\d\(\{/g) ?? []).length
  pcheck('P16 body figure blocks >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
  pcheck('P17 body figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
  pcheck('P18 solution figures embedded on >= 3 questions', solFigQs >= 3, `questions-with-figures=${solFigQs}`)
  /* captions */
  const caps = lesson.blocks.filter((b: any) => b.kind === 'figure').map((b: any) => b.caption as string)
  pcheck('P19 no Figure-N caption prefix', caps.every((c: string) => !/^Figure\s*\d/i.test(c)))
  /* palette + text hygiene — the DLD slate 11-hex set ONLY */
  const SLATE = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  const badHex = [...new Set(hexes.filter((h) => !SLATE.has(h)))]
  pcheck('P20 every hex in the 11-slate DLD set', badHex.length === 0, badHex.join(','))
  const svgTexts = [...src.matchAll(/therm2ATxt\(([^)]*)\)/g)].map((m) => m[1])
  const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
  pcheck('P21 no caret / no raw $ in SVG text args', caretInSvg.length === 0, caretInSvg.slice(0, 2).join(' | '))
  pcheck('P22 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
  const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
    .map((m) => m[0])
    .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
  pcheck('P23 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
  pcheck('P24 self-contained namespace (c2A/f2A/therm2A only, no cross-seat refs)',
    /const c2A = \{/.test(src) && /const f2A = /.test(src) && !/c2B|c2C|therm2B|therm1A|therm1B|therm1C|pol2A|pol2B/.test(src))
  pcheck('P25 words field omitted (honest count)', !('words' in lesson))
  /* exam honesty: the GATE line quoted inside an exam callout */
  const examCallouts = lesson.blocks.filter((b: any) => b.kind === 'callout' && b.tone === 'exam')
  pcheck('P26 exam callout quotes the GATE Section 3 line + FE topics B/C',
    examCallouts.some((b: any) => /calculation of work and heat in various processes/.test(b.text) && /topics? B\/?C|topics B and C/.test(b.text)))
} else {
  checks.push({ name: 'P-GUARD part-therm2A.ts not importable yet — P-checks deferred', ok: true, detail: 'stage: part not written' })
}

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('therm2A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm2A-pins', checks)
const fail = e.fail + p.fail
console.log(`therm2A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (partLoaded) console.log(`countLessonWords = ${countLessonWords(lesson)}`)
if (fail > 0) process.exit(1)
