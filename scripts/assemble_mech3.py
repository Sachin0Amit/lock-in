#!/usr/bin/env python3
"""assemble_mech3.py — the PHYSICS LANE RUN 19 assembler for the LockIn Library.

CLOSES MECHANICS chapter 3 'Newton's Laws in Full' COMPLETE — the close chain
the pointer contracted debt-first (the assemble_mech2.py pattern, all seven
seats banked and harness-green: v-mech301..30R, 10 ENGINE + 28 PINS each):
builds ch-03.ts from the seven wip parts (byte-pass-through, zero duplicate
helper consts across the seven families mech3A/B/C/D/E/F/R), builds
scripts/verify-mech-ch03.ts (ENGINES + PASS-THROUGH + the CLOSED 7-of-7
Z census + the honest kinetic-floor model re-derived from the coefficients),
swaps book.ts's planned ch.3 object for the shipped chapter3.

The two rasters (mech3-3-friction.webp, mech3-4-banked.webp — z-ai generated,
the NO-WATERMARK GATE passed twice over: orchestrator corner-zoom composites
+ the z-ai vision strict sweep) were spliced INTO the part files at the
photograph anchors before this assembler ran — pass-through stays byte-honest.

  JOB 1  build src/.../mechanics/ch-03.ts        (7 lessons + chapter export)
  JOB 2  build scripts/verify-mech-ch03.ts       (ENGINES + PASS-THROUGH + Z)
  JOB 3  swap book.ts ch.3 object (import chapter3; planned pool retired)

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_mech3.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
PF = os.path.join(ROOT, "src/data/library/books/physics/mechanics")
WIP = os.path.join(ROOT, "docs/research/pmech-ch03-wip")
CH3 = os.path.join(PF, "ch-03.ts")
BOOK = os.path.join(PF, "book.ts")
VERIFY = os.path.join(ROOT, "scripts/verify-mech-ch03.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mech301.ts", "part-mech302.ts", "part-mech303.ts",
         "part-mech304.ts", "part-mech305.ts", "part-mech306.ts",
         "part-mech30R.ts"]
LESSONS = ["lessonMech301", "lessonMech302", "lessonMech303",
           "lessonMech304", "lessonMech305", "lessonMech306",
           "lessonMech30R"]

SEEN: set = set()

CHAPTER_SUMMARY = (
    "The full free-body discipline: constraint relations, pulleys and wedges, "
    "friction\u2019s angle of repose and banking of roads; pseudo-forces previewed "
    "for the circular chapter; the assertion-reason registers of the competitive "
    "papers priced."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Mechanics — chapter 3 "Newton's Laws in Full" (CLOSED COMPLETE by
 * PHYSICS RUN 19, 2026-12-16 — the physics lane's close chain, all seven
 * seats banked and harness-green at RUN 17/18; the 8-title Drive-TOC pool
 * trimmed at the open to the honest seven-seat spine: 'Lami's Theorem'
 * folded IN to 3.1 as the three-force equilibrium register, 'Constraints
 * on a Rod Having Combined Translational and Rotational Motion' folded OUT
 * to the rotational-dynamics chapter (ch.7) where it honestly lives).
 *
 * The seven seats: 3.1 'Constraint Relations' (mech301 — the string-length
 * law, World A1's table edge a = 6 / T = 24 both routes, World A2's
 * incline-pulley a = 0.625 / T = 11.25, the lamp's Lami register 30 N /
 * 17.32 N, g = 10 named with the real 9.8); 3.2 'Pulleys and Wedges'
 * (mech302 — the Atwood a = 2.5 / T = 37.5, the movable pulley's doubling
 * law and a_free = 2·a_load, the wedge balance F = 20√3 with the
 * pseudo-force signed, World B4's friction incline a = 3.307 / T = 20.078);
 * 3.3 'Friction's Full Dress' (mech303 — the self-adjusting static ladder,
 * World C1's 30-stays/45-slips register, the repose 26.57° and
 * constant-speed 21.80° angles, World C3's minimum force 35.777 N at
 * arctan μs, the braking 1/μ law 25/50/100/200 m); 3.4 'Banking and
 * Turning' (mech304 — the flat turn's friction budget v_skid = 17.32,
 * the cyclist's 11.31° lean, World D1's 45° bank band 11.547..34.641,
 * the parked-car condition three costumes); 3.5 'Two Blocks in Contact
 * Moving on an Inclined Plane' (mech305 — the one-diagram-per-block
 * protocol, World E1's a = 7 / N = 36 both routes, the mass-fraction law
 * N = m₂F/M surviving friction exactly in E2, E3's zero-contact release,
 * E4's differential-friction press); 3.6 'Friction Acting on Multiple
 * Surfaces' (mech306 — the interface census, World F1's stack under the
 * HONEST kinetic-floor law, World F2's wall presses 40/20, World F3's
 * yank knife-edge 20 and split 24); 3.R 'The Force Registers' (mech30R —
 * seven tables, the killed-misreads section, the honesty register).
 *
 * THE HONEST KINETIC-FLOOR MODEL (the RUN 18 correction, shipped
 * everywhere): while the stack moves the sliding floor pays its KINETIC
 * rate — breakaway 12.5 N static (the gate) / 10 N kinetic (the toll) /
 * slip threshold F = M·g·(μs_AB + μk_floor) = 30 N; at F = 15 the ride is
 * a = 1.0 with A needing 2 N of its 8 N ceiling; the F = 45 split reads
 * a_A = 3 against a_B = 9.667. The old static-mid-band 32.5 misread
 * survives ONLY as a teaching distractor (quiz + figures), never an
 * answer; the verifier re-derives every one of these numbers from the
 * coefficients rather than trusting the prose.
 *
 * RASTERS (instrument b, z-ai generated, no text inside any image, the
 * NO-WATERMARK GATE passed twice over — orchestrator corner-zoom
 * composites + the z-ai vision strict sweep): mech3-3-friction.webp in
 * 3.3, mech3-4-banked.webp in 3.4, spliced into the parts at the
 * photograph anchors before assembly — pass-through stays byte-honest.
 *
 * THE PIN REGISTER: docs/research/pmech-ch03-wip (pin_check_mech3.py
 * banked 78/78 GREEN at 68cdc8c8 — NOT re-run this close per the pointer;
 * seven seat harnesses v-mech301..30R all 10 ENGINE + 28 PINS green; quiz
 * keys banked-disjoint via pmech3_key_census.ts: [0,0,0,2,1] / [0,0,2,2,3]
 * / [0,0,3,3,2] / [0,1,2,2,3] / [0,2,0,1,0] / [0,2,2,1,2] / [0,2,3,3,0] —
 * pairwise distinct, free against the 538 banked keys at pick time,
 * 2026-12-14 pool run). REFERENCES: NCERT keph104 'Laws of Motion' §4.8-4.11
 * (real book, on disk), OpenStax UP1 §6.2 Friction + the circular-motion
 * section (internet, CC BY), the JEE Main 2026 laws-of-motion unit, the
 * Halliday/Resnick/Walker contents banked at the shelf's planning pass.
 * Helper families mech3A/B/C/D/E/F/R are pairwise disjoint per the chapter
 * contract; the shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'newtons-laws-deep',
  title: 'Newton\u2019s Laws in Full',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMech301, lessonMech302, lessonMech303, lessonMech304, lessonMech305, lessonMech306, lessonMech30R],
}
""" % CHAPTER_SUMMARY


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def build_ch3() -> str:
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

