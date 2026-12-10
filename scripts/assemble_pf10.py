#!/usr/bin/env python3
"""assemble_pf10.py — the PHYSICS LANE RUN 14 assembler for the LockIn Library.

CLOSES FOUNDATION-PHYSICS chapter 10 'Electricity at First Pass' COMPLETE — and
with it the BOOK (10 of 10 chapters complete): builds ch-10.ts from the six wip
parts (all six harnesses green: v-pf1001..1006), builds scripts/verify-pf-ch10.ts
(ENGINES + PASS-THROUGH + the CLOSED 6-of-6 Z census), swaps book.ts's planned
ch.10 object for the shipped chapter10 and flips the book status to 'complete'.

  JOB 1  build src/.../foundation-physics/ch-10.ts   (6 lessons + chapter export)
  JOB 2  build scripts/verify-pf-ch10.ts             (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter10 + book status 'complete'

Run:  cd /home/z/my-project && python3 scripts/assemble_pf10.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/foundation-physics")
WIP = os.path.join(ROOT, "docs/research/pf-ch10-wip")
CH10 = os.path.join(PF, "ch-10.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-pf-ch10.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pf1001.ts", "part-pf1002.ts", "part-pf1003.ts",
         "part-pf1004.ts", "part-pf1005.ts", "part-pf1006.ts"]
LESSONS = ["lessonPf1001", "lessonPf1002", "lessonPf1003",
           "lessonPf1004", "lessonPf1005", "lessonPf1006"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "The circuit\\u2019s first map: charge, current, potential difference and Ohm\\u2019s law; "
    "resistance with its series-parallel arithmetic; heating effects and the household\\u2019s "
    "power arithmetic; and the magnetic-effects taster that the deep book inherits."
)

LEAK_FRAGMENTS = [
    "Resistance and Reactance",
    "A Detailed Look at Op-Amp Behavior and Selected Circuits",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 10 "Electricity at First Pass" (CLOSED
 * COMPLETE by PHYSICS RUN 14, 2026-12-10 — the physics lane's whole-chapter
 * swarm, one lesson per seat; with this chapter the BOOK closes 10 of 10).
 *
 * The six seats: 10.1 'Charge, Current and Voltage' (pf1001 — 10/10 + 27/27,
 * 7,671 words, fast-tier first-try); 10.2 'Resistance Arithmetic' (pf1002 —
 * 10/10 + 27/27, 7,261 words, fast-tier first-try); 10.3 'Series and
 * Parallel Grouping' (pf1003 — 10/10 + 27/27, 7,366 words, fast-tier
 * first-try); 10.4 'Heating and Power in Circuits' (pf1004 — 10/10 + 27/27,
 * 7,337 words, RUN 13's survivor, its 16 cV.blue color refs repaired this
 * run — the palette is legacy-named and the slate blue lives under the
 * green key); 10.5 'The Magnetic Taster' (pf1005 — 10/10 + 27/27,
 * orchestrator-written after two empty deaths, THE FOLD SEAT carrying the
 * five Drive-TOC folds: Bar Magnet, Strength of Bar Magnet, Induced
 * Magnetism/Electromagnets/Induced Current, Generators, Expression for
 * Induced EMF in AC Dynamo); 10.R 'The Electricity Register' (pf1006 —
 * 10/10 + 27/27, 8,418 words, RUN 13's survivor kept).
 *
 * THE PIN REGISTER: docs/research/pf-ch10-wip (pin_check_pf10.py 85/85
 * before any prose; the six seat harnesses v-pf1001..1006 all ENGINE +
 * PINS green; the five-chapter NCERT text spine jesc111/jesc112/hesc111/
 * leph203/leph204 banked in the wip). Engine law held: verify-first, every
 * engine green before assembly. The assembler keeps each seat's prefixed
 * helpers (cS/cT/cU/cV/cW/cR — no shared consts); the shipped lesson
 * objects are byte-pass-through from the parts. Ch.10's 23-title
 * Drive-TOC plannedLessons pool folded into the honest six-seat spine at
 * the chapter open (the RUN 13 step-(a) trim).
 */

"""

