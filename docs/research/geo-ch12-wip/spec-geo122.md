# SPEC geo122 — Geometry 12.2 "The Book in One Page: the Theorem Map" (RUN 146, Task 12-b)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/geo-ch12-wip/part-geo122.ts`**
Export `export const lessonGeo122: Lesson`. **Write it in at least 4 STAGED SAVES** (create with
palette + helpers + opening, append each section with Edit) so partial work survives a death.

READ FIRST: this spec; `/home/z/my-project/docs/research/geo-ch11-wip/part-geo111.ts` (FORMAT
EXEMPLAR — shape only, never copy content); `/home/z/my-project/src/data/library/types.ts`;
`/home/z/my-project/docs/research/GEO_CH12_MASTER_PLAN.md` (the reference ground).

## 1. IDENTITY (verbatim)

```ts
export const lessonGeo122: Lesson = {
  id: 'geo-the-book-in-one-page-the-theorem-map',
  number: '12.2',
  title: 'The Book in One Page: the Theorem Map',
  concepts: ['theorem map', 'dependency graph', 'postulate-to-volume arc', 'the congruence spine', 'the circle engine', 'the synthesis census', 'Euclid Book I as precedent'],
  objectives: [ ...6 specific objectives... ],
  prerequisites: [
    'geo-euclids-five-postulates-the-rules-of-the-game',
    'geo-axioms-theorems-and-the-shape-of-a-proof',
    'geo-equivalent-forms-of-the-parallel-postulate',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [ ... ],
}
```

## 2. THE ENGINE — the CENSUS (computed from the shipped ch.1-11 exports by
scripts/census_geo146.ts; the verifier re-checks these EXACT values)

