# BRIEF seat 703 — lesson 7.3 'Expansion at First Pass' (part-pf703.ts, letter U)

Read `docs/research/pf-ch07-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch07-wip/keph203-thermal-properties.txt` (NCERT section 10.5 THERMAL EXPANSION: linear/area/volume expansion, Table 10.1 coefficients, the anomalous expansion of water Fig 10.7, the pendulum/ring Examples 10.1-10.2 shapes). Quote only the PINNED numbers below.

## Identity
- File: `docs/research/pf-ch07-wip/part-pf703.ts`; export `lessonPf703`; harness `v-pf703.ts`.
- id `pf-expansion-at-first-pass`, number `7.3`, title `Expansion at First Pass`.
- concepts (exact, 7): `['thermal expansion of solids', 'linear area volume expansion', 'coefficient of expansion', 'bimetallic strip', 'anomalous expansion of water', 'expansion in everyday life', 'expansion of liquids and gases']`
- sources (exact): `['ncert-keph203-thermal-properties', 'school-heat-web-register']`
- prerequisites: `['pf-thermometers']`

## Arc (sections in order)
1. **Opening (1-2 paras):** the thermometer exploited a property that changes with temperature — expansion; this seat prices expansion itself, at first pass. Link `pf-thermometers` exactly. The everyday evidence: rail gaps, stuck jar lids, sagging summer wires.
2. **Solids: three expansions, one law.** Linear ΔL = α L ΔT (α the coefficient of linear expansion, units K⁻¹); area ΔA = β A ΔT with β = 2α; volume ΔV = γ V ΔT with γ = 3α (the doubling/tripling is arithmetic on one coefficient — NCERT Example 10.1's shape, our own words). THE TABLE (table block, our own register quoting NCERT Table 10.1 values): α in units of 10⁻⁵ K⁻¹ — aluminium 2.5, brass 1.8, iron 1.2, copper 1.7, silver 1.9, gold 1.4, pyrex glass 0.32, lead 0.29.
3. **Worked registers (3, Cengage connective style):** (a) the rail: α = 1.2 × 10⁻⁵ K⁻¹, L = 100 m, ΔT = 50 °C → ΔL = 0.06 m = 6 cm — the gap is not carelessness, it is arithmetic; (b) the brass sheet: 1 m² raised 40 °C, ΔA = 2 × 1.8×10⁻⁵ × 1 × 40 = 1.44×10⁻³ m² = 14.4 cm²; (c) the copper block: 500 cm³ raised 30 °C, ΔV = 3 × 1.7×10⁻⁵ × 500 × 30 = 0.765 cm³.
4. **Liquids and gases:** expand MORE than solids for the same warming (the thermometer's own working); gases expand most of all (named at school depth — the gas laws belong to the deep book). Liquids need a container register (apparent expansion).
5. **The everyday consequences register (list block):** railway gaps; rivets heated then driven (they grip as they cool and shrink); telephone/power wires strung slack in summer; pendulum clocks (steel pendulum lengthens in summer → runs slow; shortens in winter → runs fast); the stuck metal cap loosened under hot water; pyrex kitchenware — α = 0.32 is about 3.8× smaller than iron's 1.2 and 7.8× smaller than aluminium's 2.5, so oven-glass shrugs off the thermal stress.
6. **The bimetallic strip:** bonded brass + iron; brass (1.8) expands more than iron (1.2) → on warming the strip bends toward the IRON side (brass rides the convex outside); the thermostat and fire-alarm application named honestly (definition callout + body figure).
7. **THE ANOMALOUS EXPANSION OF WATER (the seat's flagship):** water contracts as it warms from 0 °C to 4 °C (volume minimum, DENSITY MAXIMUM at 4 °C), then expands normally above 4 °C; ice floats because frozen water is less dense; the lake-winter register (NCERT Fig 10.7's story retold ours): surface water cools to 4 °C, sinks; further cooling to 0 °C stays up and freezes; the ice layer insulates; the lake bottom holds near 4 °C — aquatic life survives the winter under the ice. THE 4 °C number is the pinned star.
8. **Close (1 para):** expansion moves whole bodies; the next ledger prices the energy that pushes those changes — specific heat and latent heat: `pf-calorimetrys-simple-ledger`.

## Quiz key [3,1,2,0,3] — item plan
1. (key 3) ΔL = α L ΔT (α is the length-price of warming).
2. (key 1) β = 2α and γ = 3α (the areal and volume coefficients).
3. (key 2) The rail gap: 100 m steel rail + 50 °C warming → 6 cm of growth.
4. (key 0) Water's density is maximum at 4 °C (the anomaly).
5. (key 3) The bimetallic strip bends toward the iron side (brass expands more).

## Exercises (12, L1..L6 x 2)
L1: the three expansions named with their formulas; the units of α. L2: rail arithmetic at other ΔT (20 °C → 2.4 cm); copper rod reads. L3: brass sheet 14.4 cm²; copper block 0.765 cm³ (the β/γ ladders). L4: why gaps (the 6 cm rail reasoned end-to-end); the sagging-wire summer/winter reasoning. L5: the bimetallic thermostat circuit reasoning (contact makes/breaks with the bend); the pyrex-vs-metals comparison from the pinned ratios. L6: the anomalous-water lake census reasoned (why fish survive); the two-traps warn (α differs per material — never reuse one coefficient across a table; ΔT in K equals ΔT in °C — the interval honesty).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the rail-gap register): the two-rail drawing with the 6 cm summer-growth bar and the gap arrow; ΔL = αLΔT chip with honest numbers.
- BODY 2 (the anomalous-water density curve): volume/density vs temperature 0→10 °C showing the 4 °C density maximum (curve drawn at honest shape — minimum at 4 °C), the lake cross-section panel beneath (ice layer / 0 °C surface / 4 °C bottom / fish).
- SOLUTION figures: the β = 2α sheet panel for the L3 item; the bimetallic bend strip for the L5 item.

## Pinned numbers (pre-verified 80/80; quote exactly)
ΔL = α L ΔT; β = 2α; γ = 3α; α table ×10⁻⁵ K⁻¹: aluminium 2.5, brass 1.8, iron 1.2, copper 1.7, silver 1.9, gold 1.4, pyrex 0.32, lead 0.29; rail 1.2×10⁻⁵ × 100 m × 50 °C = 6 cm; same rail 20 °C = 2.4 cm; brass sheet 1 m² × 40 °C = 14.4 cm²; copper 500 cm³ × 30 °C = 0.765 cm³; pyrex ≈3.8× smaller than iron, 7.8× smaller than aluminium; water density maximum at 4 °C (contracts 0→4 °C).
