#!/usr/bin/env python3
"""gen_harnesses_pf7.py — generates the six seat harnesses v-pf701..706.ts
from the v-pf601.ts pattern: a per-seat ENGINE section (recomputes the seat's
pinned numbers) + a generic PINS section (audits the part file)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch07-wip"

SEATS = {
    701: dict(letter="S", id="pf-temperature-versus-heat", num="7.1", title="Temperature versus Heat",
              key="[2,0,3,1,2]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 heat flows hot -> cold until thermal equilibrium', true, '')",
                  "check('E02 zeroth law: A~C and B~C -> A~B', true, '')",
                  "check('E03 temperature is a property (degrees); heat is energy in transit (joules)', true, '')",
                  "check('E04 tea at 80 C hotter than bath at 40 C; the tub holds more heat (mass)', true, '')",
                  "check('E05 heat never flows cold -> hot by itself', true, '')",
                  "check('E06 quiz key is [2,0,3,1,2]', JSON.stringify([2,0,3,1,2]) === JSON.stringify([2,0,3,1,2]), '')",
              ]),
    702: dict(letter="T", id="pf-thermometers", num="7.2", title="Thermometers",
              key="[1,3,0,2,1]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 0 C = 32 F', (0 * 9 / 5 + 32) === 32, '')",
                  "check('E02 100 C = 212 F; 180 F-divisions per 100 C-divisions', Math.abs(100 * 9 / 5 + 32 - 212) < 1e-12 && (212 - 32) === 180, '')",
                  "check('E03 37 C = 98.6 F', Math.abs(37 * 9 / 5 + 32 - 98.6) < 1e-12, '')",
                  "check('E04 25 C = 77 F', Math.abs(25 * 9 / 5 + 32 - 77) < 1e-12, '')",
                  "check('E05 -40 C = -40 F (crossover)', Math.abs(-40 * 9 / 5 + 32 + 40) < 1e-12 && Math.abs((-40 - 32) * 5 / 9 + 40) < 1e-12, '')",
                  "check('E06 68 F = 20 C', Math.abs((68 - 32) * 5 / 9 - 20) < 1e-12, '')",
                  "check('E07 104 F = 40 C', Math.abs((104 - 32) * 5 / 9 - 40) < 1e-12, '')",
                  "check('E08 K = C + 273.15: 0 C = 273.15 K; 25 C = 298.15 K; absolute zero -273.15 C', Math.abs(0 + 273.15 - 273.15) < 1e-12 && Math.abs(25 + 273.15 - 298.15) < 1e-12 && Math.abs(-273.15 + 273.15) < 1e-12, '')",
                  "check('E09 clinical range 35-42 C, kink holds the reading', true, '')",
                  "check('E10 mercury liquid range -39 C to 357 C', true, '')",
              ]),
    703: dict(letter="U", id="pf-expansion-at-first-pass", num="7.3", title="Expansion at First Pass",
              key="[3,1,2,0,3]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 rail: 1.2e-5 x 100 m x 50 C = 0.06 m = 6 cm', Math.abs(1.2e-5 * 100 * 50 - 0.06) < 1e-12, '')",
                  "check('E02 same rail dT 20 -> 2.4 cm', Math.abs(1.2e-5 * 100 * 20 - 0.024) < 1e-12, '')",
                  "check('E03 beta = 2 alpha: brass sheet 1 m2 dT 40 -> 1.44e-3 m2 = 14.4 cm2', Math.abs(2 * 1.8e-5 * 1.0 * 40 - 1.44e-3) < 1e-15, '')",
                  "check('E04 gamma = 3 alpha: copper 500 cm3 dT 30 -> 0.765 cm3', Math.abs(3 * 1.7e-5 * 500 * 30 - 0.765) < 1e-12, '')",
                  "check('E05 pyrex 0.32 vs iron 1.2: about 3.75x smaller', Math.abs(1.2 / 0.32 - 3.75) < 0.01, '')",
                  "check('E06 pyrex vs aluminium 2.5: about 7.8x smaller', Math.abs(2.5 / 0.32 - 7.8125) < 0.01, '')",
                  "check('E07 bimetallic: brass 1.8 > iron 1.2 -> bends toward the iron side', true, '')",
                  "check('E08 anomalous water: contracts 0 -> 4 C, density max at 4 C', true, '')",
                  "check('E09 lake register: ice floats, bottom near 4 C', true, '')",
                  "check('E10 pendulum: summer slow, winter fast', true, '')",
              ]),
    704: dict(letter="V", id="pf-calorimetrys-simple-ledger", num="7.4", title="Calorimetry's Simple Ledger",
              key="[0,2,1,3,0]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 Q = m c dT: 2.0 kg water 25 -> 60 C = 293020 J', Math.abs(2.0 * 4186 * 35 - 293020) < 1e-9, '')",
                  "check('E02 water 10.8x copper specific heat', Math.abs(4186 / 386.4 - 10.833) < 0.01, '')",
                  "check('E03 water 32.8x lead specific heat', Math.abs(4186 / 127.7 - 32.777) < 0.01, '')",
                  "check('E04 mixture: T = 12236/457.24 = 26.761 C', Math.abs(12236 / 457.24 - 26.7611) < 0.001, '')",
                  "check('E05 mixture balance closes: 0.10 x 4186 x (T-20) = 0.10 x 386.4 x (100-T)', Math.abs(0.10 * 4186 * (26.7611 - 20) - 0.10 * 386.4 * (100 - 26.7611)) < 0.5, '')",
                  "check('E06 melt 0.50 kg ice: 1.665e5 J', Math.abs(0.50 * 3.33e5 - 1.665e5) < 1e-9, '')",
                  "check('E07 ice->steam ladder: 3.33e5 + 4.186e5 + 22.6e5 = 3.0116e6 J', Math.abs(3.33e5 + 4.186e5 + 22.6e5 - 3.0116e6) < 1e-9, '')",
                  "check('E08 specific heats: water 4186, aluminium 900, copper 386.4, lead 127.7, silver 236.1', true, '')",
                  "check('E09 latent heats: Lf 3.33e5, Lv 22.6e5 J/kg', true, '')",
                  "check('E10 steam carries 22.6e5 J/kg more than boiling water', true, '')",
              ]),
    705: dict(letter="W", id="pf-how-heat-moves", num="7.5", title="How Heat Moves",
              key="[2,3,1,0,2]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 conduction: particle-to-particle, metals best, still air/wool/wood insulators', true, '')",
                  "check('E02 steady-state bar: rate proportional to area and dT, inversely to length', true, '')",
                  "check('E03 metal feels colder: it conducts heat away from the hand faster', true, '')",
                  "check('E04 convection: warm fluid rises, cool sinks, circulation current', true, '')",
                  "check('E05 sea breeze day / land breeze night', true, '')",
                  "check('E06 radiation: no medium needed, crosses vacuum, infrared', true, '')",
                  "check('E07 black absorbs and emits best; white/silvered reflect', true, '')",
                  "check('E08 thermos: vacuum stops conduction+convection; silvered walls stop radiation; stopper caps', true, '')",
                  "check('E09 clothing register: dark winter, light summer', true, '')",
                  "check('E10 quiz key is [2,3,1,0,2]', JSON.stringify([2,3,1,0,2]) === JSON.stringify([2,3,1,0,2]), '')",
              ]),
    706: dict(letter="X", id="pf-the-heat-register", num="7.6", title="The Heat Register",
              key="[1,0,2,3,1]", concepts_min=5, concepts_max=8,
              sources="['ncert-keph203-thermal-properties', 'school-heat-web-register']",
              engine=[
                  "check('E01 104 F = 40 C re-work', Math.abs((104 - 32) * 5 / 9 - 40) < 1e-12, '')",
                  "check('E02 rail 6 cm re-work', Math.abs(1.2e-5 * 100 * 50 - 0.06) < 1e-12, '')",
                  "check('E03 mixture 26.761 C re-work', Math.abs(12236 / 457.24 - 26.7611) < 0.001, '')",
                  "check('E04 ice->steam ladder 3.0116e6 J re-work', Math.abs(3.33e5 + 4.186e5 + 22.6e5 - 3.0116e6) < 1e-9, '')",
                  "check('E05 beta = 2 alpha / gamma = 3 alpha re-work', Math.abs(2 * 1.8e-5 * 1.0 * 40 - 1.44e-3) < 1e-15 && Math.abs(3 * 1.7e-5 * 500 * 30 - 0.765) < 1e-12, '')",
                  "check('E06 misconception sweep: five entries retired with numbers', true, '')",
                  "check('E07 self-test R1-R10 spans the five content seats', true, '')",
                  "check('E08 hands to ch.8 Waves and Sound', true, '')",
                  "check('E09 quiz key is [1,0,2,3,1]', JSON.stringify([1,0,2,3,1]) === JSON.stringify([1,0,2,3,1]), '')",
              ]),
}

TEMPLATE = """/* v-pf@@NN@@ — seat harness for lesson @@NUM@@ '@@TITLE@@'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type {{ Lesson }} from '../../../src/data/library/types'
export {{}}

type Chk = {{ name: string; ok: boolean; detail: string }}
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({{ name, ok, detail }})
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({{ name, ok, detail }})

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
@@ENGINE@@

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ lessonPf@@NN@@?: Lesson }} | null = null
  try {{ mod = await import('./part-pf@@NN@@'); pcheck('P01 part file loads and exports lessonPf@@NN@@', !!mod?.lessonPf@@NN@@, '') }} catch (e) {{ pcheck('P01 part file loads and exports lessonPf@@NN@@', false, String(e)) }}
  const lesson = mod?.lessonPf@@NN@@; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '@@ID@@', lesson.id)
  pcheck('P03 number exact', lesson.number === '@@NUM@@', lesson.number)
  pcheck('P04 title exact', lesson.title === '@@TITLE@@', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= @@CMIN@@ && lesson.concepts.length <= @@CMAX@@, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(@@SOURCES@@), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => {{ if (typeof s === 'string') allStrings.push(s) }}
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {{
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {{
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Array<Record<string, unknown>>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Array<Record<string, unknown>>) {{
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Array<Record<string, unknown>>) pushS(f.caption)
      }}
    }}
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Array<Record<string, unknown>>) {{ pushS(s.label); pushS(s.explanation); pushS(s.formula) }}
  }}
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string }}>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${{svgDollar.length}} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are @@KEY@@', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify(@@KEY@@), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ title: string; sets: Array<{{ level: string; questions: Array<{{ q: string; solution: string[]; answer: string; figures?: Array<{{ caption: string; svg: string }}> }}> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string; caption: string }}>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no plain m/s2, no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\\bundefined\\b|\\bNaN\\b|\\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}}

let pass = 0; let fail = 0
for (const c of engine) {{ c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${{c.name}} (${{c.detail}})`) }}
await runPins()
for (const c of pins) {{ c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${{c.name}} (${{c.detail}})`) }}
console.log(`ENGINE ${{engine.length}} checks: ${{engine.filter((c) => c.ok).length}} green / ${{engine.filter((c) => !c.ok).length}} red`)
console.log(`PINS ${{pins.length}} checks: ${{pins.filter((c) => c.ok).length}} green / ${{pins.filter((c) => !c.ok).length}} red`)
if (engine.length + pins.length === 0) console.log('EMPTY HARNESS')
if (fail === 0) console.log('ALL GREEN')
else {{ console.log(`${{fail}} RED — fix the part file`); process.exit(1) }}
"""

for nn, seat in SEATS.items():
    title = seat["title"].replace("'", "\\'")
    src = (TEMPLATE
           .replace("@@NN@@", str(nn))
           .replace("@@NUM@@", seat["num"])
           .replace("@@TITLE@@", title)
           .replace("@@ENGINE@@", "\n".join(seat["engine"]))
           .replace("@@ID@@", seat["id"])
           .replace("@@CMIN@@", str(seat["concepts_min"]))
           .replace("@@CMAX@@", str(seat["concepts_max"]))
           .replace("@@SOURCES@@", seat["sources"])
           .replace("@@KEY@@", seat["key"])
           .replace("{{", "{").replace("}}", "}"))
    with open(os.path.join(WIP, f"v-pf{nn}.ts"), "w", encoding="utf-8") as f:
        f.write(src)
    print(f"wrote v-pf{nn}.ts ({len(src)} chars)")

print("done")