Whole book: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240
quiz items, 720 exercise questions, 126 prerequisite edges = 56 within-chapter + 67 cross-chapter
+ 3 cross-BOOK (5.1 cites Foundation Mathematics' fm-angles-and-their-measurement and elementary
algebra's al-the-coordinate-plane-and-linear-graphs; 6.3 cites fm-triangles-and-the-angle-sum).
Per-chapter table (lessons / words / terms / formulas / quiz / exercises):
ch1 4/35,791/44/20/20/60 · ch2 4/38,983/45/21/20/60 · ch3 6/63,039/75/32/30/90 ·
ch4 4/44,193/42/20/20/60 · ch5 4/44,238/52/20/20/60 · ch6 3/29,004/34/15/15/45 ·
ch7 8/83,349/81/38/40/120 · ch8 4/43,296/41/20/20/60 · ch9 3/27,014/33/21/15/45 ·
ch10 5/54,007/52/34/25/75 · ch11 3/41,213/24/18/15/45.
Chapter prerequisite matrix (row = lesson's chapter, columns ch1..ch11):
ch1 [6,0,0,0,0,0,0,0,0,0,0] · ch2 [4,6,0,...] · ch3 [0,1,10,0,...] · ch4 [0,0,4,6,0,...] ·
ch5 [0,0,2,4,5,0,...] · ch6 [0,0,2,1,3,1,0,...] · ch7 [0,0,1,4,1,3,7,0,...] ·
ch8 [3,0,3,3,0,1,3,3,0,...] · ch9 [2,0,0,2,0,2,1,0,3,0] · ch10 [0,0,0,3,0,0,0,1,4,9,0] ·
ch11 [3,4,0,0,0,0,0,0,0,2,0].
Landmark facts: ch3 (triangles) is the most self-referential chapter (10 self-edges); ch7
(circles) runs 8 lessons and 83,349 words — the engine room; the heaviest dependency arc is
ch10 (solids) citing ch9 (areas) ×4 and itself ×9; ch11 returns to ch1 ×3 and ch2 ×4 (the
postulate story comes home). Euclid precedent (Joyce's Elements, Book I): 23 definitions, 5
postulates, 5 common notions, 48 propositions, props 47-48 (the Pythagoras pair) at the TOP of
Book I's dependency graph — the map idea is Euclid's own architecture.

## 3. STRUCTURE

Opening: what a theorem map IS — the book's 126 prerequisite edges as one drawing; the map is
computed, not sketched. Then: (1) the Euclid precedent (Book I's architecture: definitions →
postulates → common notions → propositions, the 48-prop dependency ladder, 47-48 at the top — the
concept-map study as the modern echo); (2) OUR map walked spine by spine: the CONGRUENCE SPINE
(ch1 foundations → ch2 angles → ch3 congruence+cevians), the SIMILARITY SPINE (ch3 → ch4
similarity+Pythagoras), the TRANSFORMATION bypass (ch5), the QUADRILATERAL branch (ch6), the
CIRCLE ENGINE (ch7, the densest cluster), the CONSTRUCTION discipline (ch8, reaching back to
ch1 ×3 — the tools return to first principles), the AREA layer (ch9 → ch10 solids), the
POSTULATE EPILOGUE (ch11 back to ch1/ch2); each spine names the load-bearing theorems by OUR
lesson titles; (3) the census table (all 11 rows, verbatim from §2) read as a teaching
instrument — what the counts say (ch7 the engine room; ch3 the most self-referential; the 3
edges that LEAVE the book to Foundation Mathematics and Elementary Algebra — no book is an
island); (4) how to USE the map (revision protocol: find your chapter, walk its prerequisites
backwards, the map as a diagnostic — where a stuck problem's chapter sits, which spine feeds
it); (5) close: the door this chapter opens (the doorstep lesson named next).

## 4. FIGURES — ≥ 6 BODY SVG + ≥ 3 SOLUTION figures, `c122` teal-map palette, `geo122*` helpers.
REQUIRED: F1 THE THEOREM MAP ITSELF — the flagship: an 11-node layered DAG (x = chapter number
1..11 left-to-right in tiers, edges drawn from the matrix above, edge weight = arrow count, node
size ∝ lesson count, self-edges as small loops or a corner count chip) — code-computed from the
matrix, viewBox 760×520 max; F2 the Euclid Book I ladder (23 defs / 5 postulates / 5 common
notions feeding a prop ladder with 47-48 capped at top); F3 the census chart (per-chapter words
as horizontal bars, ch7 highlighted); F4 the congruence+similarity spine close-up (ch1→ch2→ch3→
ch4 with the load-bearing theorem names); F5 the circle engine cluster (ch7 with its 7+4+1+3+1
incoming edge census); F6 the three cross-book edges (the map's edges leaving to FM/AL islands).
Solution figures for ≥3 exercises (e.g. walking a prerequisite chain; a mini-map for a stuck
problem; a spine sketch). Numbering-visibility law: all node labels ≥ 10.5 units, no self-halo
text, badges ≥ 10.5 with ring colour.

## 5. BLOCKS — heading, para, callout (insight/warn/theorem/historical/exam), terms (8-10),
equation (tags (12.5)-(12.7)), derivation, example, figure, table (the census table 11 rows —
use exact §2 numbers; the spine table), list, quiz, exercises, formula (5-6 cards: the
postulate-to-arc census, the four-spine summary, the centroid-of-the-book style summary cards
OUR OWN). Voice: Cengage house style.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [2, 4, 1, 3, 0] (key 24130). Cover: what
the map's nodes/edges ARE; the ch3 self-edge count (10); the heaviest cross-arc (ch10→ch9 ×4);
the Euclid Book I top propositions (47-48); the cross-book edge count (3).

## 7. EXERCISES — exactly 15: L1×2, L2×2, L3×3, L4×3, L5×3, L6×2. ORIGINAL questions on: reading
the matrix; walking a prerequisite chain from a named lesson backwards; census arithmetic
(e.g. 720 exercises ÷ 48 lessons = 15 per lesson — verify in-solution); the Euclid ladder; using
the map diagnostically. `solution: string[]` Cengage chains, `answer` strings, ≥3 with figures.

## 8. FORMAT LAWS
- Word floor: countLessonWords ≥ 8600 (aim 9,000-10,500). Verify with
  `bun run -e "import {lessonGeo122} from './docs/research/geo-ch12-wip/part-geo122'; import {countLessonWords} from './src/data/library/types'; console.log(countLessonWords(lessonGeo122))"`.
- Double-backslash TeX; superscript law (no carets outside $...$; 2ⁿ style Unicode in plain
  text); U+2212 minus; no placeholders; TypeScript-clean single import line exactly like
  part-geo111.ts.

Report back: file path, measured word count, figure count, census numbers honored.
