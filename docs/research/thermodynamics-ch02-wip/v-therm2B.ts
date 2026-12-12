import { countLessonWords } from '../../../src/data/library/types'

/* v-therm2B — seat B engine: ENGINE (recompute every pinned number) + PINS (audit the part)
   Lesson under audit: 2.2 'The Closed-System Energy Balance' (therm-closed-system-energy-balance).
   The part import is guarded so the E-checks run standalone before the part is written. */

type Chk = { name: string; ok: boolean; detail?: string }

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })

const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* E01 — the velocity bridge: 90 km/h = 25 m/s exactly */
const v_ms = 90 / 3.6
echeck('E01 90 km/h = 25 m/s (the /3.6 bridge)', near(v_ms, 25.0), `${v_ms}`)

/* E02 — KE census: 1200 kg at 25 m/s -> 375,000 J = 375 kJ */
const KE = 0.5 * 1200 * v_ms * v_ms
echeck('E02 KE = 0.5 * 1200 * 25^2 = 375000 J = 375 kJ', near(KE, 375000) && near(KE / 1000, 375.0), `${KE.toFixed(0)} J`)

/* E03 — PE census: 800 kg raised 40 m at g = 9.81 -> 313,920 J = 313.92 kJ */
const g = 9.81
const PE = 800 * g * 40
echeck('E03 PE = 800 * 9.81 * 40 = 313920 J = 313.92 kJ', near(PE, 313920) && near(PE / 1000, 313.92), `${PE.toFixed(0)} J`)

/* E04 — the 85% motor: electrical energy = 313.92/0.85 = 369.32 kJ */
const E_el = (PE / 1000) / 0.85
echeck('E04 the lift at 85% efficiency: 313.92/0.85 = 369.32 kJ electric', near(E_el, 369.3176, 1e-3), `${E_el.toFixed(2)} kJ`)

/* E05 — the air register: cp 1.005, cv 0.718, R 0.2870, k 1.400; R = R_u/M */
const cp = 1.005, cv = 0.718, R_air = 0.287
echeck('E05 cp - cv = 1.005 - 0.718 = 0.287 = R (Mayer, air)', near(cp - cv, 0.287, 1e-9), `${(cp - cv).toFixed(3)}`)
echeck('E06 k = cp/cv = 1.3997 ~= 1.400', near(cp / cv, 1.3997, 1e-4), `${(cp / cv).toFixed(4)}`)
echeck('E07 R_air = 8.314/28.97 = 0.2870 kJ/kg-K', near(8.314 / 28.97, 0.2870, 1e-4), `${(8.314 / 28.97).toFixed(4)}`)

/* E08 — the constant-pressure trio: 2 kg air, 300 -> 400 K at constant P */
const m = 2.0, dT = 100
const Q_p = m * cp * dT
const W_p = m * R_air * dT
const dU_p = Q_p - W_p
echeck('E08 trio Q = m*cp*dT = 2*1.005*100 = 201.0 kJ', near(Q_p, 201.0), `${Q_p.toFixed(2)}`)
echeck('E09 trio W = m*R*dT = 2*0.287*100 = 57.4 kJ', near(W_p, 57.4), `${W_p.toFixed(2)}`)
echeck('E10 trio dU = Q - W = 143.6 kJ AND m*cv*dT = 143.6 (EXACT)', near(dU_p, 143.6) && near(m * cv * dT, 143.6), `${dU_p.toFixed(2)} / ${(m * cv * dT).toFixed(2)}`)
echeck('E11 trio dH = m*cp*dT = 201.0 = Q at constant P', near(m * cp * dT, 201.0))
echeck('E12 dH - dU = 201.0 - 143.6 = 57.4 kJ = the boundary work', near(m * cp * dT - m * cv * dT, 57.4), `${(m * cp * dT - m * cv * dT).toFixed(2)}`)

/* E13 — the two-convention translation: Q + W_on = 201 + (-57.4) = 143.6 */
echeck('E13 W_on = -57.4; Q + W_on = 201.0 - 57.4 = 143.6 = same physics', near(201.0 + (-57.4), 143.6))

/* E14 — constant-volume cooling: 1.5 kg air, 500 -> 300 K, rigid tank */
const Q_v = 1.5 * cv * (300 - 500)
echeck('E14 const-V cooling: W = 0; Q = dU = 1.5*0.718*(-200) = -215.4 kJ', near(Q_v, -215.4), `${Q_v.toFixed(2)}`)

