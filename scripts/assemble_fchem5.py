#!/usr/bin/env python3
"""assemble_fchem5.py — the CHEMISTRY LANE RUN 12 assembler for the LockIn Library.

CLOSES FOUNDATION-CHEMISTRY chapter 5 'Chemical Bonding at First Pass' COMPLETE:
builds ch-05.ts from the six wip parts (all six harnesses green: v-fchem501
9/9+25/25, v-fchem502 9/9+25/25, v-fchem503 9/9+25/25, v-fchem504 9/9+25/25,
v-fchem505 9/9+25/25, v-fchem5R 8/8+25/25), builds scripts/verify-book-fchem5.ts
(ENGINES x6 + PASS-THROUGH x6 + the CLOSED 6-of-6 Z census), swaps book.ts's
planned ch.5 object for the shipped chapter5, and folds the plannedLessons block
out.

  JOB 1  build src/.../foundation-chemistry/ch-05.ts  (6 lessons + chapter export)
  JOB 2  build scripts/verify-book-fchem5.ts          (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter5 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fchem5.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
FCHEM = os.path.join(ROOT, "src/data/library/books/chemistry/foundation-chemistry")
WIP = os.path.join(ROOT, "docs/research/fchem-ch05-wip")
CH05 = os.path.join(FCHEM, "ch-05.ts")
BOOK = os.path.join(FCHEM, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fchem5.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fchem501.ts", "part-fchem502.ts", "part-fchem503.ts",
         "part-fchem504.ts", "part-fchem505.ts", "part-fchem5R.ts"]
LESSONS = ["lessonFchem501", "lessonFchem502", "lessonFchem503",
           "lessonFchem504", "lessonFchem505", "lessonFchem5R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "Why atoms bond \u2014 the octet as the working rule with its honest exceptions; "
    "the ionic dress with lattice arithmetic and the Born\u2011Haber audit; the covalent "
    "ledger of shared pairs drawn dot by dot; the metallic sea and its alloys; and "
    "hydrogen\u2019s weak glue priced through the water anomaly."
)

LEAK_FRAGMENTS = [
    "Concept of Hybridisation",
]

RASTERS = [
    "fchem-5-1-lewis.webp",
    "fchem-5-2-halite.webp",
    "fchem-5-3-diamond.webp",
    "fchem-5-4-copper.webp",
    "fchem-5-5-strider.webp",
    "fchem-5R-specimens.webp",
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
 * Foundation Chemistry — chapter 5 "Chemical Bonding at First Pass"
 * (OPENED by the CHEMISTRY LANE RUN 10 swarm, banked seat-by-seat across
 * RUNS 10-11, and CLOSED COMPLETE by the CHEMISTRY LANE RUN 12, 2026-12-12 —
 * the 05:35 IST fire; the whole chapter as a six-seat swarm, one lesson per
 * seat, helper families C/D/E/F/G/H disjoint).
 *
 * The six seats: 5.1 'The Octet Rule' (fchem501 — 9/9 + 25/25, 6,674 words);
 * 5.2 'The Ionic Dress' (fchem502 — 9/9 + 25/25, 6,202 words, orchestrator-
 * written per the second-empty-death sanction in RUN 11, floor-expanded at
 * source in RUN 12); 5.3 'The Covalent Ledger' (fchem503 — 9/9 + 25/25,
 * 7,561 words); 5.4 'Metallic Bonding' (fchem504 — 9/9 + 25/25, 6,103 words,
 * orchestrator-written, floor-expanded); 5.5 'Hydrogen's Weak Glue'
 * (fchem505 — 9/9 + 25/25, 6,027 words, orchestrator-written, floor-expanded);
 * 5.R 'Unit 5 Completion Review' (fchem5R — 8/8 + 25/25, 4,795 words) —
 * ~37,400 chapter words.
 *
 * THE PIN REGISTER: docs/research/fchem-ch05-wip (pin_check_fchem5.py 81/81
 * ALL GREEN before any prose; the six seat harnesses v-fchem501..5R all
 * ENGINE + PINS green). THE RASTER REGISTER: six instrument-mixed rasters —
 * the Lewis portrait is an instrument-(c) real photograph (Science History
 * Institute's The Chemists' Club credit), the five scenes are instrument-(b)
 * z-ai generations (the generation wall BROKEN this run after three runs of
 * 401/429) — every one cleared the NO-WATERMARK GATE by native-resolution
 * inspection + corner zooms; provenance + prompts in SOURCE_LOG.md.
 * Engine law held: verify-first, every engine green before assembly. The
 * assembler keeps each seat's prefixed helpers (fcC/fcD/fcE/fcF/fcG/fcH —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts. Ch.5's plannedLessons block was trimmed at the chapter open
 * (the RUN 10 step-(a) bank commit): the five spine titles fold as the
 * written lessons 5.1-5.5 and 5.R completes the unit.
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'bonding-first-pass',
  title: 'Chemical Bonding at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFchem501, lessonFchem502, lessonFchem503, lessonFchem504, lessonFchem505, lessonFchem5R],
}
""" % CHAPTER_SUMMARY


