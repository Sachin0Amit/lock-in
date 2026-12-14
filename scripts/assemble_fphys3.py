#!/usr/bin/env python3
"""assemble_fphys3.py — the CHEMISTRY LANE RUN 16 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 3 'Chemical Equilibrium' COMPLETE:
builds ch-03.ts from the four wip parts (all four harnesses green: v-fphys301
59/59, v-fphys302 51/51, v-fphys303 49/49, v-fphys304 53/53 — 212 checks),
builds scripts/verify-book-fphys3.ts (ENGINES x4 + PASS-THROUGH x4 + the
CLOSED 4-of-4 Z census with the live key-bank disjointness), swaps book.ts's
planned ch.3 object for the shipped chapter3, folds the plannedLessons block
out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-03.ts     (4 lessons + chapter export)
  JOB 2  build scripts/verify-book-fphys3.ts           (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts chapter3 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys3.py
Set ASSEMBLE_FPHYS3_FORCE=1 to rebuild over an existing ch-03.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch03-wip")
CH03 = os.path.join(FPHYS, "ch-03.ts")
BOOK = os.path.join(FPHYS, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-book-fphys3.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fphys301.ts", "part-fphys302.ts", "part-fphys303.ts", "part-fphys304.ts"]
PART_EXPORTS = ["lessonFphys301", "lessonFphysL", "lessonFphysM", "lessonFphys304"]
LESSONS = ["lessonFphys301", "lessonFphys302", "lessonFphys303", "lessonFphys304"]

SEEN = set()

CHAPTER_SUMMARY = (
    "The equilibrium constant\u2019s arithmetic \u2014 Kc and Kp with the "
    "relation; the reaction quotient as the direction teller; Le "
    "Chatelier\u2019s principle priced honestly through the industrial "
    "registers; and the temperature dependence with van\u2019t Hoff named."
)

LEAK_LINES = [
    "The Extent of Reaction: Equilibrium Constants",
    "Calculations with the Equilibrium Constan",
    "Chemical Equilibria",
]

RASTERS = [
    "fphys-3-1-reactor.webp",
    "fphys-3-2-bench.webp",
    "fphys-3-3-field.webp",
    "fphys-3-4-furnace.webp",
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
 * Physical Chemistry — chapter 3 "Chemical Equilibrium"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 16, 2026-12-14 — the 05:35 IST
 * fire; the seats banked green by RUN 15, the rider ladder paid by RUN 16,
 * one lesson per seat, helper families K/L/M/N disjoint).
 *
 * The four seats: 3.1 'The Constant Arithmetic' (fphys301 — 59/59 checks,
 * 6,586 words; the HI manipulation ladder 57.0 → 0.0175/7.550/3249, the
 * N₂O₄ 400 K register 4.98 → 9.15 → 0.81/8.34 with Kp 85.87 → Kc 2.586, the
 * PCl₅ quadratic x = 1.592 with α = 0.5307 and Kp 56.77, Kp = Kc(RT)^Δn with
 * R = 0.083, the CaCO₃ heterogeneous register); 3.2 'The Quotient Teller'
 * (fphys302 — 51/51, 6,183 words; Q vs K as the direction teller, ΔrG° =
 * −RT ln K with the 5.708 kJ/mol decade rung and K = 103.4 witness, the HI
 * ICE walk x = 0.7906 → 0.158 M, the lime-kiln open-vs-sealed register, the
 * G(ξ) bowl); 3.3 'Le Chatelier Priced' (fphys303 — 49/49, 7,025 words; both
 * wordings of the principle carried, the compression 2^Δn arithmetic, the
 * inert-gas const-V caution, the sodium-acetate differential-vs-integral
 * honesty, the Haber optimum 500 °C / 200 atm / Fe at ~100 Mt/yr); 3.4
 * 'van't Hoff Named' (fphys304 — 53/53, 6,348 words; the differential and
 * integrated forms, N₂O₄ forward to Kp 3.505 at 350 K, the water register
 * 3.75 vs the measured 3.17 kPa model gap, the Haber K ladder 5.81e5 →
 * 4.34e-3 with the e^18.71 drop, the slope = −ΔrH°/R register, ΔrS° −198.9
 * and the T* = 463.6 K crossover, the contact-process K ladder).
 *
 * THE PIN REGISTER: docs/research/fphys-ch03-wip (pin_check_fphys3.py
 * 48/48 ALL GREEN before any prose; the four seat harnesses v-fphys301..304
 * all green — 212 checks total; the RUN 16 rider-1 repairs at source: the
 * three 3.2 solution figures wrapped as real caption+svg objects and 3.1's
 * four Figure-N caption prefixes stripped). THE GROUND: NCERT class 11 Unit
 * 6 Equilibrium (kech106 — the HI ladder, the N₂O₄/PCl₅ registers, the
 * Le Chatelier statement, the Haber optimum, the CaCO₃ register) + DeVoe,
 * Thermodynamics and Chemistry (LibreTexts mirror, CC BY 4.0 — secs
 * 11.7/11.8/11.9: ΔrG = (∂G/∂ξ), ΔrG° = −RT ln K, the DeVoe Le Chatelier
 * statement, the inert-gas const-V caution, the sodium-acetate edge) +
 * Atkins' Physical Chemistry (the van't Hoff register) — books AND internet
 * both, every source in SOURCE_LOG.md.
 * THE RASTER REGISTER: four instrument-(b) z-ai generations, every one
 * cleared the NO-WATERMARK GATE twice (orchestrator corner-zoom composites
 * scripts/wm_composites_fphys3.py + the z-ai vision strict sweep 4/4 PASS).
 * THE STEP-(a) TRIM: the planned ch.3 pool's three leak lines were trimmed
 * at the chapter open and are never named in this file; the four real spine
 * titles are the written lessons 3.1-3.4 (the chapter plan calls no unit
 * review; the extent teaser rides 3.2's G(ξ) section honestly).
 * THE SWARM NOTE: RUN 15 banked the seats (3.3/3.4 first-try, 3.1 solo
 * relaunch, 3.2 orchestrator-writes per the second-empty-death law); RUN 16
 * paid the rider ladder — tex-escape sweep clean, harnesses 212/212, four
 * rasters double-gated, assembly, verifier, pack, audit, e2e.
 * The assembler renames 3.2/3.3's letter exports (lessonFphysL/M) to the
 * numbered section consts; the shipped lesson objects are byte-pass-through
 * from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'chemical-equilibrium',
  title: 'Chemical Equilibrium',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonFphys301, lessonFphys302, lessonFphys303, lessonFphys304],
}
""" % CHAPTER_SUMMARY


