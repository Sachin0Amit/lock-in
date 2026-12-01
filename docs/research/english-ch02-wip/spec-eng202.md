# SPEC — seat 2.2 `eng-twelve-tenses-built` "The Twelve Tenses Built" (LANG RUN 3)

## OUTPUT (exact)
`docs/research/english-ch02-wip/part-eng202.ts` — one self-contained TS file
exporting `export const lessonEng202: Lesson = {...}` with
`import type { Block, Lesson } from '../../../src/data/library/types'`.
Stage the write: skeleton FIRST (helpers + empty arrays + lesson export), then
Edit-append sections. Never one giant Write. Palette/helpers suffix `2B`
(c21b, f21b, eng2B* helpers) — SAME house values and helper shapes as seat
2.1 (palette: ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber
#d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2
#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5; font f21b =
"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"; helpers T/Box/Line/Dot/
Arrow/Svg with the eng2B prefix; unique marker ids per figure). Your file is
inlined verbatim into ch-02.ts: define every helper you use; no imports beyond
the one type import.

## LESSON META
- id: 'eng-twelve-tenses-built' · number: '2.2' · title: 'The Twelve Tenses Built'
- concepts: 'the twelve tenses', 'aspect', 'simple', 'continuous', 'perfect', 'perfect continuous', 'auxiliary verbs', 'past participle', 'irregular verbs'
- objectives: build the 3-times-by-4-aspects grid and name all twelve cells; state what each ASPECT claims (fact / middle / two-time trick / running clock); pick the right auxiliary per cell (do-forms, be-forms, have-forms, will); form every cell's shape including the participle; explain why the perfect feels hard and why it is not
- sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table1']

## PINNED NUMBERS (only these; every printed number from this list)
1. The grid: 3 times (past, present, future) x 4 aspects (simple, continuous,
   perfect, perfect continuous) = 12 cells. 3 x 4 = 12 — the multiplication IS
   the lesson's spine.
2. The aspect logic (OUR OWN teaching names): simple = the fact; continuous =
   the middle of it (am/is/are or was/were + -ing); perfect = the two-time
   trick (a before-point read from a now-point — the two points STAY
   CONNECTED); perfect continuous = the running clock (the two-time trick
   with the clock still ticking: have been + -ing).
3. The auxiliary sets: be has SEVEN forms (am, is, are, was, were, been,
   being); have has three (have, has, had); do has three (do, does, did);
   future = will + the bare form (no -s, no to).
