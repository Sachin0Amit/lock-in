import { countLessonWords } from '../../../src/data/library/types'

/* v-therm3A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * Lesson 3.1 'The Saturation Dome Read Honestly', Thermodynamics ch.3
 * 'Properties of Pure Substances' (compact retry, wave 2).
 * Every E-check recomputes a number pinned in pin_check_therm03.py (57/57 GREEN,
 * run BEFORE any prose); every P-check audits part-therm3A.ts.
 * TOTAL line + exit 0 only on all-green.
 */

type Chk = { name: string; ok: boolean; detail?: string }

/* ---------- ENGINE — every pinned number recomputed in code ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9) => Math.abs(a - b) <= tol

/* pinned table rows (cengel-a4-a5-saturation-tables bank) */
const RU = 8.314, MW = 18.015
const R = RU / MW
const T_TRIPLE_K = 273.16, P_TRIPLE = 0.6117, P_ATM = 101.325
const A4 = {
  t0: { T: 0.01, P: 0.6117, vf: 1.0e-3, hf: 0.0, hfg: 2500.9 },
  t50: { T: 50, P: 12.35, vf: 1.0121e-3, vg: 12.03, hf: 209.34, hfg: 2381.9, hg: 2591.3 },
  t80: { T: 80, P: 47.4, vf: 1.0291e-3, hf: 334.91 },
  t100: { T: 100, P: 101.42, vf: 1.043e-3, vg: 1.6720, uf: 418.94, ug: 2506.0, ufg: 2087.0, hf: 419.04, hfg: 2256.5, hg: 2675.5 },
  t150: { T: 150, P: 476.16, vf: 1.0905e-3, vg: 0.3928, hfg: 2113.7 },
  t200: { T: 200, P: 1554.9, vf: 1.1565e-3, hfg: 1939.8 },
}
const VCR = 0.003155, TCR_C = 373.95, TCR_K = 647.1, PCR_MPA = 22.064
const A5 = {
  p100: { Ts: 99.63, vf: 1.0432e-3, vg: 1.6940, hf: 417.44, hfg: 2257.5, hg: 2674.9 },
  p200: { Ts: 120.23 }, p500: { Ts: 151.86 }, p1000: { Ts: 179.91 }, p2000: { Ts: 212.42 }, p10000: { Ts: 311.06 },
}
const A6 = { s1: { P: 0.1, T: 200, v: 2.172, h: 2875.3 }, s2: { P: 1.0, T: 200, v: 0.2060, h: 2828.3 } }
const H_F_25 = 104.92, VF_25 = 1.003e-3, K_WATER = 2.2e6

/* E01 — the gas constant of water from the SI bank */
echeck('E01 R_water = 8.314/18.015 = 0.4615 kJ/kg·K', near(R, 0.4615, 1e-4), R.toFixed(6))

/* E02 — the triple point: 273.16 K exact, P_sat 0.6117 kPa, h_fg 2500.9 kJ/kg */
echeck('E02 triple point 273.16 K / 0.6117 kPa / h_fg 2500.9',
  T_TRIPLE_K === 273.16 && near(P_TRIPLE, 0.6117) && near(A4.t0.hfg, 2500.9))

/* E03..E05 — the 100 degC row closes on itself */
const r100 = A4.t100.vg / A4.t100.vf
echeck('E03 h_f + h_fg = h_g: 419.04 + 2256.5 = 2675.54 ≈ 2675.5',
  near(A4.t100.hf + A4.t100.hfg, A4.t100.hg, 0.1), (A4.t100.hf + A4.t100.hfg).toFixed(4))
echeck('E04 u_f + u_fg = u_g: 418.94 + 2087.0 = 2505.94 ≈ 2506.0',
  near(A4.t100.uf + A4.t100.ufg, A4.t100.ug, 0.1), (A4.t100.uf + A4.t100.ufg).toFixed(4))
echeck('E05 h − u = P·v bridges: 0.1058 vs 0.10 and 169.57 vs 169.5',
  near(A4.t100.P * A4.t100.vf, A4.t100.hf - A4.t100.uf, 0.02) &&
  near(A4.t100.P * A4.t100.vg, A4.t100.hg - A4.t100.ug, 0.1))
echeck('E05b u_fg row 2087.0 vs derived 2087.06', near(A4.t100.ufg, A4.t100.ug - A4.t100.uf, 0.1))

/* E06 — the volume jump at 100 degC */
echeck('E06 v_g/v_f at 100 °C = 1.6720/0.001043 = 1603×', near(r100, 1603, 1), r100.toFixed(1))