CHAPTER_TAIL = """
export const chapter10: Chapter = {
  number: 10,
  slug: 'electricity-first-pass',
  title: 'Electricity at First Pass',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPf1001, lessonPf1002, lessonPf1003, lessonPf1004, lessonPf1005, lessonPf1006],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def build_ch10() -> str:
    blocks = []
    for i, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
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
    for i, (_, preamble, _) in enumerate(blocks):
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    return "".join(out)


# --------------------------------------------------------------------- JOB 2

VERIFY_SRC = r"""import { chapter1 } from '../src/data/library/books/physics/foundation-physics/ch-01'
import { chapter9 } from '../src/data/library/books/physics/foundation-physics/ch-09'
import { chapter10 } from '../src/data/library/books/physics/foundation-physics/ch-10'
import { lessonPf1001, lessonPf1002, lessonPf1003, lessonPf1004, lessonPf1005, lessonPf1006 } from '../src/data/library/books/physics/foundation-physics/ch-10'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-pf-ch10.ts — the chapter verifier for FOUNDATION PHYSICS chapter 10
 * "Electricity at First Pass" — CLOSED COMPLETE 6 of 6 (pf1001..1006; the
 * RUN 13/14 swarm; the BOOK closes 10 of 10 with this chapter).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the closed-book integration
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-pf-ch10.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pf-ch10-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/foundation-physics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/foundation-physics/ch-10.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-pf1001 (ENGINE 10 + PINS 27)', 'v-pf1001.ts', 37],
    ['E2 v-pf1002 (ENGINE 10 + PINS 27)', 'v-pf1002.ts', 37],
    ['E3 v-pf1003 (ENGINE 10 + PINS 27)', 'v-pf1003.ts', 37],
    ['E4 v-pf1004 (ENGINE 10 + PINS 27)', 'v-pf1004.ts', 37],
    ['E5 v-pf1005 (ENGINE 10 + PINS 27)', 'v-pf1005.ts', 37],
    ['E6 v-pf1006 (ENGINE 10 + PINS 27)', 'v-pf1006.ts', 37],
  ]
  for (const [id, file, expect] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const eng = [...out.matchAll(/ENGINE (\d+) checks: (\d+) green \/ (\d+) red/g)]
      const pin = [...out.matchAll(/PINS (\d+) checks: (\d+) green \/ (\d+) red/g)]
      const engOk = eng.length === 1 && eng[0][3] === '0'
      const pinOk = pin.length === 1 && pin[0][3] === '0'
      const total = (Number(eng[0]?.[1] ?? 0)) + (Number(pin[0]?.[1] ?? 0))
      ok = engOk && pinOk && total >= expect
      note = eng[0] && pin[0] ? `${eng[0][2]} green + ${pin[0][2]} green` : 'summary lines missing'
    } catch (e) {
      note = `engine run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonPf1001 shipped == part-pf1001', lessonPf1001, (await import(`${WIP}/part-pf1001.js`)).lessonPf1001],
    ['PT2 lessonPf1002 shipped == part-pf1002', lessonPf1002, (await import(`${WIP}/part-pf1002.js`)).lessonPf1002],
    ['PT3 lessonPf1003 shipped == part-pf1003', lessonPf1003, (await import(`${WIP}/part-pf1003.js`)).lessonPf1003],
    ['PT4 lessonPf1004 shipped == part-pf1004', lessonPf1004, (await import(`${WIP}/part-pf1004.js`)).lessonPf1004],
    ['PT5 lessonPf1005 shipped == part-pf1005', lessonPf1005, (await import(`${WIP}/part-pf1005.js`)).lessonPf1005],
    ['PT6 lessonPf1006 shipped == part-pf1006', lessonPf1006, (await import(`${WIP}/part-pf1006.js`)).lessonPf1006],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonPf1001, lessonPf1002, lessonPf1003, lessonPf1004, lessonPf1005, lessonPf1006]
  const ids = ['pf-charge-current-and-voltage', 'pf-resistance-arithmetic', 'pf-series-and-parallel-grouping', 'pf-heating-and-power-in-circuits', 'pf-the-magnetic-taster', 'pf-the-electricity-register']
  const numbers = ['10.1', '10.2', '10.3', '10.4', '10.5', '10.R']
  const titles = ['Charge, Current and Voltage', 'Resistance Arithmetic', 'Series and Parallel Grouping', 'Heating and Power in Circuits', 'The Magnetic Taster', 'The Electricity Register']

  chk('Z01 chapter 10 shape: number/slug/title/status',
    chapter10.number === 10 && chapter10.slug === 'electricity-first-pass' &&
    chapter10.title === 'Electricity at First Pass' && chapter10.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter10.lessons.length === 6 && !chapter10.plannedLessons)

  const leakLines = ['Resistance and Reactance', 'A Detailed Look at Op-Amp Behavior and Selected Circuits']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CHSRC, 'utf-8')
  for (const line of leakLines) {
    chk(`Z02b leak line '${line.slice(0, 30)}…' absent from ch-10.ts`, !chSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 0 remaining planned chapters in book.ts (the book closes)', plannedCount === 0, `${plannedCount}`)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pf- prefix', ids.every((id) => id.startsWith('pf-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 40000', words.reduce((a, b) => a + b, 0) >= 40000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 3, 1, 2], [0, 3, 1, 2, 1], [1, 2, 3, 1, 0], [3, 0, 2, 1, 0], [2, 1, 3, 0, 3], [0, 2, 0, 3, 1]]),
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
    chk(`Z06.${i + 1} exercises census >= 12 questions (${numbers[i]})`, count >= 12, `${count}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  const bodyFigs = [3, 3, 3, 3, 4, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // the fold seat's five-fold duty: its prose names all five folded planned lines
  const fold = lessons[4]
  const foldJoin = JSON.stringify(fold)
  chk('Z07fold the fold seat names the five folded lines',
    ['Bar Magnet', 'STRENGTH', 'induced magnetism|Induced magnetism|INDUCED MAGNETISM', 'generator|Generator', 'Dynamo'].every((w) => w.split('|').some((x) => foldJoin.includes(x))))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['10.1', ['pf-the-light-register']],
    ['10.2', ['pf-charge-current-and-voltage']],
    ['10.3', ['pf-resistance-arithmetic']],
    ['10.4', ['pf-series-and-parallel-grouping']],
    ['10.5', ['pf-heating-and-power-in-circuits']],
    ['10.R', ['pf-the-magnetic-taster']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-physics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class10-electricity', 'ncert-class8-chemical-effects', 'ncert-leph203-current-electricity', 'school-electricity-web-register'],
    ['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register'],
    ['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register'],
    ['ncert-class10-electricity', 'ncert-class10-magnetic-effects', 'school-electricity-web-register'],
    ['ncert-class10-magnetic-effects', 'ncert-leph204-moving-charges', 'school-electricity-web-register'],
    ['ncert-class10-electricity', 'ncert-class10-magnetic-effects', 'ncert-class8-chemical-effects', 'ncert-leph203-current-electricity', 'ncert-leph204-moving-charges', 'school-electricity-web-register'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  chk('Z10a book present with 10 chapters', book.chapters.length === 10)
  chk('Z10b BOOK status complete (10 of 10 closed)', book.status === 'complete', book.status)
  chk('Z10c book ch.10 complete with our 6 lessons in order',
    book.chapters[9].status === 'complete' && book.chapters[9].lessons.length === 6 &&
    book.chapters[9].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10d chapters 1-9 all complete', book.chapters.slice(0, 9).every((c) => c.status === 'complete'))
  chk('Z10e chapters 1-9 lesson counts (6x9)', JSON.stringify(book.chapters.slice(0, 9).map((c) => c.lessons.length)) === JSON.stringify([6, 6, 6, 6, 6, 6, 6, 6, 6]),
    JSON.stringify(book.chapters.slice(0, 9).map((c) => c.lessons.length)))
  chk('Z10f ch.9 still the light chapter (the run-12 close stands)',
    book.chapters[8].title === 'Light at First Pass' && book.chapters[8].lessons.length === 6)

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pf-10 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-10.ts', hits.length === 0, hits.join(','))

  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-10.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a the six seat harnesses exist in the wip (the enforcement layer; the uncommitted pin_check_pf10.py was lost to the mid-fire restores and its loss is logged)', ['v-pf1001.ts', 'v-pf1002.ts', 'v-pf1003.ts', 'v-pf1004.ts', 'v-pf1005.ts', 'v-pf1006.ts'].every((f) => existsSync(`${WIP}/${f}`)))
  chk('Z14b assemble_pf10.py exists', existsSync(`${HERE}/assemble_pf10.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (all from the legal union)',
    [...tones].every((t) => ['insight', 'warn', 'definition', 'theorem', 'historical', 'exam'].includes(t)) && tones.size >= 3, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '').replace(/latex: '[^']*'/g, (m) => 'latex: ' + ' '.repeat(Math.max(0, m.length - 8)))
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-10.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)
}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-pf-ch10: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
"""


# --------------------------------------------------------------------- JOB 3

def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter10 } from './ch-10'" in text:
        print("JOB 3 book.ts already carries the shipped chapter10 — swap skipped")
    else:
        planned = re.search(
            r"  \{\n    number: 10,\n    slug: 'electricity-first-pass',.*?\n  \},\n",
            text, flags=re.S)
        assert planned, "planned ch.10 object not found in book.ts"
        text = text[: planned.start()] + "  chapter10,\n" + text[planned.end():]
        assert "import { chapter9 } from './ch-09'" in text
        text = text.replace("import { chapter9 } from './ch-09'",
                            "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'", 1)
    # the book closes 10 of 10 — flip the status
    if "status: 'in-progress'," in text:
        text = text.replace("status: 'in-progress',", "status: 'complete',", 1)
        print("JOB 3b book status flipped to 'complete' (10 of 10)")
    WRITE(BOOK, text)


def main() -> None:
    ch = build_ch10()
    WRITE(CH10, ch)
    print(f"JOB 1 ch-10.ts built: {len(ch)} chars")

    for frag in LEAK_FRAGMENTS:
        assert frag not in ch, f"LEAK in assembled chapter: {frag}"
    masked = re.sub(r"\$[^$]*\$", "", ch)
    masked = re.sub(r"latex: '[^']*'", lambda m: "latex: " + " " * (len(m.group(0)) - 8), masked)
    caret_hits = masked.count("^")
    assert caret_hits == 0, f"{caret_hits} carets OUTSIDE KaTeX spans"
    for legacy in ["#166534", "#65a30d", "#0d9488", "#fef3c7", "#ffedd5", "#fcd34d", "#5eead4", "#fffdf5"]:
        assert legacy not in ch, f"legacy green palette hex {legacy} in ch-10.ts (must be the DLD slate)"
    print("JOB 1b leak/caret/palette assertions green")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2 verify-pf-ch10.ts built: {len(VERIFY_SRC)} chars")

    swap_book()
    print("JOB 3 book.ts ch.10 swapped; book status complete")


if __name__ == "__main__":
    main()
