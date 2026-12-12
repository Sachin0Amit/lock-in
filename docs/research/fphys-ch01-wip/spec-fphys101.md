# SEAT 1.1 — 'The Enthalpy Ledger' (pchem-enthalpy-ledger, export lessonFphys101)

FILE: docs/research/fphys-ch01-wip/part-fphys101.ts. Helper prefix: fpA / fpA2 / fphysA / pa* (all A-names; never reuse another seat's names).

OUTLINE (six sections, ~6,600 words):
1. 'The Ledger and Its Walls' — system/surroundings, open/closed/isolated walls; the energy bookkeeping idea: everything that happens to the system is either heat (q) or work (w); the first law dU = q + w named as the ledger's balance line; NCERT witness: q = +701 J, w = −394 J → dU = +307 J.
2. 'Work: the Piston's Signature' — expansion work w = −pex·dV; the three expansion registers PINNED: free expansion into vacuum (w = 0), constant pex 1 atm 2→10 L (w = −810.6 J), reversible 2→10 L at 298 K (w = −2.303 nRT log(Vf/Vi) = −3988 J ≈ −3.99 kJ); our own piston: 1.00 bar, 2.00→6.00 L → −400 J exactly.
3. 'Heat and the State Trick' — q is path-dependent; state functions U, H; H = U + pV; at constant pressure dH = qp — the enthalpy as the chemist's heat ledger; standard states (1 bar, usually 298 K); the dH-extensive census.
4. 'The dH–dU Bridge' — dH = dU + dng·RT; PINNED bridges: water vapourisation at 373 K (41.00 → 37.904 kJ/mol), the swimmer's 18 g at 298 K (44.01 → 41.53), the cyanamide bomb (−742.7 → −743.9, dng = −0.5); the dng census as a bookkeeping step (count gas moles on each side).
5. 'Measuring the Ledger' — calorimetry preview at the enthalpy register: constant-volume bomb (dU) vs constant-pressure coffee-cup (dH); why the register chosen decides the quantity measured (full calorimetry arithmetic rides 1.5 — hand off honestly).
6. 'Reading the Ledger Honestly' — worked reads: classify processes (exothermic/endothermic by sign), predict w sign from volume change, spot the state-function members (U, H, P, T) vs path members (q, w); the exam register: sign conventions table.

PINNED (from pin_check_fphys1.py 98/98): all Seat 1.1 pins in SPEC_CORE.
FIGURES (A/B/C + 2 solution): A=the system-walls panel (three boxes open/closed/isolated with computed arrow counts); B=the expansion-work ladder (three bars 0 / 810.6 / 3988 J drawn to scale with labels >= 12px); C=the dH–dU bridge (number line 41.00 → subtract 3.096 → 37.904 kJ/mol). Solution figures: the cyanamide dng census strip + the swimmer dU number line.
RASTER: src '/figures/physical-chemistry/fphys-1-1-steam.webp' — a pressure cooker releasing steam in a warm kitchen (AI-generated, NO text/labels inside the image). Reference it in section 1's prose (the kitchen register: heat flowing, work pushing).
QUIZ KEY [3, 0, 3, 1, 0]. Tone plan: insight (state functions), historical (Joule's paddle-wheel era), exam (the dng census), warn (q and w are path functions — 'heat contained in a body' is FALSE).
VOCAB (>=40 hits): enthalpy, internal energy, first law, system, surroundings, heat, work, state function, path, piston, expansion, compression, vacuum, reversible, isothermal, calorimeter, bomb, coffee-cup, dng, standard state.
PREREQS ['fchem-mole-ledger', 'fchem-octet-rule']. SOURCES ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'].
LEAK LINES: 'Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change' (never as headings/titles).