/* E15 — the three-process cycle census: 1 (100, 1.00) -> 2 (200, 1.00) -> 3 (200, 0.50) -> 1 */
const W12 = 0
const W23 = 200 * (0.5 - 1.0)
const W31 = ((200 + 100) / 2) * (1.0 - 0.5)
const W_net = W12 + W23 + W31
const area = 0.5 * (1.0 - 0.5) * (200 - 100)
echeck('E15 W12 = 0; W23 = 200*(0.5-1.0) = -100 kJ; W31 = 150*0.5 = +75 kJ', near(W23, -100) && near(W31, 75))
echeck('E16 W_net = 0 - 100 + 75 = -25 kJ', near(W_net, -25.0), `${W_net.toFixed(1)}`)
echeck('E17 triangle area = 0.5*0.5*100 = 25 kJ = |W_net|', near(area, 25.0) && near(Math.abs(W_net), area))
echeck('E18 cycle: dE = 0 so Q_net = W_net = -25 kJ (net heat OUT, ccw loop)', near(W_net, -25.0))

/* E19 — stirred insulated tank: 0.5 kg air, Q = 0, Wb = 0, shaft work IN = 25 kJ */
const dT_stir = 25000 / (0.5 * 718)
echeck('E19 stirred tank: dU = +25 kJ -> dT = 25000/(0.5*718) = 69.64 K', near(dT_stir, 69.6379, 1e-3), `${dT_stir.toFixed(2)} K`)

/* E20 — brake census: 375 kJ into 3 kg air at constant V */
const dT_brake = 375000 / (3 * 718)
echeck('E20 brake heat: dT = 375000/(3*718) = 174.10 K', near(dT_brake, 174.0975, 1e-2), `${dT_brake.toFixed(2)} K`)

/* E21 — adiabatic expansion: 0.8 kg air, Wb = 45 kJ out, Q = 0 */
const dT_ad = -45000 / (0.8 * 718)
echeck('E21 adiabatic: dU = -45 kJ -> dT = -45000/(0.8*718) = -78.34 K', near(dT_ad, -78.3444, 1e-2), `${dT_ad.toFixed(2)} K`)

/* E22 — the isothermal-mass work (cross-reference seat A): 0.5 kg air, 350 K, doubling V */
const W_m = 0.5 * 0.287 * 350 * Math.log(2)
echeck('E22 isothermal-mass: W = mRT ln2 = 0.5*0.287*350*ln2 = 34.8133 kJ', near(W_m, 34.8133, 1e-3), `${W_m.toFixed(4)}`)

/* E23 — the polytropic consistency identity on seat A's census states: P2V2 - P1V1 = mR(T2-T1) */
const P2V2_P1V1 = 606.29 * 0.02 - 100 * 0.08
echeck('E23 P2V2 - P1V1 = 606.29*0.02 - 100*0.08 = 4.1257 kJ = mR(T2-T1)', near(P2V2_P1V1, 4.1257, 1e-3), `${P2V2_P1V1.toFixed(4)}`)

/* E24 — the Pv bridge: 1 kPa * 1 m^3 = 1000 Pa * 1 m^3 = 1000 N*m = 1000 J = 1 kJ */
echeck('E24 1 kPa-m^3 = 1 kJ (1000 Pa * 1 m^3 = 1000 N-m = 1000 J)', near(1000 * 1 / 1000, 1.0))

/* E25 — the balance census arithmetic: net energy transferred = net energy rise on every census */
echeck('E25 trio: net transfer 201.0 - 57.4 = 143.6 = net rise (the balance closes)', near(201.0 - 57.4, 143.6))
echeck('E26 const-V: net transfer -215.4 - 0 = -215.4 = net rise dU', near(-215.4 - 0, -215.4))
echeck('E27 adiabatic: net transfer 0 - 45 = -45 = net rise dU', near(0 - 45, -45))

/* ---------- PINS (audit the part file) ---------- */
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

let lesson: any = null
try {
  const mod = await import('./part-therm2B')
  lesson = mod.lessonTherm2B ?? null
} catch {
  lesson = null
}

