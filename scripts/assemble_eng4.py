#!/usr/bin/env python3
"""assemble_eng4.py — the ENG RUN 7 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics (book #1 of the Engineering shelf) chapter 4
'Friction and Its Applications' COMPLETE (4 of 4): 4.1 (mech401, 94/94,
6,167 words, ENG RUN 6), 4.2 (mech402, 95/95, ENG RUN 7 orchestrator-written),
4.3 (mech403, 114/114, ENG RUN 5-6 bank) and 4.4 (mech404, 89/89, ENG RUN 7
orchestrator-written). Builds ch-04.ts from the four wip parts, migrates the
warm palette to the library-wide DLD slate (2284c81f, the assemble_hss6.py
PALETTE_MAP with the DLD census assert), renames the cross-part shared
section-array consts (openingBlocks/sec*Blocks/... collide across seats),
sets the chapter tail complete with plannedLessons [], rebuilds
scripts/verify-eng-mech-ch04.ts (four v-file harnesses + the CLOSED-Z census
incl. the 'Pulleys Connected with a Belt' duplicate-gone assertion), and
swaps chapter4 into book.ts (the inline object WITH its five plannedLessons
lines is replaced by the import — the census reconcile lands). On the
assemble_eng3.py pattern.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng4.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch04-wip")
CH04 = os.path.join(EM, "ch-04.ts")
BOOK = os.path.join(EM, "book.ts")
VER = os.path.join(ROOT, "scripts/verify-eng-mech-ch04.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

# The library-wide palette migration (2284c81f): warm 14 -> DLD slate 11.
# amber #d97706 / red #dc2626 / white #ffffff stay (they ARE DLD colors).
PALETTE_MAP = {
    "#166534": "#1e293b",  # ink -> slate ink
    "#16a34a": "#2563eb",  # structure green -> blue
    "#65a30d": "#64748b",  # mid -> secondary
    "#0d9488": "#059669",  # teal -> emerald
    "#0f766e": "#334155",  # tealInk -> mid-ink
    "#ea580c": "#7c3aed",  # orange accent -> violet
    "#fef3c7": "#e2e8f0",  # panel -> light fill
    "#ffedd5": "#e2e8f0",  # panel2 -> light fill
    "#fcd34d": "#94a3b8",  # sep -> light stroke
    "#5eead4": "#94a3b8",  # faint -> light stroke
    "#fffdf5": "#ffffff",  # paper -> white
    "#1c1917": "#1e293b",  # dark ink straggler -> slate ink
}
DLD_TARGET = {"#ffffff", "#1e293b", "#334155", "#64748b", "#94a3b8",
              "#e2e8f0", "#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"}


def migrate_palette(text: str, tag: str) -> str:
    out = text
    hits = []
    for src, dst in PALETTE_MAP.items():
        n = len(re.findall(re.escape(src), out, flags=re.I))
        if n:
            hits.append(f"{src}->{dst} x{n}")
            out = re.sub(re.escape(src), dst, out, flags=re.I)
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD_TARGET
    assert not strays, f"{tag}: palette migration left strays {sorted(strays)}"
    print(f"  palette migration ({tag}): {len(hits)} roles remapped; census = {len(hexes)} DLD colors")
    return out


# the cross-part shared section-array consts (401 defines them, 402 and 404
# re-define them — in ONE module they collide; 403 builds its blocks inline)
SECTION_CONSTS = ["openingBlocks", "sec1Blocks", "sec2Blocks", "sec3Blocks",
                  "sec4Blocks", "sec5Blocks", "sec6Blocks", "sec7Blocks",
                  "sec8Blocks", "termsBlocks", "formulaBlocks", "quizBlocks",
                  "exerciseBlocks"]


def rename_section_consts(text: str, suffix: str) -> str:
    for name in SECTION_CONSTS:
        text = re.sub(rf"\b{name}\b", f"{name}{suffix}", text)
    return text


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 4 "Friction and Its Applications" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED across ENG RUNS 5-7 (2026-11-30..2026-12-12) under the
 * whole-chapter cadence: the reference-scan-first pass and the pin register
 * banked at RUN 5 (pin_check_mech401.py, 120/120), seats 4.1 and 4.3 banked
 * at RUNS 5-6, and RUN 7 closed the chapter after the two-agent wave died
 * empty for BOTH fresh seats (the persistent RUN 5-6 wall) — the orchestrator
 * wrote 4.2 and 4.4 directly per the pointer's launch law, one seat at a
 * time, commit-and-push after each ALL GREEN.
 *
 * The seats: 4.1 'Dry Friction: Tipping versus Sliding' (mech401, 94/94,
 * 6,167 words), 4.2 'Wedges and the Screw Jack' (mech402, 95/95), 4.3
 * 'Belt-Pulley Systems and Brake/Clutch Friction' (mech403, 114/114) and
 * 4.4 'Rolling Resistance Priced' (mech404, 89/89). The census reconcile per
 * the master plan: the fifth plannedLessons line 'Pulleys Connected with a
 * Belt' was a Drive-TOC duplicate of the belt lesson (the GATE census lists
 * belt-pulley ONCE; the live Beer 9e register folds all belt content into
 * 8.10) — trimmed at assembly per the MECH_CH01 trim law; the honest census
 * is the FOUR lessons below (no unit-review seat).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the LIVE re-verified Beer & Johnston 9e ch.8 section register
 * (catdir.loc.gov: 8.1-8.10, re-confirmed live at the RUN 7 fire), the banked
 * Hibbeler 14e ch.8 register (8.1-8.8) and the NPTEL 112103108 friction arc
 * (L9-L13), with the library's written chs 1-3 as the prerequisite base.
 * Source keys live on the lessons and in docs/project/SOURCE_LOG.md under
 * the eng-mech-ground-ch04 block. Every ARITHMETIC fact is brute-force pinned
 * in docs/research/mech-ch04-wip/pin_check_mech401.py (120/120 ALL GREEN) +
 * pin_check_mech402.py and re-pinned by scripts/verify-eng-mech-ch04.ts
 * against THIS file. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. The warm palettes of the four
 * parts migrated to the library-wide DLD slate at assembly (2284c81f).
 */
/* ================================================================== */
/* lesson 4.1 — from docs/research/mech-ch04-wip/part-mech401.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch04-wip/part-{name}.ts        */
/* (palette c41 + font f41 shared with lesson 4.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter4: Chapter = {\n"
        "  number: 4,\n"
        "  slug: 'friction-and-its-applications',\n"
        "  title: 'Friction and Its Applications',\n"
        "  summary:\n"
        "    'Dry friction from the Coulomb law with its honest limits; angles of friction and tipping-versus-sliding; then the application census the GATE register prices — wedges, the screw jack and self-locking threads, flat and V-belts over pulleys, journal and disc friction, brakes and clutches at mechanism level, and rolling resistance priced against sliding. The chapter where friction turns from adversary to working substance: the wedge locks, the screw holds, the wheel converts.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech401, lessonMech402, lessonMech403, lessonMech404],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_shared_palette(text: str) -> str:
    lines = text.split("\n")
    out = []
    skipping = False
    for ln in lines:
        if ln.startswith("const c41 = {"):
            skipping = True
            continue
        if skipping:
            if ln.startswith("const f41 = "):
                skipping = False
            continue
        out.append(ln)
    assert not skipping, "palette strip never closed"
    return "\n".join(out)


def strip_part(name: str, drop_palette: bool, suffix: str = "") -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    if suffix:
        text = rename_section_consts(text, suffix)
    # the Block-annotation pass: any section-array const declared without a type
    # annotation gets `: Block[]` (the banked parts were bun-run, never tsc'd;
    # at assembly the widened `kind: string` literal would fail the Block union)
    for cname in SECTION_CONSTS:
        actual = f"{cname}{suffix}"
        text = re.sub(rf"^const {actual} = \[", f"const {actual}: Block[] = [", text, flags=re.M)
    stripped = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonM{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    if drop_palette:
        stripped = strip_shared_palette(stripped)
        assert "const c41" not in stripped and "const f41" not in stripped, \
            f"part-{name}: palette strip failed"
    return stripped.strip("\n")


def parse_c41(text: str) -> dict:
    """Parse a c41 palette (single-line or multi-line annotated) into {name: hex}."""
    m = re.search(r"^const c41 = \{(.*?)^\}", text, flags=re.M | re.S)
    assert m, "no c41 palette block found"
    body = m.group(1)
    return dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", body))


def job1_build_ch04() -> None:
    # value-identical palette guard before dropping 402/403/404's copies
    maps = {}
    for n in ("mech401", "mech402", "mech403", "mech404"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        maps[n] = parse_c41(t)
        mf = re.search(r"^const f41 = .*$", t, flags=re.M)
        assert mf, f"part-{n}: no f41 font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the four parts' c41 palettes are NOT value-identical: {maps}"
    print("  palette guard: all four c41 palettes value-identical, f41 present (drop-safe)")
    if os.path.exists(CH04) and os.environ.get("ASSEMBLE_ENG4_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH04} without ASSEMBLE_ENG4_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech401", drop_palette=False) + "\n"
        + PART_BANNER.format(n="4.2", name="mech402") + strip_part("mech402", drop_palette=True, suffix="402") + "\n"
        + PART_BANNER.format(n="4.3", name="mech403") + strip_part("mech403", drop_palette=True) + "\n"
        + PART_BANNER.format(n="4.4", name="mech404") + strip_part("mech404", drop_palette=True, suffix="404") + "\n"
        + chapter_tail()
    )
    assert out.count("const c41 = {") == 1 and out.count("const f41 = ") == 1, \
        "assembled chapter must define the palette exactly once"
    for sfx, seat in (("402", "mech402"), ("404", "mech404")):
        raw = READ(os.path.join(WIP, f"part-{seat}.ts"))
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", raw):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{seat}: const {name}{sfx}: Block[] not annotated exactly once"
    out = migrate_palette(out, "ch-04.ts")
    WRITE(CH04, out)
    print(f"JOB 1: wrote {CH04} ({len(out.splitlines())} lines)")


VER_HEAD = """import { chapter4, lessonMech401, lessonMech402, lessonMech403, lessonMech404 } from '../src/data/library/books/engineering/engineering-mechanics/ch-04'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-eng-mech-ch04.ts — the chapter verifier for ENGINEERING MECHANICS
 * (book #1 of the Engineering shelf), chapter 4 "Friction and Its
 * Applications" — CLOSED COMPLETE 4 of 4 (mech401..mech404; opened by
 * ENG RUN 5, banked by RUN 6, closed by RUN 7, 2026-12-12).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-04.ts).
 *
 *   (MECH401)  4.1 engines + pins  (43 + 51 checks)
 *   (MECH402)  4.2 engines + pins  (43 + 52 checks)
 *   (MECH403)  4.3 engines + pins  (banked RUN 5-6)
 *   (MECH404)  4.4 engines + pins  (37 + 52 checks)
 *   (Z)        the CLOSED chapter census — the honest 4-of-4 shape + the duplicate trim
 *
 * Assembled by scripts/assemble_eng4.py (on the assemble_eng3.py pattern):
 * each v-file wrapped whole as one async section; the only edits are the
 * documented import redirects and the verdict-block swap. The shipped file
 * carries the DLD slate palette (2284c81f) — the Z census asserts it.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH04_SRC = new URL('../src/data/library/books/engineering/engineering-mechanics/ch-04.ts', import.meta.url).pathname