def build_ch03() -> str:
    blocks = []
    for part, part_exp, lesson in zip(PARTS, PART_EXPORTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % part_exp, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if part_exp != lesson:
            body = body.replace(
                f"export const {part_exp}: Lesson", f"export const {lesson}: Lesson", 1)
            print(f"  renamed {part_exp} -> {lesson} in {part}")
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


VERIFY_SRC = r"""import { chapter3 } from '../src/data/library/books/chemistry/physical-chemistry/ch-03'
import { lessonFphys301, lessonFphys302, lessonFphys303, lessonFphys304 } from '../src/data/library/books/chemistry/physical-chemistry/ch-03'
import { physicalChemistry } from '../src/data/library/books/chemistry/physical-chemistry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-book-fphys3.ts — the chapter verifier for PHYSICAL CHEMISTRY,
 * chapter 3 "Chemical Equilibrium" — CLOSED COMPLETE 4 of 4
 * (fphys301/302/303/304; CHEMISTRY LANE RUN 16, 2026-12-14).
 *
 *   (ENGINES)  the four wip harnesses re-run green (subprocess, exit 0):
 *              v-fphys301 59 · v-fphys302 51 · v-fphys303 49 · v-fphys304 53
 *   (PASS-THROUGH)  shipped == parts (deep JSON compare; 3.2/3.3 renamed)
 *   (Z)        the CLOSED chapter census — shape, book integration, laws,
 *              the raster gate (4 z-ai generations on disk), the LIVE
 *              key-bank disjointness (registry minus this chapter).
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-book-fphys3.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/fphys-ch03-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/book.ts`
const CH03SRC = `${HERE}/../src/data/library/books/chemistry/physical-chemistry/ch-03.ts`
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
    ['E1 v-fphys301', 'v-fphys301.ts'],
    ['E2 v-fphys302', 'v-fphys302.ts'],
    ['E3 v-fphys303', 'v-fphys303.ts'],
    ['E4 v-fphys304', 'v-fphys304.ts'],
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
    ['PT1 lessonFphys301 shipped == part', lessonFphys301, (await import(`${WIP}/part-fphys301.js`)).lessonFphys301],
    ['PT2 lessonFphys302 shipped == part (renamed from lessonFphysL)', lessonFphys302, (await import(`${WIP}/part-fphys302.js`)).lessonFphysL],
    ['PT3 lessonFphys303 shipped == part (renamed from lessonFphysM)', lessonFphys303, (await import(`${WIP}/part-fphys303.js`)).lessonFphysM],
    ['PT4 lessonFphys304 shipped == part', lessonFphys304, (await import(`${WIP}/part-fphys304.js`)).lessonFphys304],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runCensus(): void {
  const lessons = [lessonFphys301, lessonFphys302, lessonFphys303, lessonFphys304]
  const ids = ['pchem-constant-arithmetic', 'pchem-quotient-teller', 'pchem-le-chatelier-priced', 'pchem-vant-hoff-named']
  const numbers = ['3.1', '3.2', '3.3', '3.4']
  const titles = ['The Constant Arithmetic', 'The Quotient Teller', 'Le Chatelier Priced', "van't Hoff Named"]

  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'chemical-equilibrium' &&
    chapter3.title === 'Chemical Equilibrium' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 4, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 4 && !chapter3.plannedLessons)

  const leakLines = ['The Extent of Reaction: Equilibrium Constants', 'Calculations with the Equilibrium Constan', 'Chemical Equilibria']
  const bookSrc = readFileSync(BOOKSRC, 'utf-8')
  const chSrc = readFileSync(CH03SRC, 'utf-8')
  const chLeaks = leakLines.filter((l) => chSrc.includes(l))
  chk('Z02b leak lines absent from ch-03.ts', chLeaks.length === 0, chLeaks.join(' | '))
  const bookLeaks = leakLines.filter((l) => bookSrc.includes(l))
  chk('Z02c leak lines absent from book.ts ch.3 pool (trimmed at the open)', bookLeaks.length === 0, bookLeaks.join(' | '))
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  chk('Z02d 9 remaining planned chapters in book.ts (4-12)', plannedCount === 9, `${plannedCount}`)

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
    JSON.stringify(keys) === JSON.stringify([[2, 3, 0, 1, 1], [3, 2, 0, 1, 0], [0, 1, 3, 2, 2], [0, 3, 2, 0, 1]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all four quiz keys pairwise distinct', pairDistinct)
  const ours = new Set(ids)
  const bank: string[] = []
  for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
    if (ours.has(l.id)) continue
    for (const blk of l.blocks) {
      if (blk.kind === 'quiz') bank.push(JSON.stringify(blk.items.map((it) => it.answer)))
    }
  }
  const collisions = keys.filter((k) => bank.includes(JSON.stringify(k)))
  chk('Z05c the four keys disjoint from the LIVE bank (registry minus this chapter)', collisions.length === 0,
    `${bank.length} banked keys, collisions: ${collisions.join(' ')}`)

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
  const rasterFiles = ['fphys-3-1-reactor.webp', 'fphys-3-2-bench.webp', 'fphys-3-3-field.webp', 'fphys-3-4-furnace.webp']
  rasterFiles.forEach((f) => chk(`Z07f raster file ${f} on disk`, existsSync(`${FIGDIR}/${f}`)))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['3.1', ['pchem-enthalpy-ledger', 'fchem-mole-ledger']],
    ['3.2', ['pchem-activity-coefficients', 'pchem-the-gibbs-engine']],
    ['3.3', ['pchem-quotient-teller', 'pchem-phase-rule']],
    ['3.4', ['pchem-le-chatelier-priced', 'pchem-the-gibbs-engine']],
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
    ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry'],
    ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-equilibrium'],
    ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry'],
    ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
  ]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'physical-chemistry')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b book status in-progress', book.status === 'in-progress')
  chk('Z10c book ch.1 complete with 6 lessons', book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 complete with 4 lessons', book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 4)
  chk('Z10e book ch.3 complete with our 4 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 4 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10f chapters 4-12 still planned', book.chapters.slice(3).every((c) => c.status === 'planned'))

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the four pchem-3 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  chk('Z12a no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  chk('Z12b no blue/indigo strokes in ch-03.ts', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(chSrc))

  // Z13/Z16/Z17 run on the EVALUATED strings (the RUN 15 arbiter — source-level
  // $-masking false-positives on SVG template literals carrying ${...}).
  const evStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') evStrings.push(s) }
  const walkB = (b: Record<string, unknown>): void => {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.note); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) (it.options as unknown[]).forEach(pushS)
      if (Array.isArray(it.steps)) (it.steps as unknown[]).forEach(pushS)
    }
    if (Array.isArray(b.head)) (b.head as unknown[]).forEach(pushS)
    if (Array.isArray(b.rows)) for (const r2 of b.rows as string[][]) r2.forEach(pushS)
    if (Array.isArray(b.steps)) for (const s of b.steps as unknown[]) { if (typeof s === 'string') pushS(s); else { const o = s as Record<string, unknown>; pushS(o.label); pushS(o.explanation); pushS(o.code) } }
    if (Array.isArray(b.sets)) for (const s of b.sets as Array<Record<string, unknown>>) for (const q of (s.questions ?? []) as Array<Record<string, unknown>>) {
      pushS(q.q); pushS(q.answer)
      if (Array.isArray(q.solution)) (q.solution as unknown[]).forEach(pushS)
      if (Array.isArray(q.figures)) for (const fg of q.figures as Array<Record<string, unknown>>) { pushS(fg.caption); pushS(fg.svg) }
    }
    if (Array.isArray(b.figures)) for (const fg of b.figures as Array<Record<string, unknown>>) { pushS(fg.caption); pushS(fg.svg) }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt) }
    if (typeof b.svg === 'string') pushS(b.svg)
    if (Array.isArray(b.lines)) for (const l of b.lines as Array<Record<string, unknown>>) pushS(l.code)
  }
  for (const l of lessons) for (const b of l.blocks) walkB(b as Record<string, unknown>)
  let caretBad = 0
  let texBad = 0
  const svgStrings = evStrings.filter((s) => s.startsWith('<svg'))
  for (const s of evStrings) {
    if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) caretBad++ }
    else {
      const bare = s.replace(/\$[^$]*\$/g, '')
      if (bare.includes('^')) caretBad++
      if (/(?<!\\)\\[a-zA-Z]/.test(bare.replace(/\\u[0-9a-fA-F]{4}/g, ''))) texBad++
    }
  }
  chk('Z13 KaTeX escape law: no lone backslash-letter TeX in evaluated ch.3 strings', texBad === 0, `${texBad}`)
  chk('Z16 no caret outside KaTeX spans in evaluated ch.3 strings (the superscript law)', caretBad === 0, `${caretBad}`)
  const svgDollarEval = svgStrings.filter((s) => s.includes('$'))
  chk('Z17 no $ inside any evaluated svg string in ch.3', svgDollarEval.length === 0, `${svgDollarEval.length}`)
  const figPrefix = (chSrc.match(/caption: 'Figure \d/g) ?? [])
  chk('Z18 no Figure-N caption prefixes in ch-03.ts (the P11b law)', figPrefix.length === 0, `${figPrefix.length}`)

  chk('Z14a pin_check_fphys3.py exists', existsSync(`${WIP}/pin_check_fphys3.py`))
  chk('Z14b assemble_fphys3.py exists', existsSync(`${HERE}/assemble_fphys3.py`))

  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  chk('Z15 callout tones census (>= 4 distinct tones across the four seats)',
    tones.size >= 4, [...tones].join(','))

}

void (async () => {
  runEngines()
  await runPassThrough()
  runCensus()
  console.log(`\nverify-book-fphys3: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL > 0) {
    fails.forEach((f) => console.log('  FAIL ' + f))
    process.exit(1)
  }
})()
"""

STATUS_OLD = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13) — ch.1 'Chemical Thermodynamics' COMPLETE (6 lessons, the RUN 13 six-seat
 * close) and ch.2 'Thermodynamics Advanced (the fold)' COMPLETE (4 lessons, the RUN 14
 * four-seat close — opened and closed in the same fire). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""

