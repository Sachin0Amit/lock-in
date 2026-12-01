# SPEC — seat 2.3 `eng-voice-and-agreement-traps` "The Voice and the Agreement Traps" (LANG RUN 3)

## OUTPUT (exact)
`docs/research/english-ch02-wip/part-eng203.ts` — one self-contained TS file
exporting `export const lessonEng203: Lesson = {...}` with
`import type { Block, Lesson } from '../../../src/data/library/types'`.
Stage the write: skeleton FIRST (helpers + empty arrays + lesson export), then
Edit-append sections. Never one giant Write. Palette/helpers suffix `2C`
(c21c, f21c, eng2C* helpers) — SAME house values and helper shapes as seat
2.1 (palette: ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber
#d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2
#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5; font f21c =
"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"; helpers T/Box/Line/Dot/
Arrow/Svg with the eng2C prefix; unique marker ids per figure). Your file is
inlined verbatim into ch-02.ts: define every helper you use; no imports beyond
the one type import.

## LESSON META
- id: 'eng-voice-and-agreement-traps' · number: '2.3' · title: 'The Voice and the Agreement Traps'
- concepts: 'active voice', 'passive voice', 'object promotion', 'be + past participle', 'by-phrase', 'subject-verb agreement', 'nearest-wins', 'collective nouns', 'uncountables', 'Indian English'
- objectives: transform any active sentence into its passive and back; choose the passive for its honest jobs (doer unknown, obvious, unimportant; the process voice); conjugate be across the tense cells so the passive rides the 2.2 grid; dodge the agreement traps (nearest-wins, one-of, everyone, collective nouns, uncountables); name and correct the Indian English census items with affection
- sources: ['murphy-egu-5e', 'swan-peu', 'cefr-coe-table3', 'cefr-coe-table1']

## PINNED NUMBERS (only these; every printed number from this list)
1. The swap law: active S-V-O -> passive S(be + past participle) with the
   by-phrase optional; the OBJECT is promoted to the subject's chair; be
   carries the tense; the past participle never changes.
2. The passive across the grid (the 8 cells the lesson prints, exact
   strings): present simple am/is/are + pp; past simple was/were + pp;
   present continuous am/is/are being + pp; past continuous was/were being
   + pp; present perfect has/have been + pp; past perfect had been + pp;
   future simple will be + pp; future perfect will have been + pp. Be
   conjugates; the participle never does.
3. The passive's honest jobs: the doer is unknown; the doer is obvious or
   unimportant; the process matters more than the doer (the recipe/notice
   voice); the done-ness matters (the parcel on the mat). The over-passive
   warning: prose that hides every doer reads like fog (Swan's usage register
   named, not quoted).
4. Agreement traps (the pinned rules): either...or / neither...nor ->
   the verb agrees with the NEARER subject (nearest-wins); one of + plural
   noun + SINGULAR verb (one of my friends IS); everyone/everybody/every-
   body words take SINGULAR verbs (everyone HAS); collective nouns — the
   honest both-ways note (British usage allows team ARE when the members
   act individually; American usage prefers team IS); much + uncount,
   many + count.
5. The uncountables census panel (6): furniture, information, advice, news,
   luggage, equipment — always singular, no plural, much (not many).
6. The Indian English census (6 slips, named WITH AFFECTION, each corrected):
   furnitures -> furniture (already uncountable — no plural); informations
   -> information (already uncountable); one of my friend -> one of my
   friends (the plural returns after one of); everyone have -> everyone has
   (every-body is singular); myself I am Ravi -> I am Ravi (myself is not an
   introducer); revert back -> reply (revert already carries the back).
7. The CEFR B2 grammatical-control row (coe.int Table 3, live-read 2026-12-02;
   quoted ONCE, attributed): "Shows a relatively high degree of grammatical
   control. Does not make errors which cause misunderstanding, and can
   correct most of his/her mistakes." — this chapter's traps are exactly the
   errors that row prices; agreement slips are misunderstanding-errors.
8. Attribution: Murphy 5e = 145 units, one point per unit, "for intermediate
   learners" — voice and agreement are intermediate-register ground; Swan =
   the usage pole. NO unit numbers/ranges printed (NOT verifiable live this
   run).

## FIGURE PLAN (4 body SVG + 1 raster + solution figures)
- F1 `svgSwapDiagram` — the active<->passive swap diagram: the S-V-O bench on
  the left, the promoted bench on the right, the object sliding into the
  subject's chair (arrow), be+pp landing in the verb slot, the by-phrase as a
  dashed optional coach at the side.
- F2 `svgPassiveGrid` — the be-conjugation passive grid: the 8 pinned cells
  as rows (cell name + exact be+pp string), tinted by time (past panel /
  present panel / future panel).
- F3 `svgNearestTree` — the nearest-wins agreement tree: either...or with
  two subjects, the verb's eye on the nearer one (two worked branches:
  singular-nearer -> singular verb; plural-nearer -> plural verb).
- F4 `svgUncountPanel` — the uncountables census panel: the 6 pinned nouns
  as sealed jars (never plural), much/many two-lane test beside.
- RASTER (already generated, audited): after the voice section's opening,
  `{ kind: 'image', caption: 'Done-ness over doer: the parcel is on the mat,
  the rider already walking away — the passive's picture.', src:
  '/figures/english/eng-2-3-delivered-parcel.webp', alt: 'A watercolor
  doorstep: a plain string-tied parcel on the mat, the delivery rider
  walking away, the door ajar' }`. Prose MUST reference the parcel scene
  once ("the parcel picture").
- Solution figures: (a) the swap workbench for L2 (the active sentence
  rebuilt into the passive step by step); (b) the be+pp grid with the L3
  cells marked; (c) the agreement repair panel for L4 (the wrong verb
  crossed, the nearest-wins fix shown).

## QUIZ (exactly 5 items, 4 options, keys [0,3,1,2,0], full explain each)
Cover: what the passive promotes (the object); which word carries the tense
in a passive (be); the nearest-wins verdict for an either/or sentence; the
verb for everyone (singular has); whether news takes is or are (is —
uncountable-looking but singular).

## EXERCISES (L1-L6, worked solutions, >= 3 solution figures)
- L1 the voice read: six sentences -> active or passive, and why the writer
  chose it (solution lines).
- L2 the swap drill: three actives across different tenses -> passives
  (solution figure: the workbench).
- L3 the grid ride: name the exact be+pp string for four named cells (solution
  figure: the marked grid).
- L4 the trap ward: five agreement slips fixed by rule (nearest-wins, one-of,
  everyone, collective, much/many) (solution figure: the repair panel).
- L5 the census repair: the six Indian English items corrected with the rule
  named (solution lines).
- L6 essay: "The passive is a tool, not a fault" — defend the passive's
  honest jobs with the parcel scene, and tie the agreement traps to the CEFR
  B2 control row (prose solution, quote the row once with attribution).

## HOUSE LAWS
Word floor >= 6,000 target 7,000-9,000. \uXXXX escapes (use \u2019 for the
right single quote, \u2014 em dash). NO $...$ math spans. SVG label clearance
>= 30 px, margins >= 8, NO white background rect; cell strings inside SVG
wrapped with tspans. Captions NEVER begin 'Figure N —' (the renderer prepends
its own numbering). Every printed number from the PINNED list. Study-never-
reproduce absolute (the ONE permitted attributed quote is the CEFR B2 row).
Terms block >= 6 entries (passive, object promotion, by-phrase, nearest-wins,
collective noun, uncountable). No formula blocks. End: closing para hands to
2.4 'The First Drills' Craft'.
