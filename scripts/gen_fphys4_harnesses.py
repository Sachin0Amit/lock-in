#!/usr/bin/env python3
"""gen_fphys4_harnesses.py — CHEMISTRY RUN 17 (the seats): emits the seven seat
harnesses v-fphys401..407.ts in docs/research/fphys-ch04-wip/ on the
gen_fphys3_harnesses.py pattern (ENGINE recomputes the pinned numbers;
PINS audits the part file: identity, word floor, KaTeX/caret/TeX laws,
quiz key, exercise census, figures, raster slot, leak lines, tones,
solution figures, 'Figure N —' prefixes, vocab witnesses)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch04-wip"

SEATS = [
    dict(n="401", letter="O", number="4.1", lid="pchem-ostwald-dilution",
         title="Ostwald’s Dilution Law",
         pre=["pchem-constant-arithmetic", "pchem-quotient-teller"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[2, 0, 3, 2, 3], raster="fphys-4-1-flask.webp",
         witnesses=["0.1187", "2.375", "2.624", "0.1265", "0.0132", "0.013105", "3.456", "4.759", "9.310", "3.2", "1.74", "0.66", "6.5", "1.6"],
         ),
    dict(n="402", letter="P", number="4.2", lid="pchem-ph-families",
         title="The pH Families",
         pre=["pchem-ostwald-dilution", "pchem-phase-rule"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[1, 3, 3, 0, 0], raster="fphys-4-2-indicator.webp",
         witnesses=["2.000", "12.000", "6.979", "1.05", "2.880", "1.47", "5.56", "2.08", "9.252", "4.745", "1.008", "7.48"],
         ),
    dict(n="403", letter="Q", number="4.3", lid="pchem-buffers-henderson",
         title="Buffers, Henderson and the Titration Map",
         pre=["pchem-ph-families", "pchem-the-gibbs-engine"],
         src=["openstax-chemistry-2e", "ncert-class11-chem-equilibrium"],
         key=[1, 3, 1, 0, 0], raster="fphys-4-3-buffer.webp",
         witnesses=["4.74", "4.75", "4.749", "0.0100", "0.0099", "0.0101", "1.0202", "0.0087", "7.701", "6.4", "1.301", "9.25", "4.731"],
         ),
    dict(n="404", letter="R", number="4.4", lid="pchem-polybasic-acids",
         title="Polybasic Acids and Polyacidic Bases",
         pre=["pchem-buffers-henderson", "pchem-constant-arithmetic"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[1, 1, 2, 0, 0], raster="fphys-4-4-carbonate.webp",
         witnesses=["3.98", "6.31", "4.20", "8.92", "4.049", "0.0063", "6.4", "2.51"],
         ),
    dict(n="405", letter="S", number="4.5", lid="pchem-solubility-product",
         title="Solubility Product and the Common Ion",
         pre=["pchem-constant-arithmetic", "pchem-ph-families"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[0, 1, 3, 1, 0], raster="fphys-4-5-kettle.webp",
         witnesses=["7.94", "6.87", "1.31", "10.417", "2.61", "1.26", "7900", "1.6", "1.0"],
         ),
    dict(n="406", letter="T", number="4.6", lid="pchem-salt-hydrolysis",
         title="Salt Hydrolysis Priced",
         pre=["pchem-solubility-product", "pchem-ph-families"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[2, 3, 2, 0, 0], raster="fphys-4-6-salts.webp",
         witnesses=["5.75", "7.58", "8.88", "8.879", "5.126", "7.48", "4.759", "1.74"],
         ),
    dict(n="407", letter="U", number="4.7", lid="pchem-acid-strength",
         title="Strength of Binary Acids and Oxyacids",
         pre=["pchem-salt-hydrolysis", "pchem-quotient-teller"],
         src=["ncert-class11-chem-equilibrium", "openstax-chemistry-2e"],
         key=[3, 0, 3, 1, 1], raster="fphys-4-7-ladder.webp",
         witnesses=["3.456", "3.347", "3.745", "4.759", "4.187", "7.523", "9.310", "9.886", "3.0", "4.5", "1.8", "3.5"],
         ),
]

LEAKS = [
    "Calculation of pH of Extremely Dilute",
    "DI- and Polybasic Acids and DI- and Polyacidic Bases",
    "Change in pH of an Acidic Buffer",
    "Calculation of Degree of Hydrolysis",
    "Titration Curves Reveal the pKa of Weak Acids",
]

TMPL = r"""import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'
import { execFileSync } from 'node:child_process'

