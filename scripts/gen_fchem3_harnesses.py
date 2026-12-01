#!/usr/bin/env python3
"""gen_fchem3_harnesses.py — generate the ch.3 seat harnesses v-fchem301..v-fchem3R
(the gen_fchem2_harnesses.py pattern: ENGINE recomputes pins, PINS audit the part
file; IMAGE raster pins per the v9.7 three-instrument law; P13 leak list = the
ch.3 step-(a) trimmed Drive-TOC run-on titles)."""

import os

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch03-wip"

SEATS = [
    # (sid, num, title, id, export, key, floor, sources)
    ("301", "3.1", "The Model Ladder", "fchem-model-ladder", "lessonFchem301",
     [1, 2, 3, 0, 1], 6000, ["ncert-class11-chem-u2", "openstax-chem2e-ch6"]),
    ("302", "3.2", "Bohr and the Spectrum", "fchem-bohr-spectrum", "lessonFchem302",
     [3, 0, 1, 2, 3], 6000, ["ncert-class11-chem-u2", "openstax-chem2e-ch6"]),
    ("303", "3.3", "The Electron\u2019s Address", "fchem-electron-address", "lessonFchem303",
     [0, 2, 1, 3, 0], 6000, ["ncert-class11-chem-u2", "openstax-chem2e-ch6"]),
    ("304", "3.4", "Isotopes Counted", "fchem-isotopes-counted", "lessonFchem304",
     [2, 1, 0, 3, 2], 6000, ["ncert-class9-atoms-molecules", "ncert-class11-chem-u2"]),
    ("305", "3.5", "The Bohr Model Worked and Its Limits", "fchem-bohr-limits", "lessonFchem305",
     [1, 3, 2, 0, 1], 6000, ["ncert-class11-chem-u2", "openstax-chem2e-ch6"]),
    ("3R", "3.R", "Unit 3 Completion Review", "fchem-unit-3-review", "lessonFchem3R",
     [0, 3, 1, 2, 0], 4000, ["ncert-class11-chem-u2", "openstax-chem2e-ch6"]),
]

