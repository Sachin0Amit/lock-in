#!/usr/bin/env python3
"""assemble_fphys2.py — the CHEMISTRY LANE RUN 14 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 2 'Thermodynamics Advanced (the fold)' COMPLETE:
builds ch-02.ts from the four wip parts (all four harnesses green: v-fphys201
65/65, v-fphys202 59/59, v-fphys203 59/59, v-fphys204 64/64), builds
scripts/verify-book-fphys2.ts (ENGINES x4 + PASS-THROUGH x4 + the CLOSED
4-of-4 Z census), swaps book.ts's planned ch.2 object for the shipped
chapter2, folds the plannedLessons block out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-02.ts     (4 lessons + chapter export)
  JOB 2  build scripts/verify-book-fphys2.ts           (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter2 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys2.py
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch02-wip")
CH02 = os.path.join(FPHYS, "ch-02.ts")
BOOK = os.path.join(FPHYS, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fphys2.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fphys201.ts", "part-fphys202.ts", "part-fphys203.ts", "part-fphys204.ts"]
LESSONS = ["lessonFphys201", "lessonFphys202", "lessonFphys203", "lessonFphys204"]

SEEN = set()

CHAPTER_SUMMARY = (
    "The graduate register of the thermodynamics fold \u2014 partial molar "
    "quantities measured by the method of intercepts and chained by "
    "Gibbs\u2013Duhem; the chemical potential as the transfer engine with its "
    "ideal-gas ladder and equal-\u03bc law; activity and activity coefficients "
    "as the honest ln-variables for real mixtures, priced down the "
    "Debye\u2013H\u00fcckel ladder; and the phase rule counting freedoms across "
    "water\u2019s and carbon dioxide\u2019s maps with the Clapeyron equation "
    "drawing every boundary\u2019s slope."
)

LEAK_LINE = "Fields of advanced difficulty releasable only via the annual"

RASTERS = [
    "fphys-2-1-mix.webp",
    "fphys-2-2-waterfall.webp",
    "fphys-2-3-still.webp",
    "fphys-2-4-dryice.webp",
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
 * Physical Chemistry — chapter 2 "Thermodynamics Advanced (the fold)"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 14, 2026-12-13 —
 * the 05:35 IST fire; the whole chapter as a four-seat swarm, one lesson per
 * seat, helper families G/H/I/J disjoint).
 *
 * The four seats: 2.1 'Partial Molar Quantities' (fphys201 — 65/65 checks,
 * 6,004 words; the DeVoe water-methanol register, the 193.1 cm³ witness,
 * Gibbs–Duhem, intercepts, the bartender 4.59 mL census, conventional ionic
 * volumes); 2.2 'The Chemical Potential' (fphys202 — 59/59, 6,128 words;
 * the fundamental equations, the ideal-gas ladder RT ln p rungs, the equal-μ
 * law, the drying witness −1.27 kJ/mol, the Gibbs–Duhem see-saw); 2.3
 * 'Activity Coefficients' (fphys203 — 59/59, 6,000 words; aA = pA/p*A,
 * γA = 1.089 witness, the Debye–Hückel ladder 0.964/0.922/0.889/0.769,
 * CaCl₂ 0.667, MgSO₄ 0.266, the ethanol–water azeotrope 95.63 wt% at
 * 78.2 °C); 2.4 'The Phase Rule' (fphys204 — 64/64, 6,035 words; F = 2 + C − P,
 * water 273.16 K / 611.657 Pa and 647.096 K / 22.064 MPa, the ice slope
 * −13.5 MPa/K, the Clausius–Clapeyron altitude ladder 70.9/81.3/94.8 °C,
 * CO₂ 216.58 K / 5.185 bar, the third-law close).
 *
 * THE PIN REGISTER: docs/research/fphys-ch02-wip (pin_check_fphys2.py
 * 99/99 ALL GREEN before any prose; the four seat harnesses v-fphys201..204
 * all green — 247 checks total). THE GROUND: DeVoe, Thermodynamics and
 * Chemistry (LibreTexts mirror, CC BY 4.0 — secs 9.2 / 8.4 / 13.1, the
 * graduate register) + NCERT class 11 Unit 5 Thermodynamics (kech105,
 * re-downloaded — the third-law register) + LibreTexts Physical Chemistry
 * 24.7 + Wikipedia data registers (triple/critical points, azeotrope) —
 * books AND internet both, every source in SOURCE_LOG.md.
 * THE RASTER REGISTER: four instrument-(b) z-ai generations, every one
 * cleared the NO-WATERMARK GATE twice (orchestrator corner-zoom composites
 * scripts/wm_composites_fphys2.py + the z-ai vision strict sweep 4/4 PASS).
 * THE STEP-(a) TRIM: the planned ch.2 pool's one leak line was trimmed at
 * the chapter open and is never named in this file; the four real spine
 * titles are the written lessons 2.1-2.4 (the chapter plan calls no unit
 * review; the third-law register rides 2.4's section 6 honestly).
 * THE SWARM NOTE: the four subagent launches died empty (5 empty-response
 * deaths, the RUN 16 wall class) — ORCHESTRATOR-WRITES per the
 * second-empty-death law carried all four seats to green, every number
 * through the pin register first.
 * The assembler keeps each seat's prefixed helpers (fpG/fpH/fpI/fpJ —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'thermodynamics-advanced',
  title: 'Thermodynamics Advanced (the fold)',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204],
}
""" % CHAPTER_SUMMARY


