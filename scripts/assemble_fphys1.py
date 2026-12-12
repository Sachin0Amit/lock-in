#!/usr/bin/env python3
"""assemble_fphys1.py — the CHEMISTRY LANE RUN 13 assembler for the LockIn Library.

OPENS AND CLOSES PHYSICAL-CHEMISTRY chapter 1 'Chemical Thermodynamics' COMPLETE:
builds ch-01.ts from the six wip parts (all six harnesses green: v-fphys101
26/26+39/39, v-fphys102 24/24+28/28, v-fphys103 20/20+29/29, v-fphys104 25/25+36/36,
v-fphys105 24/24+35/35, v-fphys1R 31/31+32/32), builds scripts/verify-book-fphys1.ts
(ENGINES x6 + PASS-THROUGH x6 + the CLOSED 6-of-6 Z census), swaps book.ts's
planned ch.1 object for the shipped chapter1, folds the plannedLessons block out,
and flips the book STATUS header PLANNED -> IN-PROGRESS.

  JOB 1  build src/.../physical-chemistry/ch-01.ts     (6 lessons + chapter export)
  JOB 2  build scripts/verify-book-fphys1.ts           (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter1 + STATUS refresh + trim note

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys1.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch01-wip")
CH01 = os.path.join(FPHYS, "ch-01.ts")
BOOK = os.path.join(FPHYS, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fphys1.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fphys101.ts", "part-fphys102.ts", "part-fphys103.ts",
         "part-fphys104.ts", "part-fphys105.ts", "part-fphys1R.ts"]
LESSONS = ["lessonFphys101", "lessonFphys102", "lessonFphys103",
           "lessonFphys104", "lessonFphys105", "lessonFphys1R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "The first law\u2019s chemistry dress \u2014 the U/q/w ledger with its piston "
    "signatures and the \u0394H\u2013\u0394U bridge; Hess\u2019s path-independent craft "
    "worked through formation and combustion cycles; entropy as the direction "
    "bookkeeper with the phase and reaction censuses; Gibbs energy as the "
    "spontaneity engine with the limestone flip and the K bridge; and the "
    "heat-capacity register that sizes every heat in the first place."
)

LEAK_FRAGMENTS = [
    "Reactivity 1.1 Measuring Enthalpy Change",
]

RASTERS = [
    "fphys-1-1-steam.webp",
    "fphys-1-2-mountain.webp",
    "fphys-1-3-inkdrop.webp",
    "fphys-1-4-rust.webp",
    "fphys-1-5-calorimeter.webp",
    "fphys-1R-tea.webp",
]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 1 "Chemical Thermodynamics"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 13, 2026-12-13 —
 * the 23:35 IST fire; the whole chapter as a six-seat swarm, one lesson per
 * seat, helper families A/B/C/D/E/R disjoint).
 *
 * The six seats: 1.1 'The Enthalpy Ledger' (fphys101 — 26/26 + 39/39, 7,438
 * words); 1.2 'Hess's Craft' (fphys102 — 24/24 + 28/28, 7,243 words; its
 * agent caught the orchestrator's own benzene sign slip pre-prose — engine
 * wins, ΔfH(C6H6,l) = +48.51 kJ/mol endothermic); 1.3 'Entropy's Direction'
 * (fphys103 — 20/20 + 29/29, 7,623 words); 1.4 'The Gibbs Engine' (fphys104
 * — 25/25 + 36/36, 6,555 words); 1.5 'Thermochemistry: Heat Capacities and
 * Reaction Enthalpies' (fphys105 — 24/24 + 35/35, 9,010 words); 1.R 'Unit 1
 * Completion Review' (fphys1R — 31/31 + 32/32, 5,552 words).
 *
 * THE PIN REGISTER: docs/research/fphys-ch01-wip (pin_check_fphys1.py 98/98
 * ALL GREEN before any prose; the six seat harnesses v-fphys101..1R all
 * ENGINE + PINS green — 349 checks total). THE GROUND: NCERT class 11 Unit 5
 * Thermodynamics (kech105, downloaded + pdftotext this run — the real-book
 * reference), cross-checked against the standard tables (LibreTexts standard
 * molar entropies; Lange's ΔfG° register; ethanol ΔcH and the O–H/O=O bond
 * enthalpies via web) — every source in SOURCE_LOG.md.
 * THE RASTER REGISTER: six instrument-(b) z-ai generations (the generation
 * path alive per the pointer), every one cleared the NO-WATERMARK GATE twice
 * (orchestrator native-resolution + corner-zoom composites; the z-ai vision
 * strict sweep 6/6 PASS). THE STEP-(a) TRIM: the planned ch.1 pool's two
 * leak lines (the bare one-word GATE-section line and the IB syllabus
 * artifact) were trimmed at the chapter open and are never named in this
 * file; the measuring-enthalpy-calorimetry content folds into 1.1 (section
 * 5) and 1.5 (section 2), the five real spine titles are the written
 * lessons 1.1-1.5, and 1.R completes the unit.
 * The assembler keeps each seat's prefixed helpers (fpA/fpB/fpC/fpD/fpE/fpR —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'thermochemical',
  title: 'Chemical Thermodynamics',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R],
}
""" % CHAPTER_SUMMARY


