#!/usr/bin/env python3
"""
assemble_eng3_close.py — LANG RUN 7 CLOSING assembler for english ch.3
'The Grammar Core II': rebuilds
src/data/library/books/languages/english/ch-03.ts from the four whole-seat
part files (part-eng301/302/303/304.ts — import-stripped, ONE shared helper
block kept (3.1's byte-identical copy; 3.2/3.3/3.4's dropped), the seat's
own unique helpers (rungDisc / eng4Tri / const3Lanes) preserved), applies
the 2284c81f library-wide DLD slate palette migration pass (the parts were
banked in the pre-migration warm scheme; the shipped file lands in the
11-color census byte-honest per role, the english ch-02.ts mapping),
sets the CLOSED chapter shape — status 'complete', lessons [301..304],
plannedLessons: [] — swaps book.ts's inline chapter3 object for the import
(the 6 trim lines die with the object, asserted absent) and refreshes the
book.ts STATUS comment.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng3_close.py
"""

import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/english-ch03-wip'
CH = ROOT / 'src/data/library/books/languages/english/ch-03.ts'
BOOK = ROOT / 'src/data/library/books/languages/english/book.ts'

PARTS = ['part-eng301.ts', 'part-eng302.ts', 'part-eng303.ts', 'part-eng304.ts']
EXPECTED = {
    'part-eng301.ts': 'lessonEng301',
    'part-eng302.ts': 'lessonEng302',
    'part-eng303.ts': 'lessonEng303',
    'part-eng304.ts': 'lessonEng304',
}

# the 2284c81f library-wide palette migration, role-mapped exactly as the
# english ch-02.ts pass mapped them (verified against the shipped ch-02.ts)
PALETTE_MAP = {
    '#166534': '#1e293b',  # ink: green ink -> slate ink
    '#65a30d': '#64748b',  # mid: lime -> slate mid
    '#0d9488': '#059669',  # teal -> emerald
    '#0f766e': '#334155',  # tealInk -> slate dark
    '#d97706': '#d97706',  # amber kept
    '#ea580c': '#7c3aed',  # orange accent -> violet
    '#dc2626': '#dc2626',  # red kept
    '#16a34a': '#2563eb',  # structure green -> blue
    '#fef3c7': '#e2e8f0',  # panel -> slate panel
    '#ffedd5': '#e2e8f0',  # panel2 -> slate panel
    '#fcd34d': '#94a3b8',  # sep -> slate separator
    '#5eead4': '#94a3b8',  # faint -> slate faint
    '#ffffff': '#ffffff',  # white kept
    '#fffdf5': '#ffffff',  # paper -> white
}
SLATE_11 = {'#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed',
            '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'}

HEADER = """/* ==================================================================
 * English — chapter 3 "The Grammar Core II" — CLOSED COMPLETE 4 of 4.
 *
 * Authored by LANG RUN 5 (seats 3.2 + 3.3, orchestrator-written after the
 * mid-run snapshot rollback and the empty-response wall, per the RUN 3/4
 * precedents), LANG RUN 6 (seat 3.1 'The Modals' Register' banked whole on
 * the first solo relaunch; the four chapter rasters generated and
 * VLM-gated under the NO-WATERMARK gate) and LANG RUN 7 (seat 3.4
 * 'The Articles and the Prepositions' written by the orchestrator from
 * spec-eng304.md after the RUN 6 agent deaths, per the RUN 5/6 law).
 *
 * The seats: 3.1 'The Modals' Register' (the nine-modal census, the
 * four-rung politeness ladder, the six-rung commitment scale, the
 * negation trap, the two-job map); 3.2 'The Conditional Ladder' (zero/
 * first/second/third, the subjunctive were, the mixed named honestly);
 * 3.3 'The Reported Speech and the Tags' (the eight-cell backshift
 * staircase, the honest collision, the six deictic shifts, the vantage
 * law, the three tag laws and the four specials); 3.4 'The Articles and
 * the Prepositions' (the four-cell wheel, the sound law, the mention
 * rhythm, the zero article's eight families, the-the's seven families,
 * the in/on/at twin towers, the 6+6 collocation register, the six-slip
 * Indian census — the 'Relatives' tail of planned line 4 DEFERRED
 * honestly, named in 3.4's close).
 *
 * PROVENANCE: ground = the RUN 1 bank (Murphy EGU 5e 145 units, Swan PEU,
 * CEFR coe.int Table 3's B2 grammatical-control row) + the ch.3 web
 * ground (Cambridge Dictionary Grammar 'Modals and modality'; British
 * Council LearnEnglish conditionals pages; SOURCE_LOG
 * lang-eng-web-ground-ch03). Every ARITHMETIC fact is brute-force pinned
 * in docs/research/english-ch03-wip/pin_check_eng301.py (59/59 GREEN)
 * and re-checked by scripts/verify-english-ch03.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every example, figure, quiz item and
 * exercise below is OUR OWN.
 *
 * PALETTE: the seats were banked in the pre-migration warm scheme; the
 * 2284c81f library-wide DLD slate migration pass is applied here at
 * assembly (role-mapped exactly as the shipped ch-02.ts was mapped) —
 * the file lands in the 11-color census.
 *
 * Assembled by scripts/assemble_eng3_close.py from
 * docs/research/english-ch03-wip/part-eng301.ts / part-eng302.ts /
 * part-eng303.ts / part-eng304.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

"""


