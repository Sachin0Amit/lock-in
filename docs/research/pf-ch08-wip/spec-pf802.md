# BRIEF seat 802 — lesson 8.2 'How Sound Travels' (part-pf802.ts, letter T)

Read `docs/research/pf-ch08-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch08-wip/ncert-class9-sound-waves.txt` (class 9 ch.10 §§10.2-10.3, 10.6.3 — sound needs a medium, the bell jar, the slinky compressions/rarefactions, Table 10.1 speed of sound steel 5000 / water 1500 / air 340 at 15 °C, dry air 331 at 0 °C to nearly 344 at 22 °C, temperature and humidity) and `docs/research/pf-ch08-wip/keph207-waves.txt` (class 11 ch.14 §14.5 — Newton's formula and the 280 m/s underestimate, Laplace's correction with γ = 7/5 giving about 331 m/s at STP). School first-pass depth.

## Identity
- File: `docs/research/pf-ch08-wip/part-pf802.ts`; export `lessonPf802`; harness `v-pf802.ts`.
- id `pf-how-sound-travels`, number `8.2`, title `How Sound Travels`.
- concepts (exact, 7): `['sound needs a material medium', 'compressions and rarefactions', 'propagation by particle collision', 'speed of sound in solids, liquids and gases', 'temperature and humidity effects', 'pressure and frequency independence', 'the bell-jar experiment']`
- sources (exact): `['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register']`
- prerequisites: `['pf-the-wave-picture']`

## Arc (sections in order)
1. **Opening (2 paras):** 8.1 drew the wave picture and named sound longitudinal; this seat follows the disturbance INTO the air. Link to `pf-the-wave-picture`. Open with the class 9 opener: two astronauts repairing a space-station arm must speak by radio even a metre apart — no air, no sound.
2. **The bell jar:** the classic register — an electric bell inside a jar, ringing clearly; as the pump withdraws air the ring grows fainter until it falls silent though the hammer still strikes. Conclusion as a definition callout: sound is a MECHANICAL wave; it needs matter to travel through.
3. **The chain of pushes:** how the disturbance moves — the vibrating body (a loudspeaker cone, a struck tuning fork) pushes its neighbouring air layer out; that layer crowds the next (a COMPRESSION: higher pressure, higher density); the rebound leaves a thinned zone (a RAREFACTION); the zones march outward while each air parcel only sways to and fro about its own place (the marked slinky turn of 8.1, recalled honestly).
4. **The media ladder (table block):** Table 10.1 pattern — steel about 5000 m/s, water about 1500 m/s, air about 340 m/s (at 15 °C): solids > liquids > gases. WHY (honest first-pass): the chain of pushes passes fastest where particles sit closer and spring back stiffer — the deep book owns the exact formula; here the ordering and the ratios: water/air 4.41, steel/air 14.7, steel/water 3.33.
5. **The air ladder and its factors:** dry air about 331 m/s at 0 °C rising to nearly 344 m/s at 22 °C. The factor census (the Cengage SW register at school depth): TEMPERATURE — warm air carries sound faster (v grows as the square root of the absolute temperature; the check: 331 × √(295.15/273.15) ≈ 344); HUMIDITY — moist air is lighter (water vapour, molecular mass 18, against nitrogen 28 and oxygen 32), so humid air carries sound faster; PRESSURE at fixed temperature — no change (P/ρ stays fixed); FREQUENCY — no effect in ordinary media (the 'What if music arrived at different speeds' register from the class 9 book: high and low notes of a song would desynchronise if speed depended on frequency — it does not); WIND — the whole wave rides the moving air: downwind faster, upwind slower.
6. **Newton against Laplace (a historical callout, first pass):** Newton computed v = √(P/ρ) and got about 280 m/s — too low; the compressions warm and the rarefactions cool the air so fast that no heat has time to flow, and Laplace's correction (γ = 7/5 for air) lifts the prediction to about 331 m/s, matching measurement. No derivation — the story and the two numbers.
7. **Close (1 para):** the medium's census is set; the next seat turns the travelling sound around — what happens when it MEETS a wall: `pf-echo-and-reverberation`.

## Quiz key [0,1,3,2,0] — item plan
1. (key 0) Sound cannot travel through vacuum (the bell jar; the astronauts' radio).
2. (key 1) A compression is the higher-pressure, closer-turns zone; a rarefaction the lower-pressure, apart-turns zone.
3. (key 3) Speed ladder: steel (5000) > water (1500) > air (340 m/s) — particles closer and stiffer pass the push faster.
4. (key 2) Raising temperature raises the speed (331 at 0 °C to nearly 344 at 22 °C); humidity also raises it (moist air is lighter).
5. (key 0) Changing the source's frequency does NOT change the speed of sound in air.

## Exercises (12, L1..L6 x 2)
L1: medium checks (can sound cross vacuum / water / steel?); the compression-rarefaction identification. L2: the media-ladder sorting (six materials fastest-to-slowest reasoning at the state level); the bell-jar prediction list (what fades first). L3: the ratio arithmetic written out (water/air 4.41, steel/air 14.7, steel/water 3.33); the temperature-ladder check (331 → 344 by the square-root scaling, computed and stated). L4: the steel-fence arrival race (a friend knocks a 340 m fence: air time 340/340 = 1.0 s vs steel time 340/5000 = 0.068 s — a difference of 0.932 s — the class 9 Pause-and-Ponder pattern with our own numbers); the humidity comparison (a humid evening vs a dry frosty morning, reasoned, not computed). L5: the Newton-280-against-Laplace-331 story told as a claims-and-evidence check; the wind compass (four cases: source downwind/upwind of listener across a wind). L6: the 'pressing the gas raises the speed' trap (pressure at fixed T changes nothing); the frequency-independence argument from music arriving whole.

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the bell jar): jar outline, the bell inside on a stand, motion arcs at the hammer, arrows outward through the jar wall fading with distance from a faint to invisible ripple ring; labels: 'air withdrawn → ring fades to silence', 'no air, no sound'; a side chip 'sound is a mechanical wave'.
- BODY 2 (the media ladder bars): three horizontal bars (steel 5000, water 1500, air 340 m/s, at 15 °C) on an honest linear scale with value labels and ratio chips (4.41×, 14.7×) — computed bar lengths.
- SOLUTION figures: the compression/rarefaction chain with particle arrows for the L3 item; the fence-race timeline (two arrows from knock to listener, 1.0 s vs 0.068 s on a time axis) for the L4 item.

## Pinned numbers (pre-verified in scripts/pin_check_pf8.py; quote exactly)
Bell jar register; steel 5000 / water 1500 / air 340 m/s at 15 °C; dry air 331 m/s at 0 °C → nearly 344 m/s at 22 °C; water/air 4.41, steel/air 14.7, steel/water 3.33; √(295.15/273.15) = 1.0395 → 331 × 1.0395 = 344.1; Newton √(P/ρ) ≈ 280 m/s, Laplace γ = 7/5 ≈ 331 m/s; humidity raises speed (H₂O 18 vs N₂ 28, O₂ 32); pressure and frequency: no effect; wind shifts the whole wave; the fence race 1.0 s vs 0.068 s (difference 0.932 s).
