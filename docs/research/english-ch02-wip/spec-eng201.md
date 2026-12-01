# SPEC — seat 2.1 `eng-parts-of-speech-census` "The Parts of Speech Census" (LANG RUN 3)

## OUTPUT (exact)
`docs/research/english-ch02-wip/part-eng201.ts` — one self-contained TS file
exporting `export const lessonEng201: Lesson = {...}` with
`import type { Block, Lesson } from '../../../src/data/library/types'`.
Stage the write: FIRST Write the file skeleton (helpers + empty arrays +
lesson export), THEN Edit-append each section's blocks. Never one giant Write.
Palette/helpers suffix `2A` (c21, f21, eng2A*) — same house values/shapes as
ch.1 (values listed below). Your file is inlined verbatim into ch-02.ts by the
assembler: define every helper you use; no imports beyond the one type import.

## HOUSE PALETTE (the 14 allowed hexes — nothing else)
ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706,
orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5,
sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5.
Font const: f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
Helper shapes (mirror ch.1):
```ts
const T = (x,y,s,size=13,color=c21.ink,anchor='middle',weight='600') => `<text x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x,y,w,h,fill,stroke,r=8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng2ALine = (x1,y1,x2,y2,color=c21.ink,w=1.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng2ADot = (cx,cy,r,fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng2AArrow = (x1,y1,x2,y2,color=c21.amber,w=2) => `<defs><marker id="arr${...}" .../></defs><line .../>`  — build arrowheads with a marker or use small triangle polygons
const eng2ASvg = (w,h,label,parts) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`
```
Name each figure builder `const svgXxx = ...` and reference it in its figure block.
UNIQUE marker/gradient ids per figure (suffix with the figure name) — ids are
global once assembled.

## BLOCK SHAPES (exact — the Lesson/Block types)
```ts
{ kind: 'para', text: '...' }
{ kind: 'heading', text: '...' }
{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'historical'|'exam', title: '...', text: '...' }
{ kind: 'terms', items: [{ term: '...', def: '...' }] }            // >= 1 terms block
{ kind: 'figure', caption: '...', svg: svgXxx }                     // body figure
{ kind: 'image', caption: '...', src: '/figures/english/eng-2-1-street-market.webp', alt: '...' }
{ kind: 'table', caption: '...', head: ['..','..'], rows: [['..','..'], ...] }
{ kind: 'list', items: ['...'], ordered?: true }
{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [4], answer: N, explain }] }
{ kind: 'exercises', title: 'Practice', sets: [{ level: 'L1', questions: [{ q, solution: ['..'], figures?: [{caption, svg}], answer: '..' }] }] }
```
Assemble: `blocks: [...b21Open, ...b21Nouns, ...b21Pronouns, ...b21AdjAdv, ...b21Prep, ...b21Conj, ...b21Terms, ...b21Quiz, ...b21Ex, ...b21Close]`
(your own array names with the 21 prefix; order: opening → the class sections
→ terms → quiz → exercises → a closing para that hands to 2.2).

## LESSON META
- id: 'eng-parts-of-speech-census' · number: '2.1' · title: 'The Parts of Speech Census'
- concepts: 'parts of speech', 'word classes', 'noun kinds', 'countability', 'pronoun cases', 'adjective-adverb axis', 'preposition families', 'conjunctions'
- objectives: run the nine-class census over any sentence you meet; sort nouns into their five kinds and test countability; decline the seven personal pronouns through five cases; walk the adjective-adverb axis and build comparatives by rule; map prepositions into place/time/movement; join clauses with the seven coordinators and the common subordinators
- sources: ['murphy-egu-5e', 'swan-peu', 'wals-81a', 'cefr-coe-table1']

## PINNED NUMBERS (only these; every printed number from this list)
1. The nine-class working census (OUR OWN): noun, verb, adjective, adverb,
   pronoun, preposition, conjunction, determiner, interjection — 9 classes; the
   traditional eight named honestly (the census without the determiner), the
   determiner's modern promotion named as the newer counting.
2. Noun kinds (OUR OWN census): common / proper / abstract / concrete /
   collective — 5 kinds; countability taught as a noun PROPERTY, not a kind.
3. Countability law: much + uncount; many + count; the uncountables take
   singular verbs. (The deep uncountables census lives in 2.3 — here only the
   much/many test.)
4. The pronoun case table: SEVEN persons (I, you, he, she, it, we, they) ×
   FIVE columns (subject, object, possessive adjective, possessive pronoun,
   reflexive) = 35 cells. Exact cells:
   I/me/my/mine/myself · you/you/your/yours/yourself · he/him/his/his/himself ·
   she/her/her/hers/herself · it/it/its/its/itself · we/us/our/ours/ourselves ·
   they/them/their/theirs/themselves.
   The column traps: you's object = its subject (you/you); his and its fill two
   columns with the SAME word (his/his, its/its); her does NOT (her vs hers) —
   the classic trap; mine/hers/ours/theirs/its stand alone (no noun after).
5. Comparative arithmetic: one syllable → -er/-est (quick/quicker/quickest);
   ends in -y → -ier/-iest (happy/happier/happiest); longer words → more/most
   (careful/more careful/most careful); the irregular trio good/better/best,
   bad/worse/worst, far/farther/farthest (the further=additional note beside).
6. Preposition families: 3 — place, time, movement (teach with OUR OWN
   examples: in the market / before noon / into the stall).
7. Conjunctions: the SEVEN coordinators (for, and, nor, but, or, yet, so) +
   the common subordinators (because, although, when, if, while, since).
8. WALS 81A carried from 1.3 (attribute; already banked): 1,376 languages —
   SOV 564 (40.99%), SVO 488 (35.47%), VSO 95 (6.90%), VOS 25 (1.82%),
   OVS 11 (0.80%), OSV 4 (0.29%), no dominant order 189 (13.74%); English
   SVO — the word classes ride the SVO order 1.3 built.
9. Attribution: Murphy 5e = 145 units, one point per unit, "for intermediate
   learners" — the census prepares the units; Swan = the usage pole. NO unit
   numbers/ranges printed (the ranges were NOT verifiable live this run).

## FIGURE PLAN (4 body SVG + 1 raster + solution figures)
- F1 `svgCensusWheel` — the nine-class census wheel: 9 segments around a hub
  ("any sentence, counted"), each segment labelled, the determiner segment
  marked as the newer promotion. Equal visual weight; no overlap; labels
  ≥ 30 px clearance.
- F2 `svgCaseTable` — the 7×5 case table figure: 7 person rows × 5 case
  columns, 35 cells filled exactly per the PINNED cells; the her/hers and
  his/his cells highlighted (amber) as the traps.
- F3 `svgCompLadder` — the adjective-adverb axis + comparative ladder: three
  rule lanes (one syllable → -er/-est; -y → -ier/-iest; longer → more/most)
  with the worked words quick/happy/careful climbing each lane.
- F4 `svgPrepMap` — the preposition's three-family map (place/time/movement)
  with example phrases in each region.
- RASTER (already generated, audited, shipped): after the FIRST or SECOND
  para, `{ kind: 'image', caption: 'The census field: every person, object,
  action and manner in this market is a word waiting for its class.', src:
  '/figures/english/eng-2-1-street-market.webp', alt: 'A watercolor street
  market with sellers, buyers, goods and actions — a field of words to
  classify' }`. The surrounding prose MUST reference the market scene once
  (e.g. "the market picture above").
- Solution figures: (a) the sentence-census workbench for L2 (one sentence
  colour-coded by class); (b) the case-table repair for L3 (the wrong-cell
  fixed); (c) the comparative-ladder re-draw with markers for L4.

## QUIZ (exactly 5 items, 4 options, keys [3,0,2,1,2], full explain each —
why the right answer is right AND why each other option fails)
Cover: the class of a word from its JOB in the sentence (not its shape); the
kind of a named noun (collective); which cell a pronoun form fills (mine vs
my); the comparative rule for a 2-syllable -y word (happier); what much/many
test (countability, not size).

## EXERCISES (L1-L6, worked solutions, >= 3 solution figures)
- L1 the census warm-up: classify 8 words from the market scene into classes
  (solution: class each).
- L2 the sentence census: one full sentence counted class by class (solution
  figure: the workbench).
- L3 the case repair: three pronoun cells used wrongly, fixed (solution
  figure: the repair).
- L4 the comparative build: four adjectives through their rules (solution
  figure: the ladder with markers).
- L5 the preposition sort: six phrases into the three families (solution).
- L6 essay: "Count before you drill" — defend the census-first method with
  the SVO order (1.3), the 35-cell table and the market scene (prose solution).

## HOUSE LAWS
Word floor >= 6,000 target 7,000-9,000 (countLessonWords counts ALL prose incl.
quiz explains and solutions). \uXXXX escapes for non-ASCII (use \u2019 for the
right single quote, \u2014 em dash). NO $...$ math spans anywhere. SVG label
clearance >= 30 px, margins >= 8, NO white background rect. Captions NEVER
begin 'Figure N —' (the renderer prepends its own numbering — captions are
standalone descriptive lines). Every printed number from the PINNED list.
Study-never-reproduce absolute: all example sentences OUR OWN; attribute the
frameworks (Murphy/Swan/WALS) in prose. Terms block >= 6 entries. No formula
blocks (grammar is served by tables/callouts). End: closing para hands to 2.2
'The Twelve Tenses Built'.
