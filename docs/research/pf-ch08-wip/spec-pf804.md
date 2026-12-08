# BRIEF seat 804 — lesson 8.4 'Ultrasound and SONAR' (part-pf804.ts, letter V)

Read `docs/research/pf-ch08-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch08-wip/ncert-class9-sound-waves.txt` (class 9 ch.10 §§10.6.4 end + 10.8 — the audible range 20 Hz to 20 kHz, infrasonic and ultrasonic waves with their applications chart, echolocation by bats, sonar with the 0.90 s / 1530 m/s naval example → 688.5 m, the 4 s / 1500 m/s depth question → 3000 m). School first-pass depth.

## Identity
- File: `docs/research/pf-ch08-wip/part-pf804.ts`; export `lessonPf804`; harness `v-pf804.ts`.
- id `pf-ultrasound-and-sonar`, number `8.4`, title `Ultrasound and SONAR`.
- concepts (exact, 7): `['the audible range 20 Hz to 20 kHz', 'infrasonic waves', 'ultrasonic waves', 'applications of ultrasound', 'echolocation', 'SONAR — sound navigation and ranging', 'the echo rangefinder 2d = vt']`
- sources (exact): `['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register']`
- prerequisites: `['pf-echo-and-reverberation']`

## Arc (sections in order)
1. **Opening (2 paras):** 8.3 built the echo tape-measure; this seat points it where the eye cannot go — under water, inside the body, into the dark. Link to `pf-echo-and-reverberation`. The ear itself draws the frontier: we hear 20 Hz to 20,000 Hz, and the registers beyond carry whole sciences.
2. **The three registers:** INFRASONIC — below 20 Hz (earthquakes and volcanic eruptions rumble here; severe storms ride long-distance infrasound; elephants talk in it); AUDIBLE — 20 Hz to 20 kHz (shrinking with age); ULTRASONIC — above 20 kHz (dogs, cats, bats and dolphins hear it; we do not). A three-band strip figure (definition callouts; the animals register as a list).
3. **Why ultrasound for the fine work (honest first pass):** the shorter the wavelength, the finer the detail a wave can carry and the tighter it can be aimed — the 1.72 cm wavelength of a 20 kHz squeak against the 17.2 m of a 20 Hz rumble (the numbers of 8.1 recalled); no formulas beyond that.
4. **The ultrasound register (list/table block):** ultrasonography — imaging internal organs without surgery; lithotripsy — breaking kidney stones into passable pieces; ultrasonic welding; cleaning delicate machine parts in a bath; detecting flaws and cracks hidden inside metal blocks. Each entry one honest line, our own wording.
5. **Echolocation in nature:** bats fly and hunt in total darkness by emitting short ultrasonic bursts and reading the returning echoes (position, distance, even the size and texture of prey); dolphins and whales do the same under water; some birds too. Nature ran SONAR millions of years before the navy.
6. **SONAR:** SOund NAvigation And Ranging — a transmitter sends an ultrasonic pulse through seawater; the echo's TIME gives distance (2d = v × t), its direction gives bearing, its shift gives the target's motion (named, not derived — the Doppler register belongs to the deep book). Worked example (the naval register, our own framing): a pulse returns in 0.90 s with sound at 1530 m/s in seawater → one-way time 0.45 s → the object lies 688.5 m away. Second worked check (the depth register): a return of 4 s at 1500 m/s → the sea floor sits 3000 m down. Fishing fleets read shoals, oceanographers read the floor, navies read the dark — the same tape-measure.
7. **Close (1 para):** reflection is the tool, frequency the choice of scale; but a sound must still be RECEIVED to be heard — the last seat of the chapter turns to the listener's side: what makes a sound loud, shrill or unmistakable: `pf-loudness-pitch-and-timbre`.

## Quiz key [1,3,2,0,2] — item plan
1. (key 1) Audible range: 20 Hz to 20,000 Hz (varies and shrinks with age).
2. (key 3) Ultrasound: above 20 kHz — detected by dogs, cats, bats, dolphins; infrasound (below 20 Hz) by elephants.
3. (key 2) SONAR arithmetic: 0.90 s return at 1530 m/s → 2d = vt → d = 688.5 m.
4. (key 0) Bats hunt in darkness by emitting ultrasonic bursts and reading the echoes (echolocation).
5. (key 2) Ultrasound's short wavelength (1.72 cm at 20 kHz) carries finer detail — the imaging register's reason.

## Exercises (12, L1..L6 x 2)
L1: band sorting (given frequencies 5 Hz, 500 Hz, 15 kHz, 25 kHz, 40 kHz → infra/audible/ultra); the SONAR expansion (SOund NAvigation and Ranging). L2: the animal-hearing match (elephant, dog, bat, dolphin, human); the application match (imaging, kidney stones, cleaning, flaw detection, welding). L3: the 688.5 m naval example worked line by line; the 3000 m depth check worked. L4: the SONAR ladder (returns of 1.2 s at 1500 m/s → 900 m; 6 s at 1480 m/s → 4440 m); the wavelength-detail reasoning for why imaging uses megahertz-class ultrasound (2 MHz in water ~0.74 mm — first-pass, computed honestly from v = λν with 1500 m/s). L5: the bat's closing-in register (a bat 8.5 m from a moth: round trip at 340 m/s takes 0.05 s — faster than a blink); the submarine's silence problem (why run quiet — reasoned from reflection, not computed). L6: the two-register trap (a doctor's scanner and a ship's sonar both use 2d = vt — compare the media speeds 1500-ish m/s in seawater against ~340 m/s in air and the effect on range per second); the full hunt chain (a whale's click at 100 kHz returning from a squid 225 m away in 0.3 s at 1500 m/s — verify the books balance).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the three-band frequency strip): one horizontal axis from 1 Hz to 10⁵ Hz (labels 1, 20, 20,000, 10⁵ with Unicode superscripts), the infrasonic band left of 20 Hz, audible 20-20,000 Hz, ultrasonic beyond; the animals pinned to their bands (elephant left, human middle, dog/bat/dolphin right).
- BODY 2 (the SONAR panel): ship on the surface, the sea floor and a submarine below, the ultrasonic pulse down and the echo up (arrows), the clock chip '0.90 s', the formula 2d = v × t and the arithmetic 1530 × 0.45 = 688.5 m in a result chip.
- SOLUTION figures: the two-way time-line for the L3 item (out 0.45 s, back 0.45 s, total 0.90 s, distance bar 688.5 m); the depth ladder for the L4 item (surface to floor with the 4 s round trip annotated at 1500 m/s).

## Pinned numbers (pre-verified in scripts/pin_check_pf8.py; quote exactly)
Audible 20 Hz-20 kHz; infrasound < 20 Hz (earthquakes, volcanoes, storms, elephants); ultrasound > 20 kHz (dogs, cats, bats, dolphins); applications register (ultrasonography, lithotripsy, welding, cleaning, flaw detection); SONAR 2d = v × t; naval 0.90 s at 1530 m/s → 688.5 m; depth 4 s at 1500 m/s → 3000 m; 20 kHz wavelength 1.72 cm vs 20 Hz 17.2 m; L4/L6 extensions: 1.2 s at 1500 → 900 m; 6 s at 1480 → 4440 m; 2 MHz in water → λ ≈ 0.75 mm (quote ~0.74 mm from 1500/2e6); the bat check 8.5 m → 0.05 s round trip at 340 m/s; the whale chain 0.3 s at 1500 m/s → 225 m.
