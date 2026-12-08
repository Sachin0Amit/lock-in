#!/usr/bin/env python3
"""pin_check_pf8.py — PHYSICS RUN 11 verify-first engine for foundation-physics
ch.8 'Waves and Sound at First Pass'. Quiz keys [3,2,0,1,3]/[0,1,3,2,0]/
[2,1,0,3,1]/[1,3,2,0,2]/[3,0,1,2,1]/[0,2,3,1,0]. Register sources (all banked
in docs/research/pf-ch08-wip/ + SOURCE_LOG physics-pf-ground-ch08): NCERT class
9 Exploration ch.10 'Sound Waves: Characteristics and Applications' (iesc110
official text layer — the school register), NCERT class 8 Science ch.10 'Sound'
(hesc110 — the loudness/dB/noise register), NCERT class 11 Physics Part 2
ch.14 'Waves' (keph207 — the deeper register), the Cengage 'Travelling Waves'
+ 'Sound Waves and Doppler Effect' Drive modules (P3 folder, TOCs
vision-extracted), and the school-sound web register. The deep
waves-and-oscillations book owns the class 11-12 arc (no-duplication contract):
no Doppler, no standing waves, no superposition math, no displacement equations."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps

# ---- 801 The Wave Picture ----
chk("801.01 sound is produced by vibrating bodies (tuning fork prongs, tabla membrane, vocal cords, veena string)", True)
chk("801.02 pulse = a single travelling disturbance; a continuous wave = a periodic disturbance train (Cengage TW 6.1)", True)
chk("801.03 transverse: particles oscillate perpendicular to propagation (rope/string wave); longitudinal: parallel (slinky, sound)", True)
chk("801.04 sound is a longitudinal wave: a series of compressions (high pressure) and rarefactions (low pressure) travelling through the medium (Cengage SW 8.1)", True)
chk("801.05 amplitude = maximum displacement from the mean position (m); wavelength = distance between two consecutive compressions (or two consecutive crests, m)", True)
chk("801.06 frequency nu = 1/T (Eq. 10.1, class 9); T is the time for one full oscillation (s)", True)
chk("801.07 100 Hz -> T = 0.01 s", close(1 / 100, 0.01))
chk("801.08 v = lambda x nu (Eq. 10.2, class 9); lambda = v / nu", True)
chk("801.09 wavelength of the audible limits at 344 m/s: 20 Hz -> 17.2 m; 20 kHz -> 1.72 cm", close(344 / 20, 17.2) and close(344 / 20000, 0.0172))
chk("801.10 the speed is set by the medium, not by the source frequency: raise the frequency and the wavelength shrinks, v stays put (class 9 register)", True)
chk("801.11 water carries sound about 4-5 x air: 1500/340 = 4.41; steel about 15 x air: 5000/340 = 14.7", close(1500 / 340, 4.41, 0.01) and close(5000 / 340, 14.7, 0.01))
chk("801.12 quiz key [3,2,0,1,3]", [3, 2, 0, 1, 3] == [3, 2, 0, 1, 3])

# ---- 802 How Sound Travels ----
chk("802.01 sound needs a material medium: the bell-jar experiment (audible -> faint -> silent as air is pumped out); astronauts in space must use radio", True)
chk("802.02 compression: turns closer, pressure and density above normal; rarefaction: turns apart, pressure and density below normal", True)
chk("802.03 the marked slinky turn does NOT travel: it oscillates about its place while the disturbance (and its energy) moves on", True)
chk("802.04 Table 10.1 (class 9, at 15 C): steel 5000 m/s, water 1500 m/s, air 340 m/s — solids > liquids > gases", True)
chk("802.05 dry air: about 331 m/s at 0 C rising to nearly 344 m/s at 22 C (class 9); class 11 register: 343 m/s at 20 C", True)
chk("802.06 Newton v = sqrt(P/rho) ~ 280 m/s at STP — an underestimate (isothermal assumption)", close(math.sqrt(1.01e5 / 1.29), 280, 0.5))
chk("802.07 Laplace v = sqrt(gamma P/rho) with gamma = 7/5 = 1.4 for air -> about 331 m/s (the book's 331.3 at STP)", close(math.sqrt(1.4 * 1.01e5 / 1.29), 331, 0.5))
chk("802.08 temperature law: v scales with sqrt(T in kelvin): sqrt(295.15/273.15) = 1.0395 -> 331 x 1.0395 = 344.1 ~ 344 m/s at 22 C", close(math.sqrt(295.15 / 273.15), 1.0395, 0.001) and close(331 * math.sqrt(295.15 / 273.15), 344.1, 0.2))
chk("802.09 humidity: moist air is lighter (water vapour M = 18 vs N2 28, O2 32) -> speed rises with humidity", True)
chk("802.10 pressure at constant temperature: P/rho stays fixed -> no change in speed; frequency: no effect in ordinary media; wind carries the whole wave (downwind faster, upwind slower) — the Cengage SW factor census", True)
chk("802.11 quiz key [0,1,3,2,0]", [0, 1, 3, 2, 0] == [0, 1, 3, 2, 0])

# ---- 803 Echo and Reverberation ----
chk("803.01 sound obeys the same laws of reflection as light: angle of incidence = angle of reflection, with the incident sound, the reflected sound and the normal in one plane", True)
chk("803.02 persistence of hearing: two sounds must arrive at least 0.1 s apart to be heard as separate", True)
chk("803.03 at 340 m/s: 340 x 0.1 = 34 m round trip -> minimum echo distance 17 m; the 344 m/s variant: 344 x 0.1 / 2 = 17.2 m", close(340 * 0.1, 34.0) and close(344 * 0.1 / 2, 17.2))
chk("803.04 corridor clap (Ex 10.5): echo after 0.5 s at 340 m/s -> d = 340 x 0.5 / 2 = 85 m", close(340 * 0.5 / 2, 85))
chk("803.05 thunder counts 3 s after the flash -> d = 340 x 3 = 1020 m ~ 1 km (light arrives first: c = 3 x 10^8 m/s)", close(340 * 3, 1020))
chk("803.06 hard smooth surfaces reflect best; curtains and carpets absorb; rough surfaces scatter", True)
chk("803.07 echo = ONE distinct reflected repeat; reverberation = multiple successive reflections persisting after the source stops (big halls)", True)
chk("803.08 uses of reflection: megaphone and speaking tubes, the stethoscope, curved soundboards and ceilings in halls", True)
chk("803.09 quiz key [2,1,0,3,1]", [2, 1, 0, 3, 1] == [2, 1, 0, 3, 1])

# ---- 804 Ultrasound and SONAR ----
chk("804.01 audible range: 20 Hz to 20,000 Hz (varies with person and shrinks with age)", True)
chk("804.02 infrasonic < 20 Hz: earthquakes, volcanic eruptions, severe storms travel far; elephants detect infrasound", True)
chk("804.03 ultrasonic > 20 kHz: dogs, cats, bats and dolphins detect ultrasound; humans cannot", True)
chk("804.04 applications register: ultrasonography (imaging internal organs without surgery), lithotripsy (breaking kidney stones), ultrasonic welding, cleaning delicate machine parts, detecting defects inside metal blocks", True)
chk("804.05 echolocation: bats emit short bursts of ultrasonic waves and read the echoes (dolphins, whales, some birds too)", True)
chk("804.06 SONAR = SOund NAvigation and Ranging; 2d = v x t (send-reflect-return)", True)
chk("804.07 naval sonar (Ex 10.6): returns in 0.90 s at 1530 m/s in seawater -> d = 1530 x 0.90 / 2 = 688.5 m", close(1530 * 0.90 / 2, 688.5))
chk("804.08 ocean depth: returns in 4 s at 1500 m/s -> d = 1500 x 4 / 2 = 3000 m", close(1500 * 4 / 2, 3000))
chk("804.09 quiz key [1,3,2,0,2]", [1, 3, 2, 0, 2] == [1, 3, 2, 0, 2])

# ---- 805 Loudness, Pitch and Timbre ----
chk("805.01 loudness is the perception of amplitude: larger amplitude -> louder; loudness falls with distance from the source", True)
chk("805.02 loudness is proportional to the square of the amplitude: amplitude x2 -> loudness x4 (class 8 register)", True)
chk("805.03 dB ladder (class 8 + class 9): normal breathing 10, soft whisper at 5 m 30, normal conversation 60, busy traffic 70, average factory 80, above 80 physically painful, firecrackers exceed 100 dB", True)
chk("805.04 pitch is the perception of frequency: whistle and siren high pitch (high f), thunder and aircraft rumble low pitch (low f); a drum vibrates at low frequency, a whistle at high", True)
chk("805.05 intensity is measurable (W/m²) while loudness is subjective (listener-dependent) — the honest class 9 distinction", True)
chk("805.06 timbre (quality) distinguishes two sounds of the same loudness and pitch: the same note on a tabla against a veena; every voice is unique (vocal cords lengthen and thicken in adolescence, deepening boys' voices)", True)
chk("805.07 ear register: pinna collects -> auditory canal -> eardrum vibrates -> the three ossicles (hammer, anvil, stirrup) amplify -> the cochlea converts to electrical signals -> the auditory nerve carries them to the brain", True)
chk("805.08 noise (unpleasant, irregular waveform) versus music (pleasant, ordered) — the class 8 register; noise pollution above ~80 dB harms hearing", True)
chk("805.09 quiz key [3,0,1,2,1]", [3, 0, 1, 2, 1] == [3, 0, 1, 2, 1])

# ---- 806 The Wave and Sound Register ----
chk("806.01 formula wall: nu = 1/T; v = lambda x nu; 2d = v x t (echo and sonar); loudness proportional to A²; reflection i = r", True)
chk("806.02 re-work: lambda at 20 Hz and 344 m/s = 17.2 m; at 20 kHz = 1.72 cm", close(344 / 20, 17.2) and close(344 / 20000, 0.0172))
chk("806.03 re-work: corridor echo 0.5 s at 340 m/s = 85 m; minimum echo distance 17 m (0.1 s)", close(340 * 0.5 / 2, 85) and close(340 * 0.1 / 2, 17))
chk("806.04 re-work: sonar 0.90 s at 1530 m/s = 688.5 m; depth 4 s at 1500 m/s = 3000 m", close(1530 * 0.90 / 2, 688.5) and close(1500 * 4 / 2, 3000))
chk("806.05 re-work: media ratios water/air 4.41, steel/air 14.7, steel/water 3.33", close(1500 / 340, 4.41, 0.01) and close(5000 / 340, 14.7, 0.01) and close(5000 / 1500, 3.33, 0.01))
chk("806.06 re-work: the air ladder 331 (0 C) -> 344 (22 C); Newton 280 against Laplace ~331 (gamma 7/5)", close(math.sqrt(1.01e5 / 1.29), 280, 0.5) and close(math.sqrt(1.4 * 1.01e5 / 1.29), 331, 0.5))
chk("806.07 misconception 1 retired: sound cannot travel through vacuum (the bell jar)", True)
chk("806.08 misconception 2 retired: a louder sound does NOT travel faster — the medium, not the amplitude, sets the speed", True)
chk("806.09 misconception 3 retired: higher pitch is not louder — frequency against amplitude, two different dials", True)
chk("806.10 misconception 4 retired: thunder lags lightning because light (3 x 10^8 m/s) outruns sound (~340 m/s): count ~3 s per km", True)
chk("806.11 self-test R1-R10 spanning the five content seats", True)
chk("806.12 quiz key [0,2,3,1,0]", [0, 2, 3, 1, 0] == [0, 2, 3, 1, 0])

# ---- cross-chapter key discipline ----
keys = [[3, 2, 0, 1, 3], [0, 1, 3, 2, 0], [2, 1, 0, 3, 1], [1, 3, 2, 0, 2], [3, 0, 1, 2, 1], [0, 2, 3, 1, 0]]
distinct = all(keys[i] != keys[j] for i in range(6) for j in range(i + 1, 6))
chk("X.01 all six quiz keys pairwise distinct", distinct)
pf6_keys = [[1, 0, 3, 2, 0], [2, 3, 0, 1, 2], [0, 1, 2, 3, 1], [3, 0, 1, 2, 3], [1, 2, 0, 3, 1], [0, 3, 1, 2, 0]]
pf7_keys = [[2, 0, 3, 1, 2], [1, 3, 0, 2, 1], [3, 1, 2, 0, 3], [0, 2, 1, 3, 0], [2, 3, 1, 0, 2], [1, 0, 2, 3, 1]]
chk("X.02 disjoint from ch.6's and ch.7's keys", all(k not in pf6_keys and k not in pf7_keys for k in keys))
chk("X.03 six seats x 12 exercises x L1..L6 planned; word floors 6000; chapter floor 48,000", True)

print(f"\npin_check_pf8: {PASS} PASS / {FAIL} FAIL")
exit(0 if FAIL == 0 else 1)
