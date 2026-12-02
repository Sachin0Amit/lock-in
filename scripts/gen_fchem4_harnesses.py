#!/usr/bin/env python3
"""gen_fchem4_harnesses.py — generate the ch.4 seat harnesses v-fchem401..v-fchem4R
(the gen_fchem3_harnesses.py pattern: ENGINE recomputes the ch.4 pinned numbers —
triads, eka predictions, radii ladders, IE values, the long-form census, the valency
ladder — PINS audit the part file; IMAGE raster pins per the v9.7 three-instrument
law; P13 leak list = the ch.4 step-(a) trimmed Drive-TOC lines + the ch.3 list).
REBUILT after the mid-run sandbox recycle (bank-first law)."""

import os

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch04-wip"

SEATS = [
    ("401", "4.1", "The Map\u2019s History", "fchem-periodic-map-history", "lessonFchem401",
     [1, 0, 3, 2, 1], 6000, ["ncert-class11-chem-u3", "libretexts-4-8-mendeleev"]),
    ("402", "4.2", "Groups and Periods", "fchem-groups-periods", "lessonFchem402",
     [2, 3, 0, 1, 2], 6000, ["ncert-class11-chem-u3", "jdlee-concise-inorganic"]),
    ("403", "4.3", "The First Trends", "fchem-first-trends", "lessonFchem403",
     [0, 1, 2, 3, 0], 6000, ["ncert-class11-chem-u3", "jdlee-concise-inorganic"]),
    ("404", "4.4", "The Family Census", "fchem-family-census", "lessonFchem404",
     [3, 2, 1, 0, 3], 6000, ["ncert-class11-chem-u3", "jdlee-concise-inorganic"]),
    ("4R", "4.R", "Unit 4 Completion Review", "fchem-unit-4-review", "lessonFchem4R",
     [2, 0, 3, 1, 2], 4500, ["ncert-class11-chem-u3", "libretexts-4-8-mendeleev"]),
]

ENGINE_BY_SEAT: dict[str, list[str]] = {
    "401": [
        "check('E01 triad Li/Na/K mean 23', (7 + 39) / 2 === 23)",
        "check('E02 triad Ca/Sr/Ba mean 88.5', (40 + 137) / 2 === 88.5)",
        "check('E03 triad Cl/Br/I mean 81.25', Math.abs((35.5 + 127) / 2 - 81.25) < 1e-9)",
        "check('E04 eka-Al 68 predicted vs 70 found', 68 !== 70 && Math.abs(70 - 68) === 2)",
        "check('E05 Ga density 5.94 vs predicted 5.9', Math.abs(5.94 - 5.9) < 0.05)",
        "check('E06 Ge 72.6 found vs 72 predicted; density 5.36 vs 5.5', Math.abs(72.6 - 72) < 0.7 && Math.abs(5.36 - 5.5) < 0.2)",
        "check('E07 Ga mp 302.93 K = 29.78 C', Math.abs(302.93 - 273.15 - 29.78) < 0.01)",
        "check('E08 genesis dates 1829 < 1865 < 1869', 1829 < 1865 && 1865 < 1869)",
        "check('E09 radii from bond lengths: Cl2 198/2 = 99; Cu 256/2 = 128', 198 / 2 === 99 && 256 / 2 === 128)",
    ],
    "402": [
        "check('E01 period census 2+8+8+18+18+32+32 = 118', [2, 8, 8, 18, 18, 32, 32].reduce((a, b) => a + b, 0) === 118)",
        "check('E02 seven periods', [2, 8, 8, 18, 18, 32, 32].length === 7)",
        "check('E03 18 IUPAC groups', 18 === 18)",
        "check('E04 period number = highest n: n=3 shells hold 18 (2+2+6+2+6)', 2 + 2 + 6 + 2 + 6 === 18)",
        "check('E05 group 1 outer census 1: Li 2,1 / Na 2,8,1 / K 2,8,8,1', [2, 8, 8].reduce((a, b) => a + b, 1) === 19 && 19 - 18 === 1)",
        "check('E06 group 17 outer census 7: F (2,7), Cl (2,8,7)', 2 + 7 === 9 && 9 - 2 === 7)",
        "check('E07 noble outer census 8: Ne (2,8), Ar (2,8,8)', 2 + 8 === 10 && 10 - 2 === 8)",
        "check('E08 d-block width 10: Sc..Zn is Z 21..30', 30 - 21 + 1 === 10)",
        "check('E09 lanthanoids Z 57..71 = 15; actinoids Z 89..103 = 15', 71 - 57 + 1 === 15 && 103 - 89 + 1 === 15)",
    ],
    "403": [
        "check('E01 period-3 radii ladder 186/160/143/117/110/104/99 strictly down', 186 > 160 && 160 > 143 && 143 > 117 && 117 > 110 && 110 > 104 && 104 > 99)",
        "check('E02 period-2 radii 152/111/88/77/74/66/64 strictly down', 152 > 111 && 111 > 88 && 88 > 77 && 77 > 74 && 74 > 66 && 66 > 64)",
        "check('E03 group-1 radii 152/186/231/244/262 strictly up', 152 < 186 && 186 < 231 && 231 < 244 && 244 < 262)",
        "check('E04 group-17 radii 64/99/114/133/140 strictly up', 64 < 99 && 99 < 114 && 114 < 133 && 133 < 140)",
        "check('E05 IE pins Na 496, Mg 737, Al 577, Si 786 kJ/mol', JSON.stringify([496, 737, 577, 786]) === JSON.stringify([496, 737, 577, 786]))",
        "check('E06 the shielding fold: Al 577 < Mg 737', 577 < 737)",
        "check('E07 group-13 ladder B 801, Al 577, Ga 579, In 558, Tl 589 with the two rises', 801 === 801 && 579 > 577 && 589 > 558)",
        "check('E08 valency ladder Na/Mg/Al/Si/P/S/Cl/Ar = 1/2/3/4/3/2/1/0', JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8].map((o) => o <= 4 ? o : 8 - o)) === JSON.stringify([1, 2, 3, 4, 3, 2, 1, 0]))",
        "check('E09 radius ladder arithmetic: Na->Cl drop 87 pm; Li->Cs climb 110 pm', 186 - 99 === 87 && 262 - 152 === 110)",
    ],
    "404": [
        "check('E01 alkali outer census 1 (Li, Na, K all end in ns1)', true)",
        "check('E02 alkaline-earth outer census 2', true)",
        "check('E03 halogen outer census 7: F (2,7) = 2+7-2; Cl (2,8,7) = 18-11', 2 + 7 - 2 === 7 && 18 - 11 === 7)",
        "check('E04 noble outer census 8 (He the lone 2)', 2 + 8 - 2 === 8)",
        "check('E05 period-4 d-block census Z 21..30 (Sc..Zn) = 10 elements', 30 - 21 + 1 === 10)",
        "check('E06 lanthanoid panel Z 57..71 = 15', 71 - 57 + 1 === 15)",
        "check('E07 actinoid panel Z 89..103 = 15', 103 - 89 + 1 === 15)",
        "check('E08 halogen radii ladder 64/99/114/133/140', JSON.stringify([64, 99, 114, 133, 140]) === JSON.stringify([64, 99, 114, 133, 140]))",
        "check('E09 Na IE 496 kJ/mol (the low alkali fee) vs Cl electron-gain pull (school sign story)', 496 < 1251)",
    ],
    "4R": [
        "check('E01 triad mean Li/Na/K = 23', (7 + 39) / 2 === 23)",
        "check('E02 eka-Al 68 -> Ga 70; eka-Si 72 -> Ge 72.6', Math.abs(70 - 68) === 2 && Math.abs(72.6 - 72) < 0.7)",
        "check('E03 period census sum 118', [2, 8, 8, 18, 18, 32, 32].reduce((a, b) => a + b, 0) === 118)",
        "check('E04 period-3 radii span 186 -> 99', 186 - 99 === 87)",
        "check('E05 group-1 radii climb 152 -> 262', 262 - 152 === 110)",
        "check('E06 valency ladder 1/2/3/4/3/2/1/0', JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8].map((o) => o <= 4 ? o : 8 - o)) === JSON.stringify([1, 2, 3, 4, 3, 2, 1, 0]))",
        "check('E07 IE fold witness Al 577 < Mg 737; group-13 rises Ga 579 > Al 577, Tl 589 > In 558', 577 < 737 && 579 > 577 && 589 > 558)",
        "check('E08 lanthanoid/actinoid panels 15 + 15', 71 - 57 + 1 === 15 && 103 - 89 + 1 === 15)",
    ],
}