export {}

/**
 * v-fphys@N@.ts — CHEMISTRY RUN 17 seat harness: ENGINE + PINS for part-fphys@N@.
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
@ENGINE@
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys@N@.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphys@LETTER@'] as Lesson | undefined
  pcheck('P02 exports lessonFphys@LETTER@', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === '@LID@', lesson.id)
  pcheck('P04 number exact', lesson.number === '@NUM@', lesson.number)
  pcheck('P05 title exact', lesson.title === '@TITLE@', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(@PRE@), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(@SRC@), JSON.stringify(lesson.sources))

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
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/@RASTER@', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify(@KEY@), JSON.stringify(keys))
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
@LEAKS@
  // witnesses
@WITNESSES@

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
console.log('v-fphys@N@ ALL GREEN')
"""


def engine_for(seat):
    n = seat["n"]
    if n == "401":
        return r"""  const k = 3.2e-4 / 0.02
  const aQuad = (-k + Math.sqrt(k * k + 4 * k)) / 2
  closeN('E1 alpha(quadratic) = 0.1187', aQuad, 0.1187, 1e-3)
  closeN('E2 [H+] = 2.375e-3', 0.02 * aQuad, 2.375e-3, 1e-3)
  closeN('E3 pH = 2.624', -Math.log10(0.02 * aQuad), 2.624, 1e-3)
  closeN('E4 alpha(approx) = 0.1265', Math.sqrt(k), 0.1265, 1e-3)
  pcheck('E5 the 5% rule fails here (gap > 5%)', Math.abs(Math.sqrt(k) - aQuad) / aQuad > 0.05)
  closeN('E6 Ostwald form replays Ka', 0.02 * aQuad ** 2 / (1 - aQuad), 3.2e-4, 1e-3)
  const a2 = Math.sqrt(1.74e-5 / 0.10)
  closeN('E7 acetic 0.10 M alpha = 0.0132', a2, 0.0132, 1e-3)
  const a2e = (-1.74e-5 + Math.sqrt(1.74e-5 ** 2 + 4 * 1.74e-5 * 0.10)) / (2 * 0.10)
  pcheck('E8 works-side error < 5%', Math.abs(a2 - a2e) / a2e < 0.05)
  closeN('E9 pKa(HF) = 3.456', -Math.log10(3.5e-4), 3.456, 1e-3)
  closeN('E10 pKa(acetic) = 4.759', -Math.log10(1.74e-5), 4.759, 1e-3)
  closeN('E11 pKa(HCN) = 9.310', -Math.log10(4.9e-10), 9.310, 1e-3)"""
    if n == "402":
        return r"""  closeN('E1 pH(0.01 M HCl) = 2', -Math.log10(1e-2), 2.0, 1e-9)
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
  closeN('E12 [H+] NH4Cl 0.10 M = 7.48e-6', Math.sqrt(5.6e-10 * 0.10), 7.48e-6, 1e-3)"""
    if n == "403":
        return r"""  const pKaOx = 4.74
  closeN('E1 equal-ratio pH = pKa = 4.74', pKaOx + Math.log10(0.10 / 0.10), 4.74, 1e-9)
  closeN('E2 after-strike pH = 4.749', pKaOx + Math.log10(0.0101 / 0.0099), 4.749, 1e-3)
  closeN('E3 log(1.0202) = 0.0087', Math.log10(0.0101 / 0.0099), 0.0087, 5e-2)
  closeN('E4 blood pH = 7.701', 6.4 + Math.log10(0.024 / 0.0012), 7.701, 1e-3)
  closeN('E5 log(20) = 1.301', Math.log10(20), 1.301, 1e-3)
  closeN('E6 pKa(NH4+) = 9.252', -Math.log10(5.6e-10), 9.252, 1e-3)
  pcheck('E7 ammonia buffer 9.25 = pKa at equal ratio', Math.abs(-Math.log10(5.6e-10) - 9.25) < 0.01)
  closeN('E8 mol census 0.10 x 0.100 = 0.010', 0.10 * 0.100, 0.010, 1e-6)
  closeN('E9 reverse strike pH = 4.731', pKaOx + Math.log10(0.0099 / 0.0101), 4.731, 1e-3)"""
    if n == "404":
        return r"""  const Ka1 = 10 ** -6.4
  closeN('E1 Ka1(carbonic) = 3.98e-7', Ka1, 3.981e-7, 1e-3)
  closeN('E2 [H+] 0.01 M = 6.31e-5', Math.sqrt(Ka1 * 0.01), 6.31e-5, 1e-3)
  closeN('E3 pH = 4.20', -Math.log10(Math.sqrt(Ka1 * 0.01)), 4.200, 1e-3)
  closeN('E4 [H+] 0.02 M = 8.92e-5', Math.sqrt(Ka1 * 0.02), 8.92e-5, 1e-3)
  closeN('E5 pH 0.02 M = 4.049', -Math.log10(Math.sqrt(Ka1 * 0.02)), 4.049, 1e-3)
  const a1 = Math.sqrt(Ka1 / 0.01)
  pcheck('E6 licence passes (alpha << 0.05)', a1 < 0.05, String(a1))
  closeN('E7 Kb2 via lock = 2.51e-8', kw / Ka1, 2.51e-8, 1e-2)
  closeN('E8 Kb(F-) replay = 1.47e-11', kw / 6.8e-4, 1.47e-11, 1e-3)"""
    if n == "405":
        return r"""  closeN('E1 s(CuBr) = 7.94e-5', Math.sqrt(6.3e-9), 7.94e-5, 1e-3)
  closeN('E2 s(Ca(OH)2) = 6.87e-3', (1.3e-6 / 4) ** (1 / 3), 6.87e-3, 1e-3)
  closeN('E3 Ksp(Hg2Cl2) = 4s^3 = 1.1e-18', 4 * (6.5e-7) ** 3, 1.099e-18, 1e-2)
  closeN('E4 s(Mg(OH)2) = 1.31e-4', (8.9e-12 / 4) ** (1 / 3), 1.31e-4, 1e-2)
  closeN('E5 pH Mg(OH)2 = 10.417', 14 + Math.log10(2 * (8.9e-12 / 4) ** (1 / 3)), 10.417, 1e-3)
  closeN('E6 s(CaF2) = 2.15e-4', (3.98e-11 / 4) ** (1 / 3), 2.15e-4, 1e-2)
  closeN('E7 Q(AgCl mix) = 1.0e-8', (1.0e-4) * (1.0e-4), 1.0e-8, 1e-6)
  pcheck('E8 Q > Ksp precipitates', 1.0e-8 > 1.6e-10)
  const sPure = Math.sqrt(1.6e-10)
  const sCommon = 1.6e-10 / 0.10
  closeN('E9 s(AgCl pure) = 1.26e-5', sPure, 1.265e-5, 1e-3)
  closeN('E10 s common-ion = 1.6e-9', sCommon, 1.6e-9, 1e-6)
  closeN('E11 suppression = 7900', sPure / sCommon, 7906, 1e-2)"""
    if n == "406":
        return r"""  const Kh = kw / 1.74e-5
  closeN('E1 Kh = 5.75e-10', Kh, 5.75e-10, 1e-3)
  const h = Math.sqrt(Kh / 0.10)
  closeN('E2 h = 7.58e-5', h, 7.58e-5, 1e-3)
  closeN('E3 [OH-] = 7.58e-6', 0.10 * h, 7.58e-6, 1e-3)
  closeN('E4 pH = 8.88', 14 + Math.log10(0.10 * h), 8.880, 1e-3)
  closeN('E5 closed form = 8.879', 7 + 0.5 * (4.759 + Math.log10(0.10)), 8.879, 1e-3)
  closeN('E6 [H+] NH4Cl = 7.48e-6', Math.sqrt(5.6e-10 * 0.10), 7.483e-6, 1e-3)
  closeN('E7 pH NH4Cl = 5.126', -Math.log10(Math.sqrt(5.6e-10 * 0.10)), 5.126, 1e-3)
  pcheck('E8 NH4CN verdict: Kb(NH3) > Ka(HCN)', 1.8e-5 > 4.9e-10)
  pcheck('E9 licence: h << 0.05', h < 0.05)"""
    if n == "407":
        return r"""  closeN('E1 pKa(HClO) = 7.523', -Math.log10(3.0e-8), 7.523, 1e-3)
  pcheck('E2 Table 6.6 ordering HNO2 > HF > HCOOH', 4.5e-4 > 3.5e-4 && 3.5e-4 > 1.8e-4)
  closeN('E3 pKa(HNO2) = 3.347', -Math.log10(4.5e-4), 3.347, 1e-3)
  closeN('E4 pKa(HCOOH) = 3.745', -Math.log10(1.8e-4), 3.745, 1e-3)
  closeN('E5 pKa(benzoic) = 4.187', -Math.log10(6.5e-5), 4.187, 1e-3)
  closeN('E6 pKa(phenol) = 9.886', -Math.log10(1.3e-10), 9.886, 1e-3)
  pcheck('E7 HF 0.10 M quadratic alpha 0.0574', Math.abs((-3.5e-4 + Math.sqrt((3.5e-4) ** 2 + 4 * 3.5e-4 * 0.10)) / (2 * 0.10) - 0.0574) < 1e-3)
  closeN('E8 pKa(acetic) = 4.759', -Math.log10(1.74e-5), 4.759, 1e-3)"""
    raise ValueError(n)


def json_list(items):
    return '[' + ', '.join("'" + i + "'" for i in items) + ']'


def main():
    os.makedirs(WIP, exist_ok=True)
    for seat in SEATS:
        leak_checks = "\n".join(
            f"""  pcheck('P30 leak {i} absent', !strings.some(s => s.includes({json_ish!r}))"""
            for i, json_ish in enumerate(LEAKS)
        )
        # proper leak checks (single quotes escaped)
        leak_checks = "\n".join(
            "  pcheck('P30 leak %d absent', !strings.some(s => s.includes('%s')))" % (i, lk.replace("'", "\\'"))
            for i, lk in enumerate(LEAKS)
        )
        witness_checks = "\n".join(
            "  pcheck('P31 witness %s present', strings.some(s => s.includes('%s')))" % (w, w)
            for w in seat["witnesses"]
        )
        src = (TMPL
            .replace("@N@", seat["n"])
            .replace("@LETTER@", seat["letter"])
            .replace("@LID@", seat["lid"])
            .replace("@NUM@", seat["number"])
            .replace("@TITLE@", seat["title"].replace("'", "\\'"))
            .replace("@PRE@", json_list(seat["pre"]))
            .replace("@SRC@", json_list(seat["src"]))
            .replace("@KEY@", str(seat["key"]))
            .replace("@RASTER@", seat["raster"])
            .replace("@ENGINE@", engine_for(seat))
            .replace("@LEAKS@", leak_checks)
            .replace("@WITNESSES@", witness_checks)
        )
        path = os.path.join(WIP, f"v-fphys{seat['n']}.ts")
        open(path, "w", encoding="utf-8").write(src)
        print(f"wrote {path}")


if __name__ == "__main__":
    main()