4. The twelve-cell grid with ONE ORIGINAL example sentence per cell (all OUR
   OWN, all around one family's day so the grid tells one story):
   past simple "Meera cooked dinner."; past continuous "Meera was chopping
   onions at six."; past perfect "Meera had set the table before the guests
   arrived."; past perfect continuous "Meera had been cooking for an hour
   when they rang the bell."; present simple "Meera cooks on Fridays.";
   present continuous "Meera is cooking now."; present perfect "Meera has
   cooked lunch already."; present perfect continuous "Meera has been cooking
   since noon."; future simple "Meera will cook tomorrow."; future
   continuous "Meera will be cooking when we land."; future perfect "Meera
   will have cooked by the time we land."; future perfect continuous "Meera
   will have been cooking for an hour by eight." — these EXACT 12 sentences
   are pinned (the agent may keep them verbatim; they are the figure's text).
5. The past participle's two families: regular -ed; irregular census (OUR
   OWN 12): go/went/gone, write/wrote/written, see/saw/seen, take/took/taken,
   give/gave/given, eat/ate/eaten, drink/drank/drunk, sing/sang/sung,
   drive/drove/driven, break/broke/broken, choose/chose/chosen,
   speak/spoke/spoken. The honest ending census: 9 of 12 participles end in
   -n; gone ends in -ne; drunk and sung carry their n INSIDE (drank->drunk,
   sang->sung).
6. The perfect's honest cost: the perfect is the tense learners fear most
   because its claim is about TWO moments at once; the two-time trick (pin 2)
   demystifies it; the continuous puts the camera INSIDE the action, the
   simple stands outside it.
7. Attribution: Murphy 5e = 145 units, one point per unit, "for intermediate
   learners" — the intermediate register lives exactly here (the tense engine
   is the intermediate learner's core ground); Swan = the usage pole for the
   honest exceptions. NO unit numbers/ranges printed (NOT verifiable live
   this run).

## FIGURE PLAN (4 body SVG + 1 raster + solution figures)
- F1 `svgGrid12` — the 3x4 twelve-cell grid figure: rows = times, columns =
  aspects, each cell carries its pinned example sentence (small font, wrapped
  with tspans); the perfect column tinted panel as the two-time column. This
  is the lesson's hero figure — generous width (>= 900), still legible at
  390px because the site scales SVG.
- F2 `svgTwoTime` — the two-time-trick timeline: a before-point dot and a
  now-point dot connected by a bold line (the perfect's claim), beside a
  running-clock variant for the perfect continuous; the simple's single
  moment dot and the continuous's bar inside the action for contrast.
- F3 `svgAuxTree` — the auxiliary choice tree: which cell am I building?
  time -> aspect -> the exact auxiliary string (will / do-forms / be-forms /
  have-forms + the main verb's costume: bare, -ing, or participle).
- F4 `svgIrregularChart` — the irregular-verb census chart: the 12 verbs as
  base->past->participle chips, the 9 -n endings, gone (-ne) and drunk/sung
  (n inside) flagged.
- RASTER (already generated, audited): after the opening section, `{ kind:
  'image', caption: 'The continuous's camera: one person mid-stir at the
  stove, another mid-sentence at the table — the picture of actions caught
  halfway.', src: '/figures/english/eng-2-2-kitchen-actions.webp', alt: 'A
  watercolor kitchen: one person stirring a pot, another writing at the
  table, steam and afternoon light' }`. Prose MUST reference the kitchen
  scene once ("the kitchen picture").
- Solution figures: (a) the cell-locator grid for L3 (the twelve cells with
  the asked cells marked); (b) the two-time diagram redrawn with the L4
  example's own moments; (c) the participle sorter for L5 (regular vs
  irregular lanes).

## QUIZ (exactly 5 items, 4 options, keys [1,2,0,3,1], full explain each)
Cover: how many cells the grid has and why (3x4); what the continuous claims
(middle of it); which auxiliary the present perfect uses (have/has + pp);
the participle of an irregular from the census (taken); what the perfect
continuous adds to the perfect (the running clock).

## EXERCISES (L1-L6, worked solutions, >= 3 solution figures)
- L1 the aspect read: four sentences -> which aspect each claims (solution
  lines with the aspect logic).
- L2 the auxiliary build: fill the exact auxiliary string for four named
  cells (solution lines).
- L3 the cell locator: name the cell for four pinned family-day sentences
  and two new ones (solution figure: the locator grid).
- L4 the two-time trick applied: "Meera has cooked lunch already" — draw the
  two moments and say why the simple past would change the claim (solution
  figure: the two-time diagram).
- L5 the participle sorter: eight verbs into regular/irregular lanes, the
  irregulars declined (solution figure: the sorter).
- L6 essay: "Built, not memorized" — defend the 3x4 build against the
  twelve-rote-tables approach with the aspect logic and the auxiliary
  arithmetic (prose solution).

## HOUSE LAWS
Word floor >= 6,000 target 7,000-9,000. \uXXXX escapes (use \u2019 for the
right single quote, \u2014 em dash). NO $...$ math spans. SVG label clearance
>= 30 px, margins >= 8, NO white background rect; long sentences inside SVG
cells MUST be wrapped with tspans (no text running past its cell edge).
Captions NEVER begin 'Figure N —' (the renderer prepends its own numbering).
Every printed number from the PINNED list. Study-never-reproduce absolute.
Terms block >= 6 entries (aspect, continuous, perfect, past participle,
auxiliary, bare form). No formula blocks. End: closing para hands to 2.3
'The Voice and the Agreement Traps'.