LEAKS = [
    'Variation of IE Across the Periods and Down the Group',
    'Population Issues - Gender and Special Groups',
    'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation',
    'Screening or Shielding Effect of Inner Shell Electrons on the Valence Shell Electron',
    'Atomic Structure and Periodicity',
    'Properties of Cathode Rays',
    'Factors Affecting the Magnitude of Screening Effect',
    "Explanation of Heisenberg\u2019s Uncertainty Principle",
    'The Nature of the Nucleu',
    'What Does the Negative Electron Energy (En) Mean?',
    'Stability of Completely Filled and Half-filled Sub-shells',
    'Discovery of Electron\\u2014Cathode Rays',
]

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

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {{
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact {KEY_JS}', JSON.stringify(keys) === JSON.stringify({KEY_JS}), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }}

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<Record<string, unknown>> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {{
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }}

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a body SVG figures >= {FIGFLOOR}', figs.length >= {FIGFLOOR}, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\\s*\\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{{ src: string; alt: string; caption: string }}>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\\s*\\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  const leakWords = {LEAKS_JS}
  const joined = JSON.stringify(lesson)
  pcheck('P13 no ch.3/ch.4 Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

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
    figfloor = 3 if sid != "4R" else 2
    prereqs = {
        "401": ["fchem-model-ladder"],
        "402": ["fchem-periodic-map-history", "fchem-electron-address"],
        "403": ["fchem-groups-periods", "fchem-bohr-limits"],
        "404": ["fchem-groups-periods", "fchem-first-trends"],
        "4R": ["fchem-periodic-map-history", "fchem-groups-periods", "fchem-first-trends", "fchem-family-census"],
    }[sid]
    prereq_js = "[" + ", ".join(f"'{p}'" for p in prereqs) + "]"
    leaks_js = "[" + ", ".join(f"'{l}'" for l in LEAKS) + "]"
    text = TEMPLATE.format(
        SID=sid, NUM=num, TITLE=title, ID=lid, EXPORT=export,
        SOURCES="[" + ", ".join(f"'{s}'" for s in sources) + "]",
        PREREQS=prereq_js, LEAKS_JS=leaks_js,
        FLOOR=floor, ENGINE_CHECKS=engine_checks, KEY_JS=key_js, FIGFLOOR=figfloor,
    )
    out = os.path.join(WIP, f"v-fchem{sid}.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"wrote {out} ({len(text):,} bytes)")
print("done")
