# ENG_CH03_MASTER_PLAN — english ch.3 "The Grammar Core II" (LANG RUN 5, 2026-12-06; rebuilt post-rollback)

The whole-chapter run, struck by the mid-run snapshot rollback: the first landing (bank
+ SOURCE_LOG block + seats 3.1/3.2 commits 9d2abcd/2600308/cc3eac7) was destroyed when
the sandbox restored lock-in/.git to its pre-fire state (objects fsck-empty, no dangling
commits; the HSS RUN 6 loss precedent). Recovery: STEP-0 re-run (anonymous fetch
b2c3233..14f69f7, reset --hard, core.fileMode false), pin checker rebuilt 59/59 GREEN,
seats 3.2 + 3.3 re-authored ORCHESTRATOR-SOLO (all four subagent launches this fire died
empty — the degraded-gateway law), bank resume contracts rebuilt. This file is the
NEXT FIRE's resume contract.

## §1 The census reconcile (10 planned lines → the honest 4-lesson census)

KEEP 4 / TRIM 6:

| planned line | disposition |
| --- | --- |
| The Modals' Register | KEEP → 3.1 |
| The Conditional Ladder | KEEP → 3.2 |
| The Reported Speech and the Tags | KEEP → 3.3 |
| The Articles, Prepositions and Relatives | KEEP → 3.4 (its "Relatives" tail DEFERRED honestly — named in 3.4's close, taught when the book reaches it) |
| Question tags (do you? isn't it? etc.) | TRIM — folded into 3.3 (verbatim Murphy-unit title) |
| Prefer and would rather | TRIM — Murphy-unit verbatim title, a stray |
| Modals and Auxiliary Verbs | TRIM — duplicate of 3.1's ground |
| Relative Clauses and Reported Speech | TRIM — duplicate ground; relatives deferred |
| The modal auxiliaries | TRIM — duplicate of 3.1 |
| Have something done | TRIM — Murphy-unit verbatim title, a stray |

The six trimmed lines are asserted ABSENT from book.ts by verify-english-ch03.ts's Z
census when the chapter swaps (the trim law lands with the object).

## §2 VERIFY-FIRST

`docs/research/english-ch03-wip/pin_check_eng301.py` — **59/59 ALL GREEN before prose**
(rebuilt and re-run 2026-12-06): the nine-modal census, the four-rung politeness ladder
(monotone), the six-rung commitment scale (100/95/75/50/30/0, strictly falling, OUR
teaching scale — printed as such), the negation trap (mustn't ≠ needn't), the backshift
grid's 8 cells + the past/perfect collision, the 6 deictic shifts, TWELVE worked tags
each polarity-verified by a mini-engine (incl. the nobody→positive-tag special), the
an-sound law's six words, the zero-8/the-7 families, the in/on/at twin towers, the 6+6
collocations, the 6 Indian slips, the 10-line census reconcile, quiz keys
**20132 / 13021 / 31203 / 02310** pairwise distinct + disjoint from ch.1's
{13023, 20130, 31202, 02311} and ch.2's {30212, 12031, 03120, 21303} over the 1,024-key
space, and the prereq chain 3.1←eng-first-drills-craft / 3.2←3.1 / 3.3←3.2 / 3.4←3.3.

## §3 Seats + state at run end

| seat | file | id | key | state |
| --- | --- | --- | --- | --- |
| 3.1 The Modals' Register | part-eng301.ts | eng-modals-register | 20132 | **UNWRITTEN** — spec-eng301.md banked (first agent landing destroyed by the rollback) |
| 3.2 The Conditional Ladder | part-eng302.ts | eng-conditional-ladder | 13021 | **SHIPPED** — orchestrator-solo, 6,008 counted words, 4 body figs + 3 sol figs + raster slot |
| 3.3 The Reported Speech and the Tags | part-eng303.ts | eng-reported-speech-tags | 31203 | **SHIPPED** — orchestrator-solo, 6,012 counted words, 4 body figs + 3 sol figs + raster slot |
| 3.4 The Articles and the Prepositions | part-eng304.ts | eng-article-preposition-craft | 02310 | **UNWRITTEN** — spec-eng304.md banked |

Shared contract: SPEC_CORE.md (skeleton, helper block, the 10 hard gates, staged-write
law). Word floor ≥6,000 real countLessonWords per seat.

## §4 Figure plan (summary)

Body SVGs 4/seat + solution SVGs ≥3/seat; all geometry computed before drawing; badge
digits dark-on-light ≥10.5px (amendment 16); labels computed-clear of strokes/arrows;
captions NEVER "Figure N —"; no `$` inside SVG strings; the shipped 3.2/3.3 carry their
8 figures in-file.

## §5 Raster slots (orchestrator-generated at assembly time; NO-WATERMARK GATE; provenance → SOURCE_LOG)

| slot | file | scene |
| --- | --- | --- |
| 3.1 | eng-3-1-modals-desk.webp | railway enquiry counter — traveller asks, clerk answers (the commitment register) |
| 3.2 | eng-3-2-ladder-roof.webp | ladder against a roof under cloud (every rung a world) |
| 3.3 | eng-3-3-message-relay.webp | office relay — speaker, reporter, listener (the shift's three rooms) |
| 3.4 | eng-3-4-spice-stall.webp | spice stall — countable jars, uncountable spices (the article engine) |

1344×768 → webp q88; text-free rasters; each referenced once by the prose (the image
blocks already sit in the shipped parts); VLM-audited for watermarks/text before shipping.

## §6 References (REFERENCE-SCAN-FIRST, books AND internet)

Carried ground (RUN 1 bank, SOURCE_LOG `lang-run-1`): Raymond Murphy, *English Grammar
in Use* 5e (the 145-unit unit structure; NO unit ranges printed — the RUN 3
blocked-verification honesty stands); Michael Swan, *Practical English Usage*; CEFR
coe.int level descriptions + Table 3's B2 grammatical-control row (key `cefr-coe-table3`,
live-read 2026-12-02). NEW this run (logged as SOURCE_LOG block `lang-eng-web-ground-ch03`):
- Cambridge Dictionary Grammar, "Modals and modality" — https://dictionary.cambridge.org/grammar/british-grammar/modals-and-modality (live-read 2026-12-06).
- British Council LearnEnglish, "Conditionals: zero, first and second" — https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second (live-read 2026-12-06).
- British Council LearnEnglish, "Conditionals: third and mixed" — https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed (live-read 2026-12-06: third = if + past perfect >> would have + past participle; mixed = a past change with a present result — register read and re-expressed in OUR OWN sentences).
Study-never-reproduce absolute: every example, figure, quiz item and exercise is OUR OWN.

## §7 Assembly + gates (the close shape, for RUN 6)

`scripts/assemble_eng3_close.py` (the assemble_eng2_close.py pattern) → ch-03.ts (4
parts; strip the import lines; keep ONE helper block — 3.1's — dropping 3.2/3.3/3.4's
byte-identical copies; banners; the chapter tail) + book.ts chapter3 swap (import after
chapter2, the inline object replaced, 6 trim lines die with it, STATUS comment
refreshed) + verify-english-ch03.ts (mirror of verify-english-ch02.ts: 4 seatChecks +
K-law checks + Z census with the 6 leak asserts). Gates per the RUN 4 precedent: lint /
scoped tsc / verifier / lib:pack+lib:check / dev restart + routes + KaTeX probe / e2e ×4
lessons ×3 viewports (gen-eng-ch3-e2e.py → e2e-eng-31..34.page.js + e2e-eng-ch3.sh, with
the scroll-into-view raster fix) / SVG overlap audit 0 / VLM sweep light+dark
(sweep_vlm_engch3.sh + audit_vlm_engch3.sh on the engch2 pattern). RIDERS from RUN 4:
(1) the ch.2 VLM crop sweep re-run (CDP refused in RUN 4 — use the isolate-first
fallback now proven by the hss lane's sweep_vlm_wh_ch5.sh); (2) the e2e mobile raster
check teaches scrollIntoView before the naturalWidth probe (the loading=lazy artifact).
Time-budget note: RUN 5's rollback recovery consumed the window — RUN 6 opens with the
35-minute law ALIVE and the two unwritten seats as its first wave.
