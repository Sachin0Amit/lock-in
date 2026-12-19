# SPEC seat A — lesson 5.1 'Kelvin-Planck and Clausius, Equivalent'
Thermodynamics ch.5 'The Second Law' — EXAM-GAP LANE RUN 37. Hard working window ~35 minutes.
WRITE STAGED AND OFTEN: (1) file scaffold + palette/helpers + figure functions 1-2; (2) sections paras/callouts/terms; (3) derivation + examples + table; (4) quiz + exercises + formulas; (5) the engine v-therm5A.ts; run it green; return paths + summary. NEVER touch any other repo file. Never echo any credential.

## Output files (exactly these two)
- `/home/z/my-project/docs/research/thermodynamics-ch05-wip/part-therm5A.ts`
- `/home/z/my-project/docs/research/thermodynamics-ch05-wip/v-therm5A.ts`

## Identity (verbatim)
- id `therm-kelvin-planck-clausius-equivalent`, number `5.1`, title `Kelvin-Planck and Clausius, Equivalent`
- concepts (7): `thermal efficiency`, `Kelvin-Planck statement`, `Clausius statement`, `PMM2`, `the equivalence proof`, `coefficient of performance`, `heat pump`
- objectives (6): state both statements and the PMM2 census; read a heat engine's energy ledger (QH, QL, W, efficiency); read a refrigerator/heat-pump ledger and COPs; run the KP→Clausius composite chain with numbers; run the Clausius→KP converse chain; explain why a 100%-efficient engine is first-law-legal but second-law-illegal.
- prerequisites: `["therm-processes-and-cycles", "therm-closed-system-energy-balance"]`
- sources: `["thermo-ch05-ground"]`

## Export contract
`import type { Lesson } from '../../../src/data/library/types'` then const `therm5ABlocks: Lesson['blocks']` and `export const lessonTherm5A: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: therm5ABlocks }`. ALL helper consts seat-prefixed (c5A, f5A, r5A, therm5ATxt, therm5ALine, therm5AArrow, therm5ARrect, therm5ABadge, therm5ASvg, therm5AFig1..) — the assembler dedupes by prefix.

## BOOK_FORMAT excerpt (the contract you must satisfy)
Blocks: `{ kind:'para'|'heading', text }` (para supports `$inline math$`, `**bold**`); `{ kind:'callout', tone, title, text }` tone ∈ insight|warn|definition|theorem|historical|exam; `{ kind:'terms', items:[{term,def}] }`; `{ kind:'equation', latex, note? }` (KaTeX, `\tag{n}` numbers); `{ kind:'derivation', title, statement, steps:[{label, formula?, explanation}], result }` (derivation `result` renders RichText — write its math inside `$...$`, clause-wise short; title/statement render PLAIN); `{ kind:'example', title, steps:string[], figures?, answer? }` (title = crisp problem statement; steps led by connectives Split/Take/Check/Now,/So,/Hence; answer = final result line); `{ kind:'figure', caption, svg }` (svg self-contained `<svg viewBox="0 0 W H" ...>` string ending `</svg>`); `{ kind:'table', caption?, head:[], rows:[[]] }` (rows width == head width); `{ kind:'list', items, ordered?, marker? }`; `{ kind:'quiz', title?, items:[{q, options:[5], answer:index, explain}] }`; `{ kind:'exercises', title?, sets:[{level:'L1'..'L6', questions:[{q, solution:string[], answer?, figures?}]}] }`; `{ kind:'formula', name, latex, note? }`.

## House laws (binding)
- KaTeX inside TS strings: EVERY TeX command double-backslashed (`\\eta_c`, `\\frac{Q_H}{Q_L}`); no lone backslash-letter anywhere in the file; derivation step `formula` fields carry KaTeX WITHOUT `$` delimiters; prose/equation fields use `$...$`.
- Superscript law: NO `^` caret in any prose/SVG/table text — powers live in KaTeX (`$10^2$`) in prose, or Unicode superscripts in SVG plain text.
- SVG text is PLAIN text: no `$`, no `^`, no raw `&` (use `and`), minus is U+2212 `−`, no retired hexes, NO blue `#3b82f6`/`#6366f1`/`#1d4ed8`/`#4f46e5`, no indigo strays.
- Palette: the DLD slate census ONLY — exactly these 11 hexes: `#1e293b #334155 #64748b #94a3b8 #e2e8f0 #059669 #2563eb #7c3aed #d97706 #dc2626 #ffffff` (plus `#fffdf5` paper tint allowed). Font stack `"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`; structure strokes ≥ 1.2; every `<svg>` carries `role="img" aria-label="..."`; label text keeps ≥ 6 px clearance (no overlaps); keep ≥ 8 px inner margin in the viewBox; dark-mode safe (white stroke-halo text like the house helper).
- Figure captions: ONE short accurate line, length > 20 chars, NEVER prefixed `Figure N`.
- NO `words` field on the lesson. Word floor: `countLessonWords(l) >= 6000` — quiz explains + exercise solutions count, so write generously in paras (≥ 8), headings (≥ 5), callouts (≥ 4), plus the terms/derivation/examples/quiz/exercises loads below.