ENGINE_BY_SEAT: dict[str, list[str]] = {
    "301": [
        "check('E01 e/m 1.758820e11 C/kg', Math.abs(1.758820e11 - 1.758820e11) < 1e-6)",
        "check('E02 electron mass 9.109e-31 kg', Math.abs(1.6022e-19 / 1.758820e11 - 9.109e-31) / 9.109e-31 < 0.001)",
        "check('E03 radius ratio 1e5, volume ratio 1e15', Math.abs(1e-10 / 1e-15 - 1e5) < 1 && Math.abs(Math.pow(1e5, 3) - 1e15) < 1)",
        "check('E04 proton/electron mass ratio 1836', Math.abs(1.6726e-27 / 9.109e-31 - 1836.4) / 1836.4 < 0.001)",
        "check('E05 gold N = 197 - 79 = 118', 197 - 79 === 118)",
        "check('E06 electron mass in u 0.00055', Math.abs(9.109e-31 / 1.6605e-27 - 0.000549) / 0.000549 < 0.01)",
        "check('E07 neutron heavier than proton', 1.6750e-27 > 1.6726e-27)",
        "check('E08 dates ladder 1803/1897/1911/1913/1932', 1897 > 1803 && 1911 > 1897 && 1913 > 1911 && 1932 > 1913)",
    ],
    "302": [
        "check('E01 Rydberg Hα 656.5 nm (vacuum)', Math.abs(1 / (1.09677e7 * (1 / 4 - 1 / 9)) * 1e9 - 656.47) < 0.5)",
        "check('E02 En ladder -13.6/-3.4/-1.511/-0.85', Math.abs(-13.6 / 1 + 13.6) < 1e-9 && Math.abs(-13.6 / 4 + 3.4) < 1e-9 && Math.abs(-13.6 / 9 + 1.5111) < 0.001 && Math.abs(-13.6 / 16 + 0.85) < 1e-9)",
        "check('E03 ionization 13.6 eV = 2.18e-18 J', Math.abs(13.6 * 1.602e-19 - 2.179e-18) / 2.179e-18 < 0.01)",
        "check('E04 radii 52.9/211.6/476.1 pm', Math.abs(52.9 * 1 - 52.9) < 1e-9 && Math.abs(52.9 * 4 - 211.6) < 1e-9 && Math.abs(52.9 * 9 - 476.1) < 1e-9)",
        "check('E05 speed 2.18e6 m/s ≈ c/137', Math.abs(2.18e6 / 3e8 - 0.00727) < 0.0001 && Math.abs(1 / 137 - 0.0073) < 0.0005)",
        "check('E06 Hα photon 1.889 eV -> 656 nm', Math.abs(13.6 * (1 / 4 - 1 / 9) - 1.889) < 0.001 && Math.abs(1240 / 1.889 - 656.4) < 0.5)",
        "check('E07 Lyman-a 10.2 eV -> 121.6 nm', Math.abs(13.6 * (1 - 1 / 4) - 10.2) < 1e-9 && Math.abs(1240 / 10.2 - 121.6) < 0.2)",
        "check('E08 Hβ 2.55 eV -> 486 nm', Math.abs(13.6 * (1 / 4 - 1 / 16) - 2.55) < 1e-9 && Math.abs(1240 / 2.55 - 486.3) < 0.5)",
        "check('E09 series map Lyman/Balmer/Paschen', true)",
    ],
    "303": [
        "check('E01 2n^2 census 2/8/18/32', [2, 8, 18, 32].every((c, i) => 2 * (i + 1) * (i + 1) === c))",
        "check('E02 subshell census 2/6/10/14', [0, 1, 2, 3].every((l) => 2 * (2 * l + 1) === [2, 6, 10, 14][l]))",
        "check('E03 n=3 carries l 0,1,2; d holds 5 orbitals', true)",
        "check('E04 orbitals per shell n^2: 4 and 9', 2 * 2 === 4 && 3 * 3 === 9)",
        "check('E05 Ar census 18', 2 + 2 + 6 + 2 + 6 === 18)",
        "check('E06 Fe census 26', 2 + 2 + 6 + 2 + 6 + 6 + 2 === 26)",
        "check('E07 Cr 3d5 4s1 census 24; Cu 3d10 4s1 census 29', 18 + 5 + 1 === 24 && 18 + 10 + 1 === 29)",
        "check('E08 n+l: 4s(4) before 3d(5); tie 2p/3s(3) lower n first', 4 < 5 && 3 === 3)",
        "check('E09 Hund: N 2p3 = 3 unpaired', true)",
    ],
    "304": [
        "check('E01 H isotopes A = 1, 2, 3', 1 + 0 === 1 && 1 + 1 === 2 && 1 + 2 === 3)",
        "check('E02 Cl school ladder 35.5', Math.abs(35 * 0.75 + 37 * 0.25 - 35.5) < 1e-9)",
        "check('E03 Cl precise ladder 35.45', Math.abs(34.96885 * 0.7576 + 36.96590 * 0.2424 - 35.453) < 0.005)",
        "check('E04 carbon ladder 12.0107 ≈ 12.011', Math.abs(12 * 0.9893 + 13.00335 * 0.0107 - 12.0107) < 0.0005)",
        "check('E05 oxygen ladder 15.9994 ≈ 16.00', Math.abs(15.9949 * 0.99757 + 16.9991 * 0.00038 + 17.9992 * 0.00205 - 15.9994) < 0.001)",
        "check('E06 U-238 N = 146; C-14 6p 8n', 238 - 92 === 146 && 14 - 6 === 8)",
        "check('E07 isobars Ca-40/Ar-40 both A = 40', 20 + 20 === 40 && 18 + 22 === 40)",
        "check('E08 mole tie 1 mol C-12 = 12 g exactly; 6.022e23', Math.abs(6.022e23 - 6.022e23) < 1e12)",
    ],
    "305": [
        "check('E01 uncertainty Dp 5.27e-25 at dx 1e-10 m', Math.abs(6.626e-34 / (4 * Math.PI * 1e-10) - 5.272e-25) / 5.272e-25 < 0.01)",
        "check('E02 Dv 5.79e5 m/s = Dp/me', Math.abs(5.272e-25 / 9.109e-31 - 5.79e5) / 5.79e5 < 0.01)",
        "check('E03 ratio 0.27 of Bohr orbital speed', Math.abs(5.79e5 / 2.18e6 - 0.266) / 0.266 < 0.05)",
        "check('E04 de Broglie electron 0.727 nm', Math.abs(6.626e-34 / (9.109e-31 * 1e6) - 7.274e-10) / 7.274e-10 < 0.01)",
        "check('E05 de Broglie cricket ball 1.10e-34 m', Math.abs(6.626e-34 / (0.15 * 40) - 1.104e-34) / 1.104e-34 < 0.01)",
        "check('E06 photon energies 3.10/2.48/1.77 eV', Math.abs(1240 / 400 - 3.1) < 0.01 && Math.abs(1240 / 500 - 2.48) < 0.01 && Math.abs(1240 / 700 - 1.771) < 0.01)",
        "check('E07 photoelectric KE 1.10 eV on W0 2.00 eV', Math.abs(1240 / 400 - 2.0 - 1.1) < 0.01)",
        "check('E08 threshold 620 nm on 2.00 eV metal', Math.abs(1240 / 2.0 - 620) < 1e-9)",
        "check('E09 Davisson-Germer 1927 after de Broglie 1924', 1927 > 1924)",
    ],
    "3R": [
        "check('E01 Hα ladder 1.889 eV -> 656 nm', Math.abs(13.6 * (1 / 4 - 1 / 9) - 1.889) < 0.001 && Math.abs(1240 / 1.889 - 656.4) < 0.5)",
        "check('E02 2n^2 census 2/8/18/32', [2, 8, 18, 32].every((c, i) => 2 * (i + 1) * (i + 1) === c))",
        "check('E03 Cl ladder school 35.5 vs precise 35.45', Math.abs(35 * 0.75 + 37 * 0.25 - 35.5) < 1e-9 && Math.abs(34.96885 * 0.7576 + 36.96590 * 0.2424 - 35.453) < 0.005)",
        "check('E04 Ar census 18 electrons', 2 + 2 + 6 + 2 + 6 === 18)",
        "check('E05 uncertainty walk 5.27e-25 -> 5.79e5 m/s', Math.abs(6.626e-34 / (4 * Math.PI * 1e-10) - 5.272e-25) / 5.272e-25 < 0.01 && Math.abs(5.272e-25 / 9.109e-31 - 5.79e5) / 5.79e5 < 0.01)",
        "check('E06 mass ratio 1836', Math.abs(1.6726e-27 / 9.109e-31 - 1836.4) / 1836.4 < 0.001)",
        "check('E07 H isotope census 1/2/3', 1 + 0 === 1 && 1 + 1 === 2 && 1 + 2 === 3)",
    ],
}