VERIFY_SRC = r"""import { chapter3 } from '../src/data/library/books/physics/mechanics/ch-03'
import { lessonMech301, lessonMech302, lessonMech303, lessonMech304, lessonMech305, lessonMech306, lessonMech30R } from '../src/data/library/books/physics/mechanics/ch-03'
import { mechanics } from '../src/data/library/books/physics/mechanics/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-mech-ch03.ts — the chapter verifier for MECHANICS chapter 3
 * "Newton's Laws in Full" — CLOSED COMPLETE 7 of 7 (mech301..30R; the
 * RUN 17/18 swarm + the RUN 19 close chain; the two rasters gated twice).
 *
 *   (ENGINES)  the seven wip harnesses re-run green (subprocess, exit 0;
 *              banked artifacts — file-independent, the old-model ENGINE
 *              sections stay untouched per the pointer)
 *   (PASS-THROUGH)  the shipped lesson objects equal the green parts'
 *              objects (deep JSON compare — the assembler is byte-honest)
 *   (Z)        the CLOSED chapter census + the book integration + the
 *              raster gate + THE HONEST KINETIC-FLOOR MODEL re-derived
 *              from the coefficients in THIS FILE (never trusted from
 *              prose, never re-run from the banked pin_check_mech3.py)
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-mech-ch03.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/pmech-ch03-wip`
const BOOKSRC = `${HERE}/../src/data/library/books/physics/mechanics/book.ts`
const CHSRC = `${HERE}/../src/data/library/books/physics/mechanics/ch-03.ts`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` — ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

function runEngines(): void {
  const seats: Array<[string, string, number]> = [
    ['E1 v-mech301 (ENGINE 10 + PINS 28)', 'v-mech301.ts', 38],
    ['E2 v-mech302 (ENGINE 10 + PINS 28)', 'v-mech302.ts', 38],
    ['E3 v-mech303 (ENGINE 10 + PINS 28)', 'v-mech303.ts', 38],
    ['E4 v-mech304 (ENGINE 10 + PINS 28)', 'v-mech304.ts', 38],
    ['E5 v-mech305 (ENGINE 10 + PINS 28)', 'v-mech305.ts', 38],
    ['E6 v-mech306 (ENGINE 10 + PINS 28)', 'v-mech306.ts', 38],
    ['E7 v-mech30R (ENGINE 10 + PINS 28)', 'v-mech30R.ts', 38],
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
    ['PT1 lessonMech301 shipped == part-mech301', lessonMech301, (await import(`${WIP}/part-mech301.js`)).lessonMech301],
    ['PT2 lessonMech302 shipped == part-mech302', lessonMech302, (await import(`${WIP}/part-mech302.js`)).lessonMech302],
    ['PT3 lessonMech303 shipped == part-mech303', lessonMech303, (await import(`${WIP}/part-mech303.js`)).lessonMech303],
    ['PT4 lessonMech304 shipped == part-mech304', lessonMech304, (await import(`${WIP}/part-mech304.js`)).lessonMech304],
    ['PT5 lessonMech305 shipped == part-mech305', lessonMech305, (await import(`${WIP}/part-mech305.js`)).lessonMech305],
    ['PT6 lessonMech306 shipped == part-mech306', lessonMech306, (await import(`${WIP}/part-mech306.js`)).lessonMech306],
    ['PT7 lessonMech30R shipped == part-mech30R', lessonMech30R, (await import(`${WIP}/part-mech30R.js`)).lessonMech30R],
  ]
  for (const [id, shipped, part] of pairs) {
    chk(id, JSON.stringify(shipped) === JSON.stringify(part))
  }
}

function runModel(): void {
  // THE HONEST KINETIC-FLOOR MODEL, re-derived here from the coefficients
  // (World F1's stack: A = 2 kg on B = 3 kg on the floor; mu_s(A,B) = 0.4,
  // mu_k(A,B) = 0.3, mu_s(floor) = 0.25, mu_k(floor) = 0.2; g = 10).
  const g = 10
  const mA = 2, mB = 3, M = mA + mB
  const muSAB = 0.4, muKAB = 0.3, muSFloor = 0.25, muKFloor = 0.2
  const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps

  // the gate and the toll
  const gate = muSFloor * M * g
  const toll = muKFloor * M * g
  chk('M1 breakaway static gate = 12.5 N', near(gate, 12.5), `${gate}`)
  chk('M2 kinetic floor toll = 10 N', near(toll, 10), `${toll}`)

  // the slip threshold, TWO routes — both must read 30 N
  const aSlip = muSAB * g
  const thrRoute1 = M * aSlip + toll
  const thrRoute2 = M * g * (muSAB + muKFloor)
  chk('M3 slip threshold route 1 (M·a_slip + toll) = 30 N', near(thrRoute1, 30), `${thrRoute1}`)
  chk('M4 slip threshold route 2 (M·g·(muS_AB + muK_floor)) = 30 N', near(thrRoute2, 30), `${thrRoute2}`)
  chk('M5 both threshold routes agree', near(thrRoute1, thrRoute2))

  // the F = 15 ride: together at a = 1.0, A needs 2 N of its 8 N ceiling
  const a15 = (15 - toll) / M
  const needA = mA * a15
  const ceilAB = muSAB * mA * g
  chk('M6 at F = 15: a = 1.0 m/s^2 (the honest kinetic-floor ride)', near(a15, 1.0), `${a15}`)
  chk('M7 at F = 15: A needs 2 N', near(needA, 2), `${needA}`)
  chk('M8 A ceiling muS_AB·m_A·g = 8 N and 2 <= 8 holds', near(ceilAB, 8) && needA <= ceilAB, `${ceilAB}`)
  chk('M9 the old 32.5 misread is NOT the threshold', Math.abs((32.5 - thrRoute1)) > 1)

  // the F = 45 split: A rides its kinetic 6 N, B pays the floor toll
  const aA45 = muKAB * g
  const aB45 = (45 - muKAB * mA * g - toll) / mB
  chk('M10 at F = 45: a_A = 3 m/s^2 (kinetic interface)', near(aA45, 3), `${aA45}`)
  chk('M11 at F = 45: a_B = (45-6-10)/3 = 9.667 m/s^2', near(aB45, 29 / 3), `${aB45}`)
  chk('M12 relative slip = 6.667 m/s^2', near(aB45 - aA45, 20 / 3), `${aB45 - aA45}`)

  // World F3's yank (A = 1 kg on B = 4 kg, frictionless floor, mu = 0.4)
  const yA = 1, yB = 4, yMu = 0.4
  const yCeil = yMu * g
  const yKnife = (yA + yB) * yMu * g
  const aB24 = (24 - yMu * yA * g) / yB
  chk('M13 yank ceiling a = mu·g = 4 m/s^2', near(yCeil, 4), `${yCeil}`)
  chk('M14 knife-edge F = 20 N (together, margin zero)', near(yKnife, 20), `${yKnife}`)
  chk('M15 at F = 24: a_B = 5 > 4 so A slips', near(aB24, 5) && aB24 > yCeil, `${aB24}`)
  chk('M16 at F = 24: A rides the ceiling a = 4, f = 4 N', near(yMu * yA * g, 4))
}

function runCensus(): void {
  const lessons = [lessonMech301, lessonMech302, lessonMech303, lessonMech304, lessonMech305, lessonMech306, lessonMech30R]
  const ids = ['pmech-constraint-relations', 'pmech-pulleys-wedges', 'pmech-friction-full-dress', 'pmech-banking-turning', 'pmech-two-blocks-incline', 'pmech-multi-surface-friction', 'pmech-the-force-register']
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.R']
  const titles = ['Constraint Relations', 'Pulleys and Wedges', 'Friction\u2019s Full Dress', 'Banking and Turning', 'Two Blocks in Contact Moving on an Inclined Plane', 'Friction Acting on Multiple Surfaces', 'The Force Registers']

  chk('Z01 chapter 3 shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'newtons-laws-deep' &&
    chapter3.title === 'Newton\u2019s Laws in Full' && chapter3.status === 'complete')
  chk('Z02 chapter lessons = 7, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 7 && !chapter3.plannedLessons)

  lessons.forEach((l, i) => {
    chk(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`, l.id === ids[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number} ${l.title}`)
  })
  chk('Z03b every id carries the pmech- prefix', ids.every((id) => id.startsWith('pmech-')))

  const floors = [6000, 6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => chk(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  chk('Z04 chapter words >= 42000', words.reduce((a, b) => a + b, 0) >= 42000, `${words.reduce((a, b) => a + b, 0)}`)

  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  chk('Z05a seven quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[0, 0, 0, 2, 1], [0, 0, 2, 2, 3], [0, 0, 3, 3, 2], [0, 1, 2, 2, 3], [0, 2, 0, 1, 0], [0, 2, 2, 1, 2], [0, 2, 3, 3, 0]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  chk('Z05b all seven quiz keys pairwise distinct', pairDistinct)
  chk('Z05c every quiz item carries an explain >= 60 chars',
    lessons.every((l) => {
      const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
      return !!quiz && quiz.items.every((it) => ((it as { explain?: string }).explain ?? '').length >= 60)
    }))

  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    chk(`Z06.${i + 1} exercises census >= 12 questions (${numbers[i]})`, count >= 12, `${count}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    chk(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })

  const bodyFigs = [4, 4, 3, 3, 3, 3, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    chk(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })

  // the raster gate (amendments 12-14): exactly two image blocks, files on disk
  const imgs: Array<[string, string]> = []
  for (const b of lessonMech303.blocks) if (b.kind === 'image') imgs.push([lessonMech303.id, (b as { src: string }).src])
  for (const b of lessonMech304.blocks) if (b.kind === 'image') imgs.push([lessonMech304.id, (b as { src: string }).src])
  chk('Z07r exactly two raster image blocks (3.3 + 3.4)', imgs.length === 2, JSON.stringify(imgs))
  const want = ['/figures/mechanics/mech3-3-friction.webp', '/figures/mechanics/mech3-4-banked.webp']
  chk('Z07r.src the two slots named exactly', JSON.stringify(imgs.map((x) => x[1])) === JSON.stringify(want), JSON.stringify(imgs.map((x) => x[1])))
  for (const [lid, srcPath] of imgs) {
    const onDisk = `${HERE}/../public${srcPath}`
    chk(`Z07r.${lid} raster file on disk: ${srcPath}`, existsSync(onDisk), onDisk)
  }
  chk('Z07r.alt every raster carries teaching alt + caption',
    imgs.length === 2 && [lessonMech303, lessonMech304].every((l) => l.blocks.every((b) => b.kind !== 'image' || (((b as { alt?: string }).alt ?? '').length > 40 && ((b as { caption?: string }).caption ?? '').length > 40))))

  const preReqs: Array<[string, string[] | undefined]> = [
    ['3.1', ['pmech-the-projectile-register']],
    ['3.2', ['pmech-constraint-relations']],
    ['3.3', ['pmech-pulleys-wedges']],
    ['3.4', ['pmech-friction-full-dress']],
    ['3.5', ['pmech-friction-full-dress']],
    ['3.6', ['pmech-two-blocks-incline']],
    ['3.R', ['pmech-multi-surface-friction']],
  ]
  preReqs.forEach(([num, expect], i) => {
    chk(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const mechWritten = new Set([
    ...mechanics.chapters.flatMap((c) => c.lessons.map((l) => l.id)),
  ])
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    chk(`Z08b prerequisite ${pid} exists as a written lesson`, mechWritten.has(pid))
  }

  const srcsA = ['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']
  const srcsF = ['ncert-class11-laws-of-motion', 'openstax-up1-friction', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']
  const srcsC = ['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']
  const srcsR = ['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'libretexts-friction', 'mechanics-ch02-vector-spine']
  const sources = [srcsA, srcsA, srcsF, srcsC, srcsA, srcsF, srcsR]
  lessons.forEach((l, i) => {
    chk(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })

  const book = allBooks.filter((b) => b.id === 'mechanics')[0]
  chk('Z10a book present with 12 chapters', book.chapters.length === 12)
  chk('Z10b BOOK status planned (3 of 12 closed — the shelf law: one book at a time)', book.status === 'planned', book.status)
  chk('Z10c book ch.1 still complete with its 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  chk('Z10d book ch.2 still complete with its 6 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6)
  chk('Z10e book ch.3 complete with our 7 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 7 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  chk('Z10f chapters 4-12 all planned with pools intact', book.chapters.slice(3).every((c) => c.status === 'planned' && (c.plannedLessons?.length ?? 0) > 0))
  const plannedCount = (readFileSync(BOOKSRC, 'utf-8').match(/plannedLessons: \[/g) ?? []).length
  chk('Z10g 9 planned chapters remain in book.ts (the ch.3 pool retired at the close)', plannedCount === 9, `${plannedCount}`)
  const foldOut = readFileSync(BOOKSRC, 'utf-8').includes('Constraints on a Rod Having Combined Translational and Rotational Motion')
  chk('Z10h the fold-out title still lives in ch.7\u2019s pool', foldOut)

  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  chk('Z11 the seven pmech ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))

  // the DLD slate palette census across the whole shipped chapter file
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const chapterSrc = readFileSync(CHSRC, 'utf-8')
  const allHex = [...new Set((chapterSrc.match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  chk('Z12 only the 11 DLD slate hexes appear in ch-03.ts', offPalette.length === 0, offPalette.join(','))

  // no placeholder law across the shipped chapter
  chk('Z13 no placeholders in ch-03.ts', !/TODO|FIXME|XXX|【/.test(chapterSrc))

  // amendment 15: no caret powers in plain text (svg text nodes scan)
  const svgTextNodes = chapterSrc.match(/<text[^>]*>[^<]*</g) ?? []
  const caretNodes = svgTextNodes.filter((n) => /\^/.test(n))
  chk('Z14 no caret inside any svg text node (amendment 15)', caretNodes.length === 0, caretNodes.slice(0, 2).join(' | '))
  // ...and no raw $ inside any svg
  const svgBlocks = (chapterSrc.match(/`<svg[\s\S]*?<\/svg>`/g) ?? []).map((s) => s.replace(/\$\{[^}]*\}/g, ''))
  const svgDollar = svgBlocks.filter((s) => s.includes('$'))
  chk('Z15 no raw $ inside any svg (dollar law)', svgDollar.length === 0, `${svgDollar.length}`)

  // superscript law: no plain m/s2
  chk('Z16 no plain m/s2 anywhere in ch-03.ts', !chapterSrc.includes('m/s2'))

  // the honest-model note must exist in the shipped chapter file
  chk('Z17 the honest kinetic-floor note shipped in the chapter head', chapterSrc.includes('HONEST KINETIC-FLOOR MODEL'))
}

let pass = 0; let fail = 0
runEngines()
await runPassThrough()
runModel()
runCensus()
for (const c of []) { void c; }
console.log(`TOTAL ${PASS + FAIL} checks: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL === 0) console.log('ALL GREEN')
else { console.log(`${FAIL} FAIL — the fails:`); for (const f of fails) console.log('  ' + f); process.exit(1) }
"""