def build_ch05() -> str:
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

VERIFY_SRC = r"""import { chapter1 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-01'
import { chapter2 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-02'
import { chapter3 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-03'
import { chapter4 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-04'
import { chapter5 } from '../src/data/library/books/chemistry/foundation-chemistry/ch-05'
import { lessonFchem501, lessonFchem502, lessonFchem503, lessonFchem504, lessonFchem505, lessonFchem5R } from '../src/data/library/books/chemistry/foundation-chemistry/ch-05'
import { foundationChemistry } from '../src/data/library/books/chemistry/foundation-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fchem5.ts — the chapter verifier for FOUNDATION CHEMISTRY
 * (book #1 of the Chemistry shelf), chapter 5 "Chemical Bonding at First
 * Pass" — CLOSED COMPLETE 6 of 6 (fchem501/502/503/504/505/5R; opened by the
 * RUN 10 swarm, banked across RUNS 10-11, closed by the CHEMISTRY LANE RUN 12,
 * 2026-12-12).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0):
 *              v-fchem501 9/9 + 25/25 · v-fchem502 9/9 + 25/25 ·
 *              v-fchem503 9/9 + 25/25 · v-fchem504 9/9 + 25/25 ·
 *              v-fchem505 9/9 + 25/25 · v-fchem5R 8/8 + 25/25
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census — the honest 6-of-6 shape, the
 *              book.ts integration, the whole-library no-collision laws,
 *              the raster gate (6 instrument-mixed images on disk under
 *              public/figures/foundation-chemistry/).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fchem5.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fchem-ch05-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/chemistry/foundation-chemistry/ch-05.ts`
const FIGDIR = `${HERE}/../public/figures/foundation-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-fchem501 (ENGINE 9 + PINS 25)', 'v-fchem501.ts', 34],
    ['E2 v-fchem502 (ENGINE 9 + PINS 25)', 'v-fchem502.ts', 34],
    ['E3 v-fchem503 (ENGINE 9 + PINS 25)', 'v-fchem503.ts', 34],
    ['E4 v-fchem504 (ENGINE 9 + PINS 25)', 'v-fchem504.ts', 34],
    ['E5 v-fchem505 (ENGINE 9 + PINS 25)', 'v-fchem505.ts', 34],
    ['E6 v-fchem5R (ENGINE 8 + PINS 25)', 'v-fchem5R.ts', 33],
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
    ['PT1 lessonFchem501 shipped == part-fchem501', lessonFchem501, (await import(`${WIP}/part-fchem501.js`)).lessonFchem501],
    ['PT2 lessonFchem502 shipped == part-fchem502', lessonFchem502, (await import(`${WIP}/part-fchem502.js`)).lessonFchem502],
    ['PT3 lessonFchem503 shipped == part-fchem503', lessonFchem503, (await import(`${WIP}/part-fchem503.js`)).lessonFchem503],
    ['PT4 lessonFchem504 shipped == part-fchem504', lessonFchem504, (await import(`${WIP}/part-fchem504.js`)).lessonFchem504],
    ['PT5 lessonFchem505 shipped == part-fchem505', lessonFchem505, (await import(`${WIP}/part-fchem505.js`)).lessonFchem505],
    ['PT6 lessonFchem5R shipped == part-fchem5R', lessonFchem5R, (await import(`${WIP}/part-fchem5R.js`)).lessonFchem5R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFchem501, lessonFchem502, lessonFchem503, lessonFchem504, lessonFchem505, lessonFchem5R]
  const ids = ['fchem-octet-rule', 'fchem-ionic-dress', 'fchem-covalent-ledger', 'fchem-metallic-sea', 'fchem-hydrogen-glue', 'fchem-unit-5-review']
  const numbers = ['5.1', '5.2', '5.3', '5.4', '5.5', '5.R']
  const titles = ['The Octet Rule', 'The Ionic Dress', 'The Covalent Ledger', 'Metallic Bonding', 'Hydrogen\u2019s Weak Glue', 'Unit 5 Completion Review']

  chk('Z01 chapter 5 shape: number/slug/title/status',
    chapter5.number === 5 && chapter5.slug === 'bonding-first-pass' &&
    chapter5.title === 'Chemical Bonding at First Pass' && chapter5.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter5.lessons.length === 6 && !chapter5.plannedLessons)

  const leakLines = ['Concept of Hybridisation']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line}' absent from ch-05.ts`, !chSrc.includes(line))
  }
  // book.ts still carries the planned chapters 6-10 with their raw TOC pools; only
  // trim-documentation comments name leak lines there — the SHIPPED chapter must be clean.
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 5 remaining planned chapters in book.ts (6-10)', plannedCount === 5, `${plannedCount}`)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the fchem- prefix', ids.every((id) => id.startsWith('fchem-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 4500]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 34000', words.reduce((a, b) => a + b, 0) >= 34000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 2, 0, 3, 0], [2, 3, 1, 2, 0], [0, 2, 0, 1, 3], [3, 0, 0, 2, 1], [1, 1, 3, 0, 2], [0, 2, 3, 2, 1]]),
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

  const bodyFigs = [3, 2, 3, 4, 3, 2]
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
        chk(`Z07r.${i + 1} raster src under /figures/foundation-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/foundation-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fchem-5-1-lewis.webp', 'fchem-5-2-halite.webp', 'fchem-5-3-diamond.webp', 'fchem-5-4-copper.webp', 'fchem-5-5-strider.webp', 'fchem-5R-specimens.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['5.1', ['fchem-family-census', 'fchem-first-trends']],
    ['5.2', ['fchem-octet-rule']],
    ['5.3', ['fchem-octet-rule']],
    ['5.4', ['fchem-ionic-dress']],
    ['5.5', ['fchem-covalent-ledger']],
    ['5.R', ['fchem-octet-rule', 'fchem-ionic-dress', 'fchem-covalent-ledger', 'fchem-metallic-sea', 'fchem-hydrogen-glue']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-chemistry')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
    ['ncert-class11-chem-bonding', 'jdlee-concise-inorganic'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'foundation-chemistry')[0]
  chk('Z10a book present with 10 chapters', book.chapters.length === 10)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ['fchem-the-classification', 'fchem-particulate-nature', 'fchem-pure-against-mixed', 'fchem-separation-census', 'fchem-properties-read', 'fchem-unit-1-review'].join())
  chk('Z10d book ch.2 complete with 7 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 7 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ['fchem-unit-discipline', 'fchem-combination-laws', 'fchem-mole-ledger', 'fchem-first-stoichiometry', 'fchem-concentration-ledger', 'fchem-reaction-census', 'fchem-unit-2-review'].join())
  chk('Z10e book ch.3 complete with 6 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ['fchem-model-ladder', 'fchem-bohr-spectrum', 'fchem-electron-address', 'fchem-isotopes-counted', 'fchem-bohr-limits', 'fchem-unit-3-review'].join())
  chk('Z10f book ch.4 complete with its 5 lessons in order',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 5 &&
    book.chapters[3].lessons.map((l) => l.id).join() === ['fchem-periodic-map-history', 'fchem-groups-periods', 'fchem-first-trends', 'fchem-family-census', 'fchem-unit-4-review'].join())
  chk('Z10g book ch.5 complete with our 6 lessons in order',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6 &&
    book.chapters[4].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10h chapters 6-10 still planned', book.chapters.slice(5).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six fchem-5 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-05.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-05.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const maskedEsc = chSrc.replace(/\$[^$]*\$/g, '')
  const lone = (maskedEsc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = maskedEsc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-05.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fchem5.py exists', existsSync(`${WIP}/pin_check_fchem5.py`))
  chk('Z14b assemble_fchem5.py exists', existsSync(`${HERE}/assemble_fchem5.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the six seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-05.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)
}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fchem5: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
"""


