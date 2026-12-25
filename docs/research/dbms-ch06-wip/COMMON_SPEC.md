# COMMON_SPEC — DBMS ch.6 'Storage and Indexing' (EXAM-GAP LANE RUN 51, job 555249)

Every seat MUST read this file in full before writing anything. You are one
seat of a 3-lesson whole-chapter swarm. Your deliverables:
1. `docs/research/dbms-ch06-wip/v-db6X.ts` — YOUR engine (a bun-runnable TS
   script with numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/dbms-ch06-wip/v-db6X.ts`), print the pass/fail census, save
   often. If a check fails, fix the PROSE PLAN (or the check) — never ship a
   number the engine contradicts.
2. `docs/research/dbms-ch06-wip/part-db6X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonDb6X: Lesson` (see the shape below).

## The world (pinned by pin_check_db6.py 101/101 GREEN — never invent a digit)

The club is the film-club world shipped in ch.1-5 (one census across
chapters):
- members: m1 Ana (Pune), m2 Bala (Delhi), m3 Cara (Pune), m4 Divya (Nashik),
  m5 Esha (Delhi), m6 Farid (null city). Ana's phones 555-0101 landline +
  555-0102 mobile live in the member_phone table (ch.4/5).
- films: Sahib (classic, 141 min), Ravan (drama, 128), Vastra (drama, 155).
- halls: Alpha (120 seats, caretaker Meera c1), Beta (80, Joseph c2),
  Gamma (150, Leela c3).
- the shipped fee census (ch.3): 5 rows — Ana's Sahib 60, Bala's Ravan 260,
  Cara's Vastra 70, Cara's Ravan 120, Divya's Sahib 0; sum 510, avg 102,
  max 260, min 0.
- ch.5's verdict: the BCNF schema member(mid, mname, mcity) 3 attrs,
  film(ftitle, fgenre, fminutes, hall, hour) 5, hallinfo(hall, seats, cname)
  3, fee(slip, mid, ftitle, amount, paid_on) 5 = 16 attr slots; the ledger's
  17 redundant fact-copies are GONE; scaling crossover S = 4.5; ratio 2.6.

## THE ARCHIVE (the chapter's vehicle — the club computerizes)

The club buys the office machine and the DBMS lays the four BCNF tables on
its disk as fixed-size pages. THE FESTIVAL GREW: seasons now carry 1000 fee
slips each; the archive holds 10 seasons = **10,000 fee rows**, a **400-row**
member table (the 6 founders + 394 later joiners), a **120-title** film
table, and the same 3-row hallinfo.

PINNED PAGE ARITHMETIC (recompute in your engine):
- page size 4096 B; page header 24 B; usable 4072 B.
- fee record fixed-width: slip INT 4 + mid CHAR(4) 4 + ftitle CHAR(16) 16 +
  amount INT 4 + paid_on DATE 4 = **32 B**.
- records/page = floor(4072/32) = **127**, slack **8 B**/page.
- fee pages = ceil(10000/127) = **79 pages** = 79x4096 = **323,584 B =
  316.0 KiB**.
- member record: mid 4 + mname CHAR(16) 16 + mcity CHAR(16) 16 = **36 B**;
  400 rows = 14,400 B -> **4 pages** (14400/4072 = 3.54).
- film record: ftitle 16 + fgenre CHAR(8) 8 + fminutes SMALLINT 2 +
  hall CHAR(8) 8 + hour SMALLINT 2 = **36 B**; 120 rows = 4,320 B ->
  **2 pages** (4320/4072 = 1.06).
- hallinfo record: hall 8 + seats 2 + cname 16 = **26 B**; 3 rows = 78 B ->
  **1 page**.
- archive total **86 pages = 352,256 B = 344.0 KiB**.
- a 20-season archive = 20,000 fee rows = **158 pages** (last page 61 rows).

PINNED I/O CENSUS:
- one random page read = **8 ms** (seek 5 + rotation 2.4 + transfer 0.6);
  sequential transfer 4096 B at 100 MB/s = **0.041 ms**/page.
- sequential fee scan = 8 + 79x0.041 = **11.24 ms**; reading the same 79
  pages as 79 random reads = **632 ms**; sequential wins **56.2x**.
- binary search over the 79 sorted fee pages = ceil(log2(80)) = **7 reads**
  (79/7 = 11.3x fewer I/Os than the scan).
- buffer pool = 64 pages (256 KiB). The door-desk loop = 5 full passes over
  the 79 fee pages: pool 64 -> **395 reads** (every re-reference evicted:
  79 > 64); pool >= 79 -> **79 reads** (passes 2..5 free); the pool law
  saves **316 reads**. A single scan re-references nothing (0% hits).
- update-in-place: Cara moves city on the BCNF archive = read 1 page +
  write 1 page = **2 I/Os** (ch.5's ledger needed a 2-row walk — the
  normalization dividend priced in I/Os).

## THE B+ TREE (fee index on slip, clustered — 6.2's census)

- interior page: k keys (4 B) + (k+1) child pointers (4 B): 8k + 4 <= 4072
  -> k = **508 keys, fanout 509**.
- leaf = data page (clustered): 127 records/page; the archive's tree:
  79 leaves, level-1 = ceil(79/509) = **1** -> **height 2**; the root holds
  78 keys + 79 pointers = **628 B = 15.3% of one page**.
- height-2 capacity = 509 x 127 = **64,643 rows**.
- THE FEDERATION (20 clubs share the software): 200,000 slips -> 1,575
  leaves, level-1 = ceil(1575/509) = **4** -> **height 3**; lookup = 3 reads
  vs scan 1575 = **525x**.
- capacity bounds: height 3 = 509^2 x 127 = **32,903,287** rows; height 4 =
  509^3 x 127 = **16,747,773,083 (~16.7 billion)**; a 1-billion-row archive
  needs height 4.
- THE TEACHING TREE: max 4 pointers/interior, max 3 entries/leaf, min 2/2,
  root exempt (>= 2 pointers, >= 1 entry). INSERT WALK, keys 1..10 ascending
  (the worst case — the rightmost cascade):
  - splits: **4 leaf splits** (at inserts 4, 6, 8, 10) + **1 interior
    split** (at insert 10, middle key **7 moves up**) + the root structure
    moved twice (created at insert 4, replaced at insert 10).
  - leaf split rule: 50/50, the FIRST key of the right leaf COPIES up;
    interior split: the MIDDLE key MOVES up (interiors hold no data).
  - FINAL SHAPE: root [7]; interior L [3,5] (children [1,2],[3,4],[5,6]);
    interior R [9] (children [7,8],[9,10]); height 3.
  - slack: insert 0 (leaf [0,1,2]) and 11 (leaf [9,10,11]) — NO split.
  - DELETE WALK: delete 1 = SILENT ([0,1,2] -> [0,2], min-fill holds);
    delete 2 -> leaf MERGE [0]+[3,4] = [0,3,4], IL drops to [5]; delete 5 ->
    leaf BORROW of 4 from the left sibling, separator 5 -> 3; delete 6 ->
    leaf merge, then INTERIOR MERGE (separator 7 comes down, siblings
    join), then ROOT CONTRACTION -> height 2.
  - FINAL SHAPE after deletes: root [7,9]; leaves [0,3,4],[7,8],[9,10,11].
- BULK LOAD vs row-at-a-time: sequential bulk-load at 100% fill = 79 leaves;
  row-at-a-time random inserts at the 2/3 convention: capacity floor(127 x
  2/3) = 84/page -> ceil(10000/84) = **120 leaves**; the fill tax = +41
  pages = **+51.9%**.
- archive lookup "slip 3761" = 2 reads (clustered: the row is IN the leaf);
  vs heap scan 79 = **39.5x**.

## THE HASH CENSUS (6.3's numbers)

- secondary/ hash entry: mid 4 + slip 4 + rid 4 = **12 B** ->
  floor(4072/12) = **339 entries/page**.
- static hashing: 64 buckets -> 10000/64 = **156.25 entries/bucket**; every
  bucket fits ONE page (156 <= 339) -> **0 overflow pages**; equality
  lookup = **1 read**; 64 index pages (vs the clustered tree's 79 + 1).
- 16 buckets (too few): 625/bucket -> 625/339 = 1.84 -> **2 pages/bucket**
  (32 index pages); every lookup = 2 reads — the overflow tax.
- EXTENDIBLE WALK (cap 3/bucket, keys = slips 1..16, h(k) = k's low bits):
  - the directory DOUBLED TWICE (at insert 7: g 1 -> 2; at insert 13:
    g 2 -> 3); FINAL: g = 3, 8 slots, 8 distinct buckets:
    [8,16], [1,9], [2,10], [3,11], [4,12], [5,13], [6,14], [7,15].
  - splits at 13..16 were clean 2/2 splits; the DEGENERATE case (all keys
    sharing the split bit -> a useless split, the bucket must rise again)
    is taught as a CAUTION — no walked instance (say so honestly).
  - local-vs-global law: a depth-d bucket owns every slot whose low d bits
    match its prefix; doubling happens ONLY when local depth == global.
- RANGE CENSUS: amounts uniform over the 27 multiples of 10 in [0,260]:
  370 slips each, +10 extras on 0 (380). The club's audit range [40,120] =
  9 values x 370 = **3330 slips**.
  - unclustered secondary tree on amount: ceil(10000/339) = **30 leaves**;
    range leaves ceil(3330/339) = **10**; reads = 2 + 10 = **12**; then
    3330 random row fetches = **26,640 ms** — vs the 11.24 ms scan the
    unclustered range LOSES by **2370x** (the classic trap).
  - clustered tree on amount: range leaves ceil(3330/127) = **27**; reads =
    2 + 27 = **29**; ~9.11 ms — beats the scan by **1.23x**.
  - hash on amount: no order -> ALL 64 buckets = 512 ms, worse than
    everything; AND one clustered index per table (the table lies on disk
    ONE way).
  - equality on mid: hash 1 read vs tree 2-3 reads — hash wins pure
    equality; skew (a champion renter) is a HASH-DEPTH fact, not a tree
    fact.
- THE LSM ECHO (named, not built): the festival counter writes 200 slips/s
  vs 5 lookups/s (write-heavy 40:1); a B+ insert writes 1-3 pages; the LSM
  memtable + sorted runs flush sequentially; merging two 4-entry sorted
  runs takes at most 4+4-1 = **7 comparisons**; 3 runs -> a lookup may
  descend 3 indexes (read amplification k); an 8-hour day at 200/s =
  200 x 28800 = **5,760,000 inserts**. The club's archive STAYS a B+
  tree; the counter gets the memtable.

## Quiz keys (PINNED, probed FREE vs the 782-key live census by pin_check_db6.py)

- 6.1 (seat A) **[0, 1, 1, 4, 3]**
- 6.2 (seat B) **[0, 1, 3, 0, 4]**
- 6.3 (seat C) **[0, 1, 4, 2, 0]**
Arrange each quiz item's options so the correct answer sits at these
indices. Pairwise Hamming spread 3/3/3; all in the one-repeat class.

## Format contract (BOOK_FORMAT essentials)

- Block types you may use: para, heading, callout (insight/warn/definition/
  theorem/historical/exam), terms, equation, derivation, example, figure
  (inline SVG string), table, list (marker 'roman' for example runs),
  quiz (5 questions), exercises (15 questions L1..L6 = 2/3/3/3/2/2 with
  steps-array solutions), formula, algorithm.
- Every exercise `solution` is a steps ARRAY (Cengage chain: first line sets
  up with "Sol. ...", one move per line, connective-led lines get the tag
  column, final `answer:` line — never "Answer:" prefix text, no step
  numbers).
- Quiz: 5 items, `answer` = option INDEX, `explain` says why wrong options
  fail. YOUR KEY IS PINNED above — arrange the options so the correct
  answers sit at the pinned indices.
- The result-box convention: derivation `result` math inside `$...$` with
  SHORT clauses; `title`s and step `label`s render PLAIN (no $...$).
- Inline math in paras/table cells: `$...$` KaTeX. TeX commands in TS string
  literals need DOUBLE backslashes (`\\rightarrow`). In SVG text: PLAIN text
  only — no $, no markup; minus is U+2212 '−'; no caret `^` (superscripts in
  plain text use Unicode superscripts like 2ⁿ, 10¹²; in math use KaTeX).
- Figures: self-contained SVG strings (viewBox, aria-label), the DLD slate
  palette ONLY (11 hexes below), font ui-sans-serif system-ui, text with
  white stroke halo (stroke #ffffff stroke-width 3 paint-order stroke).
  >= 4 body figures + >= 3 SOLUTION figures per lesson.
- Terms: 5-8 term/def pairs per lesson (feeds flashcards).
- concepts: 5-8 phrases. objectives: "by the end you will..." list.
- sources: cite the keys cs-db-sks7e-ch9-10, cs-db-gate-s9, cs-db-ugcnet-u4.

## THE DLD SLATE PALETTE (11 hexes — the ONLY colors any figure may use)

ink #1e293b, mid #64748b, slate #334155, sep #94a3b8, panel #e2e8f0,
teal #059669, blue #2563eb, violet #7c3aed, amber #d97706, red #dc2626,
white #ffffff. NO other hex anywhere in your SVGs. No blue/indigo rule does
NOT apply to the CS shelf (the slate census is the CS palette — blue
#2563eb IS a member).

## Hard floors (the verifier enforces)

- >= 6300 counted words of body prose per lesson (the site's counter counts
  words in para/heading/callout/terms/example/table/list/quiz/exercise/
  derivation text — write ~7000 raw to be safe).
- 15 exercises, levels exactly L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6
  (2/3/3/3/2/2), every one with a full steps-array solution.
- 5 quiz items with the pinned key. >= 4 body + >= 3 solution figures.
- Lesson id as pinned in your spec; prerequisites exactly as pinned.

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonDb6X: Lesson = { id, number: '6.N', title, ...blocks }
export { lessonDb6X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (c6A, db6ATxt, ...) so no cross-seat name can collide.
- No lone backslash-letter anywhere; TeX inside TS strings double-backslashed.
- Word count: aim 6800-7500 raw words. Quality > padding: every number from
  the pinned census, every claim earned.

## Hygiene laws (amendments 15/16 + the raw-TeX repair)

- No caret `^` in any PLAIN text (SVG text, table cells, quiz fields,
  captions, concepts, objectives, titles). Use Unicode superscripts (2¹⁰,
  10⁹) or wrap in $...$ KaTeX.
- SVG text elements: plain text, U+2212 minus '−', no raw tags inside.
- No retired hexes; the DLD slate 11 only.
- Labels >= 11px font-size; never overlap text on strokes (the white halo
  helps); audit your own figure layout at 390px AND 1280px mentally.
- Every figure referenced by surrounding prose; captions teach.
- No emoji anywhere. No "TODO". No placeholders.
- Byte-honesty: the engines re-run inside the chapter verifier — a number
  the engine cannot reproduce must NOT appear in the prose.