def build_ch02() -> str:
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


VERIFY_SRC = r"""import { chapter2 } from '../src/data/library/books/chemistry/physical-chemistry/ch-02'
import { lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204 } from '../src/data/library/books/chemistry/physical-chemistry/ch-02'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys2.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 2 "Thermodynamics Advanced (the fold)" — CLOSED COMPLETE 4 of 4
 * (fphys201/202/203/204; CHEMISTRY LANE RUN 14, 2026-12-13).
 *
 *   (ENGINES)  the four wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys201 65 · v-fphys202 59 · v-fphys203 59 · v-fphys204 64
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (4 z-ai generations on disk).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys2.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch02-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH02SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-02.ts`
const FIGDIR = `${HERE}/../public/figures/physical-chemistry`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string]> = [
    ['E1 v-fphys201', 'v-fphys201.ts'],
    ['E2 v-fphys202', 'v-fphys202.ts'],
    ['E3 v-fphys203', 'v-fphys203.ts'],
    ['E4 v-fphys204', 'v-fphys204.ts'],
  ]
  for (const [id, file] of seats) {
    let ok = false
    let note = ''
    try {
      const out = execFileSync('bun', ['run', `${WIP}/${file}`], {
        encoding: 'utf-8', timeout: 120_000, stdio: ['ignore', 'pipe', 'pipe'],
      })
      const total = out.match(/TOTAL: (\d+) pass, (\d+) fail/)
      ok = !!total && total[2] === '0'
      note = total ? `${total[1]} pass, ${total[2]} fail` : 'summary line missing'
    } catch (e) {
      note = `harness run failed: ${(e as Error).message.slice(0, 80)}`
    }
    chk(id, ok, note)
  }
}

async function runPassThrough(): Promise<void> {
  const pairs: Array<[string, object, object]> = [
    ['PT1 lessonFphys201 shipped == part', lessonFphys201, (await import(`${WIP}/part-fphys201.js`)).lessonFphys201],
    ['PT2 lessonFphys202 shipped == part', lessonFphys202, (await import(`${WIP}/part-fphys202.js`)).lessonFphys202],
    ['PT3 lessonFphys203 shipped == part', lessonFphys203, (await import(`${WIP}/part-fphys203.js`)).lessonFphys203],
    ['PT4 lessonFphys204 shipped == part', lessonFphys204, (await import(`${WIP}/part-fphys204.js`)).lessonFphys204],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204]
  const ids = ['pchem-partial-molar-quantities', 'pchem-chemical-potential', 'pchem-activity-coefficients', 'pchem-phase-rule']
  const numbers = ['2.1', '2.2', '2.3', '2.4']
  const titles = ['Partial Molar Quantities', 'The Chemical Potential', 'Activity Coefficients', 'The Phase Rule']

  chk('Z01 chapter 2 shape: number/slug/title/status',
    chapter2.number === 2 && chapter2.slug === 'thermodynamics-advanced' &&
    chapter2.title === 'Thermodynamics Advanced (the fold)' && chapter2.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter2.lessons.length === 4 && !chapter2.plannedLessons)

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH02SRC, 'utf-8')
  chk('Z02b leak line absent from ch-02.ts', !chSrc.includes(leakLine))
  chk('Z02c leak line absent from book.ts ch.2 pool (trimmed at the open)', !bookSrc.includes(leakLine))
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 10 remaining planned chapters in book.ts (3-12)', plannedCount === 10, `${plannedCount}`)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pchem- prefix', ids.every((id) => id.startsWith('pchem-')))

  const floors = [6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a four quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 2, 3, 3], [3, 0, 1, 3, 2], [1, 2, 3, 0, 3], [3, 1, 2, 2, 0]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all four quiz keys pairwise distinct', pairDistinct)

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

  const bodyFigs = [4, 4, 4, 4]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    const imgs = l.blocks.filter((b): b is Extract<typeof b, { kind: 'image' }> => b.kind === 'image').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, raster ${imgs} >= 1, solution ${sol} >= 2`,
      body >= bodyFigs[i] && imgs >= 1 && sol >= 2, `body ${body}, raster ${imgs}, sol ${sol}`)
    for (const b of l.blocks) {
      if (b.kind === 'image') {
        chk(`Z07r.${i + 1} raster src under /figures/physical-chemistry/ (${numbers[i]})`,
          b.src.startsWith('/figures/physical-chemistry/') && b.alt.length >= 30 && b.caption.length >= 20, b.src)
      }
    }
  })
  const rasterFiles = ['fphys-2-1-mix.webp', 'fphys-2-2-waterfall.webp', 'fphys-2-3-still.webp', 'fphys-2-4-dryice.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['2.1', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['2.2', ['pchem-partial-molar-quantities', 'pchem-the-gibbs-engine']],
    ['2.3', ['pchem-chemical-potential', 'fchem-mole-ledger']],
    ['2.4', ['pchem-chemical-potential', 'pchem-entropys-direction']],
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
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with our 4 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4 &&
    book.chapters[1].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10e chapters 3-12 still planned', book.chapters.slice(2).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the four pchem-2 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-02.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-02.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  const maskedEsc = chSrc.replace(/\$[^$]*\$/g, '')
  const lone = (maskedEsc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = maskedEsc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-02.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))

  chk('Z14a pin_check_fphys2.py exists', existsSync(`${WIP}/pin_check_fphys2.py`))
  chk('Z14b assemble_fphys2.py exists', existsSync(`${HERE}/assemble_fphys2.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the four seats)',
    tones.size >= 4, [...tones].join(','))

  const maskedSrc = chSrc.replace(/\$[^$]*\$/g, '')
  const caret = maskedSrc.match(/\^/g) ?? []
  chk('Z16 no caret outside KaTeX spans in ch-02.ts (the superscript law)', caret.length === 0, `${caret.length} carets`)

}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys2: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
"""

