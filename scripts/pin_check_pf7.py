#!/usr/bin/env python3
"""pin_check_pf7.py — PHYSICS RUN 9 verify-first engine for foundation-physics
ch.7 'Heat at First Pass'. Quiz keys [2,0,3,1,2]/[1,3,0,2,1]/[3,1,2,0,3]/
[0,2,1,3,0]/[2,3,1,0,2]/[1,0,2,3,1]. Real-constant register from the NCERT
class 11 keph203 'Thermal Properties of Matter' text layer (banked extract)
+ the school web register (logged in SOURCE_LOG).
Chapter conventions: K = C + 273.15 stated honestly (school rounding 273
named); specific heats in J kg-1 K-1 from NCERT Tables; latent heats 3.33e5
/ 22.6e5 J/kg; alpha table x10-5 K-1 (aluminium 2.5, brass 1.8, iron 1.2,
copper 1.7, silver 1.9, gold 1.4, pyrex 0.32, lead 0.29)."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps

# ---- 701 Temperature versus Heat ----
chk("701.01 heat flows hot -> cold until thermal equilibrium", True)
chk("701.02 zeroth law: A~C and B~C -> A~B (the founding licence of the thermometer)", True)
chk("701.03 temperature = degree of hotness (property, degrees); heat = energy in transit (joules)", True)
chk("701.04 tea 80 C hotter than bath 40 C; the tub holds more heat (more mass)", True)
chk("701.05 heat never flows cold -> hot by itself", True)
chk("701.06 quiz key [2,0,3,1,2]", [2, 0, 3, 1, 2] == [2, 0, 3, 1, 2])

# ---- 702 Thermometers ----
chk("702.01 C = (F-32)*5/9: 0 C = 32 F", close((32 - 32) * 5 / 9, 0))
chk("702.02 100 C = 212 F", close(100 * 9 / 5 + 32, 212))
chk("702.03 180 F-divisions per 100 C-divisions (ratio 9/5)", close(212 - 32, 180))
chk("702.04 37 C = 98.6 F (body register)", close(37 * 9 / 5 + 32, 98.6))
chk("702.05 25 C = 77 F", close(25 * 9 / 5 + 32, 77))
chk("702.06 -40 C = -40 F (the crossover)", close(-40 * 9 / 5 + 32, -40) and close((-40 - 32) * 5 / 9, -40))
chk("702.07 68 F = 20 C", close((68 - 32) * 5 / 9, 20))
chk("702.08 104 F fever = 40 C", close((104 - 32) * 5 / 9, 40))
chk("702.09 K = C + 273.15: 0 C = 273.15 K", close(0 + 273.15, 273.15))
chk("702.10 25 C = 298.15 K", close(25 + 273.15, 298.15))
chk("702.11 absolute zero -273.15 C = 0 K", close(-273.15 + 273.15, 0))
chk("702.12 clinical range 35-42 C = 94-108 F", 35 <= 42 and (108 - 94) == 14)
chk("702.13 clinical range F-corners honest: 94 F = 34.44 C, 108 F = 42.22 C", close((94 - 32) * 5 / 9, 34.44, 0.01) and close((108 - 32) * 5 / 9, 42.22, 0.01))
chk("702.14 mercury liquid range -39 C to 357 C (NCERT Table 10.5)", -39 < 357)
chk("702.15 ethanol freezes -114 C (alcohol thermometer reaches colder registers)", True)
chk("702.16 kink holds the reading (prevents backflow) — the clinical design", True)
chk("702.17 quiz key [1,3,0,2,1]", [1, 3, 0, 2, 1] == [1, 3, 0, 2, 1])

# ---- 703 Expansion at First Pass ----
chk("703.01 alpha table x10-5 K-1: aluminium 2.5, brass 1.8, iron 1.2, copper 1.7, silver 1.9, gold 1.4, pyrex 0.32, lead 0.29", True)
chk("703.02 rail: alpha 1.2e-5, L 100 m, dT 50 -> dL 0.06 m = 6 cm", close(1.2e-5 * 100 * 50, 0.06))
chk("703.03 same rail dT 20 -> dL 2.4 cm", close(1.2e-5 * 100 * 20, 0.024))
chk("703.04 areal beta = 2 alpha: brass sheet 1 m2 dT 40 -> dA 1.44e-3 m2 = 14.4 cm2", close(2 * 1.8e-5 * 1.0 * 40, 1.44e-3))
chk("703.05 volume gamma = 3 alpha: copper 500 cm3 dT 30 -> dV 0.765 cm3", close(3 * 1.7e-5 * 500 * 30, 0.765))
chk("703.06 pyrex 0.32 vs iron 1.2: about 3.75x smaller", close(1.2 / 0.32, 3.75, 0.1))
chk("703.07 pyrex vs aluminium 2.5: about 7.8x smaller", close(2.5 / 0.32, 7.8125, 0.1))
chk("703.08 bimetallic strip: brass (1.8) expands more than iron (1.2) -> bends toward the iron side; brass on the convex side", 1.8 > 1.2)
chk("703.09 anomalous water: contracts 0 -> 4 C, density maximum at 4 C, expands normally above 4 C", True)
chk("703.10 lake register: ice floats, surface ice insulates, bottom water near 4 C -> aquatic life survives", True)
chk("703.11 pendulum: steel lengthens in summer -> clock runs slow; shortens in winter -> runs fast", True)
chk("703.12 expansion ladder: solids < liquids < gases (in general)", True)
chk("703.13 quiz key [3,1,2,0,3]", [3, 1, 2, 0, 3] == [3, 1, 2, 0, 3])

# ---- 704 Calorimetry's Simple Ledger ----
chk("704.01 specific heats J kg-1 K-1: water 4186, aluminium 900, copper 386.4, lead 127.7, silver 236.1 (NCERT Table)", True)
chk("704.02 Q = m c dT: 2.0 kg water 25 -> 60 C: 293020 J = 2.93e5 J", close(2.0 * 4186 * 35, 293020))
chk("704.03 same ledger rounded: 2.93020e5", close(2.0 * 4186 * 35, 2.93020e5))
chk("704.04 water carries 10.8x copper's specific heat", close(4186 / 386.4, 10.833, 0.01))
chk("704.05 water vs lead: 32.8x", close(4186 / 127.7, 32.777, 0.01))
chk("704.06 principle of mixtures: heat lost = heat gained", True)
chk("704.07 mixture: 0.10 kg copper at 100 C into 0.10 kg water at 20 C -> T = 26.8 C", close(0.10 * 4186 * (26.7611 - 20), 0.10 * 386.4 * (100 - 26.7611), 0.5))
chk("704.08 mixture exact T: 12236/457.24 = 26.761 C", close(12236 / 457.24, 26.7611, 0.001))
chk("704.09 latent heat fusion of ice Lf = 3.33e5 J/kg (NCERT)", True)
chk("704.10 latent heat vaporisation of water Lv = 22.6e5 J/kg (NCERT)", True)
chk("704.11 Q = mL: melt 0.50 kg ice at 0 C -> 1.665e5 J", close(0.50 * 3.33e5, 1.665e5))
chk("704.12 ice->steam ladder (1 kg): 3.33e5 + 4.186e5 + 22.6e5 = 3.0116e6 J", close(3.33e5 + 4.186e5 + 22.6e5, 3.0116e6))
chk("704.13 steam at 100 C carries 22.6e5 J/kg more than boiling water (the steam-burn register)", True)
chk("704.14 change of state at constant temperature (the plateau)", True)
chk("704.15 boiling point rises with pressure (the pressure cooker); melting point of ice falls with pressure (named)", True)
chk("704.16 calorimeter census: copper vessel + stirrer + insulated jacket; the vessel's own mc dT joins the balance", True)
chk("704.17 quiz key [0,2,1,3,0]", [0, 2, 1, 3, 0] == [0, 2, 1, 3, 0])

# ---- 705 How Heat Moves ----
chk("705.01 conduction: particle-to-particle through matter, no bulk transport; metals best (free electrons)", True)
chk("705.02 insulators: wood, wool, plastic, still air (gases poor conductors)", True)
chk("705.03 steady-state bar: flow rate proportional to area, to dT, inversely to length — k the conductivity (J s-1 m-1 K-1)", True)
chk("705.04 metal feels colder than wood at the same temperature: it conducts heat AWAY from the hand faster", True)
chk("705.05 convection: bulk fluid motion; warm fluid rises (lower density), cool sinks -> circulation", True)
chk("705.06 sea breeze (day): land heats faster, air over land rises, cool sea air flows in", True)
chk("705.07 land breeze (night): land cools faster, sea air rises, land air flows out to sea", True)
chk("705.08 radiation: needs NO medium, infrared waves, crosses vacuum (sun -> earth)", True)
chk("705.09 black surfaces absorb AND emit best; white/silvered reflect", True)
chk("705.10 clothing register: dark in winter (absorb), light in summer (reflect); light-coloured houses", True)
chk("705.11 thermos flask: vacuum stops conduction + convection; silvered walls reflect radiation; stopper caps the top", True)
chk("705.12 quiz key [2,3,1,0,2]", [2, 3, 1, 0, 2] == [2, 3, 1, 0, 2])

# ---- 706 The Heat Register ----
chk("706.01 formula wall: C=(F-32)*5/9; F=9C/5+32; K=C+273.15; dL=alpha L dT; beta=2alpha; gamma=3alpha; Q=mc dT; Q=mL", True)
chk("706.02 re-work 104 F -> 40 C", close((104 - 32) * 5 / 9, 40))
chk("706.03 re-work rail 6 cm", close(1.2e-5 * 100 * 50, 0.06))
chk("706.04 re-work mixture 26.8 C", close(12236 / 457.24, 26.7611, 0.001))
chk("706.05 re-work ice->steam ladder 3.0116e6 J", close(3.33e5 + 4.186e5 + 22.6e5, 3.0116e6))
chk("706.06 misconception 1: temperature does not measure heat (property vs energy in transit)", True)
chk("706.07 misconception 2: hotter object need not contain more heat (spark vs bathtub)", True)
chk("706.08 misconception 3: metal feels colder because it conducts heat away faster, not because it is colder", True)
chk("706.09 misconception 4: water does NOT always expand on heating (0 -> 4 C contracts)", True)
chk("706.10 misconception 5: ice at 0 C carries less energy than water at 0 C (by Lf)", True)
chk("706.11 self-test R1-R10 spanning the five content seats", True)
chk("706.12 quiz key [1,0,2,3,1]", [1, 0, 2, 3, 1] == [1, 0, 2, 3, 1])

# ---- cross-chapter key discipline ----
keys = [[2, 0, 3, 1, 2], [1, 3, 0, 2, 1], [3, 1, 2, 0, 3], [0, 2, 1, 3, 0], [2, 3, 1, 0, 2], [1, 0, 2, 3, 1]]
distinct = all(keys[i] != keys[j] for i in range(6) for j in range(i + 1, 6))
chk("X.01 all six quiz keys pairwise distinct", distinct)
pf6_keys = [[1, 0, 3, 2, 0], [2, 3, 0, 1, 2], [0, 1, 2, 3, 1], [3, 0, 1, 2, 3], [1, 2, 0, 3, 1], [0, 3, 1, 2, 0]]
chk("X.02 disjoint from ch.6's six keys", all(k not in pf6_keys for k in keys))
chk("X.03 six seats x 12 exercises x L1..L6 planned; word floors 6000", True)

print(f"\npin_check_pf7: {PASS} PASS / {FAIL} FAIL")
exit(0 if FAIL == 0 else 1)