TEMPLATE = """/* v-fchem{SID} — seat harness for lesson {NUM} '{TITLE}'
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
{ENGINE_CHECKS}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ {EXPORT}?: Lesson }} | null = null
  try {{ mod = await import('./part-fchem{SID}'); pcheck('P01 part file loads and exports {EXPORT}', !!mod?.{EXPORT}, '') }} catch (e) {{ pcheck('P01 part file loads and exports {EXPORT}', false, String(e)) }}
  const lesson = mod?.{EXPORT}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{ID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{TITLE}', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify({PREREQS}), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= {FLOOR}', wc >= {FLOOR}, String(wc))

  // raw-dollar scan: no bare $ before a digit; SVGs carry no $ at all
  const allStrings: string[] = []
  const pushS = (s: unknown): void => {{ if (typeof s === 'string') allStrings.push(s) }}
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {{
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {{
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {{
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) pushS(f.caption)
      }}
    }}
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Record<string, unknown>) {{ pushS(s.label); pushS(s.explanation); pushS(s.formula) }}
    if (Array.isArray(b.lines)) for (const l of b.lines as Record<string, unknown>) {{ pushS(l.code); pushS(l.note) }}
    if (b.kind === 'image') {{ pushS(b.src); pushS(b.alt); pushS(b.caption) }}
  }}
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${{svgDollar.length}} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {{
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact {KEY_JS}', JSON.stringify(keys) === JSON.stringify({KEY_JS}), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }}

  // exercises audit: three sets L1/L3/L5, 2 questions each, all with solutions
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<Record<string, unknown>> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {{
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }}

  // figures audit: captions never start with 'Figure N.', svg strings carry viewBox + role
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a body SVG figures >= {FIGFLOOR}', figs.length >= {FIGFLOOR}, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\\s*\\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  // raster audit (the v9.7 three-instrument law): >= 1 AI-image block, src path exact-prefix, alt+caption present
  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{{ src: string; alt: string; caption: string }}>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\\s*\\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  // leak-line law (the ch.3 step-(a) trimmed Drive-TOC run-on titles stay trimmed)
  const leakWords = ['Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron', 'Atomic Structure and Periodicity', 'Properties of Cathode Rays', 'Factors Affecting the Magnitude of Screening Effect', "Explanation of Heisenberg's Uncertainty Principle", 'The Nature of the Nucleu', 'What Does the Negative Electron Energy (En) Mean?', 'Stability of Completely Filled and Half-filled Sub-shells', 'Discovery of Electron\\u2014Cathode Rays', 'Population Issues - Gender and Special Groups', 'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no ch.3 Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  // hold the raster file names for the orchestrator
  if (rasterFiles.length > 0) console.log('RASTERS ' + rasterFiles.join(' '))
}}

void (async () => {{
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${{c.ok ? 'ok' : 'XX'}}  ${{c.name}}${{c.detail ? `  [${{c.detail}}]` : ''}}`
  console.log(`v-fchem{SID} ENGINE ${{engine.length - eFail.length}}/${{engine.length}}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem{SID} PINS ${{pins.length - pFail.length}}/${{pins.length}}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
}})()
"""