STATUS_OLD = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13) — ch.1 'Chemical
 * Thermodynamics' COMPLETE (6 written lessons — the RUN 13 six-seat swarm close, opened and
 * closed in the same fire). Lesson ids use the `pchem-` prefix (verified unused across all
 * existing lesson ids)."""

STATUS_NEW = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13) — ch.1 'Chemical Thermodynamics' COMPLETE (6 lessons, the RUN 13 six-seat
 * close) and ch.2 'Thermodynamics Advanced (the fold)' COMPLETE (4 lessons, the RUN 14
 * four-seat close — opened and closed in the same fire). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter2 } from './ch-02'" in text:
        print("JOB 3 book.ts already carries the shipped chapter2 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 2,\n    slug: 'thermodynamics-advanced',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.2 object not found in book.ts"
    text = text[: planned.start()] + "  chapter2,\n" + text[planned.end():]
    assert "import { chapter1 } from './ch-01'" in text
    text = text.replace(
        "import { chapter1 } from './ch-01'",
        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
    assert STATUS_OLD in text, "STATUS block not found for refresh"
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "RUN 14 closed" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    ch = build_ch02()
    WRITE(CH02, ch)
    print(f"JOB 1 ch-02.ts built: {len(ch)} chars")

    for r in RASTERS:
        assert os.path.exists(os.path.join(ROOT, "public/figures/physical-chemistry", r)), f"missing raster {r}"
    assert LEAK_LINE not in ch, "LEAK in assembled chapter"
    masked = re.sub(r"\$[^$]*\$", "", ch)  # carets are LEGAL inside KaTeX spans
    caret_hits = masked.count("^")
    assert caret_hits == 0, f"{caret_hits} carets OUTSIDE KaTeX spans in assembled chapter"
    lone_tex = re.findall(r"(?<!\\)\\[a-zA-Z]", masked)
    lone_tex = [s for s in lone_tex if s != "\\u"]
    bad_u = re.findall(r"\\u(?![0-9a-fA-F]{4})", masked)
    assert len(lone_tex) == 0 and len(bad_u) == 0, f"lone TeX/backslash escapes: {lone_tex[:5]} {bad_u[:5]}"
    print("JOB 1b leak/raster/caret/escape assertions green")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2 verify-book-fphys2.ts built: {len(VERIFY_SRC)} chars")

    swap_book()
    print("JOB 3 book.ts ch.2 swapped to the shipped chapter2 + STATUS refreshed")


if __name__ == "__main__":
    main()