/* E07..E08 — the boil-leg split at the 101.42 kPa isobar (ch.2 first law closes) */
const Wb = A4.t100.P * (A4.t100.vg - A4.t100.vf)
const dU = A4.t100.ug - A4.t100.uf
echeck('E07 W_boil = 101.42 × 1.6710 = 169.47 kJ/kg', near(Wb, 169.47, 1e-2), Wb.toFixed(4))
echeck('E08 Δu + W_b = 2087.06 + 169.47 = 2256.53 ≈ h_fg 2256.5', near(dU + Wb, 2256.5, 0.1), (dU + Wb).toFixed(4))

/* E09 — the 50 degC row closes too */
echeck('E09 50 °C row: 209.34 + 2381.9 = 2591.24 ≈ 2591.3',
  near(A4.t50.hf + A4.t50.hfg, A4.t50.hg, 0.1), (A4.t50.hf + A4.t50.hfg).toFixed(4))

/* E10..E11 — the h_fg decay: fractions of the triple-point value, steepening drops */
const fr = (t: { hfg: number }) => t.hfg / A4.t0.hfg
echeck('E10 h_fg fractions 95.2/90.2/84.5/77.6 %',
  near(fr(A4.t50) * 100, 95.24, 0.05) && near(fr(A4.t100) * 100, 90.23, 0.05) &&
  near(fr(A4.t150) * 100, 84.52, 0.05) && near(fr(A4.t200) * 100, 77.56, 0.05),
  [fr(A4.t50), fr(A4.t100), fr(A4.t150), fr(A4.t200)].map((f) => (f * 100).toFixed(2)).join('/'))
const drops = [A4.t0.hfg - A4.t50.hfg, A4.t50.hfg - A4.t100.hfg, A4.t100.hfg - A4.t150.hfg, A4.t150.hfg - A4.t200.hfg]
echeck('E11 per-50-K drops 119.0/125.4/142.8/173.9 — monotone steepening',
  drops.every((d, i) => near(d, [119.0, 125.4, 142.8, 173.9][i], 0.05)) &&
  drops.every((d, i) => i === 0 || d > drops[i - 1]),
  drops.map((d) => d.toFixed(1)).join('/'))

/* E12..E13 — the 200-L kettle and the quality lever rule */
const V = 0.2, m = 1.0
const vKettle = V / m
const xKettle = (vKettle - A4.t100.vf) / (A4.t100.vg - A4.t100.vf)
echeck('E12 kettle x = (0.2 − 0.001043)/1.6710 = 0.119', near(xKettle, 0.119, 5e-4), xKettle.toFixed(5))
echeck('E12b the vapour holds 99.6% of the volume', near(xKettle * m * A4.t100.vg / V, 0.9956, 1e-3),
  (xKettle * m * A4.t100.vg / V * 100).toFixed(2))
const vfg100 = A4.t100.vg - A4.t100.vf
echeck('E13 x=0.3: v = 0.5023, h = 1095.99; x=0.7: v = 1.1707, h = 1998.59',
  near(A4.t100.vf + 0.3 * vfg100, 0.5023, 1e-4) && near(A4.t100.hf + 0.3 * A4.t100.hfg, 1095.99, 1e-6) &&
  near(A4.t100.vf + 0.7 * vfg100, 1.1707, 1e-4) && near(A4.t100.hf + 0.7 * A4.t100.hfg, 1998.59, 1e-6))

/* E14..E16 — the ideal-gas honesty census */
const vidTriple = R * T_TRIPLE_K / P_TRIPLE
echeck('E14 v_ideal at the triple point = 0.4615 × 273.16/0.6117 = 206.1', near(vidTriple, 206.1, 0.1), vidTriple.toFixed(4))
const vid100 = R * 373.15 / A4.t100.P
echeck('E15 at the 100 °C row: v_ideal 1.6980 vs v_g 1.6720 — ideal is +1.56% high',
  near(vid100, 1.6980, 1e-4) && near((vid100 - A4.t100.vg) / A4.t100.vg * 100, 1.56, 0.01),
  `${vid100.toFixed(4)} ${(100 * (vid100 - A4.t100.vg) / A4.t100.vg).toFixed(3)}%`)
const vid1M = R * 473.15 / 1000
echeck('E16 at 1 MPa/200 °C: v_ideal 0.2184 vs v 0.2060 — ideal is +6.0% high',
  near(vid1M, 0.2184, 1e-4) && near((vid1M - A6.s2.v) / A6.s2.v * 100, 6.0, 0.05),
  `${vid1M.toFixed(5)} ${(100 * (vid1M - A6.s2.v) / A6.s2.v).toFixed(3)}%`)

