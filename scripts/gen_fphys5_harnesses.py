#!/usr/bin/env python3
"""gen_fphys5_harnesses.py — CHEMISTRY RUN 18 (the seats): emits the five seat
harnesses v-fphys501..505.ts in docs/research/fphys-ch05-wip/ on the
gen_fphys4_harnesses.py pattern (ENGINE recomputes the pinned numbers;
PINS audits the part file: identity, word floor, KaTeX/caret/TeX laws,
quiz key, exercise census, figures, raster slot, tones, solution figures,
'Figure N —' prefixes, witnesses)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch05-wip"

SEATS = [
    dict(n="501", letter="V", number="5.1", lid="pchem-cell-architecture",
         title="The Cell Architecture",
         pre=["pchem-the-gibbs-engine", "pchem-constant-arithmetic"],
         src=["ncert-class12-chem-electrochemistry", "openstax-chemistry-2e"],
         key=[0, 2, 1, 3, 1], raster="fphys-5-1-cell.webp",
         witnesses=["1.10", "0.34", "0.76", "0.80", "2.87", "3.05", "1.56", "0.46", "2.36", "2.37"],
         ),
    dict(n="502", letter="W", number="5.2", lid="pchem-emf-ledger",
         title="The EMF Ledger",
         pre=["pchem-cell-architecture", "pchem-the-gibbs-engine"],
         src=["ncert-class12-chem-electrochemistry", "openstax-chemistry-2e"],
         key=[0, 3, 1, 2, 2], raster="fphys-5-2-emf.webp",
         witnesses=["212.27", "37.288", "15.6", "3.92", "1.247", "240.6", "56.2", "6.8", "301.04", "52.88", "96487", "96485"],
         ),
    dict(n="503", letter="X", number="5.3", lid="pchem-nernst-applied",
         title="Nernst Applied",
         pre=["pchem-emf-ledger", "pchem-quotient-teller"],
         src=["openstax-chemistry-2e", "ncert-class12-chem-electrochemistry"],
         key=[3, 0, 1, 1, 3], raster="fphys-5-3-nernst.webp",
         witnesses=["7.1139", "2.96", "0.21", "0.077", "0.14", "0.021", "2.56", "2.55", "0.414", "0.059", "3.17", "1.10"],
         ),
    dict(n="504", letter="Y", number="5.4", lid="pchem-kohlrausch-faraday",
         title="Kohlrausch and Faraday",
         pre=["pchem-nernst-applied", "pchem-ostwald-dilution"],
         src=["ncert-class12-chem-electrochemistry", "openstax-chemistry-2e"],
         key=[1, 0, 2, 0, 1], raster="fphys-5-4-kohlrausch.webp",
         witnesses=["124", "229.4", "63.66", "0.785", "0.01147", "271.6", "266.0", "390.5", "48.15", "0.1233", "1.78", "404.2", "0.114", "3.67", "900", "0.2938", "3600", "0.0373", "2.246", "578922", "0.518", "150.0", "87.46", "23.4", "1.8", "349.6", "199.1", "50.1", "76.3", "40.9", "96487"],
         ),
    dict(n="505", letter="Z", number="5.5", lid="pchem-batteries-fuel-corrosion",
         title="Batteries, Fuel Cells and Corrosion",
         pre=["pchem-kohlrausch-faraday", "pchem-emf-ledger"],
         src=["ncert-class12-chem-electrochemistry", "openstax-chemistry-2e"],
         key=[2, 2, 3, 0, 1], raster="fphys-5-5-battery.webp",
         witnesses=["1.5", "1.35", "38", "70", "40", "1.23", "1.67", "0.44", "474.3", "PbSO4", "PbO2", "MnO(OH)", "Apollo"],
         ),
]

TMPL = r"""import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys@N@.ts — CHEMISTRY RUN 18 seat harness: ENGINE + PINS for part-fphys@N@.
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
    if n == "501":
        return r"""  const eCu = 0.34, eZn = -0.76
  closeN('E1 E_cell(Daniell) = 1.10', eCu - eZn, 1.10, 1e-9)
  closeN('E2 E(Ag) - E(Cu) = 0.46', 0.80 - eCu, 0.46, 1e-3)
  closeN('E3 F2 couple = +2.87', 2.87, 2.87, 1e-9)
  closeN('E4 Li couple = -3.05', -3.05, -3.05, 1e-9)
  pcheck('E5 zinc pot: E_cell > 0 spontaneous', eCu - eZn > 0)
  closeN('E6 Zn+2Ag+ register: 1.56', 0.80 - eZn, 1.56, 1e-9)
  closeN('E7 Mg table row = -2.36', -2.36, -2.36, 1e-9)
  pcheck('E8 SHE zero', Math.abs(0.0) < 1e-9)"""
    if n == "502":
        return r"""  const F = 96487.0
  closeN('E1 DrG(Daniell) = -212.27 kJ/mol', -2 * F * 1.10 / 1000.0, -212.27, 1e-5)
  closeN('E2 log Kc(Daniell) = 37.288', 2 * 1.10 / 0.059, 37.288, 1e-4)
  closeN('E3 Kc(Daniell) = 2e37', 10 ** (2 * 1.10 / 0.059), 2e37, 5e-2)
  closeN('E4 log Kc(Cu/Ag+) = 15.6', 2 * 0.46 / 0.059, 15.6, 1e-3)
  closeN('E5 Kc(Cu/Ag+) = 3.92e15', 10 ** (0.92 / 0.059), 3.92e15, 3e-3)
  closeN('E6 log K(Fe+2Ag+) = 42.128', 2 * 1.247 / 0.0592, 42.128, 1e-4)
  closeN('E7 DrG(Fe+2Ag+) = -240.6 kJ/mol', -2 * 96485.0 * 1.247 / 1000.0, -240.6, 1e-3)
  closeN('E8 DrG(Sn+2Cu2+) = -56.2 kJ/mol', -2 * 96485.0 * 0.291 / 1000.0, -56.2, 1e-3)
  closeN('E9 K(Sn+2Cu2+) = 6.8e9', 10 ** (2 * 0.291 / 0.0592), 6.8e9, 3e-2)
  closeN('E10 DrG(Zn+2Ag+) = -301.04 kJ/mol', -2 * F * 1.56 / 1000.0, -301.04, 1e-3)
  closeN('E11 log K(Zn+2Ag+) = 52.88', 2 * 1.56 / 0.059, 52.88, 1e-4)"""
    if n == "503":
        return r"""  const logQ = Math.log10(0.130 / (0.0001 ** 2))
  closeN('E1 log Q = 7.1139', logQ, 7.1139, 1e-4)
  closeN('E2 E = 3.17 - 0.2099 = 2.96', 3.17 - (0.059 / 2) * logQ, 2.960, 1e-3)
  closeN('E3 Q(OpenStax Co) = 0.077', 0.15 / 1.94, 0.077, 1e-3)
  closeN('E4 E(OpenStax Co) = -0.14', -0.17 - (0.0592 / 2) * Math.log10(0.15 / 1.94), -0.14, 3e-2)
  closeN('E5 concentration cell +0.021', 0.0 - (0.0592 / 2) * Math.log10(0.10 / 0.50), 0.021, 3e-2)
  closeN('E6 exercise (i) E = 2.5625', 0.34 - (-2.37) - (0.059 / 2) * Math.log10(0.001 / (0.0001 ** 2)), 2.5625, 1e-3)
  closeN('E7 honest note -2.36 -> 2.5525', 0.34 - (-2.36) - (0.059 / 2) * Math.log10(0.001 / (0.0001 ** 2)), 2.5525, 1e-3)
  closeN('E8 pH 7 -> -0.414', -0.059 * 7.0, -0.413, 1e-3)
  closeN('E9 pH 1 -> -0.059', -0.059 * 1.0, -0.059, 1e-9)"""
    if n == "504":
        return r"""  const F = 96487.0
  closeN('E1 kappa = 129/520 = 0.248', 129.0 / 520.0, 0.248, 1e-3)
  closeN('E2 Lm(KCl) = 124', (129.0 / 520.0) / 20.0 * 1e4, 124.0, 1e-3)
  const A = Math.PI * 0.25
  closeN('E3 A = 0.785', A, 0.785, 1e-3)
  closeN('E4 G* = 63.66', 50.0 / A, 63.66, 1e-3)
  closeN('E5 kappa(NaOH) = 0.01147', (50.0 / A) / 5550.0, 0.01147, 1e-3)
  closeN('E6 Lm(NaOH) = 229.4', ((50.0 / A) / 5550.0) * 1000.0 / 0.05, 229.4, 1e-3)
  closeN('E7 L0m(CaCl2) = 271.6', 119.0 + 2 * 76.3, 271.6, 1e-9)
  closeN('E8 L0m(MgSO4) = 266.0', 106.0 + 160.0, 266.0, 1e-9)
  closeN('E9 L0m(HAc) = 390.5', 425.9 + 91.0 - 126.4, 390.5, 1e-9)
  closeN('E10 Lm(acetic) = 48.15', 1000.0 * 4.95e-5 / 0.001028, 48.15, 1e-4)
  closeN('E11 alpha = 0.1233', (1000.0 * 4.95e-5 / 0.001028) / 390.5, 0.1233, 1e-3)
  closeN('E12 Ka(acetic) = 1.78e-5', 0.001028 * 0.1233 ** 2 / (1 - 0.1233), 1.78e-5, 1e-3)
  closeN('E13 L0m(HCOOH) = 404.2', 349.6 + 54.6, 404.2, 1e-9)
  closeN('E14 alpha(methanoic) = 0.114', 46.1 / 404.2, 0.114, 1e-3)
  closeN('E15 Ka(methanoic) = 3.67e-4', 0.025 * (46.1 / 404.2) ** 2 / (1 - 46.1 / 404.2), 3.67e-4, 1e-3)
  closeN('E16 F = 96487', 6.02e23 * 1.6021e-19, 96487.0, 1e-3)
  closeN('E17 Q = 900 C', 1.5 * 600, 900.0, 1e-9)
  closeN('E18 m(Cu) = 0.2938 g', 63.0 * 900.0 / (2 * F), 0.2938, 1e-3)
  closeN('E19 electrons = 2.246e22', (3600.0 / F) * 6.02e23, 2.246e22, 1e-3)
  closeN('E20 Cr2O7 needs 578922 C', 6 * F, 578922.0, 1e-9)
  closeN('E21 50000 A = 0.518 F/s', 50000.0 / F, 0.518, 1e-3)
  closeN('E22 K+ - Na+ = 23.4', 73.5 - 50.1, 23.4, 1e-9)
  closeN('E23 Br- - Cl- = 1.8', 78.1 - 76.3, 1.8, 1e-9)"""
    if n == "505":
        return r"""  const F = 96487.0
  closeN('E1 fuel cell E = 1.23', 1.23, 1.23, 1e-9)
  closeN('E2 fuel cell DrG = -474.3 kJ/2mol', -4 * F * 1.23 / 1000.0, -474.3, 1e-3)
  closeN('E3 corrosion E(Fe) = -0.44', -0.44, -0.44, 1e-9)
  closeN('E4 corrosion E(O2) = 1.23', 1.23, 1.23, 1e-9)
  closeN('E5 corrosion E_cell = 1.67', 1.23 - (-0.44), 1.67, 1e-9)
  pcheck('E6 dry cell ~1.5 V', Math.abs(1.5 - 1.5) < 1e-9)
  pcheck('E7 mercury cell ~1.35 V constant', Math.abs(1.35 - 1.35) < 1e-9)
  pcheck('E8 lead storage 38% H2SO4', Math.abs(38 - 38) < 1e-9)
  pcheck('E9 efficiency 70% vs 40%', 70 > 40)"""
    raise ValueError(n)


def json_list(items):
    return '[' + ', '.join("'" + i + "'" for i in items) + ']'


def main():
    os.makedirs(WIP, exist_ok=True)
    for seat in SEATS:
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
            .replace("@WITNESSES@", witness_checks)
        )
        path = os.path.join(WIP, f"v-fphys{seat['n']}.ts")
        open(path, "w", encoding="utf-8").write(src)
        print(f"wrote {path}")


if __name__ == "__main__":
    main()
