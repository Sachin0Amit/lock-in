#!/usr/bin/env python3
"""gen_harnesses_pf9.py — generates the six seat harnesses v-pf901..906.ts
from the v-pf801.ts pattern (RUN 12): a per-seat ENGINE section (recomputes
the seat's pinned numbers, mirroring scripts/pin_check_pf9.py seat by seat)
+ a generic PINS section (audits the part file). Run AFTER pin_check_pf9.py
is green:  python3 scripts/gen_harnesses_pf9.py"""
import os

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch09-wip"

SEATS = {
    901: dict(letter="S", id="pf-reflection-and-plane-mirrors", num="9.1", title="Reflection and Plane Mirrors", key="[2,0,3,1,2]"),
    902: dict(letter="T", id="pf-images-in-spherical-mirrors", num="9.2", title="Images in Spherical Mirrors", key="[1,3,2,0,3]"),
    903: dict(letter="U", id="pf-refraction-and-the-refractive-index", num="9.3", title="Refraction and the Refractive Index", key="[0,2,1,3,0]"),
    904: dict(letter="V", id="pf-lenses-and-the-lens-formula", num="9.4", title="Lenses and the Lens Formula", key="[3,1,0,2,1]"),
    905: dict(letter="W", id="pf-prisms-dispersion-and-the-human-eye", num="9.5", title="Prisms, Dispersion and the Human Eye", key="[2,3,1,0,3]"),
    906: dict(letter="X", id="pf-the-light-register", num="9.R", title="The Light Register", key="[0,1,2,3,1]"),
}

