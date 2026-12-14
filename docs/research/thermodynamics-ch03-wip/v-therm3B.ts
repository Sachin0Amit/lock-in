import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm3B as lesson } from './part-therm3B'

/* v-therm3B — seat B engine: ENGINE (recompute every pinned number from
 * pin_check_thermo3.py, sharing the pin_check_therm03.py table bank) + PINS
 * (audit the part). final line: `therm3B TOTAL: N pass, M fail` — exit 1 on
 * any fail, exit 0 when the report prints `0 fail`. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- the shared table bank (verbatim from pin_check_therm03.py) ---------- */
const A4 = {
  0.01: { P: 0.6117, vf: 1.000e-3, vg: null as number | null, hf: 0.0, hfg: 2500.9, hg: null as number | null },
  50.0: { P: 12.35, vf: 1.0121e-3, vg: 12.03, hf: 209.34, hfg: 2381.9, hg: 2591.3 },
  80.0: { P: 47.4, vf: 1.0291e-3, vg: null as number | null, hf: 334.91, hfg: null as number | null, hg: null as number | null },
  100.0: { P: 101.42, vf: 1.043e-3, vg: 1.6720, uf: 418.94, ug: 2506.0, ufg: 2087.0, hf: 419.04, hfg: 2256.5, hg: 2675.5 },
  150.0: { P: 476.16, vf: 1.0905e-3, vg: 0.3928, hf: null as number | null, hfg: 2113.7, hg: null as number | null },
  200.0: { P: 1554.9, vf: 1.1565e-3, vg: null as number | null, hf: null as number | null, hfg: 1939.8, hg: null as number | null },
} as const
const A5 = {
  100.0: { Ts: 99.63, vf: 1.0432e-3, vg: 1.6940, hf: 417.44, hfg: 2257.5, hg: 2674.9 },
  200.0: { Ts: 120.23, vf: 1.061e-3, vg: 0.8857, hf: 504.71, hfg: 2201.9, hg: 2706.7 },
  500.0: { Ts: 151.86 },
  1000.0: { Ts: 179.91 },
  2000.0: { Ts: 212.42 },
  10000.0: { Ts: 311.06 },
} as const
const A6 = { r01: { v: 2.172, h: 2875.3 }, r1: { v: 0.2060, h: 2828.3 } } // (0.1 MPa, 200 C) / (1 MPa, 200 C)
const P_ATM = 101.325
const VF_25 = 1.003e-3
const VCR = 0.003155, TCR_K = 647.1, TCR_C = 373.95, PCR_MPA = 22.064
const PSAT_90_TRUE = 70.183, VF_90_TRUE = 1.036e-3

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* shared-row consistency */
echeck('E01 R_water = 8.314/18.015 = 0.4615', near(8.314 / 18.015, 0.4615, 1e-4))
echeck('E02 A4 100C: hf+hfg = 2675.54 ~ hg 2675.5', near(419.04 + 2256.5, 2675.5, 0.1))
echeck('E03 A4 50C: hf+hfg ~ hg', near(209.34 + 2381.9, 2591.3, 0.1))
echeck('E04 A5 100kPa: hf+hfg ~ hg', near(417.44 + 2257.5, 2674.9, 0.1))
echeck('E05 A5 200kPa (seat-B row): hf+hfg ~ hg', near(504.71 + 2201.9, 2706.7, 0.1))
echeck('E06 A4 100C: P*vf ~ hf-uf', near(101.42 * 1.043e-3, 419.04 - 418.94, 0.02))
echeck('E07 A4 100C: P*vg ~ hg-ug and ufg ~ ug-uf',
  near(101.42 * 1.6720, 2675.5 - 2506.0, 0.1) && near(2087.0, 2506.0 - 418.94, 0.1))
echeck('E08 vg/vf at 100C = 1603', near(1.6720 / 1.043e-3, 1603, 1))
/* the tank census (0.5 m3, 4 kg, 200 kPa) */
const vf2 = 1.061e-3, vg2 = 0.8857, hf2 = 504.71, hfg2 = 2201.9, hg2 = 2706.7
const uf2 = hf2 - 200.0 * vf2, ug2 = hg2 - 200.0 * vg2
const vAvg = 0.5 / 4.0
const xTank = (vAvg - vf2) / (vg2 - vf2)
echeck('E09 v_avg = 0.125 between vf and vg (mixture)', vAvg === 0.125 && vf2 < vAvg && vAvg < vg2)
echeck('E10 x_tank = 0.140101', near(xTank, 0.140101, 1e-5), `${xTank.toFixed(6)}`)
echeck('E11 m_vap = 0.560405 kg, m_liq = 3.439595 kg',
  near(xTank * 4, 0.560405, 1e-5) && near((1 - xTank) * 4, 3.439595, 1e-5))
echeck('E12 V_vap = 0.496351, V_liq = 0.0036494, they close the tank',
  near(xTank * 4 * vg2, 0.496351, 1e-4) && near((1 - xTank) * 4 * vf2, 0.0036494, 1e-6)
  && near(xTank * 4 * vg2 + (1 - xTank) * 4 * vf2, 0.5, 1e-6))