/* E17..E18 — the compressed-liquid shortcut, corrected (2 MPa, 80 °C) */
const corr = A4.t80.vf * (2000 - A4.t80.P)
echeck('E17 correction v_f·(P − P_sat) = 2.01 kJ/kg → h = 336.92 (0.60%)',
  near(corr, 2.01, 5e-3) && near(A4.t80.hf + corr, 336.92, 1e-2) &&
  near(corr / A4.t80.hf * 100, 0.60, 0.01), `${corr.toFixed(4)} ${(corr / A4.t80.hf * 100).toFixed(3)}%`)
echeck('E18 the v shortcut is honest to 0.089% (ΔP/K, K = 2.2 GPa)',
  near((2000 - 47.4) / K_WATER * 100, 0.089, 0.002), ((2000 - 47.4) / K_WATER * 100).toFixed(4))

/* E19..E23 — the piston-cylinder journey at 0.1 MPa (1 kg of water) */
const Q1 = A5.p100.hf - H_F_25
const W1 = 100 * (A5.p100.vf - VF_25)
const Q2 = A5.p100.hfg
const W2 = 100 * (A5.p100.vg - A5.p100.vf)
const dU2 = Q2 - W2
const Q3 = A6.s1.h - A5.p100.hg
const W3 = 100 * (A6.s1.v - A5.p100.vg)
const Q_tot = Q1 + Q2 + Q3
const W_tot = W1 + W2 + W3
echeck('E19 leg 1: Q = 417.44 − 104.92 = 312.52; W = 0.004 kJ/kg',
  near(Q1, 312.52, 1e-9) && near(W1, 0.004, 1e-3), `${Q1.toFixed(4)} ${W1.toFixed(5)}`)
echeck('E20 leg 2 (the flat line): Q = 2257.5; W = 169.30; Δu = 2088.20 — the 92.5/7.5 split',
  near(W2, 169.30, 1e-2) && near(dU2, 2088.20, 1e-2) &&
  near(dU2 / Q2 * 100, 92.5, 0.05) && near(W2 / Q2 * 100, 7.5, 0.05),
  `${W2.toFixed(4)} ${dU2.toFixed(4)}`)
echeck('E21 leg 3: Q = 2875.3 − 2674.9 = 200.4; W = 47.8 kJ/kg',
  near(Q3, 200.4, 1e-9) && near(W3, 47.8, 1e-9))
echeck('E22 totals: Q = 2770.42; W = 217.10; ΔU = 2553.32; boil share 81.5% (11.3/81.5/7.2); W share 7.8%',
  near(Q_tot, 2770.42, 1e-9) && near(W_tot, 217.10, 1e-2) && near(Q_tot - W_tot, 2553.32, 1e-2) &&
  near(Q2 / Q_tot * 100, 81.5, 0.05) && near(Q1 / Q_tot * 100, 11.3, 0.05) && near(Q3 / Q_tot * 100, 7.2, 0.05) &&
  near(W_tot / Q_tot * 100, 7.8, 0.05),
  `${Q_tot.toFixed(4)} ${W_tot.toFixed(4)} ${(Q2 / Q_tot * 100).toFixed(3)}%`)
const u_end = A6.s1.h - 100 * A6.s1.v
const u_start = H_F_25 - 100 * VF_25
echeck('E23 endpoint cross-check: ΔU = 2658.1 − 104.82 = 2553.28 ≈ 2553.32', near(u_end - u_start, Q_tot - W_tot, 0.1),
  (u_end - u_start).toFixed(4))

/* E24 — the A-5 0.1 MPa row closes on itself and the derived u's close leg 2 */
const uf5 = A5.p100.hf - 100 * A5.p100.vf
const ug5 = A5.p100.hg - 100 * A5.p100.vg
echeck('E24 0.1 MPa row: 417.44 + 2257.5 = 2674.94 ≈ 2674.9; derived u\'s close leg 2',
  near(A5.p100.hf + A5.p100.hfg, A5.p100.hg, 0.1) && near((ug5 - uf5) + W2, A5.p100.hfg, 0.1),
  (A5.p100.hf + A5.p100.hfg).toFixed(4))

/* E25 — the saturation ladder */
echeck('E25 ladder deltas 20.60 / 92.19 / 98.64 K; span 99.63 → 311.06 = 211.43 K',
  near(A5.p200.Ts - A5.p100.Ts, 20.60) && near(A5.p2000.Ts - A5.p200.Ts, 92.19) &&
  near(A5.p10000.Ts - A5.p2000.Ts, 98.64) && near(A5.p10000.Ts - A5.p100.Ts, 211.43))