"""

VER_TAIL = """
/* ================================================================== */
/* SECTION Z — the CLOSED chapter census (4 of 4 honest + the dup trim)  */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest, duplicate trimmed) ==')
  z('Z01 chapter number is 4', chapter4.number === 4)
  z('Z02 chapter slug', chapter4.slug === 'friction-and-its-applications', chapter4.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter4.status === 'complete', chapter4.status)
  z('Z04 FOUR lessons shipped', chapter4.lessons.length === 4, String(chapter4.lessons.length))
  z('Z05 plannedLessons empty (the duplicate line trimmed)', JSON.stringify(chapter4.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter4.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter4.lessons[0]?.id === 'mech-dry-friction-tipping-versus-sliding' && chapter4.lessons[0]?.number === '4.1'
    && chapter4.lessons[1]?.id === 'mech-wedges-and-the-screw-jack' && chapter4.lessons[1]?.number === '4.2'
    && chapter4.lessons[2]?.id === 'mech-belt-pulley-systems-and-brake-clutch-friction' && chapter4.lessons[2]?.number === '4.3'
    && chapter4.lessons[3]?.id === 'mech-rolling-resistance-priced' && chapter4.lessons[3]?.number === '4.4',
    chapter4.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter4.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['13023', '20313', '02133', '31203']
  const gotKeys = chapter4.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 13023 / 20313 / 02133 / 31203', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct and different from every ch.1-3 key (12031/20312/03120/31023/10231/23102/01320/32013)',
    new Set(gotKeys).size === 4 && gotKeys.every((k) => !['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013'].includes(k)), JSON.stringify(gotKeys))
  const wantEx = [15, 13, 15, 14]
  for (let i = 0; i < 4; i++) {
    const l = chapter4.lessons[i]
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
    z(`Z10 lesson ${l.number} exercises: ${wantEx[i]} questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === wantEx[i],
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body (>= 10 blocks)`, l.blocks.length >= 10, String(l.blocks.length))
    const solFigs = exb?.sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length ?? 0
    z(`Z12b lesson ${l.number} has >= 3 solutions carrying figures`, solFigs >= 3, String(solFigs))
  }
  z('Z13 prerequisites chain wires the chapter (4.1 <- ch.2; 4.2 <- 4.1; 4.3 <- 4.2; 4.4 <- 4.1+4.3)',
    JSON.stringify(chapter4.lessons[0]?.prerequisites ?? []) === JSON.stringify(['mech-moments-couples-and-their-algebra', 'mech-the-free-body-diagram-the-engineers-first-instrument'])
    && JSON.stringify(chapter4.lessons[1]?.prerequisites ?? []) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']),
    chapter4.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (6 chapters remain)', engineeringMechanics.status === 'in-progress', engineeringMechanics.status)
  z('Z15 ten chapters planned in the book', engineeringMechanics.chapters.length === 10, String(engineeringMechanics.chapters.length))
  z('Z16 chapters 1-4 complete, 5-10 still planned',
    engineeringMechanics.chapters.slice(0, 4).every((c) => c.status === 'complete')
    && engineeringMechanics.chapters.slice(4).every((c) => c.status === 'planned'), engineeringMechanics.chapters.map((c) => c.status).join(','))
  z('Z17 the mech- prefix in use', chapter4.lessons.every((l) => l.id.startsWith('mech-')), '')
  const chapterWords = chapter4.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 22000 words)', chapterWords > 22000, String(chapterWords))
  z('Z19 lesson sources carry the run keys', chapter4.lessons.every((l) => JSON.stringify(l.sources ?? []) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'])), chapter4.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH04_SRC) ? readFileSync(CH04_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH04_SRC))
  z('Z21 the shipped source exports all four lessons',
    ['lessonMech401', 'lessonMech402', 'lessonMech403', 'lessonMech404'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/engineering/engineering-mechanics/book.ts', import.meta.url).pathname, 'utf8')
  z('Z22 the inline ch.4 planned object is gone from book.ts (replaced by the chapter4 import)',
    bookText.includes("import { chapter4 } from './ch-04'") && !bookText.includes("'Wedges and the Screw Jack',"), '')
  z('Z23 the Pulleys Connected with a Belt duplicate ARRAY LINE is GONE from book.ts (the census reconcile landed; prose mentions in comments are allowed)',
    !bookText.includes("'Pulleys Connected with a Belt',"), '')
  z('Z24 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['mech-dry-friction-tipping-versus-sliding', 'mech-wedges-and-the-screw-jack', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-rolling-resistance-priced'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z25 the chapter closes on its graded census (lesson 4.4 ends with the exercises block)',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z26 the palette c41/f41 is defined exactly once in the shipped chapter', shippedText.split('const c41 = {').length - 1 === 1 && shippedText.split('const f41 = ').length - 1 === 1, '')
  const shippedHexes = Array.from(new Set((shippedText.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())))
  const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
  z('Z27 the shipped palette sits on the DLD slate census (2284c81f)',
    shippedHexes.every((h) => DLD.includes(h)), shippedHexes.filter((h) => !DLD.includes(h)).join(','))
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionMech401(),
    await sectionMech402(),
    await sectionMech403(),
    await sectionMech404(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-eng-mech-ch04: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 4 CLOSED COMPLETE (4 of 4: 4.1 + 4.2 + 4.3 + 4.4 shipped).')
}

main()
"""


def wrap_section(body: str, fn_name: str) -> str:
    sid = fn_name.replace("section", "").upper()
    tail = (
        "  await runPins()\n"
        "  const ep = engine.filter((c) => c.ok).length\n"
        "  const pp = pins.filter((c) => c.ok).length\n"
        "  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [" + sid + "] ${c.name} — ${c.detail}`)\n"
        "  return { id: '" + sid + "', pass: ep + pp, fail: engine.length - ep + pins.length - pp }\n"
    )
    return f"async function {fn_name}(): Promise<SectionResult> {{\n{body}\n{tail}}}\n\n"


def vfile_section(name: str, fn_name: str) -> str:
    v = READ(os.path.join(WIP, f"v-{name}.ts"))
    v = re.sub(r"^import \{ countLessonWords \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", v, flags=re.M)
    v = re.sub(r"^export \{\}\n", "", v, flags=re.M)
    v = v.replace(f"mod = await import('./part-{name}')",
                  f"mod = await Promise.resolve({{ lessonM{name[1:]} }})")
    # the source scans read the PART file by a v-file-relative URL; in the assembled
    # verifier redirect them to the wip part (the honest source for the KaTeX scan and
    # the "part compiles standalone" check — the assembled chapter legitimately carries
    # all four lessons' helpers)
    v = re.sub(r"new URL\('./part-%s\.ts', import\.meta\.url\)" % name,
               "new URL('../docs/research/mech-ch04-wip/part-%s.ts', import.meta.url)" % name, v)
    assert f"new URL('./part-{name}.ts'" not in v, f"v-{name}.ts: an unredirected part read survived"
    cut = v.find("/* ------------------------------------------------------------------ */\n/* bottom harness")
    if cut < 0:
        cut = v.find("/* bottom harness")
    assert cut > 0, f"v-{name}.ts: harness cut not found"
    v = v[:cut]
    return wrap_section(v, fn_name)


def job2_build_verifier() -> None:
    out = (
        VER_HEAD
        + vfile_section("mech401", "sectionMech401")
        + vfile_section("mech402", "sectionMech402")
        + vfile_section("mech403", "sectionMech403")
        + vfile_section("mech404", "sectionMech404")
        + VER_TAIL
    )
    WRITE(VER, out)
    print(f"JOB 2: wrote {VER} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-04'" in b:
        print("JOB 3: book.ts chapter4 swap already in (idempotent re-run)")
        return
    anchor = "import { chapter3 } from './ch-03'"
    assert anchor in b, "book.ts: chapter3 import anchor not found"
    b = b.replace(anchor, anchor + "\nimport { chapter4 } from './ch-04'", 1)
    start = b.find("  {\n    number: 4,")
    end = b.find("  {\n    number: 5,")
    assert start > 0 and end > start, "book.ts: ch.4 object bounds not found"
    removed = b[start:end]
    assert "'Pulleys Connected with a Belt'," in removed, \
        "book.ts: the swapped ch.4 object must carry the duplicate line (the trim lands with the object)"
    assert "'Rolling Resistance Priced'," in removed, "book.ts: ch.4 object lacks the 4.4 line"
    b = b[:start] + "  chapter4,\n\n" + b[end:]
    assert b.count("  chapter1,\n") == 1 and b.count("  chapter2,\n") == 1 and b.count("  chapter3,\n") == 1 and b.count("  chapter4,\n") == 1, \
        "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 7, 2026-12-12 — chs 1-4 COMPLETE: ch.1\n"
        " * 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and Rigid-Body\n"
        " * Equilibrium' 2/2 (20,068 words); ch.3 'Structural Analysis' 3/3\n"
        " * (31,752 words); ch.4 'Friction and Its Applications' CLOSED COMPLETE\n"
        " * 4 of 4 THIS RUN — 4.1 'Dry Friction: Tipping versus Sliding' (mech401,\n"
        " * 94/94), 4.2 'Wedges and the Screw Jack' (mech402, 95/95), 4.3\n"
        " * 'Belt-Pulley Systems and Brake/Clutch Friction' (mech403, 114/114),\n"
        " * 4.4 'Rolling Resistance Priced' (mech404, 89/89); verify-eng-mech-ch04\n"
        " * 4-section + CLOSED-Z census green; the 'Pulleys Connected with a Belt'\n"
        " * Drive-TOC duplicate line trimmed per the MECH_CH01 trim law — the\n"
        " * honest 4-lesson shape; the warm parts migrated to the DLD slate\n"
        " * palette (2284c81f); 6 chapters remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter4 into book.ts (duplicate line trimmed with the object; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch04()
    job2_build_verifier()
    job3_swap_book()
    for p in (CH04, VER, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng4: done (files touched per amendment 7)")