def build_ch01() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    return "".join(out)


# --------------------------------------------------------------------- JOB 2

VERIFY_SRC = r"""import { chapter1 } from '../src/data/library/books/chemistry/physical-chemistry/ch-01'
import { lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R } from '../src/data/library/books/chemistry/physical-chemistry/ch-01'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys1.ts — the chapter verifier for PHYSICAL CHEMISTRY
 * (book #2 of the Chemistry shelf), chapter 1 "Chemical Thermodynamics" —
 * CLOSED COMPLETE 6 of 6 (fphys101/102/103/104/105/1R; opened and closed by
 * the CHEMISTRY LANE RUN 13, 2026-12-13).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0):
 *              v-fphys101 26/26 + 39/39 · v-fphys102 24/24 + 28/28 ·
 *              v-fphys103 20/20 + 29/29 · v-fphys104 25/25 + 36/36 ·
 *              v-fphys105 24/24 + 35/35 · v-fphys1R 31/31 + 32/32
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 6-of-6 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (6 z-ai generations on disk under
 *              public/figures/physical-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys1.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch01-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-01.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fphys101 (ENGINE 26 + PINS 39)', 'v-fphys101.ts', 65],
    ['E2 v-fphys102 (ENGINE 24 + PINS 28)', 'v-fphys102.ts', 52],
    ['E3 v-fphys103 (ENGINE 20 + PINS 29)', 'v-fphys103.ts', 49],
    ['E4 v-fphys104 (ENGINE 25 + PINS 36)', 'v-fphys104.ts', 61],
    ['E5 v-fphys105 (ENGINE 24 + PINS 35)', 'v-fphys105.ts', 59],
    ['E6 v-fphys1R (ENGINE 31 + PINS 32)', 'v-fphys1R.ts', 63],
  ]
  for (const [id, file, expect] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const eng = [...out.matchAll(/ENGINE (\d+)\/(\d+)/g)]
      const pin = [...out.matchAll(/PINS (\d+)\/(\d+)/g)]
      const engOk = eng.length === 1 && eng[0][1] === eng[0][2]
      const pinOk = pin.length === 1 && pin[0][1] === pin[0][2]
      const total = (Number(eng[0]?.[2] ?? 0)) + (Number(pin[0]?.[2] ?? 0))
      ok = engOk && pinOk && total >= expect
      note = eng[0] && pin[0] ? `${eng[0][1]}/${eng[0][2]} + ${pin[0][1]}/${pin[0][2]}` : 'summary lines missing'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonFphys101 shipped == part-fphys101', lessonFphys101, (await import(`${WIP}/part-fphys101.js`)).lessonFphys101],
    ['PT2 lessonFphys102 shipped == part-fphys102', lessonFphys102, (await import(`${WIP}/part-fphys102.js`)).lessonFphys102],
    ['PT3 lessonFphys103 shipped == part-fphys103', lessonFphys103, (await import(`${WIP}/part-fphys103.js`)).lessonFphys103],
    ['PT4 lessonFphys104 shipped == part-fphys104', lessonFphys104, (await import(`${WIP}/part-fphys104.js`)).lessonFphys104],
    ['PT5 lessonFphys105 shipped == part-fphys105', lessonFphys105, (await import(`${WIP}/part-fphys105.js`)).lessonFphys105],
    ['PT6 lessonFphys1R shipped == part-fphys1R', lessonFphys1R, (await import(`${WIP}/part-fphys1R.js`)).lessonFphys1R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R]
  const ids = ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger', 'pchem-unit-1-review']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.R']
  const titles = ['The Enthalpy Ledger', 'Hess\u2019s Craft', 'Entropy\u2019s Direction', 'The Gibbs Engine', 'Thermochemistry: Heat Capacities and Reaction Enthalpies', 'Unit 1 Completion Review']

  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'thermochemical' &&
    chapter1.title === 'Chemical Thermodynamics' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)

  const leakLines = ['Reactivity 1.1 Measuring Enthalpy Change']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from ch-01.ts`, !chSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 11 remaining planned chapters in book.ts (2-12)', plannedCount === 11, `${plannedCount}`)
  chk('Z02e the bare leak line "Thermodynamics" absent from ch-01.ts as a standalone heading/title',
    !/"Thermodynamics"/.test(chSrc) && !/'Thermodynamics'/.test(chSrc))

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 4500]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 34000', words.reduce((a, b) => a + b, 0) >= 34000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[3, 0, 3, 1, 0], [1, 2, 2, 3, 1], [0, 3, 0, 3, 1], [2, 1, 0, 3, 0], [0, 3, 3, 1, 2], [3, 2, 3, 0, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all six quiz keys pairwise distinct', pairDistinct)

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = Object.fromEntries(sets.map((s) => [s.level, s.questions.length]))
    chk(`Z06.${i + 1} 6 exercises, sets L1/L3/L5 x 2 (${numbers[i]})`,
      count === 6 && JSON.stringify(levels) === JSON.stringify({ L1: 2, L3: 2, L5: 2 }), `${count} ${JSON.stringify(levels)}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  const bodyFigs = [3, 3, 3, 3, 3, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, raster ${imgs} >= 1, solution ${sol} >= 1`,
      body >= bodyFigs[i] && imgs >= 1 && sol >= 1, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fphys-1-1-steam.webp', 'fphys-1-2-mountain.webp', 'fphys-1-3-inkdrop.webp', 'fphys-1-4-rust.webp', 'fphys-1-5-calorimeter.webp', 'fphys-1R-tea.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['1.1', ['fchem-mole-ledger', 'fchem-octet-rule']],
    ['1.2', ['pchem-enthalpy-ledger', 'fchem-covalent-ledger']],
    ['1.3', ['pchem-enthalpy-ledger', 'fchem-particulate-nature']],
    ['1.4', ['pchem-hesss-craft', 'pchem-entropys-direction']],
    ['1.5', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['1.R', ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
    ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10d chapters 2-12 still planned', book.chapters.slice(1).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pchem-1 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-01.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const maskedEsc = chSrc.replace(/\$[^$]*\$/g, '')
  const lone = (maskedEsc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = maskedEsc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fphys1.py exists', existsSync(`${WIP}/pin_check_fphys1.py`))
  chk('Z14b assemble_fphys1.py exists', existsSync(`${HERE}/assemble_fphys1.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the six seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-01.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)
}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys1: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
"""


