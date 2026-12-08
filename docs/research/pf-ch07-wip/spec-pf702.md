# BRIEF seat 702 — lesson 7.2 'Thermometers' (part-pf702.ts, letter T)

Read `docs/research/pf-ch07-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch07-wip/keph203-thermal-properties.txt` (NCERT sections 10.3-10.4: measurement of temperature, the Fahrenheit-Celsius relation Fig 10.1, the ideal-gas route to absolute zero, the Kelvin comparison Fig 10.4) + the school web register (logged in SOURCE_LOG: clinical thermometer range 35-42 °C = 94-108 °F with the kink that holds the reading). Quote only the PINNED numbers below.

## Identity
- File: `docs/research/pf-ch07-wip/part-pf702.ts`; export `lessonPf702`; harness `v-pf702.ts`.
- id `pf-thermometers`, number `7.2`, title `Thermometers`.
- concepts (exact, 7): `['thermometer principle', 'celsius scale', 'fahrenheit scale', 'kelvin scale', 'scale conversion', 'clinical thermometer', 'absolute zero']`
- sources (exact): `['ncert-keph203-thermal-properties', 'school-heat-web-register']`
- prerequisites: `['pf-temperature-versus-heat']`

## Arc (sections in order)
1. **Opening (1-2 paras):** 7.1 licensed the thermometer (the zeroth law); this seat builds the instrument and its three scales. Link `pf-temperature-versus-heat` exactly.
2. **The thermometer principle:** a substance whose property changes steadily with temperature (mercury's steady expansion is the school instrument); the bulb → capillary → graduated stem anatomy; reading a thermometer IS recording the equilibrium temperature of thermometer-with-body (7.1's law at work).
3. **The Celsius register:** ice point 0 °C, steam point 100 °C, 100 equal divisions (the centigrade honesty). **The Fahrenheit register:** 32 °F and 212 °F for the same two fixed points, 180 divisions — so one Celsius degree = 1.8 Fahrenheit degrees (180/100 = 9/5). The two formulas pinned: C = (F − 32) × 5/9 and F = (C × 9/5) + 32. NCERT Fig 10.1's straight-line relation recreated as our own conversion graph.
4. **The Kelvin register (named honestly):** the ideal-gas experiments (NCERT 10.4: pressure/temperature plots extrapolate to a common start) point to a coldest possible temperature; absolute zero = −273.15 °C = 0 K; K = °C + 273.15 (the school rounding 273 named honestly for quick mental work); kelvin carries NO degree sign. Comparison figure: the three scales' rulers aligned (our own NCERT-Fig-10.4-inspired register).
5. **The clinical thermometer:** range 35-42 °C (94-108 °F) because body temperature moves only inside that band; THE KINK (the constriction that breaks the mercury column when removed — the reading holds while you read it); shaken down before reuse. The laboratory thermometer by contrast: wider range (−10 °C to 110 °C school register), no kink, read IN place. Mercury's liquid range −39 °C to 357 °C from the NCERT table quoted; alcohol thermometers reach colder registers (ethanol freezes at −114 °C).
6. **Worked examples (3, Cengage connective style):** (a) 37 °C body register → 98.6 °F; (b) 104 °F fever → 40 °C (the fever check every parent runs); (c) 25 °C room → 298.15 K (and the −40 °C = −40 °F crossover as the surprise close).
7. **Close (1 para):** the scales are set — but what do the numbers DO to matter? Everything grows: expansion, next seat: `pf-expansion-at-first-pass`.

## Quiz key [1,3,0,2,1] — item plan
1. (key 1) F = (C × 9/5) + 32 (the 9/5 and the +32 both placed correctly).
2. (key 3) 100 °C = 212 °F (the steam point).
3. (key 0) 0 K = −273.15 °C (absolute zero).
4. (key 2) The kink in a clinical thermometer holds the reading after removal.
5. (key 1) K = °C + 273.15 (25 °C → 298.15 K).

## Exercises (12, L1..L6 x 2)
L1: fixed points census (0/100 °C ↔ 32/212 °F); the kelvin's no-degree-sign law. L2: aligned conversions (0, 100, 37 °C ↔ °F). L3: 68 °F → 20 °C; 104 °F → 40 °C fever check. L4: the −40 crossover proved both directions; 25 °C → 298.15 K with the rounding note. L5: the division-ratio reasoning (why 1 °C = 1.8 °F — 180/100); a clinical-vs-laboratory comparison register. L6: the two-traps warn (adding 273.15 without converting °F first; writing °K); the absolute-zero reflection (why no colder temperature exists — named at school depth, gas-route honest).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the conversion graph): F (vertical) vs C (horizontal) straight line through (0, 32) and (100, 212), slope 9/5 honest scale, the 37 °C → 98.6 °F read-off ladder drawn.
- BODY 2 (the three-ruler alignment): Celsius / Fahrenheit / Kelvin rulers against one column of events (ice melts 0 °C / 32 °F / 273.15 K; body 37/98.6/310.15; water boils 100/212/373.15) — the NCERT Fig 10.4 idea recreated ours.
- SOLUTION figures: the 104 °F → 40 °C two-step arrow strip for the L3 item; the crossover proof strip for the L4 item.

## Pinned numbers (pre-verified 80/80; quote exactly)
C = (F − 32) × 5/9; F = 9C/5 + 32; 0 °C = 32 °F; 100 °C = 212 °F (180 divisions); 37 °C = 98.6 °F; 25 °C = 77 °F; 68 °F = 20 °C; 104 °F = 40 °C; −40 °C = −40 °F; K = °C + 273.15; 0 K = −273.15 °C; 25 °C = 298.15 K; clinical range 35-42 °C = 94-108 °F; mercury liquid −39 °C to 357 °C; ethanol freezes −114 °C.