let wc = -1
if (lesson) {
  pcheck('P01 id', lesson.id === 'therm-closed-system-energy-balance', lesson.id)
  pcheck('P02 number/title', lesson.number === '2.2' && lesson.title === 'The Closed-System Energy Balance', `${lesson.number} ${lesson.title}`)
  pcheck(
    'P03 prerequisites include therm-work-heat-path-functions (the 2.1 sibling)',
    Array.isArray(lesson.prerequisites) && lesson.prerequisites.includes('therm-work-heat-path-functions')
      && JSON.stringify(lesson.prerequisites) === JSON.stringify(['therm-work-heat-path-functions', 'therm-systems-boundaries-properties', 'therm-processes-and-cycles']),
    JSON.stringify(lesson.prerequisites ?? null),
  )
  pcheck(
    'P04 sources = the spec four',
    JSON.stringify(lesson.sources) === JSON.stringify(['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent']),
    JSON.stringify(lesson.sources ?? []),
  )
  pcheck('P05 concepts 6 + objectives 5', lesson.concepts.length === 6 && lesson.objectives.length === 5, `concepts=${lesson.concepts.length} obj=${lesson.objectives.length}`)
  wc = countLessonWords(lesson)
  pcheck('P06 word count >= 6300 (the Z floor)', wc >= 6300, `countLessonWords=${wc}`)
  /* quiz */
  const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
  const quiz = quizBlock ? quizBlock.items : []
  pcheck('P07b quiz block present in blocks[]', !!quizBlock)
  pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
  const key = quiz.map((q: any) => q.answer)
  pcheck('P08 quiz key == pinned [1,1,0,2,3]', JSON.stringify(key) === JSON.stringify([1, 1, 0, 2, 3]), JSON.stringify(key))
  pcheck('P09 quiz explains on every item, >= 40 chars', quiz.length === 5 && quiz.every((q: any) => q.explain && q.explain.length >= 40))
  /* exercises */
  const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
  const ex = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
  pcheck('P10 exercises block present, 15 questions total', !!exBlock && ex.length === 15)
  pcheck('P10b every question carries an answer field', ex.length === 15 && ex.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
  pcheck('P10c solutions are string arrays >= 2 lines', ex.length === 15 && ex.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2))
  const lv: Record<string, number> = {}
  if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  pcheck(
    'P11 census L1..L6 = 2/3/3/3/2/2',
    JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]),
    JSON.stringify(lv),
  )
  pcheck('P12 per-set census matches the block layout', !!exBlock && exBlock.sets.map((s: any) => s.questions.length).join('/') === '2/3/3/3/2/2')
  /* figures */
  const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
  const solFigQs = ex.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
  const src = await Bun.file(new URL('./part-therm2B.ts', import.meta.url)).text()
  const bodySvgCount = (src.match(/therm2BFig\d\(\{/g) ?? []).length
  pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
  pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
  pcheck('P15 solution figures embedded on >= 3 questions', solFigQs >= 3, `questions-with-figures=${solFigQs}`)
  /* captions teach — never 'Figure N' */
  const caps = [
    ...lesson.blocks.filter((b: any) => b.kind === 'figure').map((b: any) => b.caption),
    ...ex.flatMap((q: any) => (q.figures ?? []).map((f: any) => f.caption)),
  ]
  pcheck('P16 no caption begins "Figure N"', caps.every((c: string) => !/^Figure\s*\d/.test(c)), caps.filter((c: string) => /^Figure\s*\d/.test(c)).join(' | ').slice(0, 80))
  /* palette + text hygiene — the DLD slate 11-hex set ONLY */
  const SLATE = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((mm) => mm[0].toLowerCase())
  const badHex = [...new Set(hexes.filter((h) => !SLATE.has(h)))]
  pcheck('P17 every hex in the 11-slate DLD set', badHex.length === 0, badHex.join(','))
  const svgTexts = [...src.matchAll(/therm2BTxt\(([^)]*)\)/g)].map((mm) => mm[1])
  const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
  pcheck('P18 no caret / no raw $ in SVG text args', caretInSvg.length === 0, caretInSvg.slice(0, 2).join(' | '))
  pcheck('P19 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
  const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
    .map((mm) => mm[0])
    .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
  pcheck('P20 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
  pcheck('P21 self-contained namespace (c2B/f2B/therm2B only, no cross-seat refs)', /const c2B = \{/.test(src) && /const f2B = /.test(src) && !/c2A|c1A|c1B|c1C|therm2A|therm1A|therm1B|therm1C|pol2A/.test(src))
  pcheck('P22 words field omitted (honest count)', !('words' in lesson))
  /* shipped tables re-audited by the engine (the part's two pinned tables) */
  const regTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'property of air (at 300 K)')
  pcheck(
    'P23 shipped air-register table: 5 rows x 4 columns',
    !!regTable && regTable.rows.length === 5 && regTable.rows.every((r: string[]) => r.length === 4),
    regTable ? `rows=${regTable.rows.length}` : 'air-register table not found',
  )
  const convTable: any = lesson.blocks.find((b: any) => b.kind === 'table' && Array.isArray(b.head) && b.head[0] === 'the quantity')
  pcheck(
    'P24 shipped convention-translation table: 4 rows x 3 columns',
    !!convTable && convTable.rows.length === 4 && convTable.rows.every((r: string[]) => r.length === 3),
    convTable ? `rows=${convTable.rows.length}` : 'convention table not found',
  )
} else {
  console.log('  (part-therm2B.ts not present yet — PINS section skipped, E-checks standalone)')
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
const e = report('therm2B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = lesson ? report('therm2B-pins', checks) : { pass: 0, fail: 0 }
const fail = e.fail + p.fail
console.log(`therm2B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (wc >= 0) console.log(`countLessonWords = ${wc}`)
if (fail > 0) process.exit(1)