# --------------------------------------------------------------------- JOB 3

STATUS_NEW = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13) — ch.1 'Chemical
 * Thermodynamics' COMPLETE (6 written lessons — the RUN 13 six-seat swarm close, opened and
 * closed in the same fire). Lesson ids use the `pchem-` prefix (verified unused across all
 * existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter1 } from './ch-01'" in text:
        print("JOB 3 book.ts already carries the shipped chapter1 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 1,\n    slug: 'thermochemical',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.1 object not found in book.ts"
    text = text[: planned.start()] + "  chapter1,\n" + text[planned.end():]
    assert "import type { Book, Chapter } from '../../../types'" in text
    text = text.replace(
        "import type { Book, Chapter } from '../../../types'",
        "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'", 1)
    text = text.replace(
        " * STATUS: PLANNED (Chemistry full-shelf planning pass, 2026-11-16) — 12 chapters /\n * 252 planned lessons, zero written. Lesson ids will use the `pchem-` prefix\n * (verified unused across all existing lesson ids).",
        STATUS_NEW, 1)
    assert "IN-PROGRESS" in text, "STATUS refresh did not land"
    # the book-level status flips planned -> in-progress on the first close
    text = text.replace("  status: 'planned',\n  accent: ['#4ade80', '#166534'],",
                        "  status: 'in-progress',\n  accent: ['#4ade80', '#166534'],", 1)
    assert "status: 'in-progress',\n  accent: ['#4ade80', '#166534']," in text, "book status flip did not land"
    WRITE(BOOK, text)


def main() -> None:
    ch = build_ch01()
    WRITE(CH01, ch)
    print(f"JOB 1 ch-01.ts built: {len(ch)} chars")

    for frag in LEAK_FRAGMENTS:
        assert frag not in ch, f"LEAK in assembled chapter: {frag}"
    for r in RASTERS:
        assert os.path.exists(os.path.join(ROOT, "public/figures/physical-chemistry", r)), f"missing raster {r}"
    masked = re.sub(r"\$[^$]*\$", "", ch)  # carets are LEGAL inside KaTeX spans
    caret_hits = masked.count("^")
    assert caret_hits == 0, f"{caret_hits} carets OUTSIDE KaTeX spans in assembled chapter"
    print("JOB 1b leak/raster/caret assertions green")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2 verify-book-fphys1.ts built: {len(VERIFY_SRC)} chars")

    swap_book()
    print("JOB 3 book.ts ch.1 swapped to the shipped chapter1 + STATUS IN-PROGRESS")


if __name__ == "__main__":
    main()