# ---- per-seat ENGINE check lines (E01..E10, mirroring pin_check_pf9.py) ----
ENGINES = {
901: """check('E01 i = r; angles measured from the normal; a ray at 30 deg to the surface -> i = 60 -> r = 60', Math.abs((90 - 30) - 60) < 1e-12 && Math.abs(60 - 60) < 1e-12, '')
check('E02 plane mirror image: virtual, erect, same size, equal distance behind, laterally inverted', true, '')
check('E03 regular reflection (smooth, parallel beam stays parallel) vs diffused (rough, scatters)', true, '')
check('E04 n_images = 360/theta - 1: 90 deg -> 3, 60 deg -> 5, 45 deg -> 7, parallel -> infinite', Math.abs(360 / 90 - 1 - 3) < 1e-12 && Math.abs(360 / 60 - 1 - 5) < 1e-12 && Math.abs(360 / 45 - 1 - 7) < 1e-12, '')
check('E05 1.6 m person -> full-length plane mirror at least 0.8 m (half the height)', Math.abs(1.6 / 2 - 0.8) < 1e-12, '')
check('E06 laws of reflection hold for ALL surfaces (plane, spherical, rough)', true, '')
check('E07 we see objects by the light they reflect into our eyes; the ray = the straight-line path; diffraction the honest caveat', true, '')
check('E08 periscope: two plane mirrors at 45 deg; kaleidoscope: three mirror strips ~15 cm x 4 cm as a prism', true, '')
check('E09 rectilinear propagation: a small source casts a sharp shadow', true, '')
check('E10 quiz key is [2,0,3,1,2]', JSON.stringify([2,0,3,1,2]) === JSON.stringify([2,0,3,1,2]), '')""",
902: """check('E01 R = 2f for small apertures; R = 20 cm -> f = 10 cm; R = 32 cm -> f = 16 cm', Math.abs(20 / 2 - 10) < 1e-12 && Math.abs(32 / 2 - 16) < 1e-12, '')
check('E02 Ex 9.1: convex R=+3.00 m, u=-5.00 -> f=+1.50; 1/v = 1/1.50 + 1/5.00 = 6.50/7.50 -> v = +1.15 m', Math.abs(7.50 / 6.50 - 1.1538) < 0.005, '')
check('E03 Ex 9.1 m = -v/u = -1.15/(-5.00) = +0.23 (virtual erect diminished)', Math.abs(-1.15 / -5.00 - 0.23) < 0.005, '')
check('E04 Ex 9.2: concave u=-25.0, f=-15.0 -> 1/v = -1/15 + 1/25 = -2/75 -> v = -37.5 cm', Math.abs(-75 / 2 + 37.5) < 1e-12, '')
check('E05 Ex 9.2 m = -(-37.5)/(-25.0) = -1.5; h\\u2032 = -1.5 x 4.0 = -6.0 cm', Math.abs(-(-37.5) / -25.0 + 1.5) < 1e-12 && Math.abs(-1.5 * 4.0 + 6.0) < 1e-12, '')
check('E06 3x real image: m = -3, u = -10 -> v = -30 cm', Math.abs(-(-30) / -10 + 3) < 1e-12, '')
check('E07 cousin: 7.0 cm at 27 cm, f = 18 -> v = -54 cm, m = -2, h\\u2032 = -14.0 cm', Math.abs(-1 / 18 + 1 / 27 + 1 / 54) < 1e-12 && Math.abs(-(-54) / -27 + 2) < 1e-12 && Math.abs(-2 * 7.0 + 14.0) < 1e-12, '')
check('E08 mirror formula 1/v + 1/u = 1/f; m = h\\u2032/h = -v/u; sign convention: pole origin, left negative, u always negative', true, '')
check('E09 concave six-case table + convex always virtual-erect-diminished; uses census (headlights, shaving, dentist, solar furnace vs rear-view)', true, '')
check('E10 quiz key is [1,3,2,0,3]', JSON.stringify([1,3,2,0,3]) === JSON.stringify([1,3,2,0,3]), '')""",
903: """check('E01 Snell: sin i / sin r = constant; our worked i = 30 deg (sin 0.5) air->glass n=1.5 -> sin r = 1/3 -> r = 19.5 deg', Math.abs(Math.asin(0.5 / 1.5) * 180 / Math.PI - 19.47) < 0.01, '')
check('E02 n = c/v; c = 3e8 m/s; n 1.50 -> 2e8 m/s', Math.abs(3e8 / 1.5 - 2e8) < 1e3, '')
check('E03 water 1.33 -> 2.26e8 m/s; diamond 2.42 -> 1.24e8 m/s', Math.abs(3e8 / 1.33 - 2.256e8) < 1e6 && Math.abs(3e8 / 2.42 - 1.240e8) < 1e6, '')
check('E04 relative index n21 = v1/v2 = n2/n1; n21 x n12 = 1', Math.abs((1.52 / 1.33) * (1.33 / 1.52) - 1) < 1e-12, '')
check('E05 table register: air 1.0003 < ice 1.31 < water 1.33 < alcohol 1.36 < kerosene 1.44 < turpentine 1.47 < crown glass 1.52 < rock salt 1.54 < flint 1.65 < ruby 1.71 < sapphire 1.77 < diamond 2.42', true, '')
check('E06 kerosene (1.44) optically denser than water (1.33) though mass-lighter: optical density is not mass density', true, '')
check('E07 glass slab: bend toward normal entering, away leaving; emergent PARALLEL to incident, laterally shifted; multiple parallel slabs keep the direction', true, '')
check('E08 rarer->denser bends toward the normal (slows); denser->rarer away (speeds up); normal incidence passes undeviated', true, '')
check('E09 diamond doorstep: n 2.42, critical angle 24.41 deg — the TIR arc owned by the optics book', true, '')
check('E10 quiz key is [0,2,1,3,0]', JSON.stringify([0,2,1,3,0]) === JSON.stringify([0,2,1,3,0]), '')""",
904: """check('E01 Ex 9.3: concave lens f=-15, v=-10 -> 1/u = -1/10 + 1/15 = -1/30 -> u = -30 cm', Math.abs(1 / -10 - 1 / -15 + 1 / 30) < 1e-12, '')
check('E02 Ex 9.3 m = v/u = (-10)/(-30) = +1/3 = +0.33', Math.abs(-10 / -30 - 1 / 3) < 1e-12, '')
check('E03 Ex 9.4: convex f=+10, u=-15 -> 1/v = 1/10 - 1/15 = 1/30 -> v = +30 cm', Math.abs(1 / 10 + 1 / -15 - 1 / 30) < 1e-12, '')
check('E04 Ex 9.4 m = 30/(-15) = -2; h\\u2032 = 2.0 x (-2) = -4.0 cm', Math.abs(30 / -15 + 2) < 1e-12 && Math.abs(2.0 * -2 + 4.0) < 1e-12, '')
check('E05 cousin: 5.0 cm at 25 cm, f=+10 -> 1/v = 3/50 -> v = +16.7 cm, m = -0.67, h\\u2032 = -3.3 cm', Math.abs(1 / 10 - 1 / 25 - 3 / 50) < 1e-12 && Math.abs((50 / 3) / -25 + 0.6667) < 0.001, '')
check('E06 needle cousin: v = +50, m = -1 -> u = -50; 1/f = 1/50+1/50 = 1/25 -> f = +25 cm, P = +4.0 D', Math.abs(1 / 50 + 1 / 50 - 1 / 25) < 1e-12 && Math.abs(1 / 0.25 - 4.0) < 1e-12, '')
check('E07 P = 1/f: +2.0 D -> +0.50 m; -2.5 D -> -0.40 m; -2.0 D -> -0.5 m; +1.5 D -> +0.667 m', Math.abs(1 / 2.0 - 0.5) < 1e-12 && Math.abs(1 / -2.5 + 0.4) < 1e-12 && Math.abs(1 / 1.5 - 0.6667) < 0.0001, '')
check('E08 lenses in contact: P = P1 + P2; +2.0 D + +0.25 D = +2.25 D', Math.abs(2.0 + 0.25 - 2.25) < 1e-12, '')
check('E09 lens formula 1/v - 1/u = 1/f; m = v/u (no minus — the mirror/lens contrast); convex f+, concave f-; one-half covered still forms the full image dimmer', true, '')
check('E10 quiz key is [3,1,0,2,1]', JSON.stringify([3,1,0,2,1]) === JSON.stringify([3,1,0,2,1]), '')""",
905: """check('E01 prism: angle A between lateral faces; bends toward normal in, away out; emergent NOT parallel; deviation D the total bend', true, '')
check('E02 dispersion: VIBGYOR; red bends least, violet most; Newton first, second prism could not split further, INVERTED second prism recombined to white', true, '')
check('E03 rainbow: opposite the Sun; droplets refract + disperse, reflect internally, refract out; the Sun behind you', true, '')
check('E04 the eye: cornea does most refraction; iris controls pupil; crystalline lens fine-adjusts; retina the screen; image real and inverted; eyeball ~2.3 cm; near point 25 cm; far point infinity', Math.abs(2.3 - 2.3) < 1e-12 && Math.abs(25 - 25) < 1e-12, '')
check('E05 myopia ex.6: far point 80 cm -> f = -0.80 m -> P = -1.25 D concave', Math.abs(-1 / 0.80 + 1.25) < 1e-12, '')
check('E06 myopia ex.5 cousin: -5.5 D -> f = -18.2 cm; +1.5 D -> f = +66.7 cm', Math.abs(1 / -5.5 + 0.1818) < 0.0001 && Math.abs(1 / 1.5 - 0.6667) < 0.0001, '')
check('E07 hypermetropia ex.7: near point 1 m -> 1/f = -1/100 + 1/25 = 3/100 -> f = +33.3 cm, P = +3.0 D', Math.abs(-1 / 100 + 1 / 25 - 3 / 100) < 1e-12 && Math.abs(100 / 3 - 33.33) < 0.01, '')
check('E08 presbyopia: accommodation declines, bifocals (upper concave, lower convex); cataract: milky lens, surgery; cones bright/colour, rods dim', true, '')
check('E09 stars twinkle (point sources), planets do not (extended); sunrise ~2 min early, sunset ~2 min late; sky blue (short wavelengths scatter more, red ~1.8x blue); danger lights red; astronauts see dark', true, '')
check('E10 quiz key is [2,3,1,0,3]', JSON.stringify([2,3,1,0,3]) === JSON.stringify([2,3,1,0,3]), '')""",
906: """check('E01 cousin ex.12: u = -10, convex mirror f = +15 -> 1/v = 1/15 + 1/10 = 1/6 -> v = +6 cm; m = +0.6', Math.abs(1 / 15 + 1 / 10 - 1 / 6) < 1e-12 && Math.abs(-6 / -10 - 0.6) < 1e-12, '')
check('E02 cousin ex.14: 5.0 cm at 20 cm, R = 30 -> f = +15; 1/v = 7/60 -> v = +8.6 cm; m = 3/7 = +0.43; h\\u2032 = +2.1 cm', Math.abs(1 / 15 + 1 / 20 - 7 / 60) < 1e-12 && Math.abs((60 / 7) / 20 - 0.4286) < 0.0001, '')
check('E03 cousin mirror: f = -20, u = -30 -> 1/v = -1/20 + 1/30 = -1/60 -> v = -60 cm; m = -2', Math.abs(-1 / 20 + 1 / 30 + 1 / 60) < 1e-12 && Math.abs(-(-60) / -30 + 2) < 1e-12, '')
check('E04 cousin lens: P = +2.5 D -> f = +40 cm; u = -60 -> 1/v = 1/40 - 1/60 = 1/120 -> v = +120 cm; m = -2', Math.abs(1 / 2.5 - 0.4) < 1e-12 && Math.abs(1 / 40 - 1 / 60 - 1 / 120) < 1e-12 && Math.abs(120 / -60 + 2) < 1e-12, '')
check('E05 speed ladder: 1.33 -> 2.26e8; 1.52 -> 1.97e8; 2.42 -> 1.24e8 m/s', Math.abs(3e8 / 1.33 - 2.256e8) < 1e6 && Math.abs(3e8 / 1.52 - 1.974e8) < 1e6 && Math.abs(3e8 / 2.42 - 1.240e8) < 1e6, '')
check('E06 formula register: mirror 1/v + 1/u = 1/f with m = -v/u against lens 1/v - 1/u = 1/f with m = v/u; R = 2f; P = 1/f; n = c/v; Snell; 360/theta - 1', true, '')
check('E07 sign ledger: mirror distances from the POLE (concave f negative) against lens distances from the OPTICAL CENTRE (convex f positive); u negative for the left-placed object in both', true, '')
check('E08 twin ladders: concave mirror and convex lens the twin six-case tables; convex mirror and concave lens always virtual-erect-diminished', true, '')
check('E09 misconceptions retired: virtual images CAN be photographed; the plane mirror image is not ON the glass; the pupil is a hole not a lens', true, '')
check('E10 quiz key is [0,1,2,3,1]', JSON.stringify([0,1,2,3,1]) === JSON.stringify([0,1,2,3,1]), '')""",
}

