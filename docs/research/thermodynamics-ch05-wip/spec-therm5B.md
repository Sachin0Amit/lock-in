# SPEC seat B — lesson 5.2 'Reversibility and Its Honest Census'
Thermodynamics ch.5 'The Second Law' — EXAM-GAP LANE RUN 37. Hard working window ~35 minutes.
WRITE STAGED AND OFTEN: (1) file scaffold + palette/helpers + figure functions 1-2; (2) sections paras/callouts/terms; (3) derivation + examples + table; (4) quiz + exercises + formulas; (5) the engine v-therm5B.ts; run it green; return paths + summary. NEVER touch any other repo file. Never echo any credential.

## Output files (exactly these two)
- `/home/z/my-project/docs/research/thermodynamics-ch05-wip/part-therm5B.ts`
- `/home/z/my-project/docs/research/thermodynamics-ch05-wip/v-therm5B.ts`

## Identity (verbatim)
- id `therm-reversibility-honest-census`, number `5.2`, title `Reversibility and Its Honest Census`
- concepts (7): `reversible process`, `irreversibility`, `unrestrained expansion`, `finite-ΔT heat transfer`, `quasi-static process`, `energy quality`, `dissipation`
- objectives (6): define reversibility exactly (system AND surroundings restored, no trace); separate quasi-static from reversible; run the eight-entry irreversibility census and classify internal vs external; compute the quality ladder `1 − T0/TH` and rank reservoirs; run the reversal test on the paddle-wheel witness; explain why the direction law is a quality law.
- prerequisites: `["therm-kelvin-planck-clausius-equivalent", "therm-closed-system-energy-balance"]`
- sources: `["thermo-ch05-ground"]`

## Export contract
`import type { Lesson } from '../../../src/data/library/types'` then const `therm5BBlocks` and `export const lessonTherm5B: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: therm5BBlocks }`. ALL helpers seat-prefixed (c5B, f5B, r5B, therm5BTxt, therm5BLine, therm5BArrow, therm5BRrect, therm5BBadge, therm5BSvg, therm5BFig1..) — never reuse seat A's names.

## BOOK_FORMAT excerpt (the contract you must satisfy)
Blocks: `{ kind:'para'|'heading', text }` (para supports `$inline math$`, `**bold**`); `{ kind:'callout', tone, title, text }` tone ∈ insight|warn|definition|theorem|historical|exam; `{ kind:'terms', items:[{term,def}] }`; `{ kind:'equation', latex, note? }` (KaTeX, `\tag{n}`); `{ kind:'derivation', title, statement, steps:[{label, formula?, explanation}], result }` (result math inside `$...$`, clause-wise; title/statement PLAIN); `{ kind:'example', title, steps:string[], figures?, answer? }` (title = crisp problem statement); `{ kind:'figure', caption, svg }` (self-contained `<svg viewBox="0 0 W H">…</svg>`); `{ kind:'table', caption?, head:[], rows:[[]] }` (row width == head width); `{ kind:'list', items, ordered?, marker? }`; `{ kind:'quiz', title?, items:[{q, options:[5], answer, explain}] }`; `{ kind:'exercises', title?, sets:[{level, questions:[{q, solution:string[], answer?, figures?}]}] }`; `{ kind:'formula', name, latex, note? }`.

## House laws (binding)
- KaTeX in TS strings: EVERY TeX command double-backslashed (`\\Delta T`, `\\frac{T_0}{T_H}`); no lone backslash-letter in the file; derivation step `formula` carries KaTeX WITHOUT `$`; prose uses `$...$`.
- Superscript law: NO `^` caret in prose/SVG/table text — powers live in KaTeX in prose, Unicode superscripts in SVG plain text.
- SVG text PLAIN: no `$`, no `^`, no raw `&` (write `and`), minus U+2212 `−`, NO blue `#3b82f6`/`#6366f1`/`#1d4ed8`/`#4f46e5`, no retired hexes.
- Palette: the DLD slate census ONLY — `#1e293b #334155 #64748b #94a3b8 #e2e8f0 #059669 #2563eb #7c3aed #d97706 #dc2626 #ffffff` (+`#fffdf5` paper tint). Font `"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`; strokes ≥ 1.2; every svg has `role="img" aria-label="..."`; ≥ 8 px viewBox margin; no label overlaps; white stroke-halo text (house helper pattern) for dark-mode safety.
- Captions > 20 chars, NEVER prefixed `Figure N`. NO `words` field. Word floor `countLessonWords >= 6000` (≥ 8 paras, ≥ 5 headings, ≥ 4 callouts, terms ≥ 5).