def strip_part(name: str) -> str:
    text = (WIP / name).read_text()
    stripped = re.sub(
        r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert 'import ' not in stripped, f'{name}: import survived the strip'
    assert f'export const {EXPECTED[name]}' in stripped, f'{name}: lesson export missing'
    return stripped


def helper_block(p301_text: str) -> str:
    i = p301_text.index('const c31 = { ink:')
    j = p301_text.index("parts.join('')}</svg>")
    j = p301_text.index('\n', j) + 1
    return p301_text[i:j]


def main() -> None:
    raw = {n: strip_part(n) for n in PARTS}
    hb = helper_block(raw['part-eng301.ts'])
    assert 'export const' not in hb, 'helper block swallowed an export'

    parts = []
    for n in PARTS:
        t = raw[n]
        cnt = t.count(hb)
        assert cnt == 1, f'{n}: shared helper block count {cnt} (expected 1, byte-identical)'
        if n == 'part-eng301.ts':
            t2 = t  # seat 3.1 OWNS the shared helper block — its copy ships
        else:
            t2 = t.replace(hb, '', 1)
            assert 'const c31' not in t2, f'{n}: helper copy survived'
        assert f"const {EXPECTED[n]}" in t2
        parts.append(t2.strip('\n'))

    # book.ts summary (raw, escapes intact) — from the inline ch.3 object,
    # or idempotently from the shipped ch-03.ts
    book_text = BOOK.read_text()
    m = re.search(r"slug: 'grammar-core-ii',.*?summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", book_text, re.S)
    if not m:
        ch_text = CH.read_text() if CH.exists() else ''
        m = re.search(r"slug: 'grammar-core-ii',\s*\n\s*title: 'The Grammar Core II',\s*\n\s*summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", ch_text)
    assert m, 'chapter-3 summary not found in book.ts or ch-03.ts'
    summary_raw = m.group(1)

    chapter = f"""
export const chapter3: Chapter = {{
  number: 3,
  slug: 'grammar-core-ii',
  title: 'The Grammar Core II',
  summary:
    '{summary_raw}',
  status: 'complete',
  lessons: [lessonEng301, lessonEng302, lessonEng303, lessonEng304],
  plannedLessons: [],
}}
"""

    out = HEADER + '\n\n'.join(parts) + '\n' + chapter

    # the 2284c81f warm->slate migration pass over the whole shipped file
    hits = {k: out.count(k) for k in PALETTE_MAP if k in out}
    for warm, slate in PALETTE_MAP.items():
        out = out.replace(warm, slate)
    hexes = set(re.findall(r"'#[0-9a-fA-F]{6}'", out))
    hexes = {h[1:-1] for h in hexes}
    rogue = hexes - SLATE_11
    assert not rogue, f'palette census broke: rogue hexes {rogue}'
    print(f'palette pass: warm tokens replaced {hits}')
    print(f'palette census: {len(hexes)} distinct hexes, all in the 11-color DLD slate set')

    CH.write_text(out)
    print(f'wrote {CH} ({len(out)} bytes, {len(out.splitlines())} lines)')

    book_new = book_text
    if "from './ch-03'" in book_new and '\n  chapter3,\n' in book_new:
        print('book.ts: chapter3 import + swap already in (idempotent skip)')
    else:
        if "from './ch-03'" not in book_new:
            book_new = book_new.replace(
                "import { chapter2 } from './ch-02'",
                "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'")
            assert "from './ch-03'" in book_new, 'import insert failed'
        # swap the inline ch.3 object for the import
        m2 = re.search(r"  \{\n    number: 3,\n.*?\n  \},\n", book_new, re.S)
        assert m2, 'inline ch.3 object not found'
        assert "number: 4," in book_new[m2.end():m2.end() + 200], 'regex spanned past ch.3'
        book_new = book_new[:m2.start()] + '  chapter3,\n' + book_new[m2.end():]
        print('book.ts: chapter3 import + swap done')

    trims = ['Question tags (do you?', 'Prefer and would rather', 'Modals and Auxiliary Verbs',
             'Relative Clauses and Reported Speech', 'The modal auxiliaries', 'Have something done']
    hits2 = [l for l in trims if l in book_new]
    assert not hits2, f'trim leak lines present in book.ts: {hits2}'
    print(f'book.ts: all {len(trims)} trim lines absent (asserted)')

    # STATUS refresh (honest census)
    status_pat = re.compile(r" \* STATUS: [^\n]*\n( \* [^\n@]*\n)*?", re.M)
    m3 = re.search(r" \* STATUS: PLANNED[^\n]*\n(?: \* [^\n]*\n){0,3}", book_new)
    if m3:
        fresh = (" * STATUS: IN-PROGRESS — 3 of 10 chapters shipped (ch.1 the sentence's\n"
                 " * anatomy; ch.2 'The Grammar Core I' — LANG RUNS 2-4; ch.3 'The Grammar\n"
                 " * Core II' — LANG RUNS 5-7, the articles-and-prepositions seat landing\n"
                 " * the chapter CLOSED COMPLETE 4 of 4); 7 chapters planned.\n")
        book_new = book_new[:m3.start()] + fresh + book_new[m3.end():]
        BOOK.write_text(book_new)
        print('book.ts: STATUS comment refreshed (3 of 10 shipped)')
    else:
        BOOK.write_text(book_new)
        print('book.ts: STATUS comment already refreshed (idempotent)')

    print('ASSEMBLY DONE (CLOSED 4/4 — chapter complete, slate census byte-honest)')


if __name__ == '__main__':
    main()