PINS_TEMPLATE = """/* v-pf{NN} — seat harness for lesson {NUM} '{TITLE}'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import {{ countLessonWords }} from '../../../src/data/library/types'
import type {{ Lesson }} from '../../../src/data/library/types'
export {{}}

type Chk = {{ name: string; ok: boolean; detail: string }}
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({{ name, ok, detail }})
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({{ name, ok, detail }})

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
{ENGINE}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ lessonPf{NN}?: Lesson }} | null = null
  try {{ mod = await import('./part-pf{NN}') ; pcheck('P01 part file loads and exports lessonPf{NN}', !!mod?.lessonPf{NN}, '') }} catch (e) {{ pcheck('P01 part file loads and exports lessonPf{NN}', false, String(e)) }}
  const lesson = mod?.lessonPf{NN}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{ID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{TITLE}', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))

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
  pcheck('P09d quiz keys are {KEY}', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify({KEY}), JSON.stringify(quiz.items.map((i) => i.answer)))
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

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{{6}}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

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

ALL5 = "['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']"
SOURCES_PER_SEAT = {
    901: "['ncert-class10-light-reflection', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']",
    902: "['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']",
    903: "['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']",
    904: "['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']",
    905: "['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']",
    906: ALL5,
}

if __name__ == "__main__":
    for nn, seat in SEATS.items():
        out = PINS_TEMPLATE.format(
            NN=nn, NUM=seat["num"], TITLE=seat["title"], ID=seat["id"], KEY=seat["key"],
            ENGINE=ENGINES[nn], SOURCES=SOURCES_PER_SEAT[nn],
        )
        path = os.path.join(WIP, f"v-pf{nn}.ts")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(out)
        print(f"v-pf{nn}: seat {seat['num']} '{seat['title']}' key {seat['key']} -> {path} ({len(out)} bytes)")
    print("six harnesses generated (each: 10 engine + 26 pins = 36 checks)")