## Content plan (sections → pinned numbers from pin_check_thermo5.py 134/134 GREEN — use them VERBATIM)
1. **What reversal would demand** — the exact definition: a process is reversible when system AND surroundings can be restored with no other trace anywhere; the three honest conditions together: quasi-static + frictionless + heat exchange only at infinitesimal ΔT; callout(warn) `quasi-static ≠ reversible` — the stirred tank is quasi-static yet dissipative.
2. **The census of irreversibilities** — the eight entries (pinned list): `friction`, `unrestrained expansion`, `heat transfer through a finite temperature difference`, `mixing of different substances`, `combustion and chemical reaction`, `electrical resistance`, `inelastic deformation`, `shock waves`; table: each entry with a one-line witness; internal (inside the system boundary) vs external (across it) classification; callout(exam) GATE/practicals ask to classify devices by their dominant irreversibility.
3. **The two witnesses, priced** — (a) the paddle wheel: `15 kJ` of stirring work into `1 kg` air (`cv = 0.718 kJ/kg·K`) in an insulated rigid tank: `Q = 0`, `W = 15`, `ΔT = 15/0.718 = 20.9 K` (final `320.9 K`); (b) unrestrained (free) expansion: ideal gas doubling into a vacuum inside an insulated rigid tank: `Q = 0`, `W = 0`, `Δu = 0`, `ΔT = 0` — energy fully conserved, direction still one-way. Equation `Δu = m c_v ΔT`.
4. **The quality ladder** — the reversal test on the stirring witness: the most ANY reversible engine extracts from the warmed `320.9 K` tank down to a `300 K` ambient is `15 × (1 − 300/320.9) = 0.98 kJ` — `0.98 < 15`, the surroundings can never be restored: irreversible, priced. The ladder `η_max = 1 − T_0/T_H` for `T_0 = 300 K`: `TH = 1000 → 70%`, `600 → 50%`, `400 → 25%`, `320 → 6.25%`; per `100 kJ` of heat: `70 / 50 / 25 / 6.25 kJ` convertible. Figure: the descending quality bars. Callout(theorem): work is the highest-quality energy transfer; heat's quality rides its temperature.
5. **The finite-ΔT forfeiture and the mixing witness** — `10 kJ` falling straight from a `400 K` body to a `300 K` reservoir forfeits the `10 × (1 − 300/400) = 2.5 kJ` a reversible engine would have earned; mixing `1 kg` water at `300 K` with `1 kg` at `400 K` settles at exactly `350 K` — energy conserved, direction fixed; derivation: the finite-ΔT transfer prosecuted with a reversible engine coupled against it (the composite converts `2.5 kJ` entirely to work → violates KP, so the direct transfer must be irreversible).
6. **The honest census as an engineering tool** — the ceiling-vs-actual read: between `800 K` and `300 K` the reversible ceiling is `62.5%`; an actual engine at `45%` carries a `17.5`-point gap = the census of its irreversibilities (friction, finite-ΔT, combustion); the direction law as a quality law; exam corner.

## Figure plan (4 body figures)
F1 the reversible-vs-irreversible seesaw (forward path + the demanded reverse with the 0.98 kJ shortfall); F2 the paddle-wheel tank with the 15 kJ / 20.9 K ledger; F3 the free-expansion chamber (vacuum side, ΔT = 0 note); F4 the quality ladder bars (1000/600/400/320 K → 70/50/25/6.25%) with the 800/300 ceiling marker 62.5%.

## Quiz (5 items, options 5, KEY `[1,0,2,4,2]` — answer indices EXACTLY this)
Cover: the reversibility definition (both parties restored); quasi-static ≠ reversible; the census membership (which entry is NOT an irreversibility); the quality ladder arithmetic (600 K → 50%); the free-expansion ledger (ΔT = 0). `explain` > 40 chars each.