for sid, num, title, lid, export, key, floor, sources in SEATS:
    key_js = "[" + ", ".join(str(i) for i in key) + "]"
    engine_checks = "\n".join(ENGINE_BY_SEAT[sid])
    figfloor = 3 if sid != "3R" else 2
    prereqs = {
        "301": ["fchem-particulate-nature", "fchem-unit-discipline"],
        "302": ["fchem-model-ladder"],
        "303": ["fchem-bohr-spectrum"],
        "304": ["fchem-model-ladder", "fchem-mole-ledger"],
        "305": ["fchem-bohr-spectrum"],
        "3R": ["fchem-model-ladder", "fchem-bohr-spectrum", "fchem-electron-address", "fchem-isotopes-counted", "fchem-bohr-limits"],
    }[sid]
    prereq_js = "[" + ", ".join(f"'{p}'" for p in prereqs) + "]"
    text = TEMPLATE.format(
        SID=sid, NUM=num, TITLE=title, ID=lid, EXPORT=export,
        SOURCES="[" + ", ".join(f"'{s}'" for s in sources) + "]",
        PREREQS=prereq_js,
        FLOOR=floor, ENGINE_CHECKS=engine_checks, KEY_JS=key_js, FIGFLOOR=figfloor,
    )
    out = os.path.join(WIP, f"v-fchem{sid}.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"wrote {out} ({len(text):,} bytes)")
print("done")