# --------------------------------------------------------------------- JOB 3

def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter5 } from './ch-05'" in text:
        print("JOB 3 book.ts already carries the shipped chapter5 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 5,\n    slug: 'bonding-first-pass',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.5 object not found in book.ts"
    text = text[: planned.start()] + "  chapter5,\n" + text[planned.end():]
    assert "import { chapter4 } from './ch-04'" in text
    text = text.replace("import { chapter4 } from './ch-04'",
                        "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'", 1)
    WRITE(BOOK, text)


def main() -> None:
    ch = build_ch05()
    WRITE(CH05, ch)
    print(f"JOB 1 ch-05.ts built: {len(ch)} chars")

    for frag in LEAK_FRAGMENTS:
        assert frag not in ch, f"LEAK in assembled chapter: {frag}"
    for r in RASTERS:
        assert os.path.exists(os.path.join(ROOT, "public/figures/foundation-chemistry", r)), f"missing raster {r}"
    masked = re.sub(r"\$[^$]*\$", "", ch)  # carets are LEGAL inside KaTeX spans
    caret_hits = masked.count("^")
    assert caret_hits == 0, f"{caret_hits} carets OUTSIDE KaTeX spans in assembled chapter"
    print("JOB 1b leak/raster/caret assertions green")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2 verify-book-fchem5.ts built: {len(VERIFY_SRC)} chars")

    swap_book()
    print("JOB 3 book.ts ch.5 swapped to the shipped chapter5")


if __name__ == "__main__":
    main()