echeck('E13 liquid: 85.99% of mass, 0.73% of volume',
  near((1 - xTank) * 100, 85.99, 0.01) && near((1 - xTank) * 4 * vf2 / 0.5 * 100, 0.73, 0.005))
echeck('E14 h_tank = 813.199', near(hf2 + xTank * hfg2, 813.199, 1e-3), `${(hf2 + xTank * hfg2).toFixed(4)}`)
echeck('E15 uf200 = 504.498, ug200 = 2529.56', near(uf2, 504.498, 1e-3) && near(ug2, 2529.56, 1e-3))
echeck('E16 u_tank = 788.211 and closes u = h - P*v_avg',
  near(uf2 + xTank * (ug2 - uf2), 788.211, 1e-2) && near(uf2 + xTank * (ug2 - uf2), hf2 + xTank * hfg2 - 200 * vAvg, 0.02))
echeck('E17 ufg = hfg - P*vfg = 2024.972 ~ ug-uf',
  near(hfg2 - 200 * (vg2 - vf2), 2024.972, 1e-3) && near(hfg2 - 200 * (vg2 - vf2), ug2 - uf2, 0.1))
/* quality from h and from v */
const xH = (1500.0 - hf2) / hfg2
const xV100 = (1.0 - 1.043e-3) / (1.6720 - 1.043e-3)
echeck('E18 x from h=1500 at 200 kPa = 0.452014, v = 0.400930',
  near(xH, 0.452014, 1e-5) && near(vf2 + xH * (vg2 - vf2), 0.400930, 1e-4))
echeck('E19 x from v=1.0 at 100C = 0.597835, h = 1768.055',
  near(xV100, 0.597835, 1e-5) && near(419.04 + xV100 * 2256.5, 1768.055, 0.5))
/* region tests + the superheat trick */
const xTrick = (0.5 - 1.0905e-3) / (0.3928 - 1.0905e-3)
echeck('E20 the trick x = 1.273672 > 1 (v > vg flags superheated)',
  xTrick > 1 && near(xTrick, 1.273672, 1e-4) && 0.5 > 0.3928)
echeck('E21 region tests at 200 kPa: 100 < 120.23 < 150', 100 < 120.23 && 120.23 === 120.23 && 150 > 120.23)
echeck('E22 superheat volume climb 2.172/1.6940 = 1.2822x', near(2.172 / 1.6940, 1.2822, 5e-4))
/* compressed-liquid ladder */
const corr200 = 1.0291e-3 * (200.0 - 47.4)
echeck('E23 correction 0.157 kJ/kg = 0.0469% (< seat A 2 MPa 0.60%)',
  near(corr200, 0.157, 1e-3) && near(corr200 / 334.91 * 100, 0.0469, 0.002) && corr200 / 334.91 * 100 < 0.60)
/* interpolation contrast at 90 C */
const psatLin = 47.4 + (101.42 - 47.4) / 2
const vfLin = (1.0291e-3 + 1.043e-3) / 2
echeck('E24 Psat linear 90C = 74.41, overshoot +6.0227%',
  near(psatLin, 74.41) && near((psatLin - PSAT_90_TRUE) / PSAT_90_TRUE * 100, 6.0227, 0.01))
echeck('E25 vf linear 90C = 1.03605e-3, error +0.0048% (the contrast)',
  near(vfLin, 1.03605e-3) && near((vfLin - VF_90_TRUE) / VF_90_TRUE * 100, 0.004826, 0.002)
  && (vfLin - VF_90_TRUE) / VF_90_TRUE * 100 < 0.01
  && (psatLin - PSAT_90_TRUE) / PSAT_90_TRUE * 100 > 6.0)
/* ladders + handshake */
const hfgLadder = [2500.9, 2381.9, 2256.5, 2113.7, 1939.8]
echeck('E26 hfg ladder falls; 2257.5 > 2201.9 on the pressure side',
  hfgLadder.every((v, i, a) => i === 0 || a[i - 1] > v) && 2257.5 > 2201.9)
echeck('E27 handshake: Psat(100C) within 0.1% of 1 atm; Tsat(100kPa) ~ 100',
  near(Math.abs(101.42 - P_ATM) / P_ATM * 100, 0.0938, 0.005) && near(99.63, 100, 0.5))
echeck('E28 vf ladder monotone, +15.65% from triple point to 200C',
  [1.000e-3, 1.0121e-3, 1.0291e-3, 1.043e-3, 1.0905e-3, 1.1565e-3].every((v, i, a) => i === 0 || a[i - 1] < v)
  && near((1.1565e-3 / 1.000e-3 - 1) * 100, 15.65, 0.01))
echeck('E29 millilitre rule: 1.003 L/kg at 25C, 1.043 L/kg at 100C',
  near(VF_25 * 1000, 1.003, 1e-3) && near(1.043e-3 * 1000, 1.043, 1e-3))
const r50 = 12.03 / 1.0121e-3, r150 = 0.3928 / 1.0905e-3
echeck('E30 dome closes: 11886x at 50C > 1603 at 100C > 360x at 150C > 1 at Tc',
  near(r50, 11886, 10) && near(r150, 360.2, 0.5) && r50 > 1603 && 1603 > r150 && r150 > 1)