## Exercises (15 questions, census L1×2 / L2×3 / L3×3 / L4×3 / L5×2 / L6×2; steps-array solutions ≥ 2 lines, connective-led; every question carries `answer`)
Pinned cores: E2.1 `TH = 1000, T0 = 300 → 70%`; E2.2 `TH = 400 → 25%`; E2.3 `100 kJ at 600 K → 50 kJ; at 320 K → 6.25 kJ`; E3.1 paddle `15 kJ, cv 0.718 → ΔT = 20.9 K` (not reversible); E3.2 free expansion `Q = 0, W = 0, ΔT = 0` (irreversible anyway — direction); E3.3 `10 kJ, 400→300 → forfeits 2.5 kJ`; E4.1 mixing → `350 K`, energy conserved, direction fixed; E4.2 classify three processes (frictional quasi-static compression = irreversible; frictionless quasi-static with infinitesimal ΔT = reversible; shock = irreversible); E4.3 `800/300` ceiling `62.5%`, actual `45%`, gap `17.5` points; E5.1 the reversal test with `0.98 kJ < 15 kJ` (answer: irreversible, the surroundings cannot be restored); E5.2 internal vs external census of four devices (combustion inside = internal; heat leakage across finite ΔT to surroundings = external; paddle in-system = internal; rejection at finite ΔT = external); E6.1 the finite-ΔT prosecution (composite converts `2.5 kJ` entirely to work → KP violated → the direct transfer is irreversible); E6.2 the ranked ladder `70 / 50 / 25 / 6.25 / 0.98 kJ` for the five reservoirs (1000/600/400/320 K + the stirred tank at 320.9 K). Solution figures on ≥ 3 questions (e.g. E3.1 tank ledger, E6.1 composite prosecution, E6.2 ladder) — same SVG laws.

## Formulas (≥ 5)
`η_max = 1 − T_0/T_H`; `Δu = m c_v ΔT`; `W_dissipated → quality 0 at T0`; the reversal-test inequality `W_recoverable < W_dissipated ⇒ irreversible`; `ΔT_stir = W/(m c_v)`; each note carries a pinned number (70%, 20.9 K, 0.98 kJ, 2.5 kJ, 62.5%).

## Engine v-therm5B.ts (write LAST, run `bun docs/research/thermodynamics-ch05-wip/v-therm5B.ts`)
Pattern `docs/research/pol-ch05-wip/v-pol5A.ts` + seat A's file: import `countLessonWords` + `lessonTherm5B` from `./part-therm5B`; hygiene regexes on the part source. Checks (≥ 38, ALL pass): id/number/title; concepts 5-8; objectives ≥ 4; prerequisites EXACT `["therm-kelvin-planck-clausius-equivalent","therm-closed-system-energy-balance"]`; sources `["thermo-ch05-ground"]`; word floor ≥ 6000; kinds legal; paras ≥ 8; headings ≥ 5; callouts ≥ 4 legal tones; terms ≥ 5; derivation steps ≥ 3; example steps ≥ 3; table rows==head; figures ≥ 4 each `<svg`…`</svg>` + aria + role; quiz 5×5; KEY `[1,0,2,4,2]`; explains > 40; exercises 15 census 2/3/3/3/2/2; solutions arrays ≥ 2 + answers; ≥ 3 solution-figure questions; SVG hygiene (no `$`, no `^`, no raw `&`, no blue/indigo); file hygiene (no lone backslash-letter; hex census = the 11 slate + `#fffdf5`; no retired hexes; no `Figure N` caption; no `words` field); pins present (~20): `20.9`,`320.9`,`0.98`,`15`,`0.718`,`70%`,`50%`,`25%`,`6.25`,`2.5`,`17.5`,`62.5`,`45%`,`350`,`300`,`400`,`600`,`1000`,`0.625`,`unrestrained`,`quasi-static`,`irreversib`. Exit 1 on any fail; print `TOTAL: N pass, M fail`.

## Deliverable report
Return: both file paths + word count + engine score + any pin you could not honor.
