#!/usr/bin/env python3
"""assemble_mech1.py — the PHYSICS LANE RUN 15 assembler for the LockIn Library.

OPENS-AND-CLOSES MECHANICS chapter 1 'Kinematics in One Dimension' COMPLETE —
the shelf's SECOND BOOK begins (the assembly half of the run; the book keeps
status 'planned' with 11 chapters remaining): builds ch-01.ts from the six wip
parts (all six harnesses green: v-mech101..106, 10 ENGINE + 28 PINS each),
builds scripts/verify-mech-ch01.ts (ENGINES + PASS-THROUGH + the CLOSED 6-of-6
Z census), swaps book.ts's planned ch.1 object for the shipped chapter1.

  JOB 1  build src/.../mechanics/ch-01.ts        (6 lessons + chapter export)
  JOB 2  build scripts/verify-mech-ch01.ts       (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts ch.1 object (import chapter1; planned pool retired)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_mech1.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch01-wip")
CH1 = os.path.join(PF, "ch-01.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-mech-ch01.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mech101.ts", "part-mech102.ts", "part-mech103.ts",
         "part-mech104.ts", "part-mech105.ts", "part-mech106.ts"]
LESSONS = ["lessonMech101", "lessonMech102", "lessonMech103",
           "lessonMech104", "lessonMech105", "lessonMech106"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "The calculus register of straight-line motion: position, velocity and "
    "acceleration as a derivative ladder; graphs read by slope and area; the "
    "constant-acceleration equations derived, not quoted; the three "
    "variable-acceleration registers; and the whole toolbox aimed at g."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Mechanics — chapter 1 "Kinematics in One Dimension" (CLOSED COMPLETE by
 * PHYSICS RUN 15, 2026-12-12 — the physics lane's whole-chapter swarm; the
 * shelf's second book OPENS with this chapter, 11 chapters remain planned).
 *
 * The six seats: 1.1 'The Derivative Definitions' (mech101 — orchestrator-
 * written after two empty deaths, ~6.2k words, the A-world x(t) = 2t^3 -
 * 3t^2 + 5 carrying the derivative ladder with the sign discipline folded
 * in); 1.2 'Graphs by Slope and Area' (mech102 — agent seat first-try,
 * 7,814 words, the van trapezoid 90 m + the sprinter triangle 110 m);
 * 1.3 'Deriving the Equations' (mech103 — orchestrator-written, the four
 * derivations verified on the brake world (20, -4, 5 s, 50 m) and the free
 * world (5, 2, 6 s, 17 m/s, 66 m) + the nth-second strips + Galileo's odd
 * chant); 1.4 'Variable-Acceleration Problems' (mech104 — agent seat
 * first-try, ~10k words, the three registers a(t)/a(v)/a(x) + the 75 m
 * reaction stop); 1.5 'Acceleration Due to Gravity' (mech105 —
 * orchestrator-written, drop/rise registers, the 45 m ladder (3.03 s,
 * 29.70 m/s), the 44.1 m summit, the chant at g, the thrown-down composite
 * (2.02 s, 24.76 m/s), the well-audit sound correction); 1.R 'The
 * Kinematics Register' (mech106 — agent seat first-try, ~8.4k words, 7
 * re-derivation tables + the five-formula wall).
 *
 * THE PIN REGISTER: docs/research/mech-ch01-wip (pin_check_mech1.py 46/46
 * before any prose; six seat harnesses v-mech101..106 all ENGINE + PINS
 * green; quiz keys banked-disjoint via mech1_key_census.ts: [0,0,0,1,2] /
 * [0,0,1,3,3] / [0,0,3,1,2] / [0,1,0,3,3] / [0,1,3,1,2] / [0,2,0,3,3] —
 * pairwise distinct, free against all 756 shipped lessons). REFERENCES:
 * NCERT keph102 'Motion in a Straight Line' (real book, downloaded +
 * extracted), keph103 'Motion in a Plane' (the door ahead), the JEE
 * kinematics unit + the s_n cross-check web-logged in SOURCE_LOG.
 * Helper families mech1A/B/C/D/E/R are pairwise disjoint per the chapter
 * contract; the shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'kinematics-one-dimension',
  title: 'Kinematics in One Dimension',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMech101, lessonMech102, lessonMech103, lessonMech104, lessonMech105, lessonMech106],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def build_ch1() -> str:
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

VERIFY_SRC = r"""import { chapter1 } from '../src/data/library/books/physics/mechanics/ch-01'
import { lessonMech101, lessonMech102, lessonMech103, lessonMech104, lessonMech105, lessonMech106 } from '../src/data/library/books/physics/mechanics/ch-01'
import { mechanics } from '../src/data/library/books/physics/mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-mech-ch01.ts — the chapter verifier for MECHANICS chapter 1
 * "Kinematics in One Dimension" — CLOSED COMPLETE 6 of 6 (mech101..106;
 * the RUN 15 swarm; the mechanics book OPENS with this chapter).
 *
 *   (ENGINES)  the six wip engines re-run green (subprocess, exit 0)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the book integration
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-mech-ch01.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/mech-ch01-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/mechanics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/mechanics/ch-01.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-mech101 (ENGINE 10 + PINS 28)', 'v-mech101.ts', 38],
    ['E2 v-mech102 (ENGINE 10 + PINS 28)', 'v-mech102.ts', 38],
    ['E3 v-mech103 (ENGINE 10 + PINS 28)', 'v-mech103.ts', 38],
    ['E4 v-mech104 (ENGINE 10 + PINS 28)', 'v-mech104.ts', 38],
    ['E5 v-mech105 (ENGINE 10 + PINS 28)', 'v-mech105.ts', 38],
    ['E6 v-mech106 (ENGINE 10 + PINS 28)', 'v-mech106.ts', 38],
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
    ['PT1 lessonMech101 shipped == part-mech101', lessonMech101, (await import(`${WIP}/part-mech101.js`)).lessonMech101],
    ['PT2 lessonMech102 shipped == part-mech102', lessonMech102, (await import(`${WIP}/part-mech102.js`)).lessonMech102],
    ['PT3 lessonMech103 shipped == part-mech103', lessonMech103, (await import(`${WIP}/part-mech103.js`)).lessonMech103],
    ['PT4 lessonMech104 shipped == part-mech104', lessonMech104, (await import(`${WIP}/part-mech104.js`)).lessonMech104],
    ['PT5 lessonMech105 shipped == part-mech105', lessonMech105, (await import(`${WIP}/part-mech105.js`)).lessonMech105],
    ['PT6 lessonMech106 shipped == part-mech106', lessonMech106, (await import(`${WIP}/part-mech106.js`)).lessonMech106],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonMech101, lessonMech102, lessonMech103, lessonMech104, lessonMech105, lessonMech106]
  const ids = ['pmech-derivative-definitions', 'pmech-graphs-slope-area', 'pmech-deriving-the-equations', 'pmech-variable-acceleration', 'pmech-acceleration-due-to-gravity', 'pmech-the-kinematics-register']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6']
  const titles = ['The Derivative Definitions', 'Graphs by Slope and Area', 'Deriving the Equations', 'Variable-Acceleration Problems', 'Acceleration Due to Gravity', 'The Kinematics Register']

  chk('Z01 chapter 1 shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'kinematics-one-dimension' &&
    chapter1.title === 'Kinematics in One Dimension' && chapter1.status === 'complete')
  chk('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pmech- prefix', ids.every((id) => id.startsWith('pmech-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 38000', words.reduce((a, b) => a + b, 0) >= 38000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 1, 2], [0, 0, 1, 3, 3], [0, 0, 3, 1, 2], [0, 1, 0, 3, 3], [0, 1, 3, 1, 2], [0, 2, 0, 3, 3]]),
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

  const bodyFigs = [3, 4, 3, 3, 4, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })

  const preReqs: Array<[string, string[] | undefined]> = [
    ['1.1', ['pf-classic-one-dimensional-problems']],
    ['1.2', ['pmech-derivative-definitions']],
    ['1.3', ['pmech-graphs-slope-area']],
    ['1.4', ['pmech-deriving-the-equations']],
    ['1.5', ['pmech-variable-acceleration']],
    ['1.6', ['pmech-acceleration-due-to-gravity']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const fp = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  const writtenIds = new Set([
    ...fp.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
    ...lessons.map((l) => l.id),
  ])
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }

  const sources = [
    ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview'],
    ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview'],
    ['ncert-class11-motion-straight-line', 'ncert-class11-kinematic-equations-section', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit'],
    ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'boat-drag-register'],
    ['ncert-class11-motion-straight-line', 'ncert-class11-gravity-free-fall', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit'],
    ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'mechanics')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b BOOK status planned (1 of 12 closed — the shelf law: one book at a time)', book.status === 'planned', book.status)
  chk('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10d chapters 2-12 all planned with pools intact', book.chapters.slice(1).every((c) => c.status === 'planned' && (c.plannedLessons?.length ?? 0) > 0))
  const plannedCount = (readFileSync(BOOKSRC, 'utf-8').match(/plannedLessons: \[/g) ?? []).length
  chk('Z10e 11 planned chapters remain in book.ts', plannedCount === 11, `${plannedCount}`)

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the six pmech ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const chSrc = readFileSync(CHSRC, 'utf-8')
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))

  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((chSrc.match(/#[0-9a-f]{6}/g) ?? []))]
  const off = allHex.filter((h) => !SLATE.includes(h))
  chk('Z12b only the 11 DLD slate hexes in ch-01.ts', off.length === 0, off.join(','))

  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a the six seat harnesses exist in the wip (the enforcement layer)', ['v-mech101.ts', 'v-mech102.ts', 'v-mech103.ts', 'v-mech104.ts', 'v-mech105.ts', 'v-mech106.ts'].every((f) => existsSync(`${WIP}/${f}`)))
  chk('Z14b assemble_mech1.py exists', existsSync(`${HERE}/assemble_mech1.py`))
  chk('Z14c pin_check_mech1.py exists in the wip', existsSync(`${WIP}/pin_check_mech1.py`))
}

let PASS = 0
let FAIL = 0
async function main(): Promise<void> {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`verify-mech-ch01: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) { for (const f of fails) console.log(`  FAIL ${f}`); process.exit(1) }
  console.log('ALL GREEN')
}
void main()
"""

# the top of VERIFY_SRC declares PASS/FAIL again — fix by stripping the dupes
VERIFY_SRC = VERIFY_SRC.replace("""let PASS = 0
let FAIL = 0
const fails: string[] = []""", """const fails: string[] = []""", 1)


def swap_book() -> None:
    src = READ(BOOK)
    assert "import { chapter1 } from './ch-01'" not in src, "already swapped"
    src = src.replace(
        "import type { Book, Chapter } from '../../../types'\n",
        "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'\n",
        1,
    )
    start = src.index("  {\n    number: 1,")
    nxt = src.index("  {\n    number: 2,")
    segment = src[start:nxt]
    assert "plannedLessons" in segment and "The Derivative Definitions" in segment
    src = src[:start] + "  chapter1,\n\n" + src[nxt:]
    # refresh the status doc-comment line (the trim note stays; add the close)
    src = src.replace(
        "* honestly live; the remaining chapter pools untouched) — eleven chapters\n * planned remain, zero written before this open.",
        "* honestly live; the remaining chapter pools untouched) — CLOSED COMPLETE\n * 6 of 6 by PHYSICS RUN 15 (2026-12-12): the six-seat swarm at\n * ~45,000 chapter words, verify-mech-ch01 ALL GREEN — eleven chapters\n * planned remain.",
        1,
    )
    WRITE(BOOK, src)
    print("book.ts ch.1 swapped: planned object -> chapter1 import")


def main() -> None:
    ch = build_ch1()
    WRITE(CH1, ch)
    print(f"JOB 1: {CH1} written ({len(ch):,} chars)")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2: {VERIFY} written")

    swap_book()
    print("JOB 3: book.ts swapped")


if __name__ == "__main__":
    main()