# --------------------------------------------------------------------- JOB 3

def swap_book() -> None:
    src = READ(BOOK)
    # import chapter3
    assert "import { chapter2 } from './ch-02'" in src
    if "import { chapter3 }" not in src:
        src = src.replace("import { chapter2 } from './ch-02'",
                          "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'")
    # replace the planned ch.3 object with the shipped chapter3
    planned_pat = re.compile(
        r"  \{\n    number: 3,\n    slug: 'newtons-laws-deep',.*?\n  \},\n",
        re.S)
    m = planned_pat.search(src)
    if m:
        src = src[: m.start()] + "  chapter3,\n\n" + src[m.end():]
    else:
        assert "  chapter3,\n" in src, "neither planned ch.3 nor shipped chapter3 found in book.ts"
        print("book.ts already swapped — swap skipped (idempotent)")
    # refresh the STATUS header note (the whole RUN 17 open block -> the RUN 19 close)
    status_pat = re.compile(
        r" \* STATUS: IN-PROGRESS \(PHYSICS RUN 17, 2026-12-14.*?Nine chapters planned remain\.",
        re.S)
    new_status = (
        " * STATUS: IN-PROGRESS (PHYSICS RUN 19, 2026-12-16 — ch.3 'Newton's Laws in Full'\n"
        " * CLOSED COMPLETE 7 of 7 (~47k chapter words, seven gated seats, two gated\n"
        " * rasters, the honest kinetic-floor model shipped everywhere — breakaway\n"
        " * 12.5 N static / 10 N kinetic toll / slip threshold F = M·g·(μs_AB +\n"
        " * μk_floor) = 30 N, the old 32.5 static-mid-band misread kept ONLY as a\n"
        " * teaching distractor) by the RUN 17/18 seat swarm + the RUN 19 close\n"
        " * chain. ch.2 'Kinematics in Two Dimensions' CLOSED COMPLETE 6 of 6\n"
        " * (~44k chapter words, two gated rasters) by PHYSICS RUN 16 (2026-12-13);\n"
        " * ch.1 'Kinematics in One Dimension' CLOSED COMPLETE 6 of 6 by PHYSICS\n"
        " * RUN 15 (2026-12-12). Seven chapters planned remain."
    )
    src, n = status_pat.subn(new_status, src)
    if n == 0:
        print("STATUS header pattern not found — left untouched (inspect manually)")
    WRITE(BOOK, src)
    print("book.ts swapped: ch.3 shipped, pool retired, STATUS refreshed")


if __name__ == "__main__":
    WRITE(CH3, build_ch3())
    print(f"wrote {CH3} ({len(READ(CH3)):,} chars)")
    WRITE(VERIFY, VERIFY_SRC)
    print(f"wrote {VERIFY}")
    swap_book()
    print("done")
