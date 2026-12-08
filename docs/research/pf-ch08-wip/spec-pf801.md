# BRIEF seat 801 — lesson 8.1 'The Wave Picture' (part-pf801.ts, letter S)

Read `docs/research/pf-ch08-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch08-wip/ncert-class9-sound-waves.txt` (class 9 ch.10 §§10.1-10.6 — production of sound, the slinky activity, graphical representation, wavelength/frequency/period, amplitude, v = λν, speed set by the medium, the 17.2 m / 1.72 cm worked example) and `docs/research/pf-ch08-wip/keph207-waves.txt` (class 11 ch.14 §§14.1-14.2 — transverse and longitudinal waves, the string example). The chapter sits at SCHOOL first-pass depth (the no-duplication contract — the deep waves-and-oscillations book owns the class 11-12 arc).

## Identity
- File: `docs/research/pf-ch08-wip/part-pf801.ts`; export `lessonPf801`; harness `v-pf801.ts`.
- id `pf-the-wave-picture`, number `8.1`, title `The Wave Picture`.
- concepts (exact, 7): `['wave as a travelling disturbance', 'pulse versus continuous wave', 'transverse and longitudinal waves', 'amplitude, wavelength, time period and frequency', 'the wave relation v = λν', 'speed set by the medium', 'wavelength of audible sound']`
- sources (exact): `['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register']`
- prerequisites: `['pf-the-heat-register']`

## Arc (sections in order)
1. **Opening (2 paras):** ch.7 closed the heat register — energy on the move as heat; now the second great way energy travels without matter travelling with it: the WAVE. Link to `pf-the-heat-register` (energy moved, nothing net transported). Name the everyday anchors: a rope flicked once, ripples on water, the slinky pushed sharp — the disturbance travels, the rope stays.
2. **Pulse to wave:** the single flick = a PULSE (one disturbance); repeated periodic pushing = a continuous WAVE (a train of disturbances, Cengage register). The marked rope point does NOT travel — it bobs about its place while the pattern moves on: what travels is energy, not matter.
3. **The two families (transverse vs longitudinal):** TRANSVERSE — particles oscillate perpendicular to the direction of travel (the rope, water ripples); LONGITUDINAL — particles oscillate along the direction of travel (the slinky push-pull, sound). Sound is longitudinal: a chain of compressions (turns closer, higher pressure) and rarefactions (turns apart, lower pressure) running through air. A definition callout for each family.
4. **The four numbers of a wave:** amplitude A (maximum displacement from the mean, metres), wavelength λ (crest-to-crest or compression-to-compression, metres), time period T (seconds for one full oscillation), frequency ν = 1/T (hertz). Worked check: 100 Hz → T = 0.01 s.
5. **The wave relation:** v = λν (the class 9 Eq. 10.2) as a formula block; the speed belongs to the MEDIUM — raise the frequency and the wavelength shrinks, v stays put. Worked example (the class 9 Ex 10.2 pattern, our own numbers): at 344 m/s, a 20 Hz bass note spans λ = 17.2 m while a 20 kHz squeak spans λ = 1.72 cm — the audible register spans a thousand-fold wavelength range.
6. **Media ladder:** sound runs about 4-5× faster in water (1500/340 = 4.41) and roughly 15× faster in steel (5000/340 = 14.7) than in air — the media table belongs to 8.2; here quote the ratios as the first taste.
7. **Close (1 para):** the picture is drawn — the next seat asks HOW the chain of pushes actually moves through air and why the medium's stiffness and density set the speed: `pf-how-sound-travels`.

## Quiz key [3,2,0,1,3] — item plan
1. (key 3) In a wave, what travels is the disturbance/energy, not the particles of the medium.
2. (key 2) Transverse = oscillation perpendicular to travel; longitudinal = along it.
3. (key 0) Sound in air is a longitudinal wave of compressions and rarefactions.
4. (key 1) v = λν; at 344 m/s a 20 Hz note has λ = 17.2 m.
5. (key 3) The medium, not the source's frequency, sets the wave speed (the wavelength adjusts).

## Exercises (12, L1..L6 x 2)
L1: definition checks (transverse vs longitudinal one-liners; ν = 1/T); unit of frequency (hertz). L2: classify six everyday waves (rope, slinky, water ripple, sound, string of a veena, spring push) into the two families; compute T from ν (100 Hz → 0.01 s; 500 Hz; 2 kHz). L3: the 17.2 m / 1.72 cm worked pair written out; the marked-point observation explained. L4: the v = λν ladder (given any two of v, λ, ν find the third — 344 m/s, 20 Hz / 20 kHz; 170 Hz radio... no — keep to sound: 340 m/s and 0.85 m → 400 Hz); a steel-versus-air arrival race at equal distance. L5: the frequency-doubling check (same medium, λ halves); the amplitude-mean-position reading off a drawn sine trace. L6: the 'louder means faster' trap retired at first pass; the thousand-fold wavelength span of hearing argued from 17.2 m and 1.72 cm.

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the two families, twin panels): left — a rope with a crest moving right, arrow of particle motion vertical, wave travel arrow horizontal, labelled 'transverse'; right — a slinky drawn as a row of turns with a compression zone (turns tight) and rarefaction zone (turns loose), particle arrows horizontal, labelled 'longitudinal'.
- BODY 2 (the anatomy of a sine trace): a true sine curve on honest axes with the mean position dashed, amplitude A marked with a double arrow, wavelength λ marked crest-to-crest, one full time-period T noted on a small time axis beneath; tick labels in Unicode, no carets.
- SOLUTION figures: the v = λν ladder bar chart for the L4 item (17.2 m bar against 1.72 cm sliver — honest log-free rendering with the numbers carried as labels); the compression/rarefaction particle-arrow map for the L2 classification.

## Pinned numbers (pre-verified in scripts/pin_check_pf8.py; quote exactly)
100 Hz → T = 0.01 s; v = λν; 344 m/s: 20 Hz → 17.2 m, 20 kHz → 1.72 cm; water/air = 4.41; steel/air = 14.7; speed set by the medium (frequency changes λ, not v); transverse ⊥, longitudinal ∥; sound = longitudinal (compressions + rarefactions).