## Content plan (sections → pinned numbers from pin_check_thermo5.py, 134/134 GREEN — use them VERBATIM)
1. **The direction question** — paras: the first law prices the ledger but not the direction; Carnot 1824 (Réflexions sur la puissance motrice du feu) framed it; Clausius 1850 formalized. The engine ledger: QH in, W out, QL rejected, `η = W/Q_H`. Example (Illustration): the honest engine `QH = 500 kJ, W = 250 kJ` → `QL = 250 kJ`, `η = 0.5`.
2. **The two statements** — callout(definition) both, our own renderings pinned EXACT:
   - KP: `no cycle device can receive heat from a single reservoir and convert it all to net work`.
   - Clausius: `no cycle device can move heat from a colder body to a hotter body as its only effect`.
   - PMM2 callout(warn): a claimed engine taking `QH = 500 kJ` from one reservoir and delivering `W = 500 kJ` (`η = 1.0`, `QL = 0`) is PMM2; PMM1 (creates energy) violates the first law — PMM2 is first-law-legal, second-law-illegal.
3. **Reading the ledgers: engines and reversed devices** — table: engine (QH 500 / W 250 / QL 250 / η 0.5) vs refrigerator (`W = 8 kW, QL = 20 kW → COP_R = 2.5, QH = 28 kW`) vs heat pump (`COP_HP = 3.5 = COP_R + 1`); equation `COP_R = Q_L/W`, `COP_HP = Q_H/W`, `COP_HP = COP_R + 1`; example: the reversed honest engine → `COP_HP = 2.0`, `COP_R = 1.0`.
4. **The equivalence, run forward (KP → Clausius)** — derivation with the pinned chain: engine E takes `QH = 600 kJ` from TH and converts ALL of it (`W = 600`, PMM2 assumed); it drives an ordinary refrigerator R lifting `QL = 400 kJ` from TL, rejecting `QR = 1000 kJ` (`COP = 400/600 = 2/3 ≈ 0.6667`); composite: TH net `600 − 1000 = −400` (rejects 400 to TH), TL `+400` taken, net work `0`; net effect = 400 kJ moved cold→hot with zero work → violates Clausius. Figure: the two-reservoir composite diagram (E + R arrows, the −400/+400/0 net read).
5. **The converse (Clausius → KP)** — derivation: violator moves `QL = 400 kJ` TL→TH at zero work; couple engine E `QH = 600, QL = 400, W = 200` (`η = 1/3`); violator returns E's 400 rejection to TH; composite: TL net 0, TH net `200` taken, `W = 200` out — a single-reservoir engine converting ALL of it → PMM2. Callout(theorem): the statements stand or fall together; one proof serves both directions.
6. **Why the ceiling is not the first law** — paras + callout(exam): for a 600 K reservoir against a 300 K ambient the best ANY cycle engine converts is half the heat (preview of the Carnot ceiling, 5.3); the quality-of-energy register: `η_max = 1 − T_L/T_H`; exam corner: GATE/NEET/ university papers price the two statements + the equivalence chain + COP arithmetic every year.

## Figure plan (4 body figures)
F1 the two-reservoir engine schematic with the 500/250/250 ledger; F2 the PMM2 cross-out (engine with QL = 0 crossed); F3 the KP→Clausius composite (E + R, the net −400/+400/0 read); F4 the Clausius→KP composite (the 400 kJ loop back to TH, the single-reservoir 200 kJ read). Each figure ≥ 3 labels matching prose text; strokes ≥ 1.2; house palette.

## Quiz (5 items, options 5, KEY `[1,3,4,3,0]` — answer indices EXACTLY this)
Cover: KP statement; PMM2; COP_HP = COP_R + 1 arithmetic (2.5 → 3.5); the composite-chain read; why QL = 0 is illegal. `explain` > 40 chars each, says why the wrong options fail.