echeck('E31 vc/vf(200C) = 2.728; Tc = 647.1 - 273.15 = 373.95',
  near(VCR / 1.1565e-3, 2.728, 0.01) && near(TCR_K - 273.15, TCR_C, 0.01) && PCR_MPA === 22.064)
echeck('E32 vfg trio: 1.670957 / 0.884639 / 12.0290',
  near(1.6720 - 1.043e-3, 1.670957, 1e-6) && near(0.8857 - 1.061e-3, 0.884639, 1e-6)
  && near(12.03 - 1.0121e-3, 12.0290, 1e-4))
echeck('E33 L1Q1: x = 1/4 = 0.25, m_vap = 1 kg', near(1 / 4, 0.25) && near(0.25 * 4, 1))
echeck('E35 the counting lever: x = 0.25 at 200 kPa -> v = 0.2222', near(1.061e-3 + 0.25 * 0.884639, 0.2222, 1e-4))
echeck('E34 quiz arithmetic: Q4 h = 813.199; Q5 74.41 / +6.02%',
  near(hf2 + 0.140101 * hfg2, 813.199, 1e-3) && near(psatLin, 74.41))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-therm3B.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'therm-quality-and-the-steam-tables')
pcheck('P02 number/title', lesson.number === '3.2' && lesson.title === 'Quality and the Steam Tables')
pcheck('P03 prerequisites: planned 3.1 + shipped 2.2',
  lesson.prerequisites?.length === 2
  && lesson.prerequisites![0] === 'therm-saturation-dome-read-honestly'
  && lesson.prerequisites![1] === 'therm-closed-system-energy-balance')
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word floor >= 6300', wc >= 6300, `countLessonWords=${wc}`)
pcheck('P07 no words field (honest counts)', !('words' in lesson))
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
pcheck('P08 quiz is a kind-quiz BLOCK', !!quizBlock)
const quiz = quizBlock ? quizBlock.items : []
pcheck('P09 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
const key = quiz.map((q: any) => q.answer)
pcheck('P10 quiz key == pinned [2,4,0,1,2]', JSON.stringify(key) === JSON.stringify([2, 4, 0, 1, 2]), JSON.stringify(key))
pcheck('P11 quiz explains >= 40 chars', quiz.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
const ex = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
pcheck('P12 exercises block present, 15 questions', !!exBlock && ex.length === 15)
pcheck('P13 every question steps-array >= 2 lines + answer', ex.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const lv: Record<string, number> = {}
if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P14 census L1..L6 = 2/3/3/3/2/2', JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(lv))
const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
const bodySvgCount = (src.match(/therm3BFig\d\(\)/g) ?? []).length
const solFigs = ex.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P15 body figures >= 4 (blocks)', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P16 body figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P17 solution figures >= 3 questions', solFigs >= 3, `questions-with-figs=${solFigs}`)
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const allowed = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const badHex = [...new Set(hexes.filter((h) => !allowed.has(h)))]
pcheck('P18 palette: only the 11 slate hexes', badHex.length === 0, badHex.join(','))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 U+2212 present in source (figures + prose)', src.includes('\u2212'))
const caretInSvg = [...src.matchAll(/therm3BTxt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('P21 no caret in SVG text args', caretInSvg.length === 0)
pcheck('P22 self-contained namespace (c3B/f3B/r3B/therm3B only)',
  /const c3B = \{/.test(src) && /const f3B = /.test(src) && /const r3B = /.test(src)
  && !/c1A|c1B|c1C|f1A|f1B|f1C|therm1A|therm1B|therm1C|therm3A|therm3C|c3A|c3C/.test(src))
pcheck('P23 terms block >= 8 pairs', (lesson.blocks.find((b: any) => b.kind === 'terms') as any)?.items.length >= 8)
pcheck('P24 >= 1 derivation, >= 4 callouts with an exam corner',
  lesson.blocks.filter((b: any) => b.kind === 'derivation').length >= 1
  && lesson.blocks.filter((b: any) => b.kind === 'callout').length >= 4
  && lesson.blocks.some((b: any) => b.kind === 'callout' && b.tone === 'exam'))
pcheck('P25 formula cards >= 4', lesson.blocks.filter((b: any) => b.kind === 'formula').length >= 4)
const caps = [
  ...lesson.blocks.filter((b: any) => b.kind === 'figure').map((b: any) => b.caption as string),
  ...ex.flatMap((q: any) => (q.figures ?? []).map((f: any) => f.caption as string)),
]
pcheck('P26 captions never start with Figure', caps.length > 0 && caps.every((c: string) => !/^figure/i.test(c)))
pcheck('P27 >= 1 table block and >= 1 roman list',
  lesson.blocks.some((b: any) => b.kind === 'table')
  && lesson.blocks.some((b: any) => b.kind === 'list' && (b as any).marker === 'roman'))

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('therm3B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm3B-pins', checks)
const fail = e.fail + p.fail
console.log(`therm3B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
