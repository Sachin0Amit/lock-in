# BRIEF seat 803 — lesson 8.3 'Echo and Reverberation' (part-pf803.ts, letter U)

Read `docs/research/pf-ch08-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch08-wip/ncert-class9-sound-waves.txt` (class 9 ch.10 §10.7 — reflection of sound, the laws carried over from light, echo with the 0.1 s persistence and the 34 m round trip → 17 m minimum, the corridor example 0.5 s → 85 m, hard/soft/rough surfaces, reverberation) plus the school-sound web register (the 344 m/s variant 17.2 m; thunder counting ~3 s per km). School first-pass depth.

## Identity
- File: `docs/research/pf-ch08-wip/part-pf803.ts`; export `lessonPf803`; harness `v-pf803.ts`.
- id `pf-echo-and-reverberation`, number `8.3`, title `Echo and Reverberation`.
- concepts (exact, 7): `['reflection of sound', 'the laws of reflection for sound', 'echo and the 0.1 s persistence of hearing', 'minimum echo distance', 'reverberation', 'absorbing and scattering surfaces', 'uses of reflected sound']`
- sources (exact): `['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register']`
- prerequisites: `['pf-how-sound-travels']`

## Arc (sections in order)
1. **Opening (2 paras):** 8.2 followed sound outward through the medium; this seat asks what happens when the outward journey meets a wall. Link to `pf-how-sound-travels`. Everyday anchors: the shout that returns from a cliff, the clap that answers from a long corridor, the thunder that rolls after the flash.
2. **Reflection, honestly stated:** sound bounces off obstacles — solids and liquids — obeying the SAME laws as light: the angle of incidence equals the angle of reflection, with the incident sound, the reflected sound and the normal in one plane (definition callout; the light-proof belongs to ch.9 — the class 9 book leans on it and we name the lean).
3. **The echo and its clock:** an echo is ONE distinct reflected repeat. The ear holds a sound for about 0.1 s (the persistence of hearing) — two arrivals closer than that fuse into one. Arithmetic as a derivation block: at 340 m/s, 0.1 s buys 34 m of travel — but the sound must go out AND come back, so the wall must stand at least 17 m away (the 344 m/s variant: 344 × 0.1 / 2 = 17.2 m). Worked example (the corridor register, our own framing): clap in an empty corridor, echo returns in 0.5 s → the wall sits 340 × 0.5 / 2 = 85 m away.
4. **Surfaces choose:** hard smooth surfaces (cliff faces, tiled walls, still water) reflect best; curtains, carpets and foam ABSORB; rough surfaces SCATTER in many directions — why a furnished room gives no echo while an empty hall does.
5. **Reverberation:** in a big hall the sound reaches you directly, then as a crowd of reflections from walls and ceiling, each a little later and weaker — the sound PERSISTS after the source stops. Echo = one distinct repeat; reverberation = the many-reflection persistence (definition callouts, side by side). The craft: concert halls tread the middle — too much reverberation muddies speech, too little sounds dead; curtains, carpets, false ceilings and padded seats are the tuner's tools.
6. **Uses of reflected sound (list block):** the megaphone and speaking tube (reflections keep the beam forward), the stethoscope (reflections carry chest sounds to the ear), curved soundboards and ceilings (aiming a speaker's voice at the back rows), and — as the bridge to the next seat — SONAR and the ultrasound register: `pf-ultrasound-and-sonar`.
7. **Close (1 para):** the thunder-register close: count the seconds from flash to thunder — 3 s means about 1 km (340 × 3 = 1020 m); light arrives first because it travels at 3 × 10⁸ m/s. Reflection turns sound into a measuring tape; the next seat takes that tape under water and inside the body: `pf-ultrasound-and-sonar`.

## Quiz key [2,1,0,3,1] — item plan
1. (key 2) Reflection laws for sound: i = r, both with the normal in one plane (same as light).
2. (key 1) The 0.1 s persistence: two sounds closer than 0.1 s fuse; that sets the minimum echo gap.
3. (key 0) Minimum echo distance at 340 m/s: (340 × 0.1)/2 = 17 m (17.2 m at 344 m/s).
4. (key 3) Echo = one distinct repeat; reverberation = multiple reflections persisting after the source stops.
5. (key 1) Hard smooth surfaces reflect best; curtains and carpets absorb; rough surfaces scatter.

## Exercises (12, L1..L6 x 2)
L1: echo identification (everyday echo-or-not: a small furnished room, a cliff, a corridor); the persistence value (0.1 s). L2: surface matching (six surfaces → reflect/absorb/scatter); the echo-versus-reverberation sort. L3: the 17 m derivation written out; the 85 m corridor worked answer. L4: the echo-rangefinder ladder (2 s return at 340 m/s → 340 m; 0.5 s → 85 m); the thunder count (flash-to-boom 6 s → about 2 km; state the light-first reason). L5: the hall-design reasoning (why padded seats, why a carpet under the choir); the minimum-distance-when-speed-changes check (winter 330 m/s vs summer 350 m/s — recompute 16.5 m and 17.5 m from the same 0.1 s). L6: the fused-reflections trap (why a 10 m room cannot give you an echo of your own shout — 20 m round trip in 0.059 s < 0.1 s, computed honestly); the multiple-echo register (two facing cliffs 680 m apart — the shout's successive returns computed).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the echo path): a source and a listener at the same point, the wall 17 m to the right (labels honest), the out-and-back arrows with the total 34 m annotated, the 0.1 s chip; the formula 2d = v × t under it.
- BODY 2 (echo versus reverberation, twin panels): left — one arrow out, one arrow back, 'echo: one distinct repeat'; right — a hall cross-section with the direct ray plus three dashed reflected rays of decreasing weight arriving at the listener, 'reverberation: the reflected crowd persists'.
- SOLUTION figures: the out-and-back rangefinder diagram for the L4 item (2 s → 340 m with both arrows and the half-time reasoning); the two-cliff multiple-echo ladder for the L6 item (positions marked 680 m apart, return times 4 s, 8 s labelled).

## Pinned numbers (pre-verified in scripts/pin_check_pf8.py; quote exactly)
Persistence 0.1 s; 340 m/s: round trip 34 m → minimum 17 m; 344 m/s variant 17.2 m; corridor 0.5 s → 85 m; thunder 3 s → 1020 m ≈ 1 km; light 3 × 10⁸ m/s; i = r in one plane; hard smooth reflect / curtains absorb / rough scatter; 2d = v × t; the fused-room check 20 m in 0.059 s; two cliffs 680 m apart → 4 s and 8 s returns.