## Exercises (15 questions, census L1×2 / L2×3 / L3×3 / L4×3 / L5×2 / L6×2; solutions = steps arrays ≥ 2 lines, connective-led; every question carries `answer`)
Pinned cores (compute nothing else): E2.1 `QH = 800, QL = 500 → W = 300, η = 37.5%`; E2.2 `W = 6, QL = 18 → COP = 3.0, QH = 24 kW`; E2.3 `η = 40%, QH = 200 → W = 80, QL = 120`; E3.1 `COP_R = 2.5 → COP_HP = 3.5; W = 10 → QH = 35 kW`; E3.2 the W3 chain retold with your own framing (composite moves 400 kJ cold→hot at zero work); E3.3 reversed engine `η = 25% → COP_HP = 4.0, COP_R = 3.0`; E4.1 the W4 converse with numbers (composite single-reservoir intake 200 kJ); E4.2 classify which device violates KP (the `QL = 0` engine; the two-reservoir 60% engine does not); E4.3 heat pump `QH = 30, W = 10 → COP_HP = 3.0, COP_R = 2.0, QL = 20 kW`; E5.1 full forward proof (answer: `the composite transfers 400 kJ from cold to hot with zero work — Clausius violated`); E5.2 the claimed device `QH = 100, W = 100` — first law forces `QL = 0` → PMM2 (answer: violates KP); E6.1 generalize the converse proof (any engine whose rejection QL the violator returns yields a PMM2 with `W = η·QH`; with `QH = 600, η = 1/3 → W = 200`); E6.2 quality argument for TH = 600 K, T0 = 300 K (ceiling `50%`; PMM2 claims conversion beyond the ceiling). Solution figures on ≥ 3 questions (e.g. E3.2 composite, E4.1 loop, E6.1 ladder) — solution-figure svg follows the same SVG laws, caption one line.

## Formulas (≥ 5 formula blocks)
`η = W/Q_H`; `Q_H = W + Q_L`; `COP_R = Q_L/W`; `COP_HP = Q_H/W = COP_R + 1`; `η_rev-claim check: η ≤ 1 − T_L/T_H` (preview); each with a note carrying a pinned number.

## Engine v-therm5A.ts (write LAST, run `bun docs/research/thermodynamics-ch05-wip/v-therm5A.ts`)
Pattern `docs/research/pol-ch05-wip/v-pol5A.ts`: import `countLessonWords` from `/home/z/my-project/src/data/library/types` + `lessonTherm5A` from `./part-therm5A`; read the part file source for hygiene regexes. Checks (≥ 38, ALL must pass): id/number/title; concepts 5-8; objectives ≥ 4; prerequisites EXACT `["therm-processes-and-cycles","therm-closed-system-energy-balance"]`; sources `["thermo-ch05-ground"]`; word floor ≥ 6000; block kinds all legal; paras ≥ 8; headings ≥ 5; callouts ≥ 4 legal tones; terms ≥ 5 items; ≥ 1 derivation steps ≥ 3; ≥ 1 example steps ≥ 3; ≥ 1 table rows==head; body figures ≥ 4 each svg starts `<svg` ends `</svg>` with aria-label+role; quiz 5 items × 5 options; KEY pinned `[1,3,4,3,0]`; explains > 40; exercises 15 in census 2/3/3/3/2/2; solutions arrays ≥ 2 with answer strings; ≥ 3 questions embed solution figures with captions; SVG hygiene: no `$`, no `^`, no raw `&` (allow `&amp;`), no blue/indigo hexes; file hygiene: no lone backslash-letter (allow `\u`, `\n`, `\t`), hex census = the 11 slate hexes only (+#fffdf5), no retired hexes, no `Figure N` caption prefix, no `words` field; pins present in the JSON string of the lesson (use ~20): `500`,`250`,`0.5`,`600`,`1000`,`400`,`2/3`,`0.6667`,`2.5`,`3.5`,`28`,`20`,`8`,`4.0`,`3.0`,`37.5`,`80`,`120`,`30`,`200`,`1824`,`1850`,`PMM2`,`Kelvin`,`Clausius`,`COP`. Exit 1 on any fail; print `TOTAL: N pass, M fail`.

## Deliverable report
Return: both file paths + word count + engine score + any pin you could not honor.