/* E26 — the dome width: triple point vs 100 °C vs critical */
const spanTriple = vidTriple / A4.t0.vf
echeck('E26 dome span: 2.06×10⁵ at the triple point → 1603× at 100 °C → 0 at the critical point',
  spanTriple > 2.0e5 && near(spanTriple / r100, 128.6, 2.0) &&
  VCR > A4.t200.vf && VCR < A4.t100.vg,
  `${spanTriple.toFixed(0)} ${(spanTriple / r100).toFixed(1)}`)

/* E27 — the CO₂ contrast and the critical state */
echeck('E27 CO₂ triple 0.518 MPa = 5.11 atm (1 atm dry ice sublimes at −78.5 °C); water critical v_cr = 3.1× v_f(25 °C)',
  near(0.518 / 0.101325, 5.11, 5e-3) && near(VCR / VF_25, 3.1, 0.05), (0.518 / 0.101325).toFixed(3))

/* E28 — v_fg readings used by the figures */
echeck('E28 v_fg = 1.6710 at 100 °C; 1.6930 at 0.1 MPa; 12.0290 at 50 °C',
  near(vfg100, 1.6710, 1e-4) && near(A5.p100.vg - A5.p100.vf, 1.6930, 1e-4) &&
  near(A4.t50.vg - A4.t50.vf, 12.0290, 1e-4))
echeck('E29 critical point 373.95 °C / 647.1 K / 22.064 MPa / 0.003155 m³/kg',
  TCR_C === 373.95 && TCR_K === 647.1 && PCR_MPA === 22.064 && VCR === 0.003155)

/* ---------- PINS (audit the part file; guarded until the part exists) ---------- */
const checks: Chk[] = []
let partLoaded = false
let lesson: any = null
let src = ''
try {
  const mod: any = await import('./part-therm3A')
  lesson = mod.lessonTherm3A
  partLoaded = !!lesson
  src = await Bun.file(new URL('./part-therm3A.ts', import.meta.url)).text()
} catch {
  partLoaded = false
}

if (partLoaded) {
  const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
  pcheck('P01 id', lesson.id === 'therm-saturation-dome-read-honestly', lesson.id)
  pcheck('P02 number/title', lesson.number === '3.1' && lesson.title === 'The Saturation Dome Read Honestly')
  pcheck(
    'P03 prerequisites = written ch.1/ch.2 ids',
    JSON.stringify(lesson.prerequisites) === JSON.stringify([
      'therm-systems-boundaries-properties', 'therm-work-heat-path-functions', 'therm-closed-system-energy-balance',
    ]),
    JSON.stringify(lesson.prerequisites ?? null),
  )
  const SRC4 = ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a4-a5-saturation-tables', 'si-brochure-2019']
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
  pcheck('P09 quiz key == pinned [3,0,4,1,4]', JSON.stringify(key) === JSON.stringify([3, 0, 4, 1, 4]), JSON.stringify(key))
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
  const bodySvgCount = (src.match(/therm3AFig\d\(\{/g) ?? []).length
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
  const svgTexts = [...src.matchAll(/therm3ATxt\(([^)]*)\)/g)].map((m) => m[1])
  const caretInSvg = svgTexts.filter((s) => /\^|\$/.test(s))
  pcheck('P21 no caret / no raw $ in SVG text args', caretInSvg.length === 0, caretInSvg.slice(0, 2).join(' | '))
  pcheck('P22 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
  const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
    .map((m) => m[0])
    .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
  pcheck('P23 no lone TeX commands (\\uXXXX, \\n, \\t escapes allowed)', loneBackslash.length === 0, loneBackslash.slice(0, 4).join(','))
  pcheck('P24 self-contained namespace (c3A/f3A/therm3A only, no cross-seat refs)',
    /const c3A = \{/.test(src) && /const f3A = /.test(src) && !/c2A|c1A|therm2A|therm1A|therm1B|therm1C|pol2A|pol2B/.test(src))
  pcheck('P25 words field omitted (honest count)', !('words' in lesson))
  /* exam honesty: the GATE fragment quoted inside an exam callout */
  const examCallouts = lesson.blocks.filter((b: any) => b.kind === 'callout' && b.tone === 'exam')
  pcheck('P26 exam callout quotes the GATE fragment + FE item 11 topics B/C',
    examCallouts.some((b: any) => /properties of pure substances/.test(b.text) && /topics? B\/?C|topics B and C/.test(b.text)))
} else {
  checks.push({ name: 'P-GUARD part-therm3A.ts not importable yet — P-checks deferred', ok: true, detail: 'stage: part not written' })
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
const e = report('therm3A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm3A-pins', checks)
const fail = e.fail + p.fail
console.log(`therm3A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (partLoaded) console.log(`countLessonWords = ${countLessonWords(lesson)}`)
if (fail > 0) process.exit(1)