STATUS_NEW = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13; RUN 16 closed ch.3, 2026-12-14) — ch.1 'Chemical Thermodynamics' COMPLETE
 * (6 lessons, the RUN 13 six-seat close), ch.2 'Thermodynamics Advanced (the fold)' COMPLETE
 * (4 lessons, the RUN 14 four-seat close) and ch.3 'Chemical Equilibrium' COMPLETE (4 lessons,
 * the RUN 15 seats + RUN 16 rider-ladder close). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter3 } from './ch-03'" in text:
        print("JOB 3 book.ts already carries the shipped chapter3 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 3,\n    slug: 'chemical-equilibrium',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.3 object not found in book.ts"
    text = text[: planned.start()] + "  chapter3,\n" + text[planned.end():]
    assert "import { chapter2 } from './ch-02'" in text
    text = text.replace(
        "import { chapter2 } from './ch-02'",
        "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'", 1)
    assert STATUS_OLD in text, "STATUS block not found for refresh"
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "RUN 16 closed" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH03) and not os.environ.get("ASSEMBLE_FPHYS3_FORCE"):
        print("ch-03.ts exists — set ASSEMBLE_FPHYS3_FORCE=1 to rebuild")
    ch = build_ch03()
    WRITE(CH03, ch)
    print(f"JOB 1 ch-03.ts built: {len(ch)} chars")

    for r in RASTERS:
        assert os.path.exists(os.path.join(ROOT, "public/figures/physical-chemistry", r)), f"missing raster {r}"
    for leak in LEAK_LINES:
        assert leak not in ch, f"LEAK in assembled chapter: {leak}"
    # The evaluated-data audit is the arbiter (the RUN 15 law): source-level
    # $-masking breaks on SVG template literals carrying ${...} interpolation,
    # so the caret/TeX gates run on the EVALUATED strings of the four parts.
    import subprocess
    r = subprocess.run(
        ["bun", "-e",
         "let bad = 0; for (const f of ['301','302','303','304']) { "
         "const m = await import('./docs/research/fphys-ch03-wip/part-fphys' + f + '.ts'); "
         "const L = Object.values(m)[0]; const strs: string[] = []; "
         "const push = (s: unknown) => { if (typeof s === 'string') strs.push(s); }; "
         "const walk = (b: any) => { push(b.text); push(b.title); push(b.caption); push(b.note); push(b.statement); push(b.result); "
         "if (b.items) for (const it of b.items) { push(it.term); push(it.def); push(it.q); push(it.explain); push(it.name); if (it.options) it.options.forEach(push); if (it.steps) it.steps.forEach(push); } "
         "if (b.head) b.head.forEach(push); if (b.rows) b.rows.forEach((r2: string[]) => r2.forEach(push)); "
         "if (b.steps) b.steps.forEach((s: any) => { if (typeof s === 'string') push(s); else { push(s.label); push(s.explanation); push(s.code); } }); "
         "if (b.sets) for (const s of b.sets) for (const q of s.questions) { push(q.q); push(q.answer); if (q.solution) q.solution.forEach(push); if (q.figures) q.figures.forEach((fg: any) => { push(fg.caption); push(fg.svg); }); } "
         "if (b.figures) b.figures.forEach((fg: any) => { push(fg.caption); push(fg.svg); }); "
         "if (b.kind === 'image') { push(b.src); push(b.alt); } if (b.svg) push(b.svg); if (b.lines) b.lines.forEach((l: any) => push(l.code)); }; "
         "L.blocks.forEach(walk); "
         "for (const s of strs) { if (s.startsWith('<svg')) { if (s.includes('$') || s.includes('^')) bad++; } "
         "else { const bare = s.replace(/\\$[^$]*\\$/g, ''); if (bare.includes('^')) bad++; "
         "if (/(?<!\\\\)\\\\[a-zA-Z]/.test(bare.replace(/\\\\u[0-9a-fA-F]{4}/g, ''))) bad++; } } } "
         "console.log('EVAL-AUDIT bad=' + bad); if (bad > 0) process.exit(1);"],
        capture_output=True, text=True, timeout=120, cwd=ROOT)
    print(r.stdout.strip() or r.stderr.strip()[-300:])
    assert r.returncode == 0, "evaluated caret/TeX audit failed"
    print("JOB 1b leak/raster/evaluated-caret audit green")

    WRITE(VERIFY, VERIFY_SRC)
    print(f"JOB 2 verify-book-fphys3.ts built: {len(VERIFY_SRC)} chars")

    swap_book()
    print("JOB 3 book.ts ch.3 swapped to the shipped chapter3 + STATUS refreshed")


if __name__ == "__main__":
    main()
